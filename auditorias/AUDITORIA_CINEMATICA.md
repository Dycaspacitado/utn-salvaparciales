# Auditoría matemática — Unidad 1: Cinemática (P1–P16)

**Fecha:** 2026-10-09 · **Alcance:** los ejercicios 1 a 16 de `src/data/exercises/cinematica.ts` (líneas 1–4795) y sus 16 simulaciones.
**Fuentes:** `Guia-de-problemas-cinematica.pdf` (enunciados, figuras y respuestas) y `Resumen - Física 16.12.12 V.4.pdf`, págs. 6–7 (canon).
**Verificación numérica:** `python scripts/audit/verify_cinematica.py` recalcula 78 valores (los publicados más algunos derivados). Hay 9 discrepancias, agrupadas en los hallazgos 1, 2, 3, 4, 5 y 14.

Las líneas citadas corresponden al commit `3f01eac`.

## Estado de los hallazgos (actualizado 2026-10-09)

| # | Hallazgo | Estado |
|---|---|---|
| 1 | P8: t_e y x_e | ✅ Corregido: t_e = 26,27 s, x_e = 729,7 m, con nota sobre el redondeo de la guía; `PoliceChaseCanvas` calcula el encuentro |
| 2 | P10: x_e | ✅ Corregido: x_e = 137,1 m, con nota sobre el redondeo de la guía; `TwoCarsVelocityGraphCanvas` calcula el encuentro |
| 3 | P3: gráfico II | ✅ Resuelto en los incisos a5, b2, c3 y c4, con Δx = −3 m y nota de errata; `WalkerMotionCanvas` tiene un selector Gráfico I / II |
| 4–8 | Tarjetas que contradicen al ejercicio (P6, P8, P9, P10, P15) | ✅ Reescritas: fórmula de referencia, consejo, trampa y Q&A coherentes con cada ejercicio; en P15, "SC 1 / SC 2" (sistemas de coordenadas) en el texto y en el canvas |
| 9–16 | Menores | ✅ Corregidos; Torricelli se presenta como deducido del MRUV y se quitaron las menciones a la energía. Las definiciones vectoriales (P1, P2, P5) se rotulan "Definición (no figura en el Resumen)" |
| 17 | P2: trayectoria | ✅ Rotulada "Trayectoria ilustrativa (el enunciado no la define)" |
| 18 | LaTeX sin `$...$` | ✅ Corregido en P2, P5 y P9 |
| 19 | Pastillas del enunciado | ✅ P5 y P7. Quedan P3 (letras A–D, de un solo carácter) y P16 (g no figura en el enunciado), sin cambio |
| 20 | Docentes, Q&A y sellos | 🗓️ Decisión del usuario: se reemplazan más adelante. Se corrigió el contenido de las tarjetas, sin cambiar su formato |

Después de los arreglos, `verify_cinematica.py` da 0 discrepancias de 85.

## Resumen

| # | Hallazgo | Gravedad |
|---|---|---|
| 1 | P8: t = 216/8,222 publicado como 26,25 s (da 26,27 s) | 🔴 |
| 2 | P10: (11,708)² publicado como 136,9 m (da 137,08 m) | 🔴 |
| 3 | P3: falta resolver el gráfico II de la guía | 🔴 |
| 4 | P6: la `referenceFormula` da 9 cm en vez de 16 cm | 🟠 |
| 5 | P8: la `referenceFormula` (t = 2v₁/a) no aplica al ejercicio | 🟠 |
| 6 | P9: el consejo, la fórmula, la trampa y el Q&A corresponden a otro problema | 🟠 |
| 7 | P10: la barra lateral sugiere v₁ = v₂ para un ítem que pide v₂ = 0 | 🟠 |
| 8 | P15: "las velocidades son idénticas"; se confunde sistema de coordenadas con sistema de referencia | 🟠 |
| 9–17 | Menores | 🟡 |
| 18 | LaTeX sin `$...$` en P2, P5 y P9 | 🔵 |
| 19 | Pastillas del enunciado que no aparecen (P5, P7) | 🔵 |
| 20 | Docentes, Q&A y sellos (concentran 4 de los 5 errores 🟠) | ⚪ |

## Canon de referencia (Resumen V.4, págs. 6–7)

| | Ecuaciones |
|---|---|
| MRU | `X = X₀ + v·t`, `V = cte`, `A = 0` |
| MRUV | `X(t) = X₀ + V₀·t + ½·a·t²`, `V = V₀ + a·t`, `a = cte` |
| Movimiento relativo | `V(m−t) = V(m−a) + V(a−t)` |
| Circular | `ω = 2πf`, `T = 2π/ω`, `V = ωR`, `γ = a/R`, `aₙ = ω²R = v²/R` |

El canon **no** incluye la ecuación de Torricelli (`v² − v₀² = 2aΔx`), las definiciones vectoriales `v = dr/dt` y `a = dv/dt`, ni conservación de la energía (que pertenece a otra unidad). Torricelli se deduce eliminando `t` entre las dos ecuaciones del MRUV.

Todas las respuestas de la guía en P11–P16 cierran con **g = 10 m/s²**, y el sitio usa ese valor de forma consistente.

---

## 🔴 Críticos: resultado incorrecto o faltante

### 1. P8 (persecución policial): t = 216/8,222 publicado como 26,25 s, cuando da 26,27 s
- Con `v = 100/3,6 = 27,778 m/s`, resulta `36 − 27,778 = 8,222 m/s` y **`t_e = 216/8,222 = 26,27 s`**, de modo que `x_e = 27,778 · 26,27 = 729,7 m`.
- La guía informa `26,25 s` y `729 m`, valores apenas redondeados. El problema es que el sitio publica una igualdad falsa: un alumno que haga la división en la calculadora obtiene 26,27. Con el mismo error, el tiempo después de los 12 s figura como 14,25 s, cuando es 14,27 s.
- Líneas en `cinematica.ts`: 2079 y 2090 (glosario); 2118 (`216/8,222 = 26,25`); 2121–2122; 2130; 2133–2134 ("216 + 36 · 14,25 = 729"); 2150–2151; 2190–2192 (keyPoint); 2199; 2202; 2208–2209 (respuesta final).
- En `PoliceChaseCanvas.tsx`: constantes `tEncounter = 26.25` y `xEncounter = 729` (líneas 30–31), y textos en las líneas 79, 205, 629, 663 y 706. Al usar "Saltar al Alcance", la telemetría (que sí calcula) muestra **separación 0,2 m** en el instante del supuesto alcance.
- **Corrección propuesta:** publicar `t_e = 26,27 s` y `x_e ≈ 729,7 m` con una nota: "La guía informa 26,25 s y 729 m, valores redondeados; con v = 100/3,6 m/s exacto da 26,27 s y 729,7 m". En el canvas, calcular `tEncounter = 216/(36 − vCar)` en lugar de fijarlo a mano. *(Pendiente: confirmación del usuario, porque se aparta de la respuesta impresa.)*

### 2. P10 (encuentro a partir de v(t)): (11,708)² publicado como 136,9 m, cuando da 137,08 m
- `t_e = 5 + 3√5 = 11,708 s` es correcto, pero **`x_e = t_e² = 70 + 30√5 = 137,08 m`**, no 136,9.
- El 136,9 de la guía sale de elevar al cuadrado el valor redondeado `11,7` (`11,7² = 136,89`). El sitio escribe `(11,708)² ≈ 136,9` (línea 2786), que es falso, y en la verificación (línea 2790) hace pasar `137,05 ≈ 136,9`.
- **Contradicción visible:** `TwoCarsVelocityGraphCanvas` salta a `t = 11,7082 s` y su telemetría (calculada) muestra **x₁ = x₂ = 137,1 m**, mientras el rótulo fijo de la misma pantalla dice "x = 136,9 m".
- Líneas en `cinematica.ts`: 2714 (glosario), 2786–2787, 2790–2791, 2838, 2840, 2892–2893, 2909, 2915–2916.
- En `TwoCarsVelocityGraphCanvas.tsx`: líneas 26, 174, 232 y 789–790.
- **Corrección propuesta:** publicar `x_e = 137,1 m` con la nota "La guía informa 136,9 m porque eleva al cuadrado el tiempo redondeado (11,7 s)". En el canvas, calcular `xEncounter = tEncounter²`.

### 3. P3 (caminante): falta resolver el gráfico II
- La guía tiene **dos** gráficos x(t), I y II, con respuestas para ambos (ver la figura de la pág. 1 del PDF). El sitio resuelve solo el I, y `WalkerMotionCanvas` modela solo el I.
- Resolución del gráfico II, a partir de la figura:
  - `x_A = 4 m + 0,1 m/s · t` (0 < t < 40 s); `x_B = 8 m − 0,15 m/s · (t − 40 s)` (40–60 s); `x_C = 5 m` (60–120 s); `x_D = 5 m − 0,2 m/s · (t − 120 s)` (120–140 s).
  - `v_A = 0,1`, `v_B = −0,15`, `v_C = 0`, `v_D = −0,2 m/s`.
  - **`Δx = 1 m − 4 m = −3 m`**, `L = 4 + 3 + 0 + 4 = 11 m`.
- **Errata de la guía:** imprime `Δx = 3 m`. Como la posición final (1 m) es menor que la inicial (4 m), el desplazamiento es **−3 m**. Según la decisión del usuario sobre erratas, se publica −3 m con una nota.
- **Corrección propuesta:** agregar la resolución del gráfico II (pasos, gráfica v(t) y respuesta final), y agregar al canvas un selector "Gráfico I / Gráfico II".

---

## 🟠 Fórmulas de referencia y consejos que contradicen el ejercicio

Ninguno de estos hallazgos cambia el resultado de los pasos. El problema es que la tarjeta lateral ("Fórmula de Referencia", "Consejo de Cátedra" o el Q&A) le indica al alumno un camino que, aplicado a ese mismo ejercicio, da otro resultado.

### 4. P6: la `referenceFormula` da 9 cm en vez de 16 cm
- Línea 1588: `x_máx = −v₀²/(2a)`. Con `v₀ = 6 cm/s` y `a = −2 cm/s²` da **9 cm**, que es lo que la bolita **sube** desde `x₀`, no su posición máxima.
- Lo correcto es `x_máx = x₀ − v₀²/(2a) = 7 + 9 = 16 cm`. Además, Torricelli no figura en el canon (ver el #15). Conviene citar `v(t_v) = 0` y `x(t_v)`, que es lo que hacen los pasos.

### 5. P8: la `referenceFormula` y el consejo (`t_e = 2v₁/a`, `v₂ = 2v₁`) no aplican
- Líneas 2218, 2223 y 2226. Esa fórmula vale solo si la moto acelera **durante toda** la persecución. Acá deja de acelerar a los 12 s, y `2v₁/a = 18,5 s > 12 s`. Si un alumno la aplica, obtiene `t = 18,5 s` y `x = 514 m`.
- Por el mismo motivo, la trampa de la línea 2235 ("tiempo de alcance reducido a la mitad") y el Q&A de las líneas 2249–2256 (la "solución t = 0") hablan del modelo de aceleración continua. En este problema, la ecuación `27,78t = 36t − 216` no tiene raíz `t = 0`.
- **Corrección propuesta:** `referenceFormula`: `x_pol(t) = ½at₁² + a·t₁(t − t₁)` para `t > t₁`, igualada a `x_auto = v·t`.

### 6. P9: el consejo, la fórmula, la trampa y el Q&A corresponden a un problema de "no colisión"
- El consejo (2533, 2538), la `referenceFormula` (2541: `v_rel = 0 ⟺ Δ = 0`), la trampa 1 (2548–2550) y el Q&A (2564–2571) tratan de cómo **evitar** el choque (discriminante nulo, igualar velocidades). En este ejercicio el auto **sí** alcanza al ciclista (Δ = 900 > 0), y la clave es que el auto **se detiene**.
- La trampa 1 ("Exigir que el auto se detenga por completo… basta con que iguale la velocidad de la bicicleta") va contra la enseñanza central del ejercicio.
- El Q&A afirma que con Δ > 0 "la bicicleta vuelve a superarlo" en la segunda raíz, que es justamente el `t = 40 s` que el paso b2 refuta.
- **Corrección propuesta:** reemplazar por la condición de validez del MRUV de frenado (`t ≤ t_stop = v₀/|a|`) y una trampa sobre la raíz espuria t = 40 s.

### 7. P10: la barra lateral sugiere v₁ = v₂ para un ítem que pide v₂ = 0
- El ítem b) pide el "máximo alejamiento **del origen** del móvil 2", que se da cuando `v₂ = 0` (t = 15 s, 142,5 m). Los pasos lo resuelven bien.
- El consejo (2925, 2930), la `referenceFormula` (2933), la trampa 1 (2940–2942) y el Q&A (2956–2963) dicen que "el alejamiento máximo ocurre cuando IGUALAN SUS VELOCIDADES" (t = 5 s). Eso da la máxima **separación entre móviles** (67,5 m), otra magnitud. Si un alumno lo aplica al ítem b), obtiene `x₂(5) = 92,5 m`.
- **Corrección propuesta:** `referenceFormula`: `v₂(t*) = 0 ⟹ x₂máx = x₂(t*)`. La condición v₁ = v₂ puede quedar como nota aparte, aclarando que da la separación máxima.

### 8. P15: "las velocidades son idénticas"; se confunde sistema de coordenadas con sistema de referencia
- El consejo (4455, 4460) dice que "EL TIEMPO DE ENCUENTRO Y LAS VELOCIDADES SON IDÉNTICAS". La tabla del propio ejercicio (4434) muestra `v_A = −10` en un sistema y `+10 m/s` en el otro. Lo que no cambia es el **vector** velocidad; su **componente** cambia de signo al invertir el eje.
- La `referenceFormula` (4463: "t_e es un invariante de Galileo") y la nota de la línea 4436 ("sistemas de coordenadas inerciales") hablan de transformaciones entre referenciales. El ítem e) solo cambia el **sistema de coordenadas** dentro del mismo referencial, que es justo la distinción que la guía evalúa en el complementario 1. El sitio rotula "SR 1 / SR 2" (sistemas de referencia), mientras el enunciado dice "sistema de coordenadas".
- **Corrección propuesta:** hablar de "SC 1 / SC 2"; el consejo dice que no cambian el instante ni el módulo de la velocidad, y sí cambian las coordenadas y el signo de las componentes.

---

## 🟡 Menores (conceptuales o de redacción)

9. **P6, Q&A (1618):** afirma `t_subida = t_bajada`. En este ejercicio es falso: la bolita sube 3 s (de 7 a 16 cm) y baja 4 s (de 16 cm a la base). La simetría vale solo para volver al punto de partida.
10. **P15 (4327):** "B cae más rápido porque partió desde mayor altura". El motivo es otro: a los 4 s, A lleva 1 s bajando (su cénit fue a los 3 s) y B lleva 2 s.
11. **P1:**
    - Trampa 2 (221): el ejemplo `v = 2î + 8tĵ` no es el de este ejercicio (`4t î − 2 ĵ`) y usa `\hat` en lugar del `ǐ, ǰ` de la guía.
    - Consejo (199, 204): "despeja **siempre** t de la componente x". Acá conviene despejarlo de y, que es lineal, y así lo hace el paso c1.
    - Q&A (237): responde "Sí" a "¿la trayectoria siempre es una parábola si a es constante?". Es falso: si `v₀ ∥ a` (o `v₀ = 0`), la trayectoria es una recta.
    - Título de paso (110): "Definición Cinematográfica" debería decir "Cinemática".
12. **P4:** la trampa 2 (1099) dice `a = +2 m/s²`, pero la aceleración del ejercicio es de 10 m/s² (el valor viene de otro problema). El Q&A (1115) habla de "simetría parabólica de la energía", que no corresponde a esta unidad; el resultado `v(t₂) = −v(t₁)` es correcto.
13. **P5, Q&A (1374–1381):** "posición más alejada del origen → cuando v = 0". Vale solo para el lado izquierdo: después la partícula sigue hacia la derecha sin límite (`x(10 s) = 15 m`, más lejos que 9,5 m).
14. **P14:** la línea 3987 dice "diferencia menor al 0,1 %", pero es 0,12 %. La línea 4053 habla de "la maceta", y el enunciado dice "diversos objetos".
15. **Fórmulas atribuidas a la "Página 6" que no están en el canon:**
    - Torricelli: P4 (998), P6 (1588), P10 (2823), P13 (3672), P14 (3994, `referenceFormula` 4061), P15 (4357) y P16 (4687).
    - `v = dr/dt`: P1 (207), P2 (475) y P5 (1351).
    - Conservación de la energía: P15 (4345) y P16 (4687).
    - Igual que en Óptica (#8): presentarlas como "se deduce de las ecuaciones del MRUV (pág. 6)" y quitar las menciones a la energía.
16. **Varios:**
    - P12, trampa (3481): dice "error de varios metros", y son 26 m (180 contra 153,9 m).
    - P3 (628): "forma recomendada en cátedras de UTN" es una afirmación sin fuente.
    - P3, glosario (583): llama "diferencia vectorial" a Δx, que en 1D es una componente escalar.
17. **P2, simulación:** `VectorKinematicsCanvas` dibuja una curva de Hermite entre A y B como si fuera la trayectoria, pero el enunciado no la define. Conviene rotularla como "trayectoria ilustrativa", para que no se lea como dato (Regla #2).

## 🔵 Render y enunciado

18. **LaTeX sin `$...$`** (se ve como texto crudo):
    - P2: en el `explanation` de las líneas 386, 417, 430 y 443 aparecen `\Delta \vec{r}`, `\vec{v}_m` y `\vec{a}_m` fuera de `$`.
    - P5, respuesta final (1333): `\Delta x = -9,5 m`.
    - P9, notas (2412–2413): `v_{0,auto}` y `x_{0,bici}`, con las llaves visibles.
    - El resto de Cinemática, P17–P31 y el integrador, **no** tiene este problema (se revisó con el script de escaneo). La estimación de "~16 ejercicios" del informe de Óptica era exagerada.
19. **Pastillas `mentionInStatement` que no se encuentran en el enunciado**, por lo que el dato no queda resaltado:
    - P7 (1672) busca `'distancia de 5 , 4 km'` (con espacios), pero el enunciado dice "5,4 km".
    - P5 (1162) busca `'v(t)'`, que no figura en el enunciado.
    - P3 (533–560) usa `'A'`…`'D'`, que el componente ignora por tener un solo carácter.
    - P16 (4551) no define `mentionInStatement` para g.

## ⚪ Integridad del contenido

20. Es el mismo caso que el hallazgo #11 de Óptica (docentes con nombre y cargo, Q&A con votos, sello "Validado por Cátedra", frecuencias en exámenes). Por decisión del usuario, no se tocan en las auditorías. En Cinemática hay un dato que refuerza la decisión: **cuatro de los cinco hallazgos 🟠 (P8, P9, P10 y P15) están en esas tarjetas de "docentes"**. Es decir, se presenta como palabra de la cátedra justo lo que contradice al ejercicio.

---

## ✅ Sin observaciones matemáticas
- **P7, P11, P12, P13 y P16:** todos los valores coinciden con la guía y con el recálculo.
- **P1, P2, P4, P5, P6, P9, P14 y P15:** los resultados de los pasos son correctos; solo tienen las observaciones de arriba.
- **Simulaciones:** salvo `PoliceChaseCanvas` (#1), `TwoCarsVelocityGraphCanvas` (#2) y `WalkerMotionCanvas` (#3), calculan con las mismas ecuaciones del ejercicio y coinciden con el texto. `StoneWellAcousticCanvas` (líneas 23–24) y `ObliqueProjectilePlatformCanvas` (líneas 14–15) fijan coeficientes a mano en lugar de derivarlos de `config`. Hoy dan bien, pero dejarían de hacerlo si cambian los datos.
