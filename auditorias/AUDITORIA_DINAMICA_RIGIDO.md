# Auditoría — Unidades 4 y 5: Dinámica del Cuerpo Rígido (P1–P62)

**Alcance:** 62 ejercicios (`dinamica-rigido-01` a `dinamica-rigido-62`, repartidos en `dinamica-rigido-1` P1–P32 y `dinamica-rigido-2` P33–P62) en `src/data/exercises/dinamica_rigido_p1_p16.ts`, `p17_p32.ts`, `p33_p47.ts` y `p48_p62.ts`, junto a sus 62 simuladores Canvas 1:1 en `src/components/simulations/dinamica-rigido/s1/`..`s4/`.  
**Fuentes oficiales:** `guias/Cuerpo Rígido - Guía.pdf` (enunciados y figuras en PDF p05–p19, respuestas en p20–p23), `guias/Resumen - Física 16.12.12 V.4.pdf` (Unidades IX y X, pp. 28–34), `auditorias/DINAMICA_RIGIDO_1_REFERENCIA.md` y `auditorias/DINAMICA_RIGIDO_2_REFERENCIA.md`.

---

## 1. Auditoría Matemática y de Cátedra (`@math-auditor`)

### Resumen de verificaciones ejecutadas

| Herramienta | Alcance | Resultado |
|---|---|---|
| `python scripts/audit/verify_dinamica_rigido.py` | P1–P62 analítico + 4 `.ts` (62 entradas) + 62 Canvas (`s1/`–`s4/`) | **0 discrepancias de 697 verificaciones** |
| `python scripts/audit/scan_escapes.py` | `dinamica_rigido_p1_p16.ts`, `p17_p32.ts`, `p33_p47.ts`, `p48_p62.ts` | **0 escapes LaTeX rotos** |
| `node scripts/audit_exercises.mjs` | Catálogo completo de **305 ejercicios** (8 guías) | **0 errores KaTeX, 0 errores de canon** |

### Cumplimiento por bloque y hallazgos clave auditados

1. **Gravedad canónica ($|g| = 10\text{ m/s}^2$ vs P62 $g = 9{,}8\text{ m/s}^2$):**
   - Los problemas P1–P61 utilizan estrictamente $|g| = 10\text{ m/s}^2$ en textos y simulaciones.
   - **P62 (`GyroscopePrecessionDiscCanvas.tsx`):** aplica $g = 9{,}8\text{ m/s}^2$ tal como fija explícitamente el enunciado oficial, reproduciendo $\Omega = 7{,}84\text{ s}^{-1}$.
2. **Dinámica Rotacional y Rodadura (P1–P32 — `s1/` y `s2/`):**
   - **P2, P17:** trigonometría UTN $\sin 37^\circ = \cos 53^\circ = 0{,}6$, $\cos 37^\circ = \sin 53^\circ = 0{,}8$ ($I_{CD} = 5{,}28\,ma^2$; $a_2 = -2{,}56\text{ m/s}^2$).
   - **P3:** documenta la omisión de rótulo `b)` en la guía ($\rho_{AB} = \rho_C = 0{,}707\,b$).
   - **P6:** centros de las esferas en $d = L/2 + r = 0{,}7\text{ m}$ ($R_G = 0{,}327\text{ m}$, $\gamma = 9{,}818\text{ s}^{-2}$).
   - **P18:** documenta la inversión de rótulos `a)`/`b)` en la hoja de respuestas oficial ($a_{\text{CM}} = 3{,}33\text{ m/s}^2$, $T_s = 0{,}667\text{ N}$).
   - **P26:** documenta el denominador `/7` faltante en la impresión oficial ($f_r = \frac{2}{7}mg\sin\alpha$).
   - **P27 (`PulledCylinderUpInclineCanvas.tsx`):** ofrece selector entre el modelo de la clave oficial ($F$ en CM $\Rightarrow F = 18\text{ N}, f_r = 2\text{ N}$) y el del diagrama ($F$ tangente superior $\Rightarrow F = 9\text{ N}, f_r = 7\text{ N}$).
   - **P32:** brazo de cupla $r = 10\text{ cm}$ (fuerzas en borde superior y CM), dando $\mu_e = 0{,}65$ y $a_{\text{CM}} = 0{,}66\text{ m/s}^2$.
3. **Trabajo, Energía, Impulso y Momento Angular (P33–P62 — `s3/` y `s4/`):**
   - **P35 b):** documenta $T = 1{,}818\text{ N} \Rightarrow L = 1{,}142\text{ J}$ frente a la aproximación $1{,}8\text{ N} \Rightarrow 1{,}13\text{ J}$ de la guía.
   - **P38:** documenta $d = 40{,}0\text{ m}$ exacto frente a $39{,}9\text{ m}$ por redondeo intermedio ($23{,}9 \cdot 1{,}67$).
   - **P42 (`CylinderSemicircularTrackRoughSmoothCanvas.tsx`):** ofrece conmutador entre modelo exacto del CM ($h_{\text{CM}} = 21{,}67\text{ cm}$) y el valor impreso en la guía ($25\text{ cm}$).
   - **P44:** documenta la errata tipográfica $\beta$ suelta en la clave impresa ($v = \sqrt{2mgL^3/(I_0 + mL^2)}$).
   - **P45:** radios efectivos desde $O$ iguales a $r_1 = R + L_1 = 1{,}5\text{ m}$ y $r_2 = R + L_2 = 2{,}5\text{ m}$, dando $v_2 = 6{,}89\text{ m/s}$.
   - **P61:** conservación de $L_O$ ($\omega_f = 0{,}053\text{ s}^{-1}$), $\Delta E_c = 2{,}4\text{ J}$ y trabajo sobre el disco $W_{F_p,H} = 3{,}12\text{ J}$.
4. **Reglas de canon y canvas:**
   - Uso consistente de $\gamma$ para aceleración angular, versores $\check{i}, \check{j}, \check{k}$, coma decimal y cero fugas `.pdf`.
   - Todos los `shortTitle` cumplen $\le 40$ caracteres y todos los `shortSummary` cumplen $105$–$145$ caracteres sin `...`.
   - Los 62 Canvas cumplen `h-[480px] sm:h-[520px]`, cero `'_'` literales o `'\u20d7'` en `ctx.fillText(...)`.

---

## 2. Auditoría Visual, Responsividad y Compilación (`@visual-auditor`)

### Primera pasada y correcciones aplicadas
- **Barrido inicial (`test_all_canvases.mjs` con `AUDIT_DEBUG_PORT=9410`):**
  - `dinamica-rigido-1` (32 rutas, 192 checks responsivos): **`flagged=4`**, **`responsiveFlagged=26`**, **`underscoreRoutes=1`** (`dinamica-rigido-12@375px` cota `h = 1.00 m`; `dinamica-rigido-23/29/30/32` `**` sin renderizar en `statement`; `dinamica-rigido-23@375px` desborde DOM en `initialData`; `dinamica-rigido-28` literal `_` en título Canvas).
  - `dinamica-rigido-2` (30 rutas, 180 checks responsivos): **`flagged=1`**, **`responsiveFlagged=34`**, **`underscoreRoutes=0`** (`dinamica-rigido-43@375px` `'N = 0 (Despegue)'`; `dinamica-rigido-52` `Disco 1/2` cortando barras en desktop y recortado en `375px`; `dinamica-rigido-49..62@375px` títulos largos de `s4/` desbordando o desplazados por el guard; `dinamica-rigido-55@375px` rótulos `M_p`).
- **Inspección visual PNG (`1400 px` Claro/Oscuro y `375 px` Claro):** detectó además solapamiento de `m = 100 g` sobre masa/flecha en P1 (`PointMassRodTorqueCanvas.tsx`), invasión de la pastilla `f_r=20N` en el panel derecho de P16 (`SteppedPulleyBlockHangingCanvas.tsx`), roce de `ω = 0.0 s⁻¹` en el borde del disco en P30 (`IceDiskTwoSkatersCanvas.tsx`) y roce del subíndice `K_sist` con la barra en `rigidoS3Helpers.ts` (P39).
- **Correcciones aplicadas:** `@dr-s1`, `@dr-s2`, `@dr-s3` y `@dr-s4` corrigieron todos los hallazgos en `dinamica_rigido_p17_p32.ts`, `s1/`, `s2/`, `s3/` y `s4/`.

### Verificación final post-correcciones
- **Auditoría multipantalla Unidad 4 (`--unit dinamica-rigido-1`, `375 / 800 / 1400 px` Claro/Oscuro):**
  - `selfTest`: `ok: true` (`7/7`), `totalRoutes = 32`, `routesWithCanvas = 32`, `responsiveChecks = 192`, **`flagged = 0`**, **`responsiveFlagged = 0`**, **`underscoreRoutes = []`**.
- **Auditoría multipantalla Unidad 5 (`--unit dinamica-rigido-2`, `375 / 800 / 1400 px` Claro/Oscuro):**
  - `selfTest`: `ok: true` (`7/7`), `totalRoutes = 30`, `routesWithCanvas = 30`, `responsiveChecks = 180`, **`flagged = 0`**, **`responsiveFlagged = 0`**, **`underscoreRoutes = []`**.
- **Inspección de vistas en Edge CDP (`--disable-ipc-flooding-protection --disable-hang-monitor`):**
  - `#/fisica1/dinamica-rigido-1`: `32` cards (`5` por fila en `1400 px` y `1024 px`; `1` por fila en `375 px`), `horizOverflow = false`, `clippedCount = 0`, `hasPdf = false`, `hasStars = false`.
  - `#/fisica1/dinamica-rigido-2`: `30` cards (`5` por fila en `1400 px` y `1024 px`; `1` por fila en `375 px`), `horizOverflow = false`, `clippedCount = 0`, `hasPdf = false`, `hasStars = false`.
- **Inspección visual PNG post-arreglo (`1400 px` Claro/Oscuro y `375 px` Claro en muestras de `s1/`–`s4/`):** cero superposiciones, cero cortes de recuadros y contraste legible en ambos modos.
- **Barrido de regresión global (`node scripts/audit/test_all_canvases.mjs --all --no-responsive`):** **`totalRoutes = 305`**, **`routesWithCanvas = 305`**, **`flagged = 0`**, **`underscoreRoutes = []`**.
