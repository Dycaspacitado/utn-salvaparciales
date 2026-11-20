# Prompt de Traspaso — Tanda D: Auditoría y Reparación Integral de Dinámica del Punto (`dinamica-01` a `dinamica-79`)

> **Cómo usarlo en otra máquina:** cloná/actualizá la rama `main` (`git pull origin main`) y pegá este archivo completo en el chat del agente (o decile: *"Leé `PROMPT_TANDA_D.md`, `AGENTS.md`, `GEMINI.md` y `ESTADO_ACTUAL.md`, y ejecutá la Tanda D paso a paso"*).

---

## Prompt listo para copiar y pegar

```markdown
Vamos a ejecutar la **Tanda D (última tanda pendiente)** de auditoría y reparación integral de gráficos/simulaciones Canvas y DOM en el proyecto **UTN SalvaParciales**, cubriendo las **79 rutas de Dinámica del Punto** (`dinamica-01` a `dinamica-79`).

### 1. Lectura obligatoria antes de tocar código
Leé primero:
1. `AGENTS.md`
2. `GEMINI.md`
3. `ESTADO_ACTUAL.md` (especialmente el tramo final desde la línea 755 en adelante)

### 2. Contexto exacto ya completado y subido a `main`
- **Motor base y auditor endurecido (Tanda 1 + Tanda A):**
  - `scripts/audit/check_canvas.js`: detecta overlays DOM (`position: absolute/fixed`) sobre texto/recuadros/flechas de `<canvas>`, marcas Unicode combinantes rotas (`/[\u20D0-\u20FF\u030C]/`), colapsos de altura (`H < 240 px`), pastillas solapadas/pegadas (`<= 1 px`), `literalUnderscoreTexts`, teleports/drops de la guardia (`__guardTeleports`, `__guardDrops`) y `selfTest()` de 7 casos.
  - `scripts/audit/test_all_canvases.mjs`: soporta las **127 rutas**, filtro `--unit <optica|cinematica|dinamica>`, barrido responsivo automático (`375 / 800 / 1400 px` en Modo Claro y Oscuro), `collectDomCardIssues()` (desborde horizontal en `[data-audit-card]`, `**` sin renderizar, nombres `.pdf` visibles, glifos combinantes en DOM) y `collectStaleRouteIssues()`.
  - `src/utils/canvasLayoutGuard.ts`, `src/components/simulations/dinamica/VectorUtils.ts` (pipeline diferido en 2 pasadas con subíndices tipográficos `0.76×` y registro en `__activeVectorLabels` para `DclNomenclatureCard`) y `src/components/common/KinematicGraphPlot.tsx`.
- **Óptica Geométrica (Tanda B):** **16/16 rutas** cerradas y verificadas (`96` checks responsivos, `flagged=0, responsiveFlagged=0`).
- **Cinemática (Tandas A + C):** **32/32 rutas** cerradas y verificadas (`192` checks responsivos, `flagged=0, responsiveFlagged=0`, `0` `canvasUnderscores`).
- **Falta únicamente Tanda D:** **Dinámica del Punto — 79 rutas** (`dinamica-01` a `dinamica-79`, componentes en `src/components/simulations/dinamica/*.tsx` registrados en `src/components/simulations/registry.ts`).

### 3. Hallazgos previos ya conocidos en Dinámica (como punto de partida)
En mediciones previas ya se observaron:
- En `1280×900`: `dinamica-08`, `dinamica-09`, `dinamica-10`, `dinamica-21`, `dinamica-76` (overlays DOM cubriendo telemetría/DCL).
- En muestra responsive `375 px`: `dinamica-01` (panel lateral fijo) y `dinamica-07` (`overlay DOM cubre recuadro` + `guard desplazó text ... (154px)`).
- Referencia ya adaptada para móvil (`width < 620 px`): `src/components/simulations/dinamica/DynamicBrakingCanvas.tsx` (`dinamica-03`).

### 4. Paso 0 — Entorno y baseline automático completo de Dinámica
1. Instalá dependencias si hace falta (`npm install`) y levantá Vite en segundo plano en `http://localhost:3000/` (`npm run dev`).
2. Nota de entorno: `scripts/audit/test_all_canvases.mjs` busca Chrome/Edge en rutas de Windows por defecto; si corrés en otra plataforma (macOS/Linux), revisá `BROWSER_CANDIDATES` en ese archivo antes de correr la suite. En PowerShell de Windows no uses `&&` (usá `; if ($LASTEXITCODE -eq 0) { ... }`).
3. Ejecutá el baseline completo de Dinámica **invocando `node` directamente** (no `npm run`, para que no intercepte flags) y guardando el reporte fuera del repo:
   - Windows PowerShell:
     `node scripts/audit/test_all_canvases.mjs --unit dinamica --report "$env:TEMP\dinamica_before.json"`
   - macOS/Linux:
     `node scripts/audit/test_all_canvases.mjs --unit dinamica --report /tmp/dinamica_before.json`
4. Parseá el JSON del baseline para listar todas las rutas con hallazgos en `1280×900` y en los `474` checks responsivos (`79 × 6`: `375 / 800 / 1400 px` Claro/Oscuro), agrupando por tipo de error (overlays DOM, paneles laterales fijos en `< 620 px`, teleports de guardia, colisiones de etiquetas/vectores, desbordes DOM `[data-audit-card]`, `_` literales, contraste Claro/Oscuro, colapsos de altura).

### 5. Ejecución por sub-tandas (para no saturar contexto y mantener trazabilidad)
Dividí el trabajo en **4 sub-tandas** (o atacá primero cualquier patrón transversal común si aplica y luego cerrá cada bloque):
- **Sub-tanda D1:** `dinamica-01` a `dinamica-20`
- **Sub-tanda D2:** `dinamica-21` a `dinamica-40`
- **Sub-tanda D3:** `dinamica-41` a `dinamica-60`
- **Sub-tanda D4:** `dinamica-61` a `dinamica-79`

Antes de pasar de una sub-tanda a la siguiente:
1. Corré `node scripts/audit/test_all_canvases.mjs <rutas de la sub-tanda>` y verificá **`flagged=0, responsiveFlagged=0`** y **`0` `canvasUnderscores`**.
2. Sacá e inspeccioná capturas PNG (en `1400 px` y `375 px`, Claro y Oscuro) de las rutas modificadas o complejas (guardando scripts/PNGs temporales en `$env:TEMP` / `/tmp`, **nunca** dentro del repo).
3. Verificá compilación (`npx tsc --noEmit` y `npm run build`).
4. Avanzá con la siguiente sub-tanda (o informame el cierre de cada sub-tanda antes de seguir si te parece mejor).

### 6. Reglas técnicas y patrones de arreglo obligatorios (Reglas #0 a #7)
- **Cero overlays DOM sobre `<canvas>`:** sacar cualquier tarjeta/badge `position: absolute` fuera del lienzo, a tarjetas debajo o arriba con `data-audit-card="sim-telemetry"` o `data-audit-card="sim-status"`.
- **Layout compacto en móviles (`width < 620 px`, canvas `~280 px`):** prohibido paneles DCL/ecuaciones laterales de ancho fijo que colapsen la pista; apilar verticalmente o usar pestañas/conmutador (ver `DynamicBrakingCanvas.tsx`), y medir subtítulos con `ctx.measureText(...)`.
- **Vectores y DCL:** usar `useCanvasThemeResize` + `drawVectorArrow` de `src/components/simulations/dinamica/VectorUtils.ts` (`labelPosition: 'end'`, aceleración $\vec{a}$ separada ontológicamente de las fuerzas en carril dedicado/HUD, subíndices tipográficos reales sin `_` literal, y registro en `__activeVectorLabels`).
- **Sprites físicos vs. recuadros de texto:** si `canvasLayoutGuard` desplaza un bloque/vagón/cuerpo móvil dibujado con `fillRect`/`strokeRect`, trazalo con `ctx.beginPath(); ctx.rect(...); ctx.fill();` (y `stroke()`) para que la guardia no lo confunda con un recuadro de etiqueta.
- **Animación y controles:** detener `requestAnimationFrame` cuando esté pausado; usar `flex-wrap` en filas de botones/tabs para que nada desborde a `375 px`; garantizar altura mínima legible (`h-[480px] sm:h-[520px]` en simulaciones DCL, prohibido `aspect-[2/1]`).
- **Contraste dual (Modo Claro y Modo Oscuro):** todo texto, eje, superficie, vector, botón preset y `hover:` debe leerse claramente en ambos temas y redibujarse al cambiar tamaño o tema.
- **Fidelidad física y a la guía (`guias/`):** $g = 10\text{ m/s}^2$; $\sin 37^\circ = 0{,}6$ y $\cos 37^\circ = 0{,}8$ (nunca `Math.sin(37°)`). Cada DCL debe cumplir $\sum \vec{F} = m\vec{a}$ con la aceleración mostrada, cada cuerpo lleva solo las fuerzas que actúan sobre él, y la figura debe respetar el PDF de la guía (no inventar geometrías).
- **Notación limpia:** cero `_` literales en DOM/Canvas, cero marcas Unicode combinantes rotas, cero `**` sin renderizar y cero nombres `.pdf` visibles en pantalla.

### 7. Verificación de cierre total de la Tanda D y entrega
Cuando termines D1–D4:
1. Ejecutá `npx tsc --noEmit` y `npm run build` (deben salir con `exit=0`).
2. Ejecutá la auditoría completa de Dinámica tras tu última edición:
   `node scripts/audit/test_all_canvases.mjs --unit dinamica --report "$env:TEMP\dinamica_after.json"`
   Meta obligatoria: **`selfTest.ok: true` (7/7), `TOTAL: 79 rutas, conCanvas=79, responsiveChecks=474, flagged=0, responsiveFlagged=0`, `0` `canvasUnderscores`**.
3. Ejecutá una verificación global rápida de regresión sobre las **127 rutas** (`node scripts/audit/test_all_canvases.mjs --all --no-responsive --report "$env:TEMP\all_127_after.json"`) confirmando `flagged=0`.
4. Actualizá `ESTADO_ACTUAL.md` con el cierre verificado de la **Tanda D** (listando exactamente qué se modificó, los números medidos antes/después y las capturas PNG inspeccionadas; nunca afirmes nada no verificado).
5. Verificá que `git status` no tenga archivos temporales/basura, hacé commit descriptivo y subilo a GitHub (`git push origin main`).
```
