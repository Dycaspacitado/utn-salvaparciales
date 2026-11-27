# Auditoría — Unidad 3: Cinemática del Cuerpo Rígido (P1–P12)

**Alcance:** 12 ejercicios (`cinematica-rigido-01` a `cinematica-rigido-12`) en `src/data/exercises/cinematica_rigido_p1_p6.ts` y `src/data/exercises/cinematica_rigido_p7_p12.ts`, y sus 12 simuladores Canvas 1:1 en `src/components/simulations/cinematica-rigido/s1/` y `s2/`.  
**Fuentes oficiales:** `guias/Cuerpo Rígido - Guía.pdf` (enunciados y figuras en PDF p02–p04, respuestas en p19–p20), `guias/Resumen - Física 16.12.12 V.4.pdf` (Unidad IX, pp. 24–28) y `auditorias/CINEMATICA_RIGIDO_REFERENCIA.md`.

---

## 1. Auditoría Matemática y de Cátedra (`@math-auditor`)

### Resumen de verificaciones ejecutadas

| Herramienta | Alcance | Resultado |
|---|---|---|
| `python scripts/audit/verify_cinematica_rigido.py` | P1–P12 analítico + textos `.ts` + fórmulas/constantes de 12 Canvas (`s1/` y `s2/`) | **0 discrepancias de 254 verificaciones** |
| `python scripts/audit/scan_escapes.py` | `cinematica_rigido_p1_p6.ts` y `cinematica_rigido_p7_p12.ts` | **0 escapes LaTeX rotos** |
| `python scripts/audit/verify_dinamica.py` | Regresión Dinámica (P1–P152 + simulaciones) | **0 discrepancias de 439** |
| `node scripts/audit_exercises.mjs` | Los 212 ejercicios totales (Óptica 16 + Cinemática 32 + Dinámica 152 + Cuerpo Rígido 12) | **0 errores KaTeX, 0 errores de canon** |

### Cumplimiento por problema (P1–P12)

| P | Archivo / Simulador | Resultado auditado | Observaciones de canon, erratas y redondeos |
|---|---|---|---|
| **1** | `p1_p6.ts` / `UniformSpinningDiscCanvas.tsx` | ✅ Coherente | $\omega = 8{,}17\text{ s}^{-1}$, $v = 122{,}55\text{ cm/s}$ (texto documenta $122{,}52\text{ cm/s}$ con $\omega$ sin redondeo intermedio, usado en el canvas), $a_n = 10\text{ m/s}^2$ ($10{,}01\text{ m/s}^2$), $a_t = 0$. |
| **2** | `p1_p6.ts` / `FlywheelFrictionDecelCanvas.tsx` | ✅ Coherente | $\gamma = -24\text{ min}^{-2}$ ($\approx -0{,}0419\text{ rad/s}^2$), $\omega(210\text{ s}) = 36\text{ min}^{-1}$ ($0{,}6\text{ s}^{-1}$), **$n = 273\text{ vueltas}$**. Documentada la errata impresa $43{,}45 = 273/(2\pi)$ en nota didáctica, trampa y Q&A. |
| **3** | `p1_p6.ts` / `AcceleratedWheel200RevCanvas.tsx` | ✅ Coherente | Usa `PI_UTN = 3.14` tanto en el desarrollo como en el simulador: $\gamma = 5{,}024\text{ s}^{-2}$, $\omega_f = 113{,}04\text{ s}^{-1}$, $f_f = 1080\text{ r.p.m.}$, $v(0) = 1{,}256\text{ m/s}$, $v(20) = 11{,}304\text{ m/s}$, $a_t = 0{,}5\text{ m/s}^2$, $a_n(0) = 15{,}78\text{ m/s}^2$, $a_n(20) = 1277{,}8\text{ m/s}^2$, $t_{500} = 7{,}91\text{ s}$ (documenta truncado de $7{,}91\overline{6}\text{ s}$). |
| **4** | `p1_p6.ts` / `RouletteWheelBrakingCanvas.tsx` | ✅ Coherente | $\omega_0 = 5{,}34\text{ s}^{-1}$, $f_0 = 0{,}85\text{ Hz}$, $\|\gamma\| = 0{,}267\text{ s}^{-2}$, $\|a_t\| = 2{,}67\text{ cm/s}^2$ (unidad corregida y errata `cm/s` de la guía documentada), $\|a_n(0)\| = 285{,}15\text{ cm/s}^2$ (documenta $285{,}23\text{ cm/s}^2$ con $\pi$ exacto). |
| **5** | `p1_p6.ts` / `VehicleWheelRollingCanvas.tsx` | ✅ Coherente | Usa `PI_UTN = 3.14` en texto y simulador: $\omega = 10\text{ rad/s} = 573{,}25^\circ/\text{s}$, $\gamma = 2{,}512\text{ s}^{-2}$, $\|a\| = 1{,}256\text{ m/s}^2$, $\omega_f = 25{,}12\text{ s}^{-1}$. |
| **6** | `p1_p6.ts` / `GraphicalCirPlaneBodyCanvas.tsx` | ✅ Coherente | Construcción paso a paso de perpendiculares a $\vec{v}_P$ y $\vec{v}_Q$ con $\vec{\omega}$ saliente ($\odot$): `vQVec = (rQ.y, -rQ.x)`, `vPVec = (rP.y, -rP.x)`, CIR interior en caso a) y exterior en caso b). |
| **7** | `p7_p12.ts` / `CarWheelBrakingCanvas.tsx` | ✅ Coherente | $\|\omega_0\| = 50\text{ s}^{-1}$, $\|\gamma\| = 4{,}97\text{ s}^{-2}$ (redondeo oficial $5\text{ s}^{-2}$ explicado), $\|x\| = 100{,}53\text{ m}$ (redondeo oficial $100\text{ m}$ verificado con $a_{\text{CM}} = 2\text{ m/s}^2$). |
| **8** | `p7_p12.ts` / `DiskVelocitiesCompatibilityCanvas.tsx` | ✅ Coherente | Los 6 casos (a–f) coinciden en compatibilidad, $\|\omega\|$ y posición del CIR respecto de $O$ (incluyendo 8c con $v_1$ en el centro hacia $-x$ $\Rightarrow r = +5\text{ cm}\,\check{j}$, 8d exterior en $-15\text{ cm}\,\check{j}$, 8e incompatible $7{,}07 \neq 1{,}41\text{ cm/s}$ y 8f en $-6{,}67\text{ cm}\,\check{j}$ con errata `cm/s` de la guía documentada). |
| **9** | `p7_p12.ts` / `GroovedCylinderRollingCanvas.tsx` | ✅ Coherente | Usa `PI = 3.14` en texto y simulador: CIR en $(0, -2\text{ cm})$, $\vec{v}_B = 25{,}12\,\check{i}\text{ cm/s}$, $\|\vec{v}_A\| = 8{,}88\text{ cm/s}$ ($\alpha = -45^\circ$), $\vec{v}_C = -12{,}56\,\check{i}\text{ cm/s}$. |
| **10** | `p7_p12.ts` / `RectangularLaminaMotionCanvas.tsx` | ✅ Coherente | Usa `PI = 3.14` y terna $3\text{-}4\text{-}5$ ($\cos 53^\circ = 0{,}6$, $\sin 53^\circ = 0{,}8$): $\vec{v}_B = -3{,}42\,\check{i} + 4{,}56\,\check{j}\text{ cm/s}$, CIR sobre $AB$ a $3{,}18\text{ cm}$ de $A$. |
| **11** | `p7_p12.ts` / `WheelSlippingKinematicsCanvas.tsx` | ✅ Coherente | $\|\vec{v}_P\| = 100\sqrt{3} \approx 173{,}21\text{ cm/s}$ (documentado el $173{,}15\text{ cm/s}$ de la guía con $\sqrt{3} \approx 1{,}73$), $\theta_P = 30^\circ$, $\vec{v}_Q = -50\,\check{i}\text{ cm/s}$, CIR en $(0, -20\text{ cm})$ respecto de $C$. |
| **12** | `p7_p12.ts` / `SlidingLadderKinematicsCanvas.tsx` | ✅ Coherente | $\text{CIR} = (4; 3)\text{ m}$, $\omega = 0{,}75\text{ s}^{-1}$, $\vec{v}_B = 2{,}25\,\check{i}\text{ m/s}$, $\vec{v}_C = (1{,}125\,\check{i} - 1{,}5\,\check{j})\text{ m/s}$, $\|\vec{v}_C\| = 1{,}875\text{ m/s}$. |

### Reglas de canon y metadatos verificadas

- **Notación UTN FRBA:** Uso estricto de $\gamma$ para aceleración angular (cero ocurrencias de $\alpha$ como aceleración angular), $\omega$ para velocidad angular, versores $\check{i}, \check{j}, \check{k}$ y coma decimal (`0{,}85`).
- **Cero fugas `.pdf`:** Ningún nombre `.pdf` visible en `canonDoc` (`Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido`) ni en textos renderizados.
- **Cards de unidad:** Todos los `shortTitle` cumplen $\le 40$ caracteres y todos los `shortSummary` cumplen $105$–$145$ caracteres sin `...`.
- **Canvas:** Los 12 componentes cumplen `h-[480px] sm:h-[520px]`, cero `'_'` literales o `'\u20d7'` en `ctx.fillText(...)`.

---

## 2. Auditoría Visual, Responsividad y Compilación (`@visual-auditor`)

### Primera pasada y correcciones aplicadas
- **Barrido inicial (`test_all_canvases.mjs --unit cinematica-rigido`):** `12` rutas, `72` checks responsivos (`375 / 800 / 1400 px`, Claro/Oscuro), **`flagged=1`** (`cinematica-rigido-08` Caso e) y **`responsiveFlagged=10`** (`02@375px` título de gráfico cortando recuadro, `06@800px` descripciones del panel derecho cortando borde, `08@375/800/1400px` texto de cuerda/traslación).
- **Inspección visual PNG (`1400 px` Claro/Oscuro y `375 px` Claro):** se detectaron y reportaron ajustes adicionales en P1/P5/P6 (cajas superiores `isCompact` vacías por texto desplazado), P3/P4 (título compacto cerca del borde del gráfico), P5 (`CIR (v = 0)` tocando la llanta), P7 (`ω₀=50` sobre punto inicial y título `375 px`), P8 (colisión tipográfica en línea de datos del panel derecho), P9 (`Varilla fija` dentro del disco en `375 px`), P10–P11 (márgenes de rótulos `CIR`) y P12 (`Pared lisa` tocando la pared en `375 px`).
- **Correcciones implementadas:** `@rigido-s1-b` (P1–P6 en `s1/`) y `@rigido-s2` (P7–P12 en `s2/`) aplicaron las correcciones sobre todos los componentes Canvas señalados.

### Verificación final post-correcciones
- **Auditoría multipantalla Unidad 3 (`node scripts/audit/test_all_canvases.mjs --unit cinematica-rigido`):**
  - `selfTest`: `ok: true` (`7/7` casos activos, `falseAlarm: false`).
  - `totalRoutes = 12`, `routesWithCanvas = 12`, `responsiveChecks = 72` (`375 / 800 / 1400 px`, Claro y Oscuro), **`flagged = 0`**, **`responsiveFlagged = 0`**, **`underscoreRoutes = []`**.
- **Inspección de vistas en Edge CDP (`--disable-ipc-flooding-protection --disable-hang-monitor`):**
  - `#/guias/fisica-1`: `212 / 212 RESUELTOS`, `8 guías oficiales · 212 ejercicios auditados`, `GUÍA 03 — Cinemática del Cuerpo Rígido` (`12` ejercicios, `100% Completada`), `horizOverflow = false`, sin `.pdf` visibles ni estrellas.
  - `#/fisica1/cinematica-rigido`: `12` cards (`5` por fila en `1400 px` y `1024 px`; `1` por fila en `375 px`), `horizOverflow = false`, `clippedCount = 0`, `hasPdf = false`, `hasStars = false`.
- **Inspección visual de capturas PNG post-arreglo (`P1`–`P12` en Claro `1400 px`, Oscuro `1400 px` y Claro `375 px`):** cero superposiciones, cero cortes de recuadro y contraste legible en ambos temas.
- **Barrido completo de regresión 212 rutas (`node scripts/audit/test_all_canvases.mjs --all --no-responsive`):**
  - **`totalRoutes = 212`**, **`routesWithCanvas = 212`**, **`flagged = 0`**, **`underscoreRoutes = []`**.
- **Compilación y tipado:**
  - `npx.cmd tsc --noEmit`: `exit = 0`.
  - `npm.cmd run build`: `1874` módulos transformados en `10.98 s`, `exit = 0`, **`0` chunks `> 1000 kB`** (mayor chunk: `data-dinamica-base` con `672.11 kB` / `161.03 kB` gzip; `data-cinematica-rigido` con `95.68 kB`).
