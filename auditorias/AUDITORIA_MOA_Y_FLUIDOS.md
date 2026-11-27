# Auditoría — Unidades 6 y 7: MOA (P1–P17) y Fluidos (P1–P14)

**Alcance:**
- **Unidad 6 — Movimiento Oscilatorio Armónico (MOA):** 17 ejercicios (`moa-01` a `moa-17`) en `src/data/exercises/moa.ts` y sus 17 simuladores Canvas 1:1 en `src/components/simulations/moa/`.
- **Unidad 7 — Fluidos (Hidrostática e Hidrodinámica):** 14 ejercicios (`fluidos-01` a `fluidos-14`) en `src/data/exercises/fluidos.ts` y sus 14 simuladores Canvas 1:1 en `src/components/simulations/fluidos/`.

**Fuentes oficiales:**
- `guias/guía MOA.pdf` (pp. 25–29) + `guias/Resumen - Física 16.12.12 V.4.pdf` (pp. 34–35) + `guias/Resumen - Física 6.12.13.pdf` (Unidad XI, pp. 34–35) + `auditorias/MOA_REFERENCIA.md`.
- `guias/BF1AP4 2007 - DinamProblemPtoMaterial.pdf` (pp. 36–38, 47) + `guias/Resumen - Física 6.12.13.pdf` (Unidad V, pp. 12–18) + `auditorias/FLUIDOS_REFERENCIA.md`.

---

## 1. Auditoría Matemática y de Cátedra (`@math-auditor-2`)

### Resumen de verificaciones ejecutadas

| Herramienta | Alcance | Resultado |
|---|---|---|
| `python scripts/audit/verify_moa.py` | MOA P1–P17 analítico + textos `moa.ts` + estructura y fórmulas de 17 Canvas | **0 discrepancias de 261 verificaciones** |
| `python scripts/audit/verify_fluidos.py` | Fluidos P1–P14 analítico + textos `fluidos.ts` + estructura y fórmulas de 14 Canvas | **0 discrepancias de 175 verificaciones** |
| `python scripts/audit/scan_escapes.py` | Escaneo global de escapes LaTeX en archivos de datos | **0 escapes LaTeX rotos** |
| `node scripts/audit_exercises.mjs` | Censo completo de 305 ejercicios (Óptica 16, Cinemática 32, Dinámica 152, Cinemática Rígido 12, Dinámica Rígido I 32, Dinámica Rígido II 30, MOA 17, Fluidos 14) | **0 errores KaTeX, 0 errores de canon** |
| `npx.cmd tsc --noEmit` | Compilación de tipos TypeScript post-correcciones | **Exit 0 (sin errores)** |

### Correcciones detectadas y resueltas en Etapa 2

1. **`src/components/simulations/moa/MoaVerticalSpringEqCanvas.tsx` (MOA P4):** en la flecha de fuerza restitutiva neta (`fLen`), se invertía el signo (`-fRestN`) respecto a la convención del canvas (`+Y` hacia abajo), dibujando el vector apuntando hacia afuera del equilibrio. `@moa-author` corrigió a `(fRestN / ...) * 46` para apuntar siempre hacia el equilibrio.
2. **`src/components/simulations/fluidos/HydraulicPressPistonsCanvas.tsx` (Fluidos P4):** la etiqueta inferior del pistón mayor imprimía `hₐ` en lugar de `hA`. `@fluidos-author` actualizó a `hA`.
3. **`src/components/simulations/fluidos/VenturiMeterFlowCanvas.tsx` (Fluidos P13):** el panel derecho mostraba `(34 L/s)` fijo en lugar de recalcular al mover el slider `p₂`. `@fluidos-author` actualizó a `${(qM3S * 1000).toFixed(1)} L/s`.

### Cumplimiento por problema — MOA (P1–P17)

| P | Archivo / Simulador | Resultado auditado | Observaciones de canon, erratas y redondeos |
|---|---|---|---|
| **1** | `moa.ts` / `MoaCosKinematicsCanvas.tsx` | ✅ Coherente | Forma coseno oficial: $A = 5\text{ cm}$, $T = 0{,}0628\text{ s}$ ($0{,}06283\text{ s}$ exacto), $x_0 = -2{,}52\text{ cm}$, $v(t) = -5\text{ m/s}\sin(100t + 2{,}1)$, $a(t) = -5\cdot 10^2\text{ m/s}^2\cos(100t + 2{,}1)$. |
| **2** | `moa.ts` / `MoaSinKinematicsCanvas.tsx` | ✅ Coherente | Documenta equivalencia $\sin(\omega t + \pi/2) = \cos(\omega t)$ y las dos erratas de guía: `A = 8 cm` por $x_0 = 8\text{ cm}$ en 2a y `18π² cm` sin `/s²` en 2c ($18\pi^2\text{ cm/s}^2$). |
| **3** | `moa.ts` / `MoaFreqAmplitudeCanvas.tsx` | ✅ Coherente | $v_M = 3{,}77\text{ m/s}$, $a_M = 94{,}65\text{ m/s}^2$ (documentado $\omega \approx 25{,}12\text{ s}^{-1}$ vs $94{,}75\text{ m/s}^2$ exacto), $v(9\text{ cm}) = \pm 3{,}02\text{ m/s}$ (guía $-3$), $a = -56{,}8\text{ m/s}^2$, $t(12\text{ cm}) = 0{,}037\text{ s}$. |
| **4** | `moa.ts` / `MoaVerticalSpringEqCanvas.tsx` | ✅ Coherente | Con $g = 10\text{ m/s}^2$: $k = 100\text{ N/m}$, $T = 0{,}1\sqrt{2}\pi\text{ s}$, $f = 5\sqrt{2}/\pi\text{ Hz}$, distingue fuerza restitutiva ($15\text{ N}$) vs tensión total ($20\text{ N}$ en $t = nT$). |
| **5** | `moa.ts` / `MoaVerticalSpringTimeCanvas.tsx` | ✅ Coherente | Con $g = 10\text{ m/s}^2$: $k = 25\text{ N/m}$, $f = 3{,}56\text{ Hz}$ (documenta $3{,}52\text{ Hz}$ con $g = 9{,}8$), $t = 0{,}0936\text{ s}$ ($T/3$). |
| **6** | `moa.ts` / `MoaPhaseTrajectoryCanvas.tsx` | ✅ Coherente | $A = 6\text{ cm}$, $\omega = 0{,}785\text{ s}^{-1}$, $\phi = 4\pi/3$ por III cuadrante ($x_0 = -3\text{ cm}, v_0 > 0$), $t(+1\text{ cm}) = 0{,}88\text{ s}$, $\varphi(25\text{ s}) = 7{,}58\pi$. |
| **7** | `moa.ts` / `MoaVerticalSpringReactionsCanvas.tsx` | ✅ Coherente | $T = 0{,}44\text{ s}$, $l_{\text{eq}} = 35\text{ cm}$, $R_{\max} = 0{,}4\text{ N}$ y **$R_{\min} = 0\text{ N}$** (documentada errata impresa `0,2 N`). |
| **8** | `moa.ts` / `MoaVerticalHorizontalSpringCanvas.tsx` | ✅ Coherente | **$v_{\max} = 0{,}5\text{ m/s}$** y **$T = 1{,}256\text{ s}$** en vertical y horizontal; documentadas erratas `1,5 m/s` en 8a y unidades `1/s`, `m/s` en 8b/8c. |
| **9** | `moa.ts` / `MoaSimplePendulumTensionCanvas.tsx` | ✅ Coherente | $T = 2{,}8\text{ s}$ ($g=10$), $A = 0{,}1047\text{ rad}$, $E_{c,\max} = 0{,}0547\text{ J}$, $R_{\min} = 4{,}97\text{ N}$, $R_{\max} = 5{,}055\text{ N}$. |
| **10** | `moa.ts` / `MoaEnergyPartitionCanvas.tsx` | ✅ Coherente | $E_c = \frac{3}{4}E_M$, $E_p = \frac{1}{4}E_M$; $x = \pm A\frac{\sqrt{2}}{2}$ y $\omega t + \phi = \frac{\pi}{4} + k\frac{\pi}{2}$ (documenta rama $k=0$ de guía). |
| **11** | `moa.ts` / `MoaSimplePendulumVmaxCanvas.tsx` | ✅ Coherente | $T = 1{,}99\text{ s}$ ($g=10$), $v_{\max} = 0{,}386\text{ m/s}$. |
| **12** | `moa.ts` / `MoaEarthMoonPendulumCanvas.tsx` | ✅ Coherente | $L_T = 4{,}05\text{ m}$ ($g=10$), $L_L = 0{,}68\text{ m}$ ($L_T/6$). |
| **13** | `moa.ts` / `MoaPendulumLengthRatioCanvas.tsx` | ✅ Coherente | $L_1 / L_2 = (180/144)^2 = 25/16 = 1{,}5625 \approx 1{,}563$. |
| **14** | `moa.ts` / `MoaGravityLengthCalibrationCanvas.tsx` | ✅ Coherente | Usa valores locales explícitos $g_1 = 9{,}80\text{ m/s}^2$ y $g_2 = 9{,}81\text{ m/s}^2$: $\Delta L / L = +0{,}102\%$. |
| **15** | `moa.ts` / `MoaTwoSpringsParallelCanvas.tsx` | ✅ Coherente | Resortes en paralelo por pretensión ($d > l_{10} + l_{20}$): $k_{\text{eq}} = k_1 + k_2$, $f = \frac{1}{2\pi}\sqrt{(k_1+k_2)/m}$. |
| **16** | `moa.ts` / `MoaPhysicalPendulumDiscCanvas.tsx` | ✅ Coherente | $I_{\text{CIR}} = 0{,}0099\text{ kg}\cdot\text{m}^2$, $L_{\text{eq}} = 19{,}8\text{ cm}$, $T = 0{,}884\text{ s}$ ($g=10$). |
| **17** | `moa.ts` / `MoaPhysicalPendulumRodDiscCanvas.tsx` | ✅ Coherente | $I_E = 1{,}1842\text{ kg}\cdot\text{m}^2$ (aclarada etiqueta $m = 0{,}2\text{ kg}$ de la varilla), $T = 2{,}004\text{ s} \approx 2\text{ s}$ ($g=10$). |

### Cumplimiento por problema — Fluidos (P1–P14)

| P | Archivo / Simulador | Resultado auditado | Observaciones de canon, erratas y redondeos |
|---|---|---|---|
| **1** | `fluidos.ts` / `PoolHydrostaticForceCanvas.tsx` | ✅ Coherente | $F_{\text{fondo, abs}} = 3{,}94\times 10^7\text{ N}$ ($9{,}00\times 10^6\text{ N}$ manométrica); aclara que $3{,}49\times 10^6\text{ N}$ corresponde a 1 pared corta ($10\times 3\text{ m}$) absoluta frente a $2{,}79\times 10^7\text{ N}$ en las 4 paredes. |
| **2** | `fluidos.ts` / `UtubeMercuryWaterCanvas.tsx` | ✅ Coherente | Desnivel total $\Delta h_{\text{Hg}} = 1{,}0\text{ cm}$; ascenso en rama izquierda $\delta = 0{,}5\text{ cm}$. |
| **3** | `fluidos.ts` / `CommunicatingVesselsWorkCanvas.tsx` | ✅ Coherente | $h_f = (h_1+h_2)/2$, $L_g = \frac{1}{4}\rho g A (h_2 - h_1)^2$. |
| **4** | `fluidos.ts` / `HydraulicPressPistonsCanvas.tsx` | ✅ Coherente | $F = f(A/a)$, $f = 13{,}89\text{ kgf}$, $h_A = 0{,}21\text{ cm}$ ($0{,}2083\text{ cm}$ exacto). |
| **5** | `fluidos.ts` / `IceFloeCarBuoyancyCanvas.tsx` | ✅ Coherente | $\rho_{\text{hielo}} = 0{,}9\text{ gf/cm}^3 \Rightarrow A = 6\text{ m}^2$. |
| **6** | `fluidos.ts` / `WoodenLogsRaftCanvas.tsx` | ✅ Coherente | Carga neta $25{,}45\text{ kgf/tronco}$, cociente $4{,}716 \Rightarrow n = 5$ troncos. |
| **7** | `fluidos.ts` / `WoodBlockWaterOilCanvas.tsx` | ✅ Coherente | $\rho_m = 2/3 \approx 0{,}667\text{ g/cm}^3$ (documentado truncado `0,666` de guía), $\rho_a = 20/27 \approx 0{,}74\text{ g/cm}^3$. |
| **8** | `fluidos.ts` / `HollowIronSphereBuoyancyCanvas.tsx` | ✅ Coherente | $r_i = 0{,}3(1 - 1/7{,}8)^{1/3} = 0{,}2866\text{ m} \approx 0{,}287\text{ m}$. |
| **9** | `fluidos.ts` / `SprinklerContinuityFlowCanvas.tsx` | ✅ Coherente | $v_2 = 1\cdot 2^2/(24\cdot 1^2) = 1/6 \approx 0{,}167\text{ m/s}$. |
| **10** | `fluidos.ts` / `DescendingPipeBernoulliCanvas.tsx` | ✅ Coherente | $Q = 2\times 10^{-3}\text{ m}^3/\text{s}$, $v_2 = 2{,}5\text{ m/s}$, $p_2 = 2{,}59\times 10^5\text{ Pa}$ ($g=10$) y documentado $2{,}57\times 10^5\text{ N/m}^2$ ($g=9{,}8$); simulador incluye selector $g=10 / 9{,}8$. |
| **11** | `fluidos.ts` / `AscendingNozzleBernoulliCanvas.tsx` | ✅ Coherente | $v_2 = 6{,}25\text{ m/s}$; con $1\text{ kgf/cm}^2 = 10^5\text{ Pa}$ y $g=10$: $p_2 = 1{,}01\times 10^5\text{ Pa} \approx 1\text{ kgf/cm}^2$. |
| **12** | `fluidos.ts` / `TorricelliTankJetCanvas.tsx` | ✅ Coherente | $x = 2\sqrt{h(H-h)}$ y profundidad simétrica conjugada $h' = H - h$. |
| **13** | `fluidos.ts` / `VenturiMeterFlowCanvas.tsx` | ✅ Coherente | $\Delta p = 0{,}3\text{ kgf/cm}^2 = 30\,000\text{ Pa}$ (tubería $1\text{ kgf/cm}^2$ vs estrangulación $0{,}7\text{ kgf/cm}^2$), $v_2 = 7{,}78\text{ m/s}$, $Q = 0{,}034\text{ m}^3/\text{s}$. |
| **14** | `fluidos.ts` / `MaxRangeTorricelliJetCanvas.tsx` | ✅ Coherente | $h = H/2$, $x_M = H$. |

---

## 2. Auditoría Visual, Responsividad y Compilación (`@visual-auditor-2`)

### Primera pasada y correcciones aplicadas
- **Barrido inicial (`test_all_canvases.mjs` con `AUDIT_DEBUG_PORT=9420`):**
  - `moa` (`17` rutas, `102` checks responsivos en `375 / 800 / 1400 px` Claro/Oscuro): **`flagged=0`**, **`responsiveFlagged=0`**, **`underscoreRoutes=[]`**.
  - `fluidos` (`14` rutas, `84` checks responsivos en `375 / 800 / 1400 px` Claro/Oscuro): **`flagged=1`**, **`responsiveFlagged=10`**, **`underscoreRoutes=[]`** (`fluidos-02@375px` `"Agua: 13.6 cm"` cortando la columna derecha; `fluidos-03@768/800/1400px` `guard desplazó text "h eq = 1.20 m" (79px)`; `fluidos-07@375px` solape `3 px` entre los dos tanques; `fluidos-08@375px` `guard desplazó text "R ext = 0.30 m" (58px)`).
- **Inspección visual PNG (`1400 px` Claro/Oscuro y `375 px` Claro):**
  - **MOA:** glifos faltantes para subíndices Unicode `ₑ`/`ₘ` (`lₑq`, `lₘáx`, `vₘáₓ`, `Eₘ`, `kₑq`, `Lₑq`) en `moa-04/05/07/08/10/15/16`, solape de `"L₁ = 99.29 cm"` sobre la lenteja en `moa-14`, borde justo en caja compacta de `moa-15`, `"O (pivote)"` sobre rayado y contraste/posición de `"CM"` en `moa-16`, y roce de `"Disco M (1.024 m)"` en `moa-17@375px`.
  - **Fluidos:** cajas superiores `roundRect` vacías en `isCompact` (`375 px`) por texto expulsado en `fluidos-01/03/04/05/06/07/10/11/13/14`, `"Δhₐ"` con subíndice `ₐ` roto en `fluidos-04`, `"Nivel inicial"` / `"Hg (13,6 g/cm³)"` en `fluidos-02`, `"A₁/p₁"` tocando tubo diagonal/cota en `fluidos-10`, `"D₂/p₂"` tocando cota `h = 8.0 m`/tubo en `fluidos-11`, `"H=4"` sin `"m"` en `fluidos-12`, y rótulos `p₁/p₂` sobre tubos piezómetros en `fluidos-13@375px`.
- **Correcciones aplicadas:** `@moa-author` y `@fluidos-author` corrigieron todos los hallazgos en `src/components/simulations/moa/` y `src/components/simulations/fluidos/`.

### Verificación final post-correcciones
- **Auditoría multipantalla Unidad 6 (`--unit moa`, `375 / 800 / 1400 px` Claro/Oscuro):**
  - `selfTest`: `ok: true` (`7/7` casos activos, `falseAlarm: false`).
  - `totalRoutes = 17`, `routesWithCanvas = 17`, `responsiveChecks = 102`, **`flagged = 0`**, **`responsiveFlagged = 0`**, **`underscoreRoutes = []`**.
- **Auditoría multipantalla Unidad 7 (`--unit fluidos`, `375 / 800 / 1400 px` Claro/Oscuro):**
  - `selfTest`: `ok: true` (`7/7` casos activos, `falseAlarm: false`).
  - `totalRoutes = 14`, `routesWithCanvas = 14`, `responsiveChecks = 84`, **`flagged = 0`**, **`responsiveFlagged = 0`**, **`underscoreRoutes = []`**.
- **Inspección de vistas en Edge headless CDP (puerto `9420`, `--disable-ipc-flooding-protection --disable-hang-monitor`):**
  - `#/guias/fisica-1`: `305 / 305 RESUELTOS`, `8` guías oficiales completadas (`100%`), `horizOverflow = false`, `hasPdf = false`, `hasStars = false`.
  - `#/fisica1/moa`: `17` cards (`5` por fila en `1400 px` y `1024 px`; `1` por fila en `375 px`), `horizOverflow = false`, `clippedCount = 0`, `hasPdf = false`, `hasStars = false`.
  - `#/fisica1/fluidos`: `14` cards (`5` por fila en `1400 px` y `1024 px`; `1` por fila en `375 px`), `horizOverflow = false`, `clippedCount = 0`, `hasPdf = false`, `hasStars = false`.
- **Inspección visual de capturas PNG post-corrección (`1400 px` y `375 px`, Claro/Oscuro):** cero superposiciones, cero cajas vacías y contraste legible en ambos temas.
- **Barrido completo de regresión sobre las 305 rutas (`node scripts/audit/test_all_canvases.mjs --all --no-responsive`):**
  - **`totalRoutes = 305`**, **`routesWithCanvas = 305`**, **`flagged = 0`**, **`underscoreRoutes = []`**.
- **Compilación y tipado:**
  - `npx.cmd tsc --noEmit`: `exit = 0`.
  - `npm.cmd run build`: `1979` módulos transformados en `13.66 s`, `exit = 0`, **`0` chunks `> 1000 kB`** (mayor chunk: `data-dinamica-base` con `672.11 kB` / `161.03 kB` gzip; `data-moa` `102.07 kB`, `data-fluidos` `82.19 kB`).
