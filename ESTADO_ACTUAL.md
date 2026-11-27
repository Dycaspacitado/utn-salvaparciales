# Estado Actual del Proyecto y Traspaso de Contexto (Handoff)
**Proyecto:** Plataforma Universitaria UTN SalvaParciales  
**Workspace:** `C:\Users\User\Desktop\Pagina web UTN SalvaParciales`  
**Metodología:** BMAD Method (6.13) + Antigravity + React/Vite/Tailwind + KaTeX  
**Diseño de Referencia:** Figma en `IdeasFigma/` (Dual: Modo Claro + Warm Amber Dark)  
**Canon Matemático Oficial:** `guias/Resumen - Física*.pdf` (páginas 2 a 7)  
**Estado de Compilación:** `npx.cmd tsc --noEmit` y `npm.cmd run build` limpios, 0 errores (2026-11-26). Catálogo completo de Física I: **305 ejercicios resueltos en las 8 guías oficiales** (Óptica: 16 + Cinemática: 32 + Dinámica: 152 + Cinemática del Cuerpo Rígido: 12 + Dinámica del Cuerpo Rígido I: 32 + Dinámica del Cuerpo Rígido II: 30 + MOA: 17 + Fluidos: 14).

---

## 👥 Equipo BMAD Activo
* 🏗️ **Winston (System Architect):** Arquitectura modular, persistencia, stack Vite + React + Tailwind + KaTeX.
* 📋 **John (Product Manager):** Backlog, priorización de Física I (MVP) y catálogo de materias futuras.
* 🎨 **Sally (UX/UI Designer):** Sistema de diseño dual (Crisp Light / Warm Amber Dark) y visor enriquecido de ejercicios.
* 💻 **Amelia (Lead Software Engineer):** Implementación técnica, componentes de simulación 1:1, tipado estricto.
* 📊 **Mary (Business Analyst):** Auditoría matemática contra los resúmenes oficiales de UTN y control de calidad.

---

## 📐 Reglas de Oro Activas (en `GEMINI.md`)
1. **Regla #0:** Canon Matemático Estricto de Cátedra (Resúmenes UTN). Prohibidas fórmulas inventadas.
2. **Regla #1:** Sistema de Diseño Dual Obligatorio (Modo Claro + Warm Amber Dark de Figma).
3. **Regla #2:** Fidelidad Física 1:1 en Canvas/Simulaciones (sin cajas genéricas, con telemetría y controles).
4. **Regla #3:** Estructura Completa del Visor de Ejercicios (Breadcrumbs, Canvas, Pasos 01-05, Trampas de Examen, Q&A).
5. **Regla #4:** Protocolo Anti-Caídas: Registro obligatorio de avances en este archivo + builds verificados.
6. **Regla #5:** Cero Superposición en DCL y simulaciones.
7. **Regla #6 (en `AGENTS.md`):** Verificación de Simulaciones en el navegador con `scripts/audit/test_all_canvases.mjs` y `scripts/audit/check_canvas.js`. Barrido completo de las **305 rutas** (`optica-01..16`, `cinematica-01..31`, `cinematica-ferroviario`, `dinamica-01..152`, `cinematica-rigido-01..12`, `dinamica-rigido-01..62`, `moa-01..17`, `fluidos-01..14`) sin hallazgos (`flagged=0`, `0` `underscoreRoutes`), más auditoría multipantalla (`375 / 800 / 1400 px`, Claro y Oscuro) en todas las guías auditadas.

---

## 📊 Censo de Avance y Estado de los Ejercicios de Física I

### 1. Unidad 0: Óptica Geométrica (16 ejercicios oficiales) — ¡100% CERRADA Y CANÓNICA! 🏆
* **Estado:** 16 de 16 ejercicios completados y verificados con simulación física interactiva 1:1 y campos enriquecidos de cátedra.
* **Auditoría 2026-10-09:** ver [`auditorias/AUDITORIA_OPTICA.md`](auditorias/AUDITORIA_OPTICA.md). ✅ Corregidos: P9 (D = 4,536 m; la guía imprime 4,356 por errata), la trampa del P6, la nota del P13 y el LaTeX sin `$...$` (P2, P3 y P8). ✅ **Hallazgos 4–9 corregidos (2026-10-09):** los pasos, glosario y `initialData` de lentes P12–P16 usan ahora `x, x', F` con `1/x − 1/x' = 1/F` y `A = x'/x` (virtual ⇔ `x' > 0`, real ⇔ `x' < 0`; los módulos 30/40/250 cm no cambian); P4–P6 pasaron de `p, q, f` a `x, x', F`; P11 deriva `α = 180° − 90° − 65°`; se ajustaron las `referenceFormula` de P8–P11 y la redacción de P1 y P5. Las 5 simulaciones de lentes (`ThinLensMagnifierCanvas`, `DivergingLensAntCanvas`, `BesselLensPositionsCanvas`, `DoubleLensBenchCanvas`, `SlideProjectorCanvas`) rotulan con `x'` canónico sin cambiar la geometría. ⏳ Pendiente solo el hallazgo 11 (docentes, Q&A y sellos de "validado"; los consejos de P15 y P16 aún citan `x₂ = d − x'₁` y `x' = 24x` en módulo). Recálculo: `python scripts/audit/verify_optica.py` (0 errores de 59) y `npm run build` limpio.
* **Censo de Ejercicios:**
  * **Problema 1:** Cámara Oscura: Proyección Invertida de un Árbol Iluminado ($h' = 45\text{ cm}$).
  * **Problema 2:** Retro-Reflector a 90°: Demostración Analítica del Paralelismo del Rayo Emergente ($\delta = 180^\circ$).
  * **Problema 3:** Espejo Plano y Campo Visual: Longitud Mínima para Ver la Imagen Completa ($L_{\text{mín}} = 1{,}2\text{ m}$).
  * **Problema 4:** Espejo Cóncavo: Determinación del Radio de Curvatura con Flor y Pantalla ($R = 40\text{ cm}$).
  * **Problema 5:** Espejo de Afeitado/Maquillaje: Aumento y Caracterización de Imagen Virtual ($A = 3$, derecha y mayor).
  * **Problema 6:** Espejo Esférico: Identificación de Concavidad, Radio y Altura ($R = -24\text{ cm}$, convexo, $y' = 2\text{ cm}$).
  * **Problema 7:** Velocidad de la Luz en Diamante ($v = c/n = 1{,}24 \cdot 10^8\text{ m/s}$ con $n = 2{,}42$ y simulación `DiamondLightSpeedCanvas`).
  * **Problema 8:** Reflexión Total Interna y Dispersión Cromática en Dióptra Vidrio-Aire ($i_{L,\text{rojo}} = 41{,}47^\circ$, $i_{L,\text{violeta}} = 40{,}81^\circ$).
  * **Problema 9:** Refracción en Piscina: Foco Subacuático y Mancha Luminosa ($D = 4{,}536\text{ m}$; la guía imprime 4,356 por errata).
  * **Problema 10:** Moneda en Fondo de Vaso con Agua y Espejo Plano Superior ($d = 2h$, $d = 2h - p(n-1)/n$).
  * **Problema 11:** Refracción y Desviación Angular en Prisma Óptico ($n = 1{,}5$, $\alpha = 25^\circ$, $\beta = 39^\circ 20'$, $\delta = 14^\circ 20'$ y simulación `PrismRefractionCanvas`).
  * **Problema 12:** Lente Delgada Convergente y Efecto Lupa ($P = 10\text{ D}$, $A = 2$, $y' = 4\text{ cm}$, virtual y mayor).
  * **Problema 13:** Lente Divergente y Formación de Imagen Virtual de Hormiga ($P = -1\text{ D}$, $F = -100\text{ cm}$).
  * **Problema 14:** Método de Bessel: Dos Posiciones Conjugadas de Enfoque en Pantalla ($x_1 = 6\text{ cm}$, $x_2 = 12\text{ cm}$).
  * **Problema 15:** Combinación de Dos Lentes Delgadas Convergentes ($x'_1 = 30\text{ cm}$, $x'_2 = 40\text{ cm}$, $A_{\text{total}} = 6$).
  * **Problema 16:** Proyector de Diapositivas: Lente Delgada y Distancia de Proyección ($d = 250\text{ cm}$).

---

### 2. Unidad 1: Cinemática del Punto Material (31 ejercicios oficiales + 1 integrador) — ¡100% CERRADA Y CANÓNICA! 🏆
* **Estado:** 31 de 31 problemas oficiales de la guía de cátedra completados y auditados (más el ejercicio integrador ferroviario = 32 ejercicios en total). Todos disponen de simulación física 1:1, telemetría en tiempo real, scrubber continuo, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Auditoría P1–P16 (2026-10-09):** ver [`auditorias/AUDITORIA_CINEMATICA.md`](auditorias/AUDITORIA_CINEMATICA.md). Recálculo: `python scripts/audit/verify_cinematica.py` (0 discrepancias de 85). ✅ Todos los hallazgos corregidos: P8 (t_e = 26,27 s, x_e = 729,7 m) y P10 (x_e = 137,1 m) con nota sobre el redondeo de la guía; P3 con el gráfico II (Δx = −3 m; la guía imprime 3 m) y selector I/II en el canvas; tarjetas de P6, P8, P9, P10 y P15 coherentes con cada ejercicio; menores y LaTeX.
* **Auditoría P17–P31 e integrador (2026-10-09, arreglos 2026-10-15):** parte 2 del mismo informe. Todos los resultados numéricos coinciden con la guía. ✅ Corregidos todos los hallazgos: canvas de P23 y P19 con la trigonometría de la guía; integrador rotulado como adicional (sin sello de cátedra) y con x_e = 533,33 m; P18 con el enunciado idéntico a la guía (el gráfico de trayectorias quedó como complemento de c); P29 f) con v_b > v_c; punto A del P26 sobre la correa; render ("53circ") y menores. El recálculo da 0 discrepancias de 141.
* **Censo Completo de Cinemática:**
  * **Problema 1:** Movimiento rectilíneo uniforme (MRU) y concepto de velocidad media vs instantánea.
  * **Problema 2:** Análisis de trayectoria y ecuaciones horarias escalares y vectoriales.
  * **Problema 3:** Curvas paramétricas $x(t)$, $y(t)$ y vector aceleración instantánea.
  * **Problema 4:** Encuentro rectilíneo de dos automóviles en sentido opuesto.
  * **Problema 5:** Lanzamiento balístico contra muro vertical y altura de impacto.
  * **Problema 6:** Persecución policial con aceleración constante y ventaja inicial.
  * **Problema 7:** Globo aerostático en ascenso y desprendimiento de saco de lastre.
  * **Problema 8:** Cinemática vectorial tridimensional y descomposición intrínseca.
  * **Problema 9:** Automóvil y ciclista con frenado uniforme y distancia de seguridad.
  * **Problema 10:** Automóvil desacelerando frente a observador estacionario.
  * **Problema 11:** Movimiento de caminante con tramos rectilíneos combinados.
  * **Problema 12:** Gráfica velocidad-tiempo por tramos y cálculo de desplazamiento por áreas.
  * **Problema 13:** Esfera en plano inclinado con rozamiento nulo y aceleración constante.
  * **Problema 14:** Dos automóviles analizados a partir de sus curvas $v(t)$.
  * **Problema 15:** Piedra lanzada a pozo profundo y eco acústico con velocidad del sonido.
  * **Problema 16:** Cohete en ascenso con fase propulsada y caída libre balística posterior.
  * **Problema 17:** Portero de edificio y objeto soltado desde la terraza.
  * **Problema 18:** Dos piedras lanzadas verticalmente con desfase temporal.
  * **Problema 19:** Lanzamiento balístico de dos flechas: alturas máximas ($h_1 = 45\text{ m}$, $h_2 = 80\text{ m}$), ángulos complementarios ($\alpha + \beta = 90^\circ$) y demostración de alcance idéntico ($X = 240\text{ m}$). Simulación `DualArrowsComplementaryCanvas`.
  * **Problema 20:** Bombardero horizontal sobre acantilado: caída libre ($t_B = 20\text{ s}$), altura $h = 40{,}2\text{ m}$, distancia avión-blanco ($H = 2040{,}2\text{ m}$), costa ($AC = 36\text{ m}$), avance ($OC = 3636\text{ m}$). Simulación `BomberCliffTargetCanvas`.
  * **Problema 21:** El cazador y el blanco en caída libre: demostración analítica de impacto simultáneo $y_p(t) = y_B(t)$ con rifle apuntando directamente al blanco al soltarse. Simulación `HunterTargetDropCanvas`.
  * **Problema 22:** Componentes intrínsecas tangencial y normal de la aceleración: proyectil balístico ($v_0 = 100\text{ m/s}, \alpha = 60^\circ$), cálculo de $a_t$ y $a_n$ en el vértice y a los $t = 2\text{ s}$ ($a_t = -7{,}47\text{ m/s}^2, a_n = 6{,}34\text{ m/s}^2$). Simulación `IntrinsicAccelerationVectorsCanvas`.
  * **Problema 23:** Radio de curvatura de la trayectoria balística: radio en el origen ($\rho_0 = 2041\text{ m}$), radio en el vértice ($\rho_v = 255\text{ m}$) y deducción canónica $\rho = v^2/a_n$. Simulación `CurvatureRadiusTrajectoryCanvas`.
  * **Problema 24:** Movimiento circular uniforme (MCU): trayectoria circular $R = 3\text{ m}$, velocidad angular $\omega = \pi/3\text{ s}^{-1}$, período $T = 6\text{ s}$, velocidad tangencial $|\vec{v}| = \pi\text{ m/s}$, aceleración centrípeta $|\vec{a}| = \pi^2/3\text{ m/s}^2$. Simulación `CircularMotionTrajectoryCanvas`.
  * **Problema 25:** Agujas del reloj analógico: cálculo canónico de superposición de minutero y horario partiendo de las 12:00. Encuentro analítico en $t = \frac{12}{11}\text{ h} \implies 13\text{h } 05\text{m } 27\text{s}$. Simulación `ClockHandsEncounterCanvas`.
  * **Problema 26:** Transmisión por poleas y correa: poleas de radios $r_1 = 10\text{ cm}$ y $r_2 = 2\text{ cm}$, velocidad angular $f_1 = 60\text{ rpm} \implies f_2 = 300\text{ rpm}$, velocidad periférica de la correa $v_A = 62{,}8\text{ cm/s}$. Simulación `BeltPulleyTransmissionCanvas`.
  * **Problema 27:** Mecanismo de engranajes y cremallera: piñón motriz $n_1 = 50\text{ rps}, r_1 = 3\text{ cm}$, engranaje solidario $r_2 = 15\text{ cm}$ que acciona cremallera. Velocidad de avance $v = 9{,}42\text{ m/s}$, velocidad angular $\omega_2 = 62{,}8\text{ s}^{-1}$. Simulación `GearRackMechanismCanvas`.
  * **Problema 28:** Movimiento relativo Galileo: tren a $60\text{ km/h}$, pasajero caminando a $5\text{ km/h}$ y automóvil en ruta paralela a $80\text{ km/h}$. Matriz de velocidades relativas con selector dinámico de sistema de referencia inercial. Simulación `RelativeMotionTrainCarCanvas`.
  * **Problema 29:** Bote cruzando un río de ancho $a = 54\text{ m}$: velocidad del bote $v_b = 1{,}8\text{ m/s}$, corriente $v_c = 0{,}5\text{ m/s}$. Cruce perpendicular con deriva ($x_D = 15\text{ m}, t = 30\text{ s}$), rumbo de compensación $\beta = 16{,}1^\circ$ hacia la izquierda y tiempo compensado $t' = 31{,}2\text{ s}$. Simulación `BoatRiverCrossingCanvas`.
  * **Problema 30:** Avión con viento cruzado del Noroeste ($60\text{ km/h}$): viaje al Este de $780\text{ km}$ en $3\text{ horas}$. Velocidad anemométrica requerida $v_{\text{rel}} = 221{,}6\text{ km/h}$, rumbo de compensación $\theta = 11^\circ$ al Noreste. Simulación `AirplaneCrosswindCanvas`.
  * **Problema 31:** Gotas de lluvia observadas desde ventanilla de tren: lluvia vertical vista inclinada a $40^\circ$ a $50\text{ km/h}$. Rapidez de precipitación canónica $v_L = 59{,}6\text{ km/h}$, velocidad de impacto relativo $v_{\text{rel}} = 77{,}8\text{ km/h}$. Simulación `RainTrainRelativeAngleCanvas`.
  * **Problema Ferroviario Integrador:** Choque frontal en vía única entre locomotora acelerando desde el reposo y tren de pasajeros en sentido opuesto. Simulación `TrainEncounterCanvas`.

---

### 3. Unidad 2: Dinámica del Punto Material (152 ejercicios oficiales) — ¡100% CERRADA Y CANÓNICA! 🏆
* **Estado:** 152 de 152 problemas oficiales de la guía de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, excluyendo el apéndice de Fluidos) completados y verificados al 100% con simulación física interactiva 1:1, DCL desacoplado bajo la Regla #5 (Cero Superposición), pasos metodológicos 01 a 05 con KaTeX cromático, trampas de examen y consejos de cátedra.
* **Censo Total de Física I Resuelto:** 200 ejercicios (Óptica: 16 + Cinemática: 32 + Dinámica: 152 = 200).
* **Auditoría Integral P1–P152 (2026-11-25):** ver [`auditorias/AUDITORIA_DINAMICA.md`](auditorias/AUDITORIA_DINAMICA.md) y [`auditorias/DINAMICA_REFERENCIA.md`](auditorias/DINAMICA_REFERENCIA.md). Verificación matemática: `python scripts/audit/verify_dinamica.py` (`0` discrepancias en P1–P152) y `node scripts/audit_exercises.mjs` (`200` ejercicios, `0` errores de KaTeX/canon). Verificación visual multipantalla (`375 / 800 / 1400 px`, Claro/Oscuro) en todas las `152` rutas (`flagged=0`, `responsiveFlagged=0`, `underscoreRoutes=[]`). ✅ P1–P19 y P20–P79 mantienen todas las decisiones de cátedra previas, sumando los 73 ejercicios restantes (P80–P152) sobre Trabajo, Energía, Potencia, Centro de Masa y Choques.

#### Batch 1: Problemas 1 al 5 — ¡COMPLETADO, REFACTORIZADO Y AUDITADO! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 1 implementados con rigurosidad de cátedra, DCL interactivo, pasos 01 a 05, trampas de examen y verificación completa.
* **Corrección Visual Crítica y Estandarización de UX/UI en Simulaciones:**
  * **Fix de Desvío Diagonal de Rótulos (`VectorUtils.ts`):** Se corrigió el bug matemático en `drawVectorArrow` donde `labelPosition === 'above'` asignaba la coordenada `X` a `textY`. Se calibró el motor de etiquetas con alineación estricta por cuadrantes (`left`, `right`, `above`, `below`) y márgenes calculados para evitar cualquier solapamiento con vástagos de vectores.
  * **Distribución de Vectores en Cuadrantes Libres:** En los Diagramas de Cuerpo Libre, las etiquetas de $\vec{N}$ y $\vec{P}$ se ubicaron a los laterales del eje vertical en cuadrantes despejados, y la fuerza horizontal ($\vec{F}$ o $\vec{F}_{\text{op}}$) arriba del eje horizontal, eliminando totalmente las colisiones con subtítulos y tarjetas de ecuaciones.
  * **Ampliación Vertical de Canvases (450px):** Se incrementó la altura del canvas a `h-[400px] sm:h-[450px]`, proporcionando 180px+ de espacio vertical libre para el DCL y 30px de separación nítida con respecto a la tarjeta de leyes de Newton inferior.
  * **Anclaje Fijo de Telemetría (HUD Estacionario):** Los datos cinemáticos y dinámicos ($v(t), a, F_{\text{neta}}, x(t)$) residen en una tarjeta fija en la esquina superior del canvas con diseño HUD técnico.
* **Censo de Ejercicios Batch 1:**
  * **Problema 1:** Fuerza Horizontal Constante, Inercia y Comparación Masa vs Peso en la Tierra vs Luna: $m = 7200\text{ kg}$, $P_{(T)} = 7{,}2 \cdot 10^4\text{ N}$, $P_{(L)} = 1{,}2 \cdot 10^4\text{ N}$. Simulación física 1:1 `EarthMoonMassWeightCanvas` con selector de gravedad terrestre/lunar, HUD fijo y DCL espacioso.
  * **Problema 2:** Análisis Epistemológico de Gravedad 6g, Kilogramo Patrón y Caída Libre: Validación canónica de las 4 afirmaciones (a: Falsa, b: Falsa, c: Falsa, d: Verdadera). Simulación `GravityPlanetPatternKgCanvas` con modo de caída libre simultánea (demostración de $y = 6 y_T$), mesa de empuje ($a = 1g$, no $6g$) y balanza comparativa con cápsulas de contraste.
  * **Problema 3:** Frenado Dinámico Unidimensional y Distancia de Detención: Masa de $50\text{ kg}$ a $20\text{ m/s}$ frenada por fuerza contraria de $10\text{ N}$. Aceleración $a = -0{,}2\text{ m/s}^2$, tiempo de frenado $t = 100\text{ s}$ y distancia total $d = 1000\text{ m}$. Simulación `DynamicBrakingCanvas` con HUD superior izquierdo, regla métrica sin colisiones y panel DCL con tarjeta inferior de cálculo.
  * **Problema 4:** Fuerza Escalar por Tramos, Cinemática de Impulsos y Gráficos $v(t)$ y $F(t)$: Masa de $5\text{ kg}$ arrastrada con $F_1 = 0{,}05\text{ N}$ durante $10\text{ s}$, tramo inercial $F_2 = 0$ ($10\text{ s}$), y frenado opuesto $F_3 = -0{,}025\text{ N}$ hasta reposo ($t_{\text{reposo}} = 40\text{ s}$, $\Delta x_1 = 50\text{ cm}$, $d_{\text{total}} = 250\text{ cm}$). Simulación `PiecewiseForceMotionCanvas` con HUD fijo de telemetría por tramo, regla métrica y DCL desacoplado.
  * **Problema 5:** Diagramas de Cuerpo Libre (DCL), Equilibrio y Pares de Acción-Reacción: Las 4 configuraciones oficiales de la guía de cátedra (Figuras a, b, c, d). Motor base vectorial `VectorUtils.ts` y simulación `ActionReactionFBDCanvas` con discriminación interactiva entre equilibrio ($\sum \vec{F} = \vec{0}$) y 3ra Ley de Newton ($\vec{F}_{12} = -\vec{F}_{21}$), panel ampliado de 200px y cápsulas de contraste en todos los pares. Calibración geométrica completa y blindaje responsive contra solapamientos, además de panel de control de masas con botón de restablecimiento canónico por defecto (`4 kg / 8 kg`), links rápidos de reset individual (`default: 4 kg`, `default: 8 kg`), badge de estado personalizado y botón de reinicio general en la barra de figuras.

### 4. Unidad 2: Dinámica del Punto Material (Batch 2: Problemas 6 al 10) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 2 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 4, 5 y respuestas en pág. 41), simuladores 1:1, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 2:**
  * **Problema 6:** Tercera Ley de Newton, Pares de Interacción y Aceleración de Subsistemas: Hombre empujando carretilla. Demostración de no-anulación por actuar sobre cuerpos distintos y rol indispensable de la fuerza externa de rozamiento estático del suelo sobre los pies. Simulación 1:1 `ManWheelbarrowCanvas` con DCLs aislados vs combinados y toggle de rugosidad de suelo (agarre vs hielo).
  * **Problema 7:** Invarianza de Masa, Segundo Principio en Otros Planetas y Dinamómetro en Marte: Demostración de invarianza de $m$, validez universal de $\vec{F} = m\vec{a}$ y calibración de dinamómetro elástico terrestre que marca $F_e = m g_M \approx 3{,}71\text{ N} \approx 0{,}37\text{ kgf}$ en Marte. Simulación 1:1 `MarsMassDynamometerCanvas` con selector Tierra/Marte/Luna y banco inercial horizontal $F = ma$.
  * **Problema 8:** Globo Aerostático, Empuje de Arquímedes y Desprendimiento de Lastre: Descenso con $a < g$ y deducción analítica canónica del lastre desprendido $q = \frac{2Qa}{g+a}$ para ascenso con aceleración idéntica $a$. Simulación 1:1 `HotAirBalloonBallastCanvas` con vectores $\vec{E}$ y $\vec{Q}$, botón interactivo de soltar lastre e inversión dinámica de aceleración.
  * **Problema 9:** Fuerza Oblicua con Ángulo Constante, Tracción y Umbral de Despegue Horizontal: Masa de $50\text{ N}$ tirada a $37^\circ$. Para $F = 40\text{ N} \implies N = 26\text{ N } \check{j}, a = 6{,}4\text{ m/s}^2 \check{i}$. Para $F = 100\text{ N} \implies N = 0$ (despegue vertical), $\vec{a} = (16\check{i} + 2\check{j})\text{ m/s}^2$, $\theta_a \approx 7{,}13^\circ \neq 37^\circ$. Simulación 1:1 `InclinedPullTakeoffCanvas` con presets $40\text{ N}$ y $100\text{ N}$, slider dinámico y umbral crítico $F_{\text{crítico}} = 83{,}33\text{ N}$.
  * **Problema 10:** Bloque en Plano Inclinado con Fuerza Oblicua, Desaceleración y Condición de MRU: Bloque de $600\text{ N}$ en rampa a $37^\circ$ con fuerza $F = 500\text{ N}$ a $37^\circ$ respecto del plano. $a = 2/3\text{ m/s}^2$ hacia arriba, $R_N = 180\text{ N}$, y $F' = 450\text{ N}$ (la guía imprime 178 y 452) para velocidad constante de $5\text{ m/s}$. Simulación 1:1 `InclinedPlaneObliqueForceCanvas` con descomposición vectorial completa, modo multi-vista (Montaje vs DCL X'-Y') y frenado dinámico con inversión de marcha.

### 5. Unidad 2: Dinámica del Punto Material (Batch 3: Problemas 11 al 15) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 3 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 5, 6 y respuestas en pág. 41), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 3:**
  * **Problema 11:** Rampa a $30^\circ$ con Fuerza Oblicua de $300\text{ N}$ en Dos Configuraciones:
    - *Caso I (F empujando contra la rampa):* $a = 1{,}5\text{ m/s}^2$ hacia arriba, $R_N = 496{,}4\text{ N}$.
    - *Caso II (F tirando rampa abajo):* $a = 11{,}5\text{ m/s}^2$ hacia abajo, $R_N = 196{,}4\text{ N}$.
    - Simulación 1:1 `DoubleCaseInclineForceCanvas` con selector de casos, conmutador de Montaje Físico vs DCL Ejes X'-Y' y HUD no invasivo.
  * **Problema 12:** Partícula en Plano Horizontal $(x, y)$ Bajo Fuerza Vectorial $\vec{F} = (3\check{i} - 2\check{j})\text{ N}$:
    - Aceleración $\vec{a} = (6\check{i} - 4\check{j})\text{ m/s}^2$, velocidad final a $t = 10\text{ s}$: $\vec{v}(10\text{ s}) = (60\check{i} - 40\check{j})\text{ m/s}$.
    - Simulación 1:1 `VectorForce2DCanvas` con plano cartesiano 2D ortogonal, trayectoria rectilínea, scrubber 0-10s y botón de salto a $t = 10\text{ s}$.
  * **Problema 13:** Máquina de Atwood en Esquina con Masa en Mesa y Masa Colgada:
    - $m_1 = 40\text{ kg}$ horizontal, $m_2 = 10\text{ kg}$ suspendido. $a = 2\text{ m/s}^2$, Tensión $T = 80\text{ N}$ (demostración de $T < P_2$).
    - Simulación 1:1 `CornerAtwoodMachineCanvas` con animación cinemática, conmutador Montaje 1:1 vs DCL Cuerpos Aislados y telemetría de Newton.
  * **Problema 14:** Estudio Comparativo de Tres Sistemas Vinculados ($P_1 = 20\text{ N}$, $P_2 = 1\text{ N}$, $F = 1\text{ N}$):
    - *Caso a (Fuerza directa):* $a = 0{,}5\text{ m/s}^2$, $T = 1\text{ N}$.
    - *Caso b (Masa colgada):* $a = 0{,}48\text{ m/s}^2$, $T = 0{,}95\text{ N}$.
    - *Caso c (Dos masas en mesa):* $a = 0{,}48\text{ m/s}^2$, $T = 0{,}95\text{ N}$.
    - Simulación 1:1 `LinkedSystemsComparisonCanvas` con selector de casos y modo exclusivo de Carrera Comparativa 3 en 1 en pistas sincronizadas.
  * **Problema 15:** Carrito de $400\text{ g}$ Acoplado a Barra de $50\text{ g}$ Tirado con $F = 1\text{ N}$:
    - Aceleración global: $a = 2{,}22\text{ m/s}^2$. Fuerza horizontal en la junta: $F_{\text{unión}} = 0{,}89\text{ N}$.
    - Simulación 1:1 `CartBarSystemCanvas` con chasis y ruedas, selector Montaje vs DCL Desacoplado Carrito vs Barra con par de acción-reacción.

### 6. Unidad 2: Dinámica del Punto Material (Batch 4: Problemas 16 al 20) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 4 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 6, 7 y respuestas en págs. 41 y 42), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 4:**
  * **Problema 16:** Máquina de Atwood en Mesa con Velocidad Inicial Opuesta a la Tracción:
    - $m_1 = 60\text{ kg}$ en mesa horizontal lisa con $v_0 = 1\text{ m/s}$ hacia la izquierda; $m_2 = 40\text{ kg}$ colgando a la derecha.
    - $a = 4\text{ m/s}^2$ hacia la derecha, $T = 240\text{ N}$. Punto de detención e inversión en $t = 0{,}25\text{ s}$ ($\Delta x = -12{,}5\text{ cm}$).
    - Simulación 1:1 `InvertedMotionAtwoodCanvas` con botón de salto a inversión ($t = 0{,}25\text{ s}$), scrubber continuo de tiempo, telemetría y conmutador Montaje 1:1 vs DCL Cuerpos Aislados.
  * **Problema 17:** Dinamómetro Suspendido en el Techo de un Ascensor Bajo 7 Estados Cinemáticos:
    - Cuerpo de $P = 20\text{ N}$ ($m = 2\text{ kg}$): a) Reposo: $20\text{ N}$; b) MRU sube a $2\text{ m/s}$: $20\text{ N}$; c) Sube acelerado a $2\text{ m/s}^2$: $24\text{ N}$; d) Sube desacelerado a $2\text{ m/s}^2$: $16\text{ N}$; e) Baja desacelerado a $2\text{ m/s}^2$: $24\text{ N}$; f) Baja acelerado a $2\text{ m/s}^2$: $16\text{ N}$; g) Caída libre: $0\text{ N}$ (ingravidez).
    - Simulación 1:1 `ElevatorDynamometerCanvas` con dinamómetro reactivo con resorte deformable según la fuerza neta, selector de 7 estados y DCL desacoplado.
  * **Problema 18:** Dos Cuerpos Colgados en Serie de Sendos Hilos Bajo Diversas Aceleraciones:
    - $m_1 = 100\text{ g}$ de hilo 1 y $m_2 = 200\text{ g}$ de hilo 2: a) Reposo: $T_1 = 3\text{ N}, T_2 = 2\text{ N}$; b) Sube acelerado ($1\text{ m/s}^2$): $T_1 = 3{,}3\text{ N}, T_2 = 2{,}2\text{ N}$; c) Sube desacelerado ($1\text{ m/s}^2$): $T_1 = 2{,}7\text{ N}, T_2 = 1{,}8\text{ N}$; d) Caída libre: $T_1 = 0\text{ N}, T_2 = 0\text{ N}$.
    - Simulación 1:1 `SerialHangingMassesCanvas` con tensiómetros digitales en cada cuerda y selector Montaje vs DCL Desacoplado.
  * **Problema 19:** Fuerza de Contacto Entre Bloques Horizontales Adyacentes (3ra Ley de Newton):
    - $m_1 = 2\text{ kg}$, $m_2 = 3\text{ kg}$ empujados por $F = 20\text{ N}$.
    - *Caso a (Fuerza horizontal):* $a = 4\text{ m/s}^2$, $F_c = 12\text{ N}$, $N_1 = 20\text{ N}$, $N_2 = 30\text{ N}$.
    - *Caso b (Fuerza a $37^\circ$ hacia abajo):* $a = 3{,}2\text{ m/s}^2$, $F_c = 9{,}6\text{ N}$, $N_1 = 32\text{ N}$, $N_2 = 30\text{ N}$.
    - Simulación 1:1 `ContactBlocksPushCanvas` con separación explícita de bloques en modo DCL destacando el par de acción-reacción $\vec{F}_{1\to 2} = -\vec{F}_{2\to 1}$.
  * **Problema 20:** Bloque en Plano Inclinado a $37^\circ$ Vinculado a Masa Colgante:
    - $m_1 = 40\text{ kg}$ en rampa sin rozamiento, $m_2 = 10\text{ kg}$ colgando en cumbre.
    - $P_{1\parallel} = 240\text{ N} > P_2 = 100\text{ N} \implies$ Desciende por el plano a $a = 2{,}80\text{ m/s}^2$, $T = 128\text{ N}$, $R_N = 320\text{ N}$.
    - Simulación 1:1 `InclinePulleyLinkedCanvas` con animación sincronizada y DCL canónico en ejes rotados $X'-Y'$.

### 7. Unidad 2: Dinámica del Punto Material (Batch 5: Problemas 21 al 25) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 5 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 7, 8, 9 y respuestas en pág. 42), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 5:**
  * **Problema 21:** Máquina de Atwood Canónica con Comprobación de Tensión en el Techo:
    - $m_A = 4\text{ kg}, m_B = 12\text{ kg}$. Aceleración $a = 5\text{ m/s}^2$, Tensión entre masas $T = 60\text{ N}$, Tensión del techo $T' = 120\text{ N}$. Demostración rigurosa de que $T' = P_A + P_B \iff m_A = m_B$.
    - Simulación 1:1 `ClassicAtwoodMachineCanvas` con DCL desacoplado de A, B y polea ideal.
  * **Problema 22:** Máquina de Atwood con Sobrecarga Incremental y Cinemática Vinculada:
    - Dos masas base $M = 1\text{ kg}$, sobrecarga $m = 2/9\text{ kg} \approx 0{,}22\text{ kg}$ recorriendo $2\text{ m}$ en $2\text{ s}$ ($a = 1\text{ m/s}^2$, $v = 2\text{ m/s}$).
    - Simulación 1:1 `IncrementalLoadAtwoodCanvas` con regla métrica de descenso y slider continuo de carga $m$.
  * **Problema 23:** Sistema de Doble Mesa con Abismo Central y Dos Cuerdas Independientes:
    - Mesas horizontales lisas con $m_1 = 5\text{ kg}$ y $m_2 = 15\text{ kg}$ conectadas a $m_3 = 30\text{ kg}$ que desciende en el abismo ($a = 6\text{ m/s}^2$, $T_1 = 30\text{ N}$, $T_2 = 90\text{ N}$).
    - Simulación 1:1 `DoubleTableChasmSystemCanvas` con DCL triple desacoplado.
  * **Problema 24:** Polea Móvil Traccionada Hacia Arriba y Despegue Progresivo de Cargas:
    - $m_1 = 40\text{ kg}$ y $m_2 = 24\text{ kg}$ en el suelo traccionadas por polea móvil ($T = F/2$).
    - Respuestas oficiales en los 5 casos de $F$: a) $240\text{ N} \implies a_1=0, a_2=0$; b) $400\text{ N} \implies a_1=0, a_2=0$; c) $720\text{ N} \implies a_1=0, a_2=5\text{ m/s}^2$; d) $912\text{ N} \implies a_1=1{,}4\text{ m/s}^2, a_2=9\text{ m/s}^2$; e) $1200\text{ N} \implies a_1=5\text{ m/s}^2, a_2=15\text{ m/s}^2$.
    - Simulación 1:1 `MovablePulleyLiftCanvas` con tabla interactiva y telemetría de normales de contacto vs vuelo vertical.
  * **Problema 25:** Sistema de Tres Cuerpos Suspendidos en Serie y Paralelo:
    - Rama izquierda con $m_2 = 1\text{ kg}$ y $m_1 = 3\text{ kg}$ en serie; rama derecha $m_3 = 6\text{ kg}$.
    - Aceleración $a = 2\text{ m/s}^2$, Tensión en polea $T_2 = 48\text{ N}$, Tensión intermedia $T_1 = 36\text{ N}$, velocidad tras $1\text{ m}$: $v = 2\text{ m/s}$.
    - Simulación 1:1 `TripleHangingBodiesSystemCanvas` con DCL triple desacoplado.

### 8. Unidad 2: Dinámica del Punto Material (Batch 6: Problemas 26 al 30) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 6 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 9, 10, 11 y respuestas en pág. 42), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 6:**
  * **Problema 26:** Balanza de Palanca con Polea Liberada y Deducción Analítica de Variación de Peso:
    - Balanza simétrica en equilibrio inicial con masa $M$. Al liberar las masas $m_1 > m_2$, la fuerza en la polea se reduce a $2T = \frac{4m_1 m_2}{m_1 + m_2}g$.
    - Demostración de que la masa del plato derecho debe reducirse en $\Delta P = -\frac{(m_1 - m_2)^2}{m_1 + m_2}g$ para mantener el equilibrio horizontal.
    - Simulación 1:1 `LeverBalanceAtwoodCanvas` con botón interactivo de liberar traba y botón de compensación de equilibrio.
  * **Problema 27:** Carrito Vinculado a Carga Colgante con Velocidad Inicial Contraria a los 5 s:
    - $M = 600\text{ g}$, $m = 400\text{ g}$, $v_0 = 8\text{ m/s}$ hacia la izquierda ($a = 4\text{ m/s}^2$ hacia la derecha).
    - Respuestas oficiales a los 5 s: a) $v = 12\text{ m/s}$ (derecha); b) $x = 10\text{ m}$ (derecha de la posición inicial); c) Longitud total $L = 26\text{ m}$ ($8\text{ m}$ ida $+ 18\text{ m}$ vuelta) y desplazamiento neto $d = 10\text{ m}$.
    - Simulación 1:1 `CartReversalKinematicsCanvas` con botón de salto a detención ($t = 2\text{ s}$) y salto a $t = 5\text{ s}$.
  * **Problema 28:** Aparejo Potencial con Polea Móvil y Ventaja Mecánica 2:1:
    - Cuerpo pesado $M$ ($200\text{ N} = 20\text{ kg}$) en polea móvil y masa $m$ ($50\text{ N} = 5\text{ kg}$) en cuerda simple.
    - Respuestas oficiales: a) $a_M = 2{,}5\text{ m/s}^2$, $a_m = 5\text{ m/s}^2$; b) $T = 75\text{ N}$.
    - Simulación 1:1 `MovablePulleyMechanicalAdvantageCanvas` con animación sincrónica de ventaja mecánica y DCL desacoplado.
  * **Problema 29:** Ley de Hooke y Compresión Elástica Unidimensional:
    - Resorte con $k = 20\text{ N/cm}$ ($2000\text{ N/m}$) sometido a fuerza compresora $F = 100\text{ N}$.
    - Compresión canónica: $\Delta x = \frac{F}{k} = 5\text{ cm}$.
    - Simulación 1:1 `HookeSpringCompressionCanvas` con regla graduada milimetrada y sliders interactivos de $F$ y $k$.
  * **Problema 30:** Determinación Analítica de Constante Elástica Equivalente en Tres Sistemas:
    - Respuestas oficiales: a) Paralelo: $k_e = k_1 + k_2$; b) Serie: $k_e = \frac{k_1 k_2}{k_1 + k_2}$; c) Opuestos con masa central: $k_e = k_1 + k_2$.
    - Simulación 1:1 `SpringCombinationSystemsCanvas` con selector de 3 figuras, animación armónica y deducciones formales.

### 9. Unidad 2: Dinámica del Punto Material (Batch 7: Problemas 31 al 35) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 7 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 11, 12 y respuestas en pág. 42), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 7:**
  * **Problema 31:** Mesada Antivibratoria de Mármol sobre 4 Resortes en Paralelo:
    - $m = 50\text{ kg}$, 4 resortes con $L_0 = 5\text{ cm}$ y $k = 10.000\text{ N/m}$. Fuerza por resorte $F_1 = 125\text{ N}$, compresión $\Delta x = 1{,}25\text{ cm}$, espacio libre $d = 3{,}75\text{ cm}$.
    - Simulación 1:1 `MarbleTableFourSpringsCanvas` con cota métrica y DCL desacoplado.
  * **Problema 32:** Cable Horizontal con Acróbata y Descomposición Pitagórica:
    - Vano de $8\text{ m}$, acróbata de $600\text{ N}$ en el centro con descenso $h = 3\text{ m}$.
    - Triángulo 3-4-5 con tensión $T = 500\text{ N}$, alargamiento total $\Delta L = 2\text{ m} \implies$ Constante elástica $k = 250\text{ N/m}$.
    - Simulación 1:1 `AcrobatTightropeSpringCanvas` con DCL del nudo y descomposición geométrica.
  * **Problema 33:** Resorte Vertical con Masa y Fuerza Adicional Requerida:
    - Resorte con $k = 25\text{ N/m}$ sosteniendo $m = 300\text{ g}$ ($P = 3\text{ N}$).
    - Fuerza externa hacia abajo requerida para estiramiento de $20\text{ cm}$: $F = 2\text{ N}$ (donde $F_e = 5\text{ N}$).
    - Simulación 1:1 `VerticalHangingSpringMassCanvas` con comparación visual y DCL vertical.
  * **Problema 34:** Punto de Equilibrio entre Dos Resortes Opuestos Unidos:
    - Paredes a $70\text{ cm}$. Resorte 1 ($20\text{ cm}, 50\text{ N/cm}$) y Resorte 2 ($30\text{ cm}, 30\text{ N/cm}$).
    - Posición de equilibrio $x = 27{,}5\text{ cm}$ con fuerza de tracción $F_e = 375\text{ N}$.
    - Simulación 1:1 `OpposedSpringsEquilibriumCanvas` con slider interactivo y vector restaurador.
  * **Problema 35:** Elongación para Aceleración Inicial de Masa en Plano Liso:
    - $m = 12\text{ kg}$, $a = 8\text{ m/s}^2 \implies F_e = 96\text{ N}$ con $k = 480\text{ N/m}$.
    - Elongación requerida: $\Delta x = 0{,}2\text{ m} = 20\text{ cm}$.
    - Simulación 1:1 `SpringInitialAccelerationCanvas` con animación de oscilación y carril de aceleración exterior.

### 10. Unidad 2: Dinámica del Punto Material (Batch 8: Problemas 36 al 40) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 8 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 10, 11 y respuestas en págs. 42 y 43), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 8:**
  * **Problema 36:** Dos Carritos Acoplados por Resorte Bajo Fuerza Horizontal:
    - $m_A = 4\text{ kg}, m_B = 6\text{ kg}, k = 120\text{ N/m}, L_0 = 0{,}5\text{ m}, F = 50\text{ N}$.
    - Respuestas oficiales: a) $a_A = 12{,}5\text{ m/s}^2, a_B = 0$; b) Comprimido a $30\text{ cm}$ ($\Delta x = 0{,}2\text{ m}, F_e = 24\text{ N}$): $a_A = 6{,}5\text{ m/s}^2, a_B = 4\text{ m/s}^2$; c) Aceleraciones iguales: $a = 5\text{ m/s}^2, F_e = 30\text{ N} \implies L = 25\text{ cm}$.
    - Simulación 1:1 `CoupledCartsSpringCanvas` con selector de 3 estados, slider de compresión y DCL desacoplado.
  * **Problema 37:** Resorte Vertical con Masa Colgante y Regímenes de Aceleración:
    - $L_0 = 0{,}4\text{ m}, P = 12\text{ N} \implies L_{\text{eq}} = 0{,}7\text{ m}$ ($\Delta x_0 = 0{,}3\text{ m}, k = 40\text{ N/m}$).
    - Respuestas oficiales: a) $k = 40\text{ N/m}$; b) Elevado $20\text{ cm}$ y soltado: $F_e = 4\text{ N} \implies a = 20/3\text{ m/s}^2 \approx 6{,}67\text{ m/s}^2$ hacia abajo; c) Aceleración hacia arriba $g$: $F_e = 24\text{ N} \implies \Delta x = 0{,}6\text{ m}$ ($L = 1{,}0\text{ m}$).
    - Simulación 1:1 `VerticalSpringReleaseCanvas` con regla métrica vertical y DCL desacoplado.
  * **Problema 38:** Bloque Horizontal con Rozamiento Dinámico y Aceleración Requerida:
    - $m = 40\text{ kg}, f_r = 10\text{ N}, a = 1\text{ m/s}^2 \implies F = m \cdot a + f_r = 50\text{ N}$.
    - Respuesta oficial: $F = 50\text{ N}$.
    - Simulación 1:1 `HorizontalBlockFrictionCanvas` con slider continuo de $F$, presets y carril cinemático externo.
  * **Problema 39:** Imán Limpiador de Pecera Sostenido por Atracción Magnética y Rozamiento:
    - $m = 100\text{ g} \implies P = 1\text{ N}, \mu_e = 0{,}4, \mu_c = 0{,}3$.
    - Respuestas oficiales: a) Fuerza mínima para no caer: $F_m = 2{,}5\text{ N}$; b) Si $F = 1\text{ N}$: cae con $a = 7\text{ m/s}^2$ hacia abajo; c) Si $F = 5\text{ N}$: no cae ($f_e = 1\text{ N} \le f_{e,\text{máx}} = 2\text{ N}$).
    - Simulación 1:1 `AquariumMagneticCleanerCanvas` con animación de caída vs estática y DCL desacoplado.
  * **Problema 40:** Umbral de Rozamiento Estático vs Régimen Cinemático en MRU:
    - Inicia movimiento con $F = 10\text{ N} \implies f_{e,\text{máx}} = 10\text{ N}$; MRU con $F = 8\text{ N} \implies f_c = 8\text{ N}$ ($\mu_c = 0{,}20$).
    - Respuestas oficiales: a) $P = 40\text{ N}$; b) $\mu_e = 0{,}25$.
    - Simulación 1:1 `StaticKineticFrictionThresholdCanvas` con gráfico $f_r(F)$ en vivo con rampa estática y salto cinético.

### 11. Unidad 2: Dinámica del Punto Material (Batch 9: Problemas 41 al 45) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 9 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 11, 12 y respuestas en pág. 43), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 9:**
  * **Problema 41:** Tres Bloques en Dos Configuraciones con Rozamiento:
    - $m_1 = 800\text{ g}, m_2 = 200\text{ g}, m_3 = 200\text{ g}$.
    - *Figura I (MRU, $a = 0$):* $T = 2\text{ N}$, rozamiento $m_1-m_3$ es nulo ($f_{13} = 0$), $\mu_{\text{mesa}} = 0,20$.
    - *Figura II (cuerdas en serie):* $a = 2\text{ m/s}^2, T_{12} = 3{,}2\text{ N}, T_{23} = 1{,}6\text{ N}$.
    - Simulación 1:1 `ThreeBlocksLinkedComparisonCanvas` con selector Fig I vs Fig II y DCL desacoplado de los 3 cuerpos.
  * **Problema 42:** Bloque Descendente por Plano Inclinado Rugoso:
    - $m = 2\text{ kg}$, rampa a $37^\circ$, $d = 12\text{ m}$ en $t = 4\text{ s} \implies a = 1{,}5\text{ m/s}^2$.
    - Respuestas oficiales: a) $f_r = 9\text{ N}$; b) $\mu_c = 0{,}56$.
    - Simulación 1:1 `InclineDescentFrictionCanvas` con regla graduada, cronómetro integrado y DCL canónico en ejes rotados.
  * **Problema 43:** Bloque Horizontal con Tracción Oblicua Hacia Abajo:
    - $m = 4\text{ kg}$, $F = 50\text{ N}$ a $37^\circ$ hacia abajo, $d = 4{,}75\text{ m}$ en $t = 1\text{ s} \implies a = 9{,}5\text{ m/s}^2$.
    - Respuestas oficiales: a) $f_r = 2\text{ N}$; b) $\mu_c = 0{,}028$ ($N = 70\text{ N}$).
    - Simulación 1:1 `DownwardPullFrictionCanvas` con cronómetro, DCL desacoplado y carril cinemático superior.
  * **Problema 44:** Caja Empujada Hacia Abajo a $30^\circ$ con la Vertical:
    - $m = 4\text{ kg}$, ángulo $\theta_v = 30^\circ$ con la vertical hacia abajo ($F_x = 0,5 F$, $F_y = 0,866 F$).
    - Respuestas oficiales: a) $F = 44\text{ N}$ (para $a = 0,5\text{ m/s}^2$ y $f_r = 20\text{ N}$); b) $\mu_c = 0{,}256$; c) $F = 36{,}8\text{ N}$ (para velocidad constante MRU).
    - Simulación 1:1 `DownwardAnglePushCanvas` con visualización clara de ángulo vertical y selector acelerado vs MRU.
  * **Problema 45:** Bloque Lanzado Hacia Arriba en Plano Inclinado con Retorno:
    - $m = 2\text{ kg}$, rampa a $30^\circ$, $v_0 = 22\text{ m/s}$, $\mu_c = 0{,}3$.
    - Respuestas oficiales: a) $f_r = 5{,}2\text{ N}$ (hacia abajo); b) $t = 2{,}9\text{ s}$; c) $d = 31{,}8\text{ m}$; d) $t = 5{,}16\text{ s}$ (bajada); e) $v = 12{,}33\text{ m/s}$ (retorno); f) La masa $m = 5\text{ kg}$ no varía cinemática ($a$, $t$, $d$, $v$ independientes de $m$).
    - Simulación 1:1 `InclineUpwardLaunchFrictionCanvas` con animación completa de ida y vuelta, inversión de $\vec{f}_r$ en DCL y selector de masa comparativo (2 kg vs 5 kg).

### 12. Unidad 2: Dinámica del Punto Material (Batch 10: Problemas 46 al 50) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 10 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 13, 14 y respuestas en pág. 43), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 10:**
  * **Problema 46:** Bloque en Plano Inclinado con Ascenso a MRU y Descenso Libre:
    - Rampa a $37^\circ$. Con $F = 40\text{ N}$ sube a $v=\text{cte}$; con $F = 0$ baja $8\text{ m}$ en $2\text{ s}$ ($a = 4\text{ m/s}^2$).
    - Respuestas oficiales: a) $m = 5\text{ kg}$; b) $f_r = 10\text{ N}$.
    - Simulación 1:1 `InclineForceBrakingDescentCanvas` con selector de casos y DCL en ejes $X'-Y'$.
  * **Problema 47:** Plano Inclinado con Bloque en Rampa y Masa Colgante Descendiendo:
    - $m_1 = 5\text{ kg}$, $m_2 = 10\text{ kg}$ suspendido bajando $8\text{ m}$ en $2\text{ s} \implies a = 4\text{ m/s}^2$.
    - Respuestas oficiales: a) $a = 4\text{ m/s}^2$; b) $T = 60\text{ N}$; c) $f_r = 10\text{ N}$.
    - Simulación 1:1 `InclinePulleyHangingTwoBlocksCanvas` con animación sincrónica y DCL desacoplado.
  * **Problema 48:** Dos Bloques Horizontales con Rozamientos Independientes Tirados por Cuerda:
    - $m_1 = 5\text{ kg}$ ($f_{r1} = 20\text{ N}$), $m_2 = 8\text{ kg}$ ($f_{r2} = 30\text{ N}$), $a = 1\text{ m/s}^2$.
    - Respuestas oficiales: a) $F = 63\text{ N}$; b) $T = 25\text{ N}$.
    - Simulación 1:1 `TwoTableBlocksStringFrictionCanvas` con DCL desacoplado de ambos bloques.
  * **Problema 49:** Cinemática Invertida con Rozamiento y Bloqueo Estático ("No Vuelve"):
    - $m_1 = 60\text{ kg}$ ($\mu_c = 0,2, \mu_e = 0,7$), $m_2 = 40\text{ kg}$ colgado, $v_0 = 2\text{ m/s}$ hacia la izquierda.
    - Respuestas oficiales: a) $a = 5{,}2\text{ m/s}^2$; b) $T = 192\text{ N}$; c) $t = 0{,}385\text{ s}$, $h = 0{,}39\text{ m}$; d) no vuelve ($f_{e,\text{máx}} = 420\text{ N} > 400\text{ N}$).
    - Simulación 1:1 `InvertedKinematicsStaticLockCanvas` con badge de traba estática y salto a reposo.
  * **Problema 50:** Canasto con Fuerza Oblicua Ascendente y Alivio de la Normal:
    - $m = 18\text{ kg}$, $F = 100\text{ N}$ a $37^\circ$ hacia arriba ($N = 120\text{ N}$).
    - Respuestas oficiales: a) $\mu_e = 0{,}66$; b) $\mu_c = 0{,}29$ (para $a = 2{,}5\text{ m/s}^2$).
    - Simulación 1:1 `BasketPullFrictionAnglesCanvas` con slider continuo de $F$ y DCL desacoplado.

### 13. Unidad 2: Dinámica del Punto Material (Batch 11: Problemas 51 al 55) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 11 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 14, 15 y respuestas en pág. 43), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 11:**
  * **Problema 51:** Sistema de Dos Cajas en Rampa con Cuatro Variantes de Masa y Rozamiento:
    - Rampa a $37^\circ$, $m_1 = 4\text{ kg}, m_2 = 2\text{ kg}, \mu_e = 0{,}3, \mu_c = 0{,}2$.
    - Respuestas oficiales: a) Reposo ($a = 0$), $T = 20\text{ N}, f_r = 4\text{ N}$ hacia arriba; b) $m_1' = 6\text{ kg} \implies a = 0{,}8\text{ m/s}^2, T = 21{,}6\text{ N}, f_r = 9{,}6\text{ N}$; c) $m_2' = 3\text{ kg} \implies a = 0, T = 30\text{ N}, f_r = 6\text{ N}$ rampa abajo; d) Masa crítica $m' = 1{,}36\text{ kg} \implies a = 0{,}435\text{ m/s}^2, T = 32{,}14\text{ N}, f_r = 6{,}4\text{ N}$.
    - Simulación 1:1 `InclineTwoBoxesFrictionCasesCanvas` con selector de las 4 variantes y DCL desacoplado.
  * **Problema 52:** Dos Carritos Vinculados en Rampa y Mesa Lisa con Corte de Cuerda:
    - $m_1 = 6\text{ kg}$ en rampa a $37^\circ$ con $\mu_c = 0{,}5$; $m_2 = 14\text{ kg}$ en mesa horizontal lisa.
    - Respuestas oficiales: a) Reposo ($T = 0$): $f_r = 36\text{ N}, \mu_{e,\min} = 0{,}75$; b) Fuerzas aplicadas ($F_1 = 10\text{ N}, F_2 = 80\text{ N}$): $a = 0{,}5\text{ m/s}^2$; c) Corte de cuerda: $|a_2| = 5{,}71\text{ m/s}^2$ a la izquierda, $m_1$ asciende desacelerando a $|a_1| = 11{,}66\text{ m/s}^2$ y desciende a $|a_1| = 3{,}66\text{ m/s}^2$.
    - Simulación 1:1 `InclineTwoCartsStringCutCanvas` con botón interactivo de "Cortar Cuerda" y DCL desacoplado.
  * **Problema 53:** Bloques en Rampa a $37^\circ$ Bajo Dos Regímenes Distintos de Rozamiento:
    - $m_1 = 40\text{ kg}$ en rampa, $m_2 = 10\text{ kg}$ suspendido.
    - Respuestas oficiales: Régimen I ($\mu_c = 0{,}1, \mu_e = 0{,}2$): $f_r = 32\text{ N}, a = 2{,}16\text{ m/s}^2, T = 121{,}6\text{ N}$; Régimen II ($\mu_c = 0{,}5, \mu_e = 0{,}6$): reposo ($a = 0$), $f_r = 140\text{ N}, T = 100\text{ N}$.
    - Simulación 1:1 `InclineDoubleBlocksFrictionRegimesCanvas` con selector de regímenes I y II y DCL canónico en ejes rotados.
  * **Problema 54:** Bloques en Contacto Ascendiendo por Rampa Rugosa a $30^\circ$:
    - $m_A = 2\text{ kg}$ ($\mu_A = 0{,}3$) y $m_B = 3\text{ kg}$ ($\mu_B = 0{,}2$) empujados con $F = 47\text{ N}$.
    - Respuestas oficiales: a) $a = 2{,}32\text{ m/s}^2 \implies x(t) = 1{,}16\, t^2$; b) Fuerza de contacto $F_{AB} = 27\text{ N}$.
    - Simulación 1:1 `InclineContactBlocksAscentCanvas` con separación explícita de bloques y par de contacto $F_{AB} = -F_{BA}$.
  * **Problema 55:** Bloques Superpuestos con Rozamiento Interlaminar en Tres Configuraciones:
    - $m_A = 4\text{ kg}$ sobre $m_B = 8\text{ kg}$, $\mu_c = 0{,}25$ en todas las superficies, $v = \text{cte}$.
    - Respuestas oficiales: a) A sobre B sin fijar: $F = 30\text{ N}$; b) A atado a la pared: $F = 40\text{ N}$; c) A y B unidos por cuerda y polea fija: $F = 50\text{ N}$.
    - Simulación 1:1 `StackedBlocksPulleyFrictionCanvas` con selector de las 3 figuras de cátedra y DCL desacoplado.

### 14. Unidad 2: Dinámica del Punto Material (Batch 12: Problemas 56 al 60) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 12 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 16, 17 y respuestas en pág. 44), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 12:**
  * **Problema 56:** Cajas Anidadas en Rampa con Rozamiento y Frenado en Plano Horizontal:
    - Caja exterior $M = 20\text{ kg}$ con interior $m = 10\text{ kg}$. En rampa a $37^\circ$ baja a $v = 5\text{ m/s}$ cte $\implies \mu_c = \tan 37^\circ = 0{,}75$.
    - En plano horizontal: desaceleración $a = -\mu_c g = -7{,}5\text{ m/s}^2$.
    - Respuestas oficiales: a) $d = 1{,}67\text{ m}$; b) Fuerza sobre la interior: $\vec{f} = -75\text{ N }\check{i} + 100\text{ N }\check{j}$.
    - Simulación 1:1 `NestedBoxInclineDecelerationCanvas` con animación continua, salto a detención ($1{,}67\text{ m}$) y DCL desacoplado con ambas componentes ortogonales.
  * **Problema 57:** Dinámica Circular Vertical y Velocidad Mínima para no Derramar Agua:
    - Pequeño balde con agua girando en plano vertical con $R = 1\text{ m}$.
    - Condición de despegue en el cénit: $N = 0 \implies v_{\min} = \sqrt{g R} = \sqrt{10} \approx 3{,}16\text{ m/s}$.
    - Respuesta oficial: $v = 3{,}16\text{ m/s}$.
    - Simulación 1:1 `VerticalBucketWaterSpinCanvas` con animación de agua confinada vs derrame subcrítico y DCL comparativo cénit vs nadir.
  * **Problema 58:** Moneda sobre Plato de Tocadiscos y Umbral de Rozamiento Estático:
    - Tocadiscos a $33 \frac{1}{3}\text{ rpm}$ ($\omega = \frac{10\pi}{9}\text{ rad/s} \approx 3{,}491\text{ rad/s}$). Radio límite sin deslizar $r_{\max} = 9{,}2\text{ cm}$.
    - Respuesta oficial: $\mu_e = \frac{\omega^2 r_{\max}}{g} = 0{,}11$.
    - Simulación 1:1 `TurntableCoinFrictionThresholdCanvas` con disco de vinilo rotando, anillo dorado de radio crítico, animación de patinamiento exterior y DCL transversal.
  * **Problema 59:** Cilindro Deslizante sobre Varilla Vertical Giratoria con Tope:
    - Motor a $60\text{ rpm}$ ($\omega = 2\pi\text{ rad/s}$), tope en $R$. Fuerzas medidas: $T_A = 50\text{ N}$ (cénit), $T_B = 95\text{ N}$ (nadir).
    - Deducción analítica: $T_B - T_A = 2mg \implies 45 = 20m \implies m = 2{,}25\text{ kg}$; $R = \frac{72{,}5}{2{,}25 \cdot 4\pi^2} = 0{,}82\text{ m}$.
    - Respuestas oficiales: $m = 2{,}25\text{ kg}$; $R = 0{,}82\text{ m}$.
    - Simulación 1:1 `RotatingRodCylinderThresholdCanvas` con botones de salto a A y B, y DCL desacoplado comparativo.
  * **Problema 60:** Dos Masas Concéntricas Girando en Plano Horizontal Vinculadas por Hilos:
    - $m_1 = 100\text{ g}$ en $L_1 = 10\text{ cm}$ y $m_2 = 200\text{ g}$ con cota $L_2 = 60\text{ cm}$ girando a $\omega = 2\text{ s}^{-1}$.
    - Respuestas oficiales del canon de cátedra: $T_2 = 0{,}48\text{ N}, T_1 = 0{,}52\text{ N}$.
    - Simulación 1:1 `LinkedMassesHorizontalCircularCanvas` con selector de convención de cota, tensiómetros dinámicos y DCL desacoplado de ambas masas.

### 15. Unidad 2: Dinámica del Punto Material (Batch 13: Problemas 61 al 65) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 13 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 17, 18 y respuestas en pág. 44), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 13:**
  * **Problema 61:** Curva Vial con Peralte y Aceleración Centrípeta:
    - $R = 310\text{ m}, v = 25\text{ m/s} \implies \theta = 11{,}39^\circ$. Simulación 1:1 `BankedCurveHighwayCanvas`.
  * **Problema 62:** Péndulo Cónico: Rapidez Tangencial y Tensión del Hilo:
    - $L = 2\text{ m}, \alpha = 30^\circ, m = 0{,}4\text{ kg} \implies v = 2{,}4\text{ m/s}, T = 4{,}6\text{ N}$. Simulación 1:1 `ConicalPendulumMotionCanvas`.
  * **Problema 63:** Período de Revolución de Péndulo Cónico:
    - $l = 1\text{ m}, \theta = 30^\circ \implies T = 1{,}85\text{ s}$. Simulación 1:1 `ConicalPendulumPeriodCanvas`.
  * **Problema 64:** Determinación de la Masa de la Tierra con Gravitación Universal:
    - $R_T = 6400\text{ km}, g = 10\text{ m/s}^2 \implies M_T \approx 6 \cdot 10^{24}\text{ kg}$. Simulación 1:1 `EarthGravitationalMassCanvas`.
  * **Problema 65:** Satélite en Órbita Circular Terrestre a Altura $h = 600\text{ km}$:
    - $r = 7000\text{ km} \implies g_p = 8{,}1\text{ m/s}^2, v \approx 7{,}56\text{ km/s}$. Simulación 1:1 `SatelliteOrbitGravityCanvas`.

### 16. Unidad 2: Dinámica del Punto Material (Batch 14: Problemas 66 al 70) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 14 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 18, 19 y respuestas en pág. 44), simuladores 1:1 bajo la Regla #5, pasos 01 a 05, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 14:**
  * **Problema 66:** Deducción de la Tercera Ley de Kepler para Órbitas Circulares:
    - $T^2 = \frac{4\pi^2}{G M_s} R^3$. Simulación 1:1 `KeplerThirdLawOrbitCanvas`.
  * **Problema 67:** Satélite Geoestacionario Sincrónico:
    - $T = 24\text{ h} \implies r \approx 4{,}2 \cdot 10^7\text{ m}, v = 11113\text{ km/h}$. Simulación 1:1 `GeostationarySatelliteOrbitCanvas`.
  * **Problema 68:** Satélite en Órbita Baja Terrestre (LEO):
    - $h = 630\text{ km} \implies r = 7030\text{ km}, v = 7{,}5\text{ km/s}$. Simulación 1:1 `LowEarthOrbitVelocityCanvas`.
  * **Problema 69:** Punto de Gravedad Nula entre Dos Masas Aisladas:
    - $m_1 = 90\text{ kg}, m_2 = 40\text{ kg}, d = 12\text{ m} \implies x = 7{,}2\text{ m}$ de $m_1$. Simulación 1:1 `TwoBodiesZeroGravityPointCanvas`.
  * **Problema 70:** Determinación de la Masa Solar a partir de la Órbita Terrestre:
    - $r = 1{,}5 \cdot 10^8\text{ km} \implies M_s \approx 2 \cdot 10^{30}\text{ kg}$. Simulación 1:1 `SolarMassEarthOrbitCanvas`.

### 17. Unidad 2: Dinámica del Punto Material (Batch 15: Problemas 71 al 75) — ¡COMPLETADO AL 100% Y COTEJADO CON CÁTEDRA! 🚀
* **Estado:** 5 de 5 ejercicios del Batch 15 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, pág. 19 y respuestas en pág. 44), simuladores 1:1 bajo la Regla #5, pasos 01 a 05, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 15:**
  * **Problema 71:** Exoplaneta y Tercera Ley de Kepler:
    - $T = 5\text{ años} \implies d = 4{,}386 \cdot 10^8\text{ km} \approx 2{,}93\text{ UA}$. Simulación 1:1 `ExoplanetOrbitKeplerCanvas`.
  * **Problema 72:** Marco Rectangular con Cuatro Masas Gravitatorias:
    - Marco $4\text{ m} \times 5\text{ m} \implies \vec{F}_1 = (2{,}65\hat{i} + 2{,}48\hat{j})\cdot 10^{-11}\text{ N}, \vec{F}_4 = (-7{,}37\hat{i} - 15\hat{j})\cdot 10^{-11}\text{ N}$. Simulación 1:1 `FourMassesGravitationalGridCanvas`.
  * **Problema 73:** Punto de Equilibrio Gravitatorio Nulo Tierra-Luna:
    - $d = 3{,}45 \cdot 10^5\text{ km}$ desde el centro de la Tierra. Simulación 1:1 `EarthMoonLagrangeZeroGravityCanvas`.
  * **Problema 74:** Comparación Planetaria de Gravedad y Radio con Balanza de Resorte:
    - Planeta P con masa $4 M_T$ y peso cuádruple $\implies R_P = R_T$. Simulación 1:1 `PlanetaryGravityRadiusComparisonCanvas`.
  * **Problema 75:** Caída con Rozamiento Viscoso Lineal de Paracaidista:
    - $P = 700\text{ N}, v_L = 7\text{ m/s} \implies k_v = 100\text{ N s/m}$. Simulación 1:1 `ParachuteTerminalVelocityViscosityCanvas`.

### 18. Unidad 2: Dinámica del Punto Material (Batch 16: Problemas 76 al 79) — ¡GUÍA OFICIAL 100% CERRADA Y COMPLETA! 🏆
* **Estado:** 4 de 4 ejercicios del Batch 16 implementados con rigurosidad de cátedra (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 19, 20 y respuestas en pág. 44), simuladores 1:1 bajo la Regla #5 (Cero Superposición en DCL), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
* **Censo de Ejercicios Batch 16 (Cierre de Guía):**
  * **Problema 76:** Esfera Maciza en Líquido Viscoso, Velocidad Límite y Ley de Stokes:
    - $R = 5\text{ mm}, \delta_e = 7{,}2\text{ g/cm}^3, \delta_l = 0{,}7\text{ g/cm}^3, v_L = 0{,}45\text{ m/s}$.
    - Respuestas oficiales: a) $f = 3{,}33 \cdot 10^{-2}\text{ N}$; b) $k_v = 7{,}4 \cdot 10^{-2}\text{ N s/m}$; c) $\eta = 0{,}79\text{ N s/m}^2$.
    - Simulación 1:1 `StokesFallingSphereViscosityCanvas` con probeta de líquido, velocidad límite, empuje de Arquímedes y DCL vertical.
  * **Problema 77:** Teorema del Impulso y Fuerza Media en Tres Casos de Impacto:
    - Respuestas oficiales: a) Proyectil en tronco: $250\text{ N}$, en sentido contrario a $\vec{v}$; b) Rebote vertical: $4 \cdot 10^3\text{ N}$, hacia arriba; c) Rebote oblicuo en zócalo: $10\text{ N}$, hacia la izquierda.
    - Simulación 1:1 `ImpulseAverageForceCasesCanvas` con pestañas para los 3 casos, vectores $\Delta\vec{p}$ y $\vec{F}_{\text{med}}$ y cronómetro del impacto.
  * **Problema 78:** Impulso y Fuerza a partir del Gráfico Escalar $v(t)$:
    - $m = 2\text{ g}$, curva $v(t)$ por tramos simétricos.
    - Respuestas oficiales: b) $F_{[0; 0{,}4\text{ s}]} = -2 \cdot 10^{-3}\text{ N}$ ; $F_{[0; 0{,}8\text{ s}]} = 0$.
    - Simulación 1:1 `VelocityGraphImpulseForceCanvas` con gráficos simultáneos $v(t)$ y $F(t)$, cursor móvil y cálculo interactivo de $\Delta p$.
  * **Problema 79:** Fuerza Variable en el Tiempo, Impulso Vectorial e Integración 2D:
    - $\vec{F}(t) = -1(t - 2)\hat{i} + 3(1 - t^2)\hat{j}\text{ N}$, $m = 10\text{ kg}, \vec{v}(1\text{ s}) = -2\hat{i} + 3\hat{j}\text{ m/s}$.
    - Respuestas oficiales: a) $\vec{I} = -20\text{ Ns }\hat{j}$; b) $\vec{p}(3\text{ s}) = -20\hat{i} + 10\hat{j}\text{ Ns}$; c) $\vec{v}(3\text{ s}) = -2\hat{i} + 1\hat{j}\text{ m/s}$.
    - Simulación 1:1 `TimeVaryingForceImpulseCanvas` con trayectoria 2D, vector $\vec{F}(t)$ instantáneo, integrales de área sombreada y telemetría de momento lineal.

---

## 🎨 Componentes Enriquecidos del Visor y Sistema Dual de Figma Integrados (Entregas de Sally)
* **Alineación 1:1 Modo Claro con Figma (Completado):**
  * Paleta `salva.blue` en `tailwind.config.js`: Azul Académico `#0066cc`, fondos pastel `#eff6ff`, bordes `#bfdbfe`.
  * Botones de acción principal en negro puro (`#000000` / `bg-black text-white hover:bg-neutral-800`), idénticos a los mockups.
  * Pasos numerados `01, 02, ...` y badges de fórmulas en azul académico sobre fondo `#eff6ff` con borde `#bfdbfe`.
  * Preservación total del Modo B (Warm Amber & Charcoal: `#0d0f12`, `#f59e0b`, `#fbbf24`) para modo oscuro.
* `src/context/ThemeContext.tsx`: Contexto React con soporte nativo para Modo Claro (Editorial Crisp Light) y Modo Oscuro (Warm Amber & Charcoal), sincronizado con `document.documentElement.classList` y persistido en `localStorage`.
* `src/components/common/Navbar.tsx`: Barra superior institucional de SalvaParciales con badge académico, buscador con atajo `Ctrl K`, enlaces de navegación, modal de subida de guías para homologación docente, toggle Sol/Luna y avatar de usuario "Nicolás G. (UTN FRBA)".
* `src/views/HomeView.tsx`: Vista de Catálogo Principal fiel a Figma con banner de rigor universitario (FIUBA • UTN • FCEyN • ITBA), 4 tarjetas de métricas institucionales (1,420+ ejercicios, 100% demostraciones, 38 guías, 4.9/5 satisfacción), selector de ejes curriculares (Física I activa en MVP, AM1/AM2/Álgebra próximamente), catálogo oficial de guías con fórmulas destacadas y bloque de asistencia docente en línea.
* `src/views/ExerciseDetailView.tsx`: Visor de ejercicios de alta fidelidad con layout de dos columnas, breadcrumbs superiores con badges de frecuencia y dificultad, botones de descarga de PDF y compartir, sidebar scrolleable con índice de guía y progreso, consejo de cátedra, fórmula canónica de referencia, bloque de simulación 1:1, desarrollo metodológico paso a paso (01 al 05) con KaTeX cromático, recuadro de resultado final destacado, tarjetas rojas de trampas de examen y sección de discusión Q&A con soporte KaTeX.
* `src/components/exercise/CatedraAdviceCard.tsx`: Consejos de docentes de Física I UTN FRBA con diseño dual (azul pastel en light mode, dark sky en dark mode).
* `src/components/exercise/ReferenceFormulaCard.tsx`: Tarjeta con la fórmula canónica del Resumen Oficial de Cátedra, número de página y cita de cátedra (Regla de Oro #0).
* `src/components/exercise/ExamTrapsCard.tsx`: Tarjetas de advertencia de trampas frecuentes y errores conceptuales (carmesí suave en light mode `#fff1f2`, dark rose en dark mode).
* `src/components/exercise/QADiscussionSection.tsx`: Hilos interactivos de preguntas y respuestas con votos y respuestas validadas por docentes UTN, adaptativo a ambos temas.
* `src/components/common/Footer.tsx`: Pie de página académico institucional con 4 columnas (SalvaParciales, Cátedras & Facultades, Ecosistema Académico, Rigor & Legal con norma ISO 80000-2).
* **Módulo de Comunidad y Consultas Académicas (Figma Frames 1:544, 1:752, 1:960, 1:1121):**
  * `src/types/community.ts`: Tipado estricto para consultas, respuestas docentes, filtros por materia y estado, votos y enlaces a ejercicios.
  * `src/data/communityQuestions.ts`: Banco canónico de 6 consultas universitarias detalladas de cátedras UTN FRBA, FIUBA y FCEyN UBA con KaTeX, demostraciones rigurosas y respuestas docentes verificadas.
  * `src/components/community/CommunityHero.tsx`: Encabezado con breadcrumbs "INICIO / COMUNIDAD Y CONSULTAS ACADÉMICAS", badges institucionales ("8.420+ Consultas Resueltas por Docentes", "Moderado por Ayudantes UTN/FIUBA"), 4 tarjetas de métricas en tiempo real y botón CTA de creación de consultas.
  * `src/components/community/CommunityFiltersBar.tsx`: Barra de búsqueda en tiempo real por tema, teorema o problema, selector de materia desplegable y tabs de filtrado por estado ("Todas", "Docente Verificado", "Con Solución Validada", "En Debate", "Más Votadas").
  * `src/components/community/CommunityQuestionCard.tsx`: Tarjeta interactiva de consulta con sistema de votación (upvote/downvote), renderizado KaTeX con `FormattedMathText`, caja destacada de "Planteo y Desarrollo del Alumno", badge de ejercicio vinculado, hilo colapsable/expandible de respuestas docentes con badges de aceptación, demostración matemática en display KaTeX y formulario inline de respuesta.
  * `src/components/community/CommunitySidebar.tsx`: Panel lateral con materias de mayor actividad semanal, listado de ayudantes y docentes en línea ("38 ACTIVOS") con avatares institucionales y caja de "Código de Colaboración Universitaria" bajo norma ISO 80000-2.
  * `src/components/community/NewQuestionModal.tsx`: Modal interactivo para publicar consultas con selección de materia, universidad, título, enunciado, planteo del alumno, atajos para fórmulas LaTeX y renderizado en vivo (Live Preview) KaTeX.
  * `src/views/CommunityView.tsx`: Vista integral ensamblada y conectada con `App.tsx` en la ruta `#/comunidad` y accesible desde la Navbar ("Comunidad & Dudas") y el footer/home.

---

## 🚀 Hoja de Ruta de Sprints
* **Sprint 1 (Completado):** Inicialización de la aplicación base (Vite + React + TypeScript + Tailwind CSS con tema dual Claro/Oscuro) y maquetación del cascarón de SalvaParciales.
* **Sprint 2 (Completado):** Migración, tipado y enriquecimiento canónico de todos los ejercicios de `optica.ts` (16) y `cinematica.ts` (19) con fórmulas del canon UTN, trampas de examen y consejos de cátedra.
* **Sprint 3 (Completado):** Cierre al 100% de la Unidad 0 (Óptica Geométrica) con la implementación completa de los Problemas 7 y 11 y sus simuladores 1:1.
* **Sprint 3.5 (Completado):** Refactor de colores de Modo Claro para equivalencia 1:1 con Figma (Azul Académico `#0066cc`, tarjetas `#eff6ff`/`#bfdbfe` y botones de acción en negro puro), manteniendo intacto el Modo Oscuro Warm Amber.
* **Sprint 4 (Completado al 100%):** Implementación integral de todos los ejercicios de Cinemática faltantes (Problemas 21 al 31) con sus simuladores físicos 1:1 (tiro balístico con caída libre simultánea, aceleración intrínseca tangencial/normal, radio de curvatura, MCU, agujas de reloj analógico, transmisión por correas y engranajes con cremallera, y movimiento relativo de trenes, bote en río, avión con viento y lluvia en ventanilla).
* **Módulo de Selección de Materias y Catálogo Oficial Homologado (Figma Frames 1:3864 y 1:5561):**
  * `src/data/subjects.ts`: Dataset canónico con 8 materias troncales (Física I 100% resuelta y simulada, AM2, Álgebra, AM1, Física II, PyE, Química General, Mecánica del Continuo) y las 2 cursadas activas sincronizadas con SIU Guaraní (AM2 y Física I).
  * `src/components/subjects/AcademicMetaBar.tsx`: Barra superior con ruta `Inicio / Explorar Materias`, badge `Base de Datos: 1.480+ Guías Verificadas` y sello de verificación bajo norma `ISO 80000-2:2019`.
  * `src/components/subjects/SubjectsHeroHeader.tsx`: Encabezado principal con tag `PADRÓN CURRICULAR 2024 / GRADO SUPERIOR`, título homologado de Ciencias Exactas e Ingeniería, descripción interuniversitaria (Balseiro, FIUBA, UTN FRBA, FCEyN, UNLP) y widget de 3 métricas rápidas (8 Troncales, 1.240 Problemas Tipo, 99.4% Sin Erratas).
  * `src/components/subjects/ActiveCoursesSpotlight.tsx`: Sección de Cursada Activa destacada con badges de cuenta regresiva al parcial (AM2 en 18 días, Física I en 24 días), fórmulas KaTeX destacadas (Stokes/Flujo y MRUV/Snell), barras de progreso porcentual, avatares de ayudantes y botones de acción rápida con diseño dual (negro puro en light, ámbar dorado en dark).
  * `src/components/subjects/SubjectFiltersToolbar.tsx`: Barra de herramientas con buscador con atajo `⌘K` / `Ctrl K`, dropdown de ciclo curricular ("Todas las carreras", "Ciclo Básico Común / Grado", "Electrotecnia & Mecánica", "Química & Materiales"), selector de ordenamiento y pastillas de categorías por departamento con contador dinámico.
  * `src/components/subjects/SubjectCard.tsx`: Tarjetas ricas en cuadrícula de 4 columnas para desktop con códigos de cátedra, badges de resolución, chip de fórmula KaTeX, conteo de guías y ejercicios, barra de progreso y botón de ingreso directo.
  * `src/components/subjects/TransversalResourcesBanner.tsx`: Prontuarios transversales de cátedra con acceso a Formulario de Integrales (PDF), Notación LaTeX ISO y Calculadora de Jacobianos.
  * `src/views/SubjectsView.tsx`: Vista integral ensamblada con filtrado y ordenamiento reactivo, conectada en `App.tsx` en la ruta `#/materias`, navegable desde la Navbar ("Materias") y el catálogo de `HomeView.tsx`.

---

## 🚀 Hoja de Ruta de Sprints
* **Sprint 1 (Completado):** Inicialización de la aplicación base (Vite + React + TypeScript + Tailwind CSS con tema dual Claro/Oscuro) y maquetación del cascarón de SalvaParciales.
* **Sprint 2 (Completado):** Migración, tipado y enriquecimiento canónico de todos los ejercicios de `optica.ts` (16) y `cinematica.ts` (19) con fórmulas del canon UTN, trampas de examen y consejos de cátedra.
* **Sprint 3 (Completado):** Cierre al 100% de la Unidad 0 (Óptica Geométrica) con la implementación completa de los Problemas 7 y 11 y sus simuladores 1:1.
* **Sprint 3.5 (Completado):** Refactor de colores de Modo Claro para equivalencia 1:1 con Figma (Azul Académico `#0066cc`, tarjetas `#eff6ff`/`#bfdbfe` y botones de acción en negro puro), manteniendo intacto el Modo Oscuro Warm Amber.
* **Sprint 4 (Completado al 100%):** Implementación integral de todos los ejercicios de Cinemática faltantes (Problemas 21 al 31) con sus simuladores físicos 1:1.
* **Sprint 4.5 (Completado al 100%):** Desarrollo integral de la Vista de Comunidad y Consultas Académicas (`CommunityView.tsx` y `src/components/community/`) fiel a los frames Figma 1:544, 1:752, 1:960 y 1:1121.
* **Sprint 4.8 (Completado al 100%):** Desarrollo integral de la Vista de Selección de Materias de SalvaParciales (`SubjectsView.tsx` y `src/components/subjects/`) fiel a los frames Figma 1:3864 y 1:5561 con Diseño Dual estricto, sincronización SIU Guaraní y catálogo de 8 materias troncales.
* **Sprint 4.9 (Completado al 100%):** Desarrollo integral de la Vista de Selección de Guías Prácticas (`GuidesSelectionView.tsx` y `src/components/guides/`) fiel a los frames Figma 15:3560 (Modo Claro) y 9:4872 (Warm Amber Dark):
  * `src/types/guide.ts`: Definición de interfaces `GuideItem`, `SubjectGuidesData`, `GuideCategory`, `GuideStatus`, `GuideTramo`.
  * `src/data/guidesData.ts`: Dataset canónico con el programa oficial completo de Física I (8 guías: Óptica y Cinemática al 100% con 48 ejercicios resueltos, Dinámica, Trabajo/Energía, Rígido I/II, MOA, Integrador) y Análisis Matemático II (8 guías oficiales).
  * `src/components/guides/GuidesBreadcrumbBar.tsx`: Breadcrumbs `INICIO / [MATERIA] / GUÍAS PRÁCTICAS` con badges de base de datos (`1.480+ Guías Verificadas`) y sello `ISO 80000-2:2019`.
  * `src/components/guides/GuidesHeroHeader.tsx`: Hero de cátedra con código de materia, badges de validación docente, título oficial y metadatos de cuatrimestre y ayudantes.
  * `src/components/guides/GuidesProgressWidget.tsx`: Widget de progreso global con porcentaje grande (100% en Física I), badge de ejercicios resueltos, barra de progreso dual y métricas de cursada (Guías, Ejercicios, Días al parcial).
  * `src/components/guides/GuidesFilterBar.tsx`: Barra de filtros con buscador reactivo de temas/teoremas, selector de tramo (1° Parcial, 2° Parcial, Finales), ordenamiento y chips de estado (Todas, En curso, Completadas, Pendientes).
  * `src/components/guides/GuideCard.tsx`: Tarjetas ricas con etiquetas de guía, nivel de dificultad, fórmula canónica en pastilla técnica KaTeX, barra de progreso porcentual y botón interactivo de apertura de guía.
  * `src/components/guides/GuidesSupportResources.tsx`: Bloque de recursos transversales de cátedra con formulario de cátedra en PDF, notación LaTeX ISO y calculadora analítica.
  * `src/views/GuidesSelectionView.tsx`: Vista principal que ensambla todos los módulos con filtrado y ordenamiento en tiempo real, conectada a `App.tsx` en las rutas `#/guias` y `#/guias/:subjectId`.
  * Navegación cruzada integrada en `Navbar.tsx` (pestaña Guías activa), `HomeView.tsx` (botón Explorar y tarjetas de ejes curriculares) y `UnitView.tsx` (botón de retorno a Guías).
* **Sprint 4.95 (Completado al 100%):** Re-estructuración Integral del Visor de Ejercicio Resuelto (`ExerciseDetailView.tsx` y `src/components/exercise/`) fiel a los frames Figma 9:5218 (Modo Claro) y 1:7437 (Warm Amber Dark):
  * **Header & Context Bar:** Navegación con iconos `Inicio / [Materia] / [Guía] / [Ejercicio Ref]` con badges institucionales `Base de Datos: 1.480+ Guías Verificadas` y `Norma ISO 80000-2:2019`.
  * **Quality Assurance & Status Banner:** Franja de estado de cátedra con sello `Validado por Cátedra (UTN FRBA / FIUBA)` con pulso verde, badge `Frecuencia en Exámenes: 85% Alta`, badge `Dificultad` y botones de acción `Descargar PDF Certificado` y `Compartir`.
  * **Layout en 2 Columnas (Aside 280px nominales + Workspace Principal):**
    * **Aside Izquierdo (280px nominales):** "Índice de la Guía" con selector dinámico de filtros (`Todos`, `Resueltos`, `Pendientes`), barra de progreso con porcentaje de resolución, buscador interactivo rápido y lista scrolleable de ejercicios con badges de dificultad y estado activo; tarjeta de "Consejo de Cátedra" (`CatedraAdviceCard.tsx`) con advertencia docente y diseño dual; y tarjeta de "Fórmula de Referencia" (`ReferenceFormulaCard.tsx`) técnica en navy/charcoal citando el Canon #0 del Resumen Oficial UTN FRBA.
    * **Workspace Principal Derecho:** "Statement Card" con chips de variables interactivas y transcripción oficial verbatim (`InteractiveStatement.tsx` y `InitialDataCards.tsx`); "Geometry Panel / Visualizador Físico 1:1" con toolbar técnica y renderizado intacto de los 47 tipos de simulación física en Canvas; "Method Resolution" con desarrollo metodológico paso a paso (01 a 05) y la caja dorada/azul del "Resultado Final Formal y Comprobación Exitosa"; panel de "Trampas y Errores Típicos en Exámenes" (`ExamTrapsCard.tsx`) con 3 causas críticas de anulación; foro de "Consultas y Discusión de Cátedra" (`QADiscussionSection.tsx`) con caja de consulta (soporte LaTeX y adjuntar apunte) y respuestas verificadas por docentes con avatares y votos útiles; y la barra inferior de navegación de ejercicios ("← Ejercicio Anterior", contador numérico `4/32` y "Ejercicio Siguiente →").
* **Sprint 4.98 (Completado al 100%):** Re-estructuración Integral de la Home y Construcción de las Pantallas del Ecosistema Académico de Figma:
  * **Re-estructuración 1:1 de `src/views/HomeView.tsx`:** Conforme a los frames Figma 1:2273 (Modo Claro) y 1:4856 (Warm Amber Dark), calcando las 6 secciones canónicas:
    1. *Section 1: Announcement Ribbon:* "NUEVO: RESOLUCIONES COMPLETAS DE FÍSICA I (UTN FRBA) Y ANÁLISIS II (FIUBA) ACTUALIZADAS AL 1°C 2024" con pastilla ISO 80000-2 y enlace directo.
    2. *Section 2: Hero & Primary Discovery Anchor:* Título homologado, buscador multivariable con atajo `Ctrl K`, selectores de materia/cátedra/nivel, etiquetas de tendencias y 4 tarjetas de métricas institucionales (1.420+ ejercicios, 100% demostraciones, 38 guías, 4.9/5.0).
    3. *Section 3: Ejes Académicos de Ciencias Exactas (Category Bento Grid):* 4 hubs troncales (Análisis Matemático I & II, Física I Mecánica y Ondas activa 100% MVP, Álgebra Lineal, Probabilidad y Estadística) con viñetas curriculares y navegación.
    4. *Section 4: Interactive Catalog Grid with Tabs:* Pestañas interactivas (Todas, Física I, Análisis II, Más consultadas, Parciales), selector de ordenamiento, 6 tarjetas de alta densidad con recuadros matemáticos KaTeX cromáticos, tags técnicos, nivel de dificultad y paginador.
    5. *Section 5: Rigor Metodológico (4 Pilares):* Protocolo epistemológico de cátedra (01 Enunciado Limpio & Dominio, 02 Desarrollo sin Saltos, 03 Justificación de Hipótesis, 04 Límites & Unidades Físicas).
    6. *Section 6: Late-Night Study Community CTA Banner:* Banner de interacción con módulo de asistencia en vivo (Ing. Marcos V. de FIUBA/UTN) y acceso directo al foro y últimos parciales.
  * **Construcción de las 5 Pantallas del Ecosistema Académico:**
    1. `src/views/ExamsView.tsx` (Frames 16:21309 y 16:21432): Archivo de Evaluaciones Homologadas, métricas (1.284 parciales, 842 resueltos), filtros académicos por universidad/facultad/carrera/año/estado, tarjetas detalladas con fórmulas y rúbricas.
    2. `src/views/CheatsheetsView.tsx` (Frames 16:22257 y 16:22380): Biblioteca ISO 80000-2 de Fórmulas & Cheatsheets descargables en PDF A4, biblioteca por materias, fórmulas KaTeX canónicas y modal de descarga.
    3. `src/views/StudentDashboardView.tsx` (Frames 16:20833 y 16:20948): Dashboard del Estudiante ("Buen día, Nicolás. Seguimos con AM II."), contador de racha (12 días), reanudación de ejercicios ("3 de 5 pasos"), progreso de cursada y actividad reciente.
    4. `src/views/CatedraMaterialView.tsx` (Frames 16:22978 y 16:23483): Material oficial de Cátedra (Análisis II Méndez y Física I Roitman), recurso recomendado de la semana con miniatura documental, resúmenes, parciales y repositorio de aportes estudiantiles con 4 pautas de calidad.
    5. `src/views/FavoritesView.tsx` (Frames 16:21063 y 16:21186): Biblioteca Personal Sincronizada con colecciones temáticas (Parcial AM II, Final Física I, Fórmulas clave, Para revisar), filtrado reactivo y respaldo en tiempo real.
  * **Rutas & Navegación Global:** Conexión completa en `src/App.tsx` (`#/`, `#/examenes`, `#/formulas`, `#/dashboard`, `#/material-catedra`, `#/favoritos`, `#/materias`, `#/guias`, `#/comunidad`), enlaces activos en `Navbar.tsx` (con menú de usuario) y `Footer.tsx`.
  * **Compilación:** `npm run build` verificado exitosamente con **0 errores** (1688 módulos en 9.81s).
* **Sprint 4.99 (Completado al 100%):** Implementación Integral de Todos los Modales y Diálogos de Interacción Universitarios de Figma:
  1. `src/components/auth/LoginModal.tsx` (Frames Figma 1:2 y 1:135): Inicio de sesión universitario por correo institucional (.utn.edu.ar / .uba.ar) o legajo, contraseña, autenticación OAuth con Google Campus y GitHub, panel lateral sincronizado con fórmula KaTeX de Stokes, métricas académicas (78/210 resueltos, 2 respuestas docentes, 6 días racha) y navegación cruzada a registro y recuperación.
  2. `src/components/auth/RegisterModal.tsx` (Frames Figma 1:4533 y 1:7145): Matriculación digital universitaria con selección de Universidad (UTN FRBA, UTN FRC, FIUBA, Exactas UBA, ITBA, UNLP), Carrera, Padrón/Legajo, selección múltiple de materias clave del cuatrimestre, contraseña con medidor de 4 segmentos, 3 beneficios institucionales paso a paso y social proof (+18.400 estudiantes).
  3. `src/components/auth/ForgotPasswordModal.tsx` (Frames Figma 1:268 y 1:406): Recuperación en 3 etapas (Identificar cuenta, Verificar correo con temporizador de reenvío y código de 6 dígitos, Restablecer contraseña con enlace verificado y comprobación de coincidencia) y canal de soporte académico.
  4. `src/components/profile/UserProfileModal.tsx` (Frames Figma 1:6661 y 1:2038): Configuración completa del estudiante, nombre visible, avatar académico con biblioteca institucional, biografía, afiliación académica, gestión de materias cursadas activas (AM2, Física I), selector de temas visuales conectado en vivo con `ThemeContext` (Modo Claro vs Warm Amber Dark), toggles de alertas y tarjeta de rango académico (Nivel 4, 840/1000 pts).
  5. `src/components/guides/UploadGuideModal.tsx` (Frames Figma 1:1282 y 1:1479): Flujo de contribución académica en 4 pasos (Clasificación por cátedra, Archivos con drag & drop y OCR 98%, Metadatos y palabras clave, Revisión con licencias CC BY-NC-SA 4.0), widget de calidad estimada (92%), verificación de privacidad y confirmación con ID #SP-24819.
  6. `src/components/guides/PublicationReviewModal.tsx` (Frames Figma 1:1676 y 1:1857): Seguimiento de publicación con selector de estado interactivo (En revisión, Requiere corrección, Aprobado), línea de 4 etapas, observaciones del revisor docente (Ing. Adrián Méndez), formulario de respuesta al docente con adjunto de versión corregida, checklist editorial de 5 puntos y actividad reciente.
  7. `src/components/notifications/NotificationsDrawer.tsx` (Frames Figma 16:22503 y 16:22618): Drawer deslizable lateral con buscador, 4 filtros temáticos, métricas rápidas (3 no leídas, 5 respuestas, 2 correcciones, 4 materias), notificaciones interactivas para marcar como leídas y enlace a seguimiento de publicaciones.
  8. **Integración Global:** Conectado en `src/components/common/Navbar.tsx` (campana con badge de 3 no leídas, botón de subir guía y menú de usuario interactivo) y `src/App.tsx` (orquestación centralizada de estados y transiciones inter-modales).
  9. **Compilación Limpia:** `npm run build` ejecutado exitosamente con **0 errores** (1695 módulos compilados en 6.76s).
* **Sprint 5.0 (Completado al 100%):** Auditoría Matemática Integral y Blindaje de Fidelidad Física 1:1 de Física I (48 Ejercicios: 16 de Óptica Geométrica y 32 de Cinemática del Punto Material):
  1. **Auditoría de Canon de Cátedra (Regla de Oro #0):**
     * Cotejo riguroso de cada uno de los 48 ejercicios contra `Resumen - Física 16.12.12 V.4.pdf` de Ciencias Básicas UTN FRBA (páginas 2 a 7).
     * Validación de consistencia de signos:
       * Óptica: Eje $X^+$ hacia la luz incidente, $F > 0$ cóncavos/convergentes, $F < 0$ convexos/divergentes, Descartes $\frac{1}{x} + \frac{1}{x'} = \frac{1}{F}$, aumento lateral $A = -\frac{x'}{x} = \frac{y'}{y}$, potencia $P = \frac{1}{F}$.
       * Cinemática: Origen explícito $x=0$, ecuaciones horarias estándar $x(t) = x_0 + v_0 t + \frac{1}{2} a t^2$, aceleraciones intrínsecas $a_t = \frac{dv}{dt}$, $a_n = \frac{v^2}{\rho}$, radio de curvatura $\rho = \frac{v^2}{a_n}$, MCU $\omega = \frac{2\pi}{T} = 2\pi f$, transformaciones de Galileo $\vec{v}_{\text{rel}} = \vec{v}_1 - \vec{v}_2$.
     * Verificación de sintaxis KaTeX en 100% de los enunciados, fórmulas de cátedra, sustituciones numéricas, recuadros de resultado final, trampas de examen y foros Q&A: **0 errores de KaTeX detectados**.
  2. **Blindaje de Simulaciones Físicas 1:1 (Regla de Oro #2):**
     * Auditoría exhaustiva de los 47 componentes de simulación física en `src/components/simulations/`.
     * Todas las simulaciones renderizan dinámicas físicas reales punto a punto (parábolas balísticas exactas, refracciones con Snell exacta, engranajes y poleas con radios reales, agujas de reloj con velocidades angulares reales).
     * Estandarización de interactividad: 100% de las simulaciones cuentan con Scrubbers temporales/geométricos continuos, botones de Reset, y botones de Salto Clave a eventos pedagógicos ("Saltar al Encuentro", "Saltar al Impacto", "Saltar al Vértice", "Saltar al Ángulo Límite", "Saltar a Posición Canónica").
     * Telemetría en tiempo real homologada con unidades del Sistema Internacional (SI).
  3. **Compatibilidad Estricta de Tipado (`src/types/exercise.ts`):** 100% de compatibilidad garantizada con los visores enriquecidos y layouts duales de Figma.
  4. **Compilación Limpia:** `npm run build` ejecutado exitosamente con **0 errores** (1695 módulos compilados en 7.89s).
* **Sprint 5.05 (Completado):** Alineación 1:1 Estricta con Figma:
  * Eliminación total de la nube de etiquetas/filtros invasiva en `UnitView.tsx` (`media_1790958889795.png`).
  * Reemplazo del banner de comunidad en `HomeView.tsx` por el componente exacto `Background+Shadow` de Figma (Nodo `1:2862`), eliminando widgets no contemplados en el diseño (`media_1790958296499.png`).
  * Reconstrucción del Header en `Navbar.tsx` calcado de los frames `1:3051` y `1:5517` con sub-barra de filtros de cátedra y branding oficial.
* **Sprint 5.1 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 1: Problemas 1 al 5):
  * Creación del motor base de Diagramas de Cuerpo Libre (`VectorUtils.ts`).
  * 5 soluciones canónicas completas en `src/data/exercises/dinamica.ts` verificadas con las respuestas oficiales del CEIT UTN FRBA (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`).
  * 5 simuladores interactivos 1:1 (`EarthMoonMassWeightCanvas`, `GravityPlanetPatternKgCanvas`, `DynamicBrakingCanvas`, `PiecewiseForceMotionCanvas`, `ActionReactionFBDCanvas`).
  * **Optimización Visual Mayor de DCL y Coherencia Física Canónica 1:1:**
    * Eliminación total del espacio gris muerto al pie de la tarjeta de ecuaciones (`eqCardH = 126px` anclado al fondo) en problemas 1, 3 y 4.
    * Diagramas de Cuerpo Libre agrandados al 160% (vectores de 72-80px con pastillas en cuadrantes libres).
    * **Diagrama General Integral (Mockup 1:1) en `ActionReactionFBDCanvas`:** Montaje central con bloques A y B, vectores de fuerza y pastillas informativas distribuidas en cuadrantes libres sin solapamientos, panel lateral con Análisis Canónico y tarjeta de 3ra Ley.
    * **Blindaje y Coherencia Física en Figura C (Bloque Suspendido):**
      1. **Leyenda Contextual Dinámica (`drawLegendCard`):** En Fig. C se eliminaron por completo las menciones a normal del piso, normal entre bloques y Bloque B; ahora muestra exclusivamente Tensión de la cuerda ($T$), Peso ($P$) y Bloque A ($4\text{ kg}$). Idem adaptado para Fig. A, B y D.
      2. **Erradicación de Vector Invasivo:** El vector de peso $\vec{P}_A$ en Fig. C ya no nace en el centro geométrico tapando el rótulo "A" y la masa; ahora nace estrictamente en la cara inferior del bloque ($b_Y + b_H$) apuntando hacia abajo, con la pastilla $P_A = 40\text{ N}$ centrada limpiamente por debajo del vector.
      3. **Slider de Masa Condicional:** En Fig. A y Fig. C solo se presenta el slider del Bloque A ($m_A$), ocultando el slider de Bloque B inexistente.
      4. **Soporte Universal en Modo Cuerpos Aislados:** Se implementaron los DCLs aislados con ejes cartesianos y tarjetas de sumatoria para todas las figuras ('a', 'b', 'c', 'd').
  * Integración en el Visor de Ejercicios y registro en la Guía de Dinámica.
* **Sprint 5.2 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 2: Problemas 6 al 10):
  * **Problemas 6 a 10 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas:**
    1. `ManWheelbarrowCanvas.tsx` (P6): Hombre empujando carretilla, conmutador de DCL de subsistemas y selector de agarre vs hielo.
    2. `MarsMassDynamometerCanvas.tsx` (P7): Invarianza de masa, dinamómetro elástico en Marte ($0{,}38\text{ kgf}$) y comparador inercial horizontal Tierra/Marte/Luna.
    3. `HotAirBalloonBallastCanvas.tsx` (P8): Globo aerostático soltando lastre ($q = \frac{2Qa}{g+a}$) e inversión simétrica de aceleración.
    4. `InclinedPullTakeoffCanvas.tsx` (P9): Bloque horizontal con tracción a $37^\circ$, presets $40\text{ N}$ y $100\text{ N}$, slider continuo y umbral de despegue $F_{\text{crítico}} = 83{,}33\text{ N}$ donde la normal se anula ($N = 0$).
    5. `InclinedPlaneObliqueForceCanvas.tsx` (P10): Bloque en rampa a $37^\circ$ con fuerza a $37^\circ$, descomposición vectorial completa, desaceleración con inversión y preset de velocidad constante ($F' = 452\text{ N}$).
  * **Optimización Visual de Canvases, Regla #5 y Modo Multi-Vista (Cero Superposición):**
    - Canonizada la **Regla de Oro #5 (Protocolo de Cero Superposición en DCL)** en `GEMINI.md` y `AGENTS.md`.
    - Contenedores ampliados de `aspect-[2/1]` a `h-[480px] sm:h-[520px]` en los 5 componentes para brindar holgura vertical completa.
    - `VectorUtils.ts`: incorporado soporte de `labelOffset`, `customPos` y proyección outward en `labelPosition: 'end'`.
    - Separación ontológica estricta en P10: el vector aceleración $\vec{a}$ se desacopló del bloque hacia un carril cinemático paralelo propio con badge de MRU para $a=0$.
    - Rótulos de $\vec{R}_N$ y $\vec{F}$ anclados en los extremos exteriores (`end`) sin ningún contacto con el cuerpo.
    - **Selector Multi-Vista en P10:** Conmutador interactivo entre `Montaje Físico 1:1` y `DCL Canónico Ejes X'-Y'` con ejes ortogonales rotados a 37°, descomposición trigonométrica y balance de Newton.
  * **Conexión en Visor:** Conectados los 5 tipos en `src/views/ExerciseDetailView.tsx`.
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1712 módulos compilados).
* **Sprint 5.3 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 3: Problemas 11 al 15):
  * **Problemas 11 a 15 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `DoubleCaseInclineForceCanvas.tsx` (P11): Rampa a 30° con fuerza oblicua a 30° en dos configuraciones ($a = 1{,}5\text{ m/s}^2, R_N = 496{,}4\text{ N}$ vs $a = 11{,}5\text{ m/s}^2, R_N = 196{,}4\text{ N}$), conmutador Montaje vs DCL X'-Y'.
    2. `VectorForce2DCanvas.tsx` (P12): Plano horizontal cartesiano 2D con $\vec{F} = 3\hat{i} - 2\hat{j}\text{ N}$, $\vec{v}(10\text{ s}) = 60\hat{i} - 40\hat{j}\text{ m/s}$, trayectoria y descomposición vectorial.
    3. `CornerAtwoodMachineCanvas.tsx` (P13): Máquina de Atwood en esquina ($m_1 = 40\text{ kg}, m_2 = 10\text{ kg}, a = 2\text{ m/s}^2, T = 80\text{ N}$) y DCL de cuerpos aislados desacoplados.
    4. `LinkedSystemsComparisonCanvas.tsx` (P14): Tres sistemas vinculados ($P_1 = 20\text{ N}, P_2 = 1\text{ N}, F = 1\text{ N}$) con demostración de inercia ($a = 0{,}5\text{ m/s}^2$ vs $0{,}47\text{ m/s}^2$) y modo de Carrera Comparativa 3 en 1 simultánea.
    5. `CartBarSystemCanvas.tsx` (P15): Carrito de 400 g con barra de 50 g ($a = 2{,}22\text{ m/s}^2, F_{\text{unión}} = 0{,}89\text{ N}$) y par de acción-reacción desacoplado.
  * **Conexión en Visor:** Conectados los 5 tipos en `src/views/ExerciseDetailView.tsx`.
* **Sprint 5.4 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 4: Problemas 16 al 20):
  * **Problemas 16 a 20 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `InvertedMotionAtwoodCanvas.tsx` (P16): Mesa horizontal lisa con $m_1 = 60\text{ kg}$ con velocidad contraria $v_0 = 1\text{ m/s}$ hacia la izquierda, $m_2 = 40\text{ kg}$ colgando, $a = 4\text{ m/s}^2$ hacia la derecha, $T = 240\text{ N}$ e inversión en $t = 0{,}25\text{ s}$.
    2. `ElevatorDynamometerCanvas.tsx` (P17): Masa $P = 20\text{ N}$ en dinamómetro de ascensor bajo 7 estados de movimiento con resorte deformable en tiempo real ($20\text{ N}$, $24\text{ N}$, $16\text{ N}$, $0\text{ N}$).
    3. `SerialHangingMassesCanvas.tsx` (P18): Dos masas colgadas en serie ($m_1 = 100\text{ g}$, $m_2 = 200\text{ g}$) de sendos hilos bajo 4 regímenes de aceleración con tensiómetros digitales ($T_1$ y $T_2$).
    4. `ContactBlocksPushCanvas.tsx` (P19): Bloques en contacto ($m_1 = 2\text{ kg}, m_2 = 3\text{ kg}, F = 20\text{ N}$) horizontal ($F_c = 12\text{ N}$) y a $37^\circ$ ($F_c = 9{,}6\text{ N}$) con DCL desacoplado de 3ra Ley.
    5. `InclinePulleyLinkedCanvas.tsx` (P20): Plano inclinado a $37^\circ$ con $m_1 = 40\text{ kg}$ y masa colgante $m_2 = 10\text{ kg}$ ($a = 2{,}80\text{ m/s}^2, T = 128\text{ N}, R_N = 320\text{ N}$) y DCL en ejes rotados.
  * **Conexión en Visor:** Conectados los 5 tipos en `src/views/ExerciseDetailView.tsx`.
* **Sprint 5.5 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 5: Problemas 21 al 25):
  * **Problemas 21 a 25 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `ClassicAtwoodMachineCanvas.tsx` (P21): Atwood canónica ($m_A = 4\text{ kg}, m_B = 12\text{ kg}$, $a = 5\text{ m/s}^2$, $T = 60\text{ N}$, $T' = 120\text{ N}$) y demostración de equilibrio.
    2. `IncrementalLoadAtwoodCanvas.tsx` (P22): Sobrecarga incremental $m = 0{,}22\text{ kg}$ con regla métrica de $2\text{ m}$ en $2\text{ s}$ y velocidad de impacto $v = 2\text{ m/s}$.
    3. `DoubleTableChasmSystemCanvas.tsx` (P23): Mesas laterales ($m_1 = 5\text{ kg}, m_2 = 15\text{ kg}$) con carga central en abismo ($m_3 = 30\text{ kg}$, $a = 6\text{ m/s}^2, T_1 = 30\text{ N}, T_2 = 90\text{ N}$).
    4. `MovablePulleyLiftCanvas.tsx` (P24): Polea móvil ascendente con cargas $m_1 = 40\text{ kg}$ y $m_2 = 24\text{ kg}$ y selector de los 5 casos de despegue vertical.
    5. `TripleHangingBodiesSystemCanvas.tsx` (P25): Tres masas suspendidas ($m_1 = 3\text{ kg}, m_2 = 1\text{ kg}, m_3 = 6\text{ kg}$, $a = 2\text{ m/s}^2, T_2 = 48\text{ N}, T_1 = 36\text{ N}$).
  * **Conexión en Visor:** Conectados los 5 tipos en `src/views/ExerciseDetailView.tsx`.
* **Sprint 5.6 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 6: Problemas 26 al 30):
  * **Problemas 26 a 30 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `LeverBalanceAtwoodCanvas.tsx` (P26): Balanza de palanca simétrica con Atwood suspendida, botón de liberar traba y compensación de desequilibrio $\Delta P = -\frac{(m_1-m_2)^2}{m_1+m_2}g$.
    2. `CartReversalKinematicsCanvas.tsx` (P27): Carrito con velocidad inicial opuesta ($v_0 = -8\text{ m/s}$, $a = 4\text{ m/s}^2$), detención en $t = 2\text{ s}$, evaluación a $t = 5\text{ s}$ ($v = 12\text{ m/s}, x = 10\text{ m}$) y distancia total $L = 26\text{ m}$.
    3. `MovablePulleyMechanicalAdvantageCanvas.tsx` (P28): Aparejo con polea móvil y ventaja 2:1 ($a_M = 2{,}5\text{ m/s}^2, a_m = 5\text{ m/s}^2, T = 75\text{ N}$).
    4. `HookeSpringCompressionCanvas.tsx` (P29): Resorte horizontal con compresión elástica $\Delta x = 5\text{ cm}$ bajo $F = 100\text{ N}$ ($k = 20\text{ N/cm}$) con regla graduada y sliders de fuerza y constante.
    5. `SpringCombinationSystemsCanvas.tsx` (P30): Asociaciones canónicas de resortes (paralelo $k_e = k_1 + k_2$, serie $k_e = \frac{k_1 k_2}{k_1 + k_2}$, opuestos $k_e = k_1 + k_2$) con oscilación armónica suave.
  * **Conexión en Visor:** Conectados los 5 tipos en `src/views/ExerciseDetailView.tsx`.
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1727 módulos compilados).
* **Sprint 5.7 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 7: Problemas 31 al 35):
  * **Problemas 31 a 35 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `MarbleTableFourSpringsCanvas.tsx` (P31): Mesa de mármol sobre 4 resortes ($k = 10.000\text{ N/m}$, $d = 3{,}75\text{ cm}$).
    2. `AcrobatTightropeSpringCanvas.tsx` (P32): Cable con acróbata ($h = 3\text{ m}, T = 500\text{ N}, k = 250\text{ N/m}$).
    3. `VerticalHangingSpringMassCanvas.tsx` (P33): Resorte vertical con masa y fuerza adicional ($F = 2\text{ N}$).
    4. `OpposedSpringsEquilibriumCanvas.tsx` (P34): Resortes opuestos ($x = 27{,}5\text{ cm}, F_e = 375\text{ N}$).
    5. `SpringInitialAccelerationCanvas.tsx` (P35): Elongación para aceleración inicial ($\Delta x = 20\text{ cm}$).
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1732 módulos compilados).
* **Sprint 5.8 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 8: Problemas 36 al 40):
  * **Problemas 36 a 40 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `CoupledCartsSpringCanvas.tsx` (P36): Dos carritos con resorte ($a_A = 12{,}5\text{ m/s}^2, a_B = 0$; $a_A = 6{,}5\text{ m/s}^2, a_B = 4\text{ m/s}^2$; $L = 25\text{ cm}$).
    2. `VerticalSpringReleaseCanvas.tsx` (P37): Resorte vertical liberado ($L = 0{,}7\text{ m}$; $a = 20/3\text{ m/s}^2$; $\Delta x = 0{,}6\text{ m}$).
    3. `HorizontalBlockFrictionCanvas.tsx` (P38): Bloque horizontal con rozamiento dinámico ($F = 50\text{ N}$).
    4. `AquariumMagneticCleanerCanvas.tsx` (P39): Imán limpiador en pecera ($F_m = 2{,}5\text{ N}$; $a = 7\text{ m/s}^2$; $F = 5\text{ N}$ no cae).
    5. `StaticKineticFrictionThresholdCanvas.tsx` (P40): Umbral estático vs régimen cinético en MRU ($P = 40\text{ N}$, $\mu_e = 0{,}25$, $\mu_c = 0{,}20$).
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1737 módulos compilados).
* **Sprint 5.9 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 9: Problemas 41 al 45):
  * **Problemas 41 a 45 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `ThreeBlocksLinkedComparisonCanvas.tsx` (P41): Tres bloques en dos configuraciones ($T = 2\text{ N}$ en Fig I; $a = 2\text{ m/s}^2, T_{12} = 3{,}2\text{ N}, T_{23} = 1{,}6\text{ N}$ en Fig II).
    2. `InclineDescentFrictionCanvas.tsx` (P42): Descenso en rampa rugosa ($f_r = 9\text{ N}, \mu_c = 0{,}56$).
    3. `DownwardPullFrictionCanvas.tsx` (P43): Tracción oblicua hacia abajo a $37^\circ$ ($f_r = 2\text{ N}, \mu_c = 0{,}028$).
    4. `DownwardAnglePushCanvas.tsx` (P44): Empuje a $30^\circ$ con la vertical ($F = 44\text{ N}$ para $a = 0{,}5\text{ m/s}^2$; $F = 36{,}8\text{ N}$ para MRU).
    5. `InclineUpwardLaunchFrictionCanvas.tsx` (P45): Lanzamiento hacia arriba con retorno ($f_r = 5{,}2\text{ N}$, $t = 2{,}9\text{ s}$ subida, $t = 5{,}16\text{ s}$ bajada, $v = 12{,}33\text{ m/s}$).
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1742 módulos compilados).
* **Sprint 5.10 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 10: Problemas 46 al 50):
  * **Problemas 46 a 50 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim, pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `InclineForceBrakingDescentCanvas.tsx` (P46): Ascenso a $v=\text{cte}$ con $F=40\text{ N}$ y descenso libre ($m = 5\text{ kg}, f_r = 10\text{ N}$).
    2. `InclinePulleyHangingTwoBlocksCanvas.tsx` (P47): Rampa a $37^\circ$ con bloque y masa colgante ($a = 4\text{ m/s}^2, T = 60\text{ N}, f_r = 10\text{ N}$).
    3. `TwoTableBlocksStringFrictionCanvas.tsx` (P48): Dos bloques con fricción tirados en mesa ($F = 63\text{ N}, T = 25\text{ N}$).
    4. `InvertedKinematicsStaticLockCanvas.tsx` (P49): Cinemática invertida con trampa de bloqueo estático ("no vuelve", $f_{e,\text{máx}} = 420\text{ N} > 400\text{ N}$).
    5. `BasketPullFrictionAnglesCanvas.tsx` (P50): Canasto con tiro oblicuo hacia arriba ($N = 120\text{ N}, \mu_e = 0{,}66, \mu_c = 0{,}29$).
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1747 módulos compilados).
* **Sprint 5.11 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 11: Problemas 51 al 55):
  * **Problemas 51 a 55 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 14, 15 y respuestas canónicas en pág. 41), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `InclineTwoBoxesFrictionCasesCanvas.tsx` (P51): Dos cajas en rampa a $37^\circ$ con 4 casos oficiales e identificación de masa crítica ($m' = 1{,}36\text{ kg}, a = 0{,}435\text{ m/s}^2$).
    2. `InclineTwoCartsStringCutCanvas.tsx` (P52): Carritos vinculados en rampa y plano liso con corte interactivo de cuerda ($|a_2| = 5{,}71\text{ m/s}^2$, ascenso frenado $|a_1| = 11{,}66\text{ m/s}^2$ y descenso $|a_1| = 3{,}66\text{ m/s}^2$).
    3. `InclineDoubleBlocksFrictionRegimesCanvas.tsx` (P53): Bloques vinculados bajo dos regímenes de rozamiento (Régimen I: $a = 2{,}16\text{ m/s}^2, T = 121{,}6\text{ N}, f_r = 32\text{ N}$; Régimen II: $a = 0, T = 100\text{ N}, f_r = 140\text{ N}$).
    4. `InclineContactBlocksAscentCanvas.tsx` (P54): Bloques adyacentes en rampa a $30^\circ$ empujados por $F = 47\text{ N}$ con par acción-reacción ($x(t) = 1{,}16\, t^2, F_{AB} = 27\text{ N}$).
    5. `StackedBlocksPulleyFrictionCanvas.tsx` (P55): Bloques superpuestos a velocidad constante bajo 3 configuraciones de vínculo ($F = 30\text{ N}, F = 40\text{ N}, F = 50\text{ N}$).
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1752 módulos compilados, vite build limpio).
* **Sprint 5.13 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 13: Problemas 61 al 65):
  * **Problemas 61 a 65 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 16, 17 y respuestas canónicas en págs. 42 y 43), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `BankedCurveHighwayCanvas.tsx` (P61): Peralte de autopista en curva circular de radio $R = 310\text{ m}$ a $v = 25\text{ m/s}$ ($\theta = 11{,}39^\circ$) con DCL y modo físico.
    2. `ConicalPendulumMotionCanvas.tsx` (P62): Péndulo cónico de $L = 2\text{ m}$ a $\alpha = 30^\circ$ ($v = 2{,}4\text{ m/s}, T = 4{,}6\text{ N}$) con cono de giro 3D proyectado.
    3. `ConicalPendulumPeriodCanvas.tsx` (P63): Período del péndulo cónico ($l = 1\text{ m}, \theta = 30^\circ \implies T = 1{,}85\text{ s}$).
    4. `EarthGravitationalMassCanvas.tsx` (P64): Determinación de la masa terrestre con ley de gravitación y $R_T = 6400\text{ km}$ ($M_T \approx 6 \cdot 10^{24}\text{ kg}$).
    5. `SatelliteOrbitGravityCanvas.tsx` (P65): Satélite a $h = 600\text{ km}$ con aceleración gravitatoria $g_p = 8{,}1\text{ m/s}^2$ y velocidad orbital $v \approx 7{,}56\text{ km/s}$.
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1757 módulos compilados, vite build limpio en 9.95s).
* **Sprint 5.14 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 14: Problemas 66 al 70):
  * **Problemas 66 a 70 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 17, 18 y respuestas canónicas en pág. 42), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `KeplerThirdLawOrbitCanvas.tsx` (P66): Deducción interactiva de la Tercera Ley de Kepler ($T^2 = \frac{4\pi^2}{G M_s} R^3$) con control de radio $R$ (1 a 3,5 UA) y DCL radial inercial.
    2. `GeostationarySatelliteOrbitCanvas.tsx` (P67): Satélite sincrónico terrestre ($T = 24\text{ h}$, $r \approx 4{,}2 \cdot 10^7\text{ m}$, $v = 11113\text{ km/h}$) con enlace a estación terrena y comparación contra órbita LEO asincrónica.
    3. `LowEarthOrbitVelocityCanvas.tsx` (P68): Satélite LEO a $h = 630\text{ km}$ ($r = 7030\text{ km}$, $v = 7{,}5\text{ km/s}$) con slider continuo de altitud.
    4. `TwoBodiesZeroGravityPointCanvas.tsx` (P69): Dos masas ($90\text{ kg}$ y $40\text{ kg}$ a $12\text{ m}$) con punto de equilibrio gravitatorio nulo en $d = 7{,}2\text{ m}$ de la masa mayor y sonda interactiva.
    5. `SolarMassEarthOrbitCanvas.tsx` (P70): Determinación de la masa del Sol ($M_s \approx 2 \cdot 10^{30}\text{ kg}$) a partir del radio orbital terrestre ($r = 1{,}5 \cdot 10^8\text{ km}$).
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1762 módulos compilados, vite build limpio en 13.94s).
* **Sprint 5.15 (Completado al 100%):** Unidad 2: Dinámica del Punto Material (Batch 15: Problemas 71 al 75):
  * **Problemas 71 a 75 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, pág. 18 y respuestas canónicas en pág. 42), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **5 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `ExoplanetOrbitKeplerCanvas.tsx` (P71): Exoplaneta con $T = 5\text{ años}$ ($d = 4{,}386 \cdot 10^8\text{ km} = 2{,}93\text{ UA}$) y comparador orbital respecto de la Tierra.
    2. `FourMassesGravitationalGridCanvas.tsx` (P72): Marco rectangular $5\text{ m} \times 4\text{ m}$ con 4 masas puntuales, cálculo vectorial sobre $m_1$ ($\vec{F}_1 = (2{,}65\hat{i} + 2{,}48\hat{j})\cdot 10^{-11}\text{ N}$) y sobre $m_4$ ($\vec{F}_4 = (-7{,}37\hat{i} - 15\hat{j})\cdot 10^{-11}\text{ N}$).
    3. `EarthMoonLagrangeZeroGravityCanvas.tsx` (P73): Punto de campo gravitatorio nulo en línea Tierra-Luna a $d = 3{,}45 \cdot 10^5\text{ km}$ de la Tierra y demostración de unicidad.
    4. `PlanetaryGravityRadiusComparisonCanvas.tsx` (P74): Planeta P con masa $4 M_T$ y peso cuadruplicado, demostración analítica de $R_P = R_T$.
    5. `ParachuteTerminalVelocityViscosityCanvas.tsx` (P75): Caída con resistencia viscosa lineal, paracaidista a velocidad límite $v_L = 7\text{ m/s}$ y constante viscosa $k_v = 100\text{ N s/m}$.
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1767 módulos compilados, vite build limpio en 10.31s).
* **Sprint 5.16 (Completado al 100% — ¡CIERRE DEFINITIVO DE LA GUÍA OFICIAL!):** Unidad 2: Dinámica del Punto Material (Batch 16: Problemas 76 al 79 — ¡100% de la Guía Oficial de Dinámica de Física I UTN FRBA Cerrada!):
  * **Problemas 76 a 79 Canónicos:** Implementación completa en `src/data/exercises/dinamica.ts` con enunciados oficiales verbatim (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, págs. 19, 20 y respuestas en pág. 44), pasos 01 a 05 con KaTeX cromático, trampas de examen y foros Q&A.
  * **4 Simuladores 1:1 en Canvas bajo la Regla #5:**
    1. `StokesFallingSphereViscosityCanvas.tsx` (P76): Esfera en líquido viscoso, velocidad límite y Ley de Stokes ($f_v = 3{,}33 \cdot 10^{-2}\text{ N}, k_v = 7{,}4 \cdot 10^{-2}\text{ N s/m}, \eta = 0{,}79\text{ N s/m}^2$).
    2. `ImpulseAverageForceCasesCanvas.tsx` (P77): Teorema del Impulso en 3 casos de colisión: proyectil en tronco ($-250\hat{i}\text{ N}$), rebote vertical ($+4000\hat{j}\text{ N}$) y rebote oblicuo en zócalo ($-10\hat{i}\text{ N}$).
    3. `VelocityGraphImpulseForceCanvas.tsx` (P78): Impulso a partir de gráfica escalar $v(t)$ simétrica ($F_{\text{med}} = -2 \cdot 10^{-3}\text{ N}$ en $[0; 0{,}4\text{ s}]$ y $F_{\text{med}} = 0$ en $[0; 0{,}8\text{ s}]$).
    4. `TimeVaryingForceImpulseCanvas.tsx` (P79): Fuerza variable en el tiempo $\vec{F}(t)$, integración 2D e impulso vectorial ($\vec{I} = -20\hat{j}\text{ Ns}, \vec{p} = -20\hat{i} + 10\hat{j}\text{ Ns}, \vec{v}(3\text{ s}) = -2\hat{i} + 1\hat{j}\text{ m/s}$).
  * **Compilación Limpia:** `npm run build` verificado exitosamente con **0 errores** (1771 módulos compilados, bundle de producción limpio en 9.77s).
* **Estado Final de Guía 02 (Dinámica del Punto Material):** **79 de 79 ejercicios completados al 100%**.
* **Estado Consolidado Física I (MVP):**
  - Unidad 0 (Óptica Geométrica): 16 de 16 ejercicios (100% Completa).
  - Unidad 1 (Cinemática del Punto Material): 32 de 32 ejercicios (31 oficiales + 1 integrador) (100% Completa).
  - Unidad 2 (Dinámica del Punto Material): 79 de 79 ejercicios oficiales (100% Completa).
  - **TOTAL RESUELTO EN LA PLATAFORMA:** **127 ejercicios universitarios de excelencia con simulación física 1:1, DCL desacoplado y sistema dual Figma.**

---

## ⚡ Optimización de Carga — Code Splitting (2026-10-09)
* **Control de versiones:** repositorio git inicializado (`main`), con `.gitignore` que excluye `node_modules/`, `dist/`, `.figma_cache.json`, `*.bin`, `*.zip`, `scratch/` y `temp_pdf_inspect/`.
* **Registro de simulaciones:** `src/components/simulations/registry.ts` mapea cada `SimulationConfig['type']` a su canvas con `React.lazy`. El mapeo es exhaustivo y tipado: si se agrega un tipo nuevo sin registrarlo, o se lo asocia al canvas equivocado, `tsc` falla.
  * **Para agregar una simulación nueva:** sumar su config a la unión `SimulationConfig` y agregar una línea `'tipo': load(() => import('./Archivo'), 'NombreExportado')` en el registro. Ya **no** se edita `ExerciseDetailView.tsx`.
* **Vistas diferidas:** `App.tsx` carga con `lazy` todas las vistas excepto `HomeView`, y monta `SearchModal` recién al abrirlo. Los datos de ejercicios (chunk de ~956 kB) se descargan sólo al entrar a una unidad, a un ejercicio o al buscador.
* **Resultado:** bundle inicial 2.614 kB (530 kB gzip) → 207 kB (35 kB gzip). Cada canvas es un chunk propio de 5–40 kB.
* **Verificación:** los 96 tipos de simulación usados por ejercicios se recorrieron en el navegador y todos renderizaron sin errores de consola. `kinematics-trajectory` (`TrajectoryCanvas`) está registrado pero ningún ejercicio lo usa.
* **Próximo paso posible:** separar los datos por unidad (carga asíncrona) para que entrar a Óptica no descargue Dinámica.

---

## 📚 Guías en el repositorio (2026-11-04)
* **Ubicación:** `guias/` contiene los 3 resúmenes de cátedra y las guías de las Unidades 0 a 6 (copiadas de `Pagina web fisica UTN\Guias sin resolver\`).
* **No incluidas:** `Guía fluidos.pdf` y `Problemas-adicionales-optica.pdf`, porque ninguna unidad de Física I ni ningún archivo del proyecto las usa.
* **Importante:** las guías no van en una carpeta `public/`, para que no se publiquen con la página.

---

## 🎨 Integración y Conexión de Figma MCP
* **Servidor Configurado:** `figma-developer-mcp` (v0.13.2) instalado globalmente y registrado en `~/.gemini/config/mcp_config.json`.
* **Token Autenticado:** Personal Access Token verificado contra la API de Figma para el usuario `Dylan` (`dygonzalez@frba.utn.edu.ar`).
* **Herramientas Disponibles:**
  * `get_figma_data`: Extracción estructural de nodos, layouts, paddings, tipografías y colores.
  * `download_figma_images`: Descarga directa de SVGs y PNGs vectoriales.
  * Script directo de soporte: `node scripts/figma-fetch.js <URL-o-FileKey> [nodeId]`.

---

## 🔧 Auditoría Integral Visual, Tema Dual y Fidelidad UTN FRBA (2026-11-16)
* **Canon matemático y consistencia de guías (`|g| = 10 m/s²`, `sen 37° = 0,6`, `cos 37° = 0,8`):**
  * Unificado `canonDoc: 'Resumen - Física 16.12.12 V.4.pdf'`, citas de páginas, saltos de línea `\n` reales, `letter` en secciones, envoltorios LaTeX y `mentionInStatement` en `src/data/exercises/dinamica.ts` (P06–P79).
  * Ajustadas simulaciones P42, P43, P56, P64, P65 y P76 al canon `g = 10 m/s²` (conservando aclaración explícita donde la guía impresa usó `g = 9,8 m/s²`), más P15/P16 de Óptica.
  * Normalización matemática y cierre automático de tooltip al cambiar de ejercicio en `InteractiveStatement.tsx`, junto con `FormattedMathText.tsx` y `StepCard.tsx`.
* **Sistema Reactivo Dual (Modo Claro/Oscuro), Redimensionado y Motor Anti-Colisiones:**
  * Sincronización DOM inmediata en `ThemeContext.tsx` (`applyThemeToDom` + `useLayoutEffect`), `useCanvasThemeResize.ts` (`MutationObserver` + transición suave de `200ms` al cambiar de tema), `canvasTheme.ts` (`__isDark` en `ctx`) y `ActionReactionFBDCanvas.tsx` (`isDark` y `resizeTick` en el array de dependencias).
  * Motor universal anti-colisiones en tiempo de render en `VectorUtils.ts` (`__placedBoxes` / `__placedSegments`, envoltura de `ctx.fillText` para detección/desfase y evaluación de candidatos alternativos en `drawVectorArrow` usando `__isDark` sin depender de clases DOM desfasadas).
  * Corrección puntual del Problema 36 (`CoupledCartsSpringCanvas.tsx`): `CARRIL` centrado y vectores `a_A`/`a_B` por debajo, fuerzas `F_e` escalonadas en compresión (`b`/`c`), y títulos DCL elevados sobre `N_A`/`N_B`; más ajustes de separación en 12 simulaciones hermanas de Dinámica.
  * Ampliación de altura de lienzos en **77 archivos** de Dinámica (`h-[540px] sm:h-[600px] lg:h-[640px]`), **34 archivos** de Óptica/Cinemática (`h-[440px] sm:h-[500px]`) y `KinematicGraphPlot.tsx` (`h-72 sm:h-80`), desacople de **38 tarjetas flotantes `showHud`** por debajo del lienzo con paleta dual Claro/Oscuro, y limpieza de `bg-[#050811]` / `bg-[#050914]` / `bg-[#090e1d]` en `HorizontalThrowBuildingCanvas.tsx` y `SlideProjectorCanvas.tsx`.
  * Removidos caracteres combinados U+20D7 (`a⃗`, `v⃗`, `r⃗`) en etiquetas Canvas para evitar el glifo faltante `▯`.
* **Pruebas Estáticas y de Física Verificadas (tras los últimos cambios):**
  * `scripts/audit/scan_escapes.py` (`optica.ts`, `cinematica.ts`, `dinamica.ts`): `exit=0`.
  * `scripts/audit/verify_optica.py`: `ERRORES: 0 de 59` (`exit=0`).
  * `scripts/audit/verify_cinematica.py`: `ERRORES: 0 de 141` (`exit=0`).
  * `scripts/audit/verify_dinamica.py` (P1–P79 texto y simulaciones): `0 discrepancias de 332 (0 en el texto, 0 en simulaciones)` (`exit=0`).
  * `npx tsc --noEmit`: `exit=0`.
  * `npm run build` (`tsc && vite build`): `exit=0` (**1781 módulos transformados**, compilado en 11.18 s).
* **Verificación Completa en Navegador (2026-11-17, Chrome Headless + CDP sobre `http://localhost:3000/`):**
  * UI global: `NotificationsDrawer.tsx` contenido sin desborde en 375 px (`scrollWidth <= 375`), `InteractiveStatement.tsx` cierra su tooltip al navegar.
  * **Guardia Universal y Motor Vectorial:**
    * `src/utils/canvasLayoutGuard.ts` (conectado desde `src/hooks/useCanvasThemeResize.ts`): guardia global para las 126 simulaciones que evita desbordes de bordes de lienzo, recortes de texto sobre bordes de recuadros, solapamientos entre tarjetas/paneles y colisiones entre rótulos.
    * `src/components/simulations/dinamica/VectorUtils.ts`: escalonamiento axial prioritario en `labelPosition: 'end'` con línea guía punteada (`> 22 px`), penalización frente a `rects` y `boxes`, y delegación limpia de texto a `canvasLayoutGuard`.
  * **Correcciones específicas y capturas inspeccionadas:**
    * Problema 31 (`dinamica-31` / `MarbleTableFourSpringsCanvas.tsx`): `Montaje 1:1` con cota `d` fuera de la línea verde, `Δx` alineada sin corte y subtítulos responsivos `k₁`–`k₄`; `DCL Mesada y Resortes` con escalonamiento alternado (`labelOffset` 14 y 42), sentidos físicos de 3.ª Ley en `RESORTE i` (`N_base` arriba, `F_mesada` abajo) y apilado vertical limpio en 375 px. Verificado con `check_canvas.js` = `0` hallazgos en `1280×900` y en `375 / 800 / 1400 px` (Modo Claro y Oscuro), e inspeccionado en capturas (`p31_montaje_light_desktop.png`, `p31_dcl_light_desktop.png`, `p31_dcl_dark_desktop.png`, `p31_dcl_light_375.png`).
    * Problema 36 (`dinamica-36` / `CoupledCartsSpringCanvas.tsx`): escala móvil en `Montaje 1:1`, vectores `F_e` inferiores sin cruzar texto `"Carrito A/B"`, cota `L` elevada. Verificado con `check_canvas.js` = `0` hallazgos en `1280×900` (todos los modos/incisos, incluido DCL Aislado) y en `375 / 800 / 1400 px` (Modo Claro y Oscuro), e inspeccionado en capturas de Montaje Caso C Claro y Oscuro (`p36_montaje_c_light.png`, `p36_dcl_c_dark.png`).
    * Otros ajustes puntuales verificados en el barrido: `DiamondLightSpeedCanvas.tsx` (`optica-07`), `PiecewiseForceMotionCanvas.tsx` (`dinamica-04`), `VerticalBucketWaterSpinCanvas.tsx` (`dinamica-57`), `RotatingRodCylinderThresholdCanvas.tsx` (`dinamica-59`), `StoneWellAcousticCanvas.tsx` (`cinematica-12`), `RainTrainRelativeAngleCanvas.tsx` (`cinematica-31`).
  * **Barrido automático completo de las 126 rutas (`scripts/audit/check_canvas.js` canónico + CDP en `1280×900` Modo Claro):**
    * `selfTest()`: `ok: true` (`missing: []`, `falseAlarm: false`).
    * Cobertura: **126 de 126 rutas con canvas activo** (79 Dinámica + 16 Óptica + 31 Cinemática), recorriendo todos los botones de vista/DCL/inciso/fig/caso en cada ejercicio: **`flagged: 0`**, **`responsiveFlagged: 0`** (para P31 y P36 en `375 / 800 / 1400 px` Claro/Oscuro).
    * Problema 55 (`dinamica-55` / `StackedBlocksPulleyFrictionCanvas.tsx`): rótulos `Bloque A/B`, `f_AB = 0`, `P_B = 80 N`, `N'_AB = 40 N`, `f_mesa`, `f_AB` y `T` reubicados con escala responsiva en `Ver DCL Desacoplado` para evitar cruces con flechas y líneas guía; `VectorUtils.ts` penaliza líneas guía que cruzan pastillas/recuadros y `canvasLayoutGuard.ts` verifica `__placedSegmentsCss` al ubicar textos posteriores. `scripts/audit/check_canvas.js` amplía `selfTest()` y analiza `flecha atraviesa texto` / `flecha atraviesa recuadro`, y `scripts/audit/test_all_canvases.mjs` (`npm run test:canvas`) corrige el filtrado de botones `"Ver DCL..."`. Verificado en `dinamica-55` (`Fig. a/b/c` × `Montaje / Ver DCL` en `375 / 800 / 1400 px` Claro/Oscuro): `flagged=0, responsiveFlagged=0`.
    * Barrido completo con detección de flechas y botones `Ver DCL...` (`task-4742`, timeouts por ruta de `15 s` implementados en `test_all_canvases.mjs`, `Timeouts: []`): **83/126 rutas limpias** (incluidas **16/16 Óptica**, **31/31 Cinemática**, `dinamica-31` y `dinamica-55`) y **43 rutas de Dinámica marcadas** (categorías en el barrido: `flecha_texto: 144`, `flecha_recuadro: 81`, `other: 2`, más `dinamica-36@375px` `DCL Aislado`).
    * Problema 74 (`dinamica-74` / `PlanetaryGravityRadiusComparisonCanvas.tsx`): únicos 2 hallazgos `other` del barrido más el cruce de vector dinamómetro sobre `"PLANETA P"` corregidos desplazando títulos planetarios al hemisferio inferior, ajustando vectores y fijando el HUD centrado inferior en ambas vistas (`planets` y `dcl`). Re-verificado con `npm run test:canvas -- dinamica-31 dinamica-55 dinamica-74`: `selfTest` (`ok: true`), `TOTAL: 3 rutas, conCanvas=3, flagged=0, responsiveFlagged=0`, `exit=0`.
    * Glosario / Nomenclatura DCL (`src/components/exercise/DclNomenclatureCard.tsx` + `src/views/ExerciseDetailView.tsx`): nuevo módulo desplegable debajo de la simulación con explicación de subíndices simples (`P_A`, `N_A`, `N_mesa`), dobles (`F_AB`, `N_AB`, `f_AB`) y pares de 3.ª Ley (`N'_AB`, `F_BA`), lectura dinámica de `canvas.__activeVectorLabels` tras clics de vista/figura y símbolos del ejercicio.
  * **Motor Vectorial en 2 Pasadas y Cero Colisiones en las 126 Rutas (2026-11-18):**
    * Contenedor de simulación acotado (`data-sim-container="true"` en `ExerciseDetailView.tsx`) y filtro ampliado en `scripts/audit/test_all_canvases.mjs` (`Iniciar|Simular|...|Volver`) para evitar desmontajes `0x0` y clics accidentales fuera del simulador.
    * `src/utils/canvasLayoutGuard.ts`: `roundRect` también evita recuadros pequeños (`w <= 220 && h <= 36`) sobre segmentos en `__placedSegmentsCss` y `fillText` registra en `__placedTextsCss` la caja final medida con el escalado de fuente aplicado.
    * `src/components/simulations/dinamica/VectorUtils.ts`: reescritura de `drawVectorArrow` en pipeline diferido (`queueMicrotask`) de 2 pasadas en píxeles CSS:
      1. *Pasada 1:* recorte/desplazamiento de vástagos con Liang-Barsky evitando todos los textos y recuadros pequeños (`w <= 220 && h <= 36`) del fotograma antes de dibujarlos (`minLen` acotado a `<= len` para vectores cortos).
      2. *Pasada 2:* ubicación y dibujado de pastillas (incluyendo 2 líneas con `subLabel` y guías punteadas `> 22 px` con 0 intersecciones) sobre el mapa completo de textos, recuadros y la totalidad de vástagos ya trazados.
    * Ajustes geométricos y responsivos puntuales: `MarsMassDynamometerCanvas.tsx` (`dinamica-07`, pesa patrón `1 kg` colgada debajo del cilindro con longitud mínima legible del vector `P`, sigla `P_L` en Luna vía `symbolSub` y `topBeamY = showHud ? 76 : 45` para despejar el HUD en `800 px`) y `CoupledCartsSpringCanvas.tsx` (`dinamica-36`, `blockW >= 46` y rótulo compacto `'A'/'B'` en `< 420 px`).
    * Mejoras en `DclNomenclatureCard.tsx` y cobertura `--responsive`: agregadas entradas `N_pA`, `N_pB`, `T_cA`, soporte para subíndices con flecha (`→`/`->`, p. ej. `N_B→A`, `N_piso→B`, `F_H→C`) y pesos planetarios locales (`P_T, P_M, P_L, P_P`); además `scripts/audit/test_all_canvases.mjs` soporta `--responsive` y `npm_config_responsive` para auditar en `375 / 800 / 1400 px` Claro/Oscuro cualquier ruta de cualquier unidad.
    * **Notación Matemática de Subíndices en KaTeX y Canvas:**
      * `src/components/common/FormattedMathText.tsx` (`tokenSubscriptToKatex` + `AUTO_MATH_REGEX`): auto-formatea variables con subíndice fuera de `$...$` (`P_A`, `N_AB`, `N'_AB`, `f_mesa`, `N_B→A`, `μ_e`, `Δt`, etc.) en pasos, explicaciones, notas didácticas, consejos de cátedra y trampas de examen (conectado también en títulos de `src/components/exercise/ExamTrapsCard.tsx`).
      * `src/components/exercise/DclNomenclatureCard.tsx`: encabezados, insignias (`labelToKatex`), títulos, significados y tarjetas de reglas renderizados en KaTeX limpio.
      * `src/components/simulations/dinamica/VectorUtils.ts`: `splitSubscriptRuns` + `measureAndLayoutRuns` dibujan subíndices tipográficos reales (`0.76×`, desplazados `+2.2 px` hacia abajo sin guion bajo y separados `1.2 px` entre corridas dentro de `pillH` ampliado) evitando colisiones entre fragmentos.
    * **Blindaje DOM de Tarjetas, Trampas y Comentarios en el Visor:**
      * `src/components/exercise/ExamTrapsCard.tsx`: grilla dinámica (`1–2` columnas cuando hay `< 3` trampas, hasta `3` cuando hay `>= 3`), insignia `mistakeType` apilada sobre el título y título completo sin `line-clamp-1`, corrigiendo el solapamiento y truncamiento detectado en `dinamica-58`.
      * `src/components/exercise/StepCard.tsx`: cabecera `flex-wrap` y caja `resultKatex` con `max-w-full overflow-x-auto` (`shrink-0` en icono) para evitar desbordes horizontales en `375 px` (detectados en `dinamica-05` y `dinamica-07`).
      * `src/components/exercise/QADiscussionSection.tsx`, `src/components/exercise/ReferenceFormulaCard.tsx`, `src/components/exercise/InitialDataCards.tsx` y `src/components/exercise/DclNomenclatureCard.tsx`: cabeceras `flex-wrap`, rótulos sin `truncate` rígido y atributos `data-audit-card` auditables.
      * `scripts/audit/test_all_canvases.mjs`: incorpora `collectDomCardIssues()` dentro de `collectIssues()` para detectar cualquier hijo que exceda horizontalmente su `[data-audit-card]` en futuras entregas.
    * **Simplificación del Índice Lateral y Sincronización al Cambiar de Ejercicio (`src/views/ExerciseDetailView.tsx`, `src/components/exercise/QADiscussionSection.tsx`, `src/components/exercise/ReferenceFormulaCard.tsx`):**
      * Eliminado el bloque de filtros `Todos / Resueltos / Pend` (`sidebarFilter` y su estado) y corregido el rótulo duplicado en la lista lateral para mostrar únicamente `Problema {ex.number}`.
      * Corregida la persistencia de estado al cambiar de problema desde la barra lateral: agregados `useEffect` sobre `qaList` en `QADiscussionSection.tsx` (reinicia hilos, borrador y modo LaTeX con `DEFAULT_QA_ITEMS` como fallback) y `key` dependientes de `exercise.id` en `CatedraAdviceCard`, `ReferenceFormulaCard`, `<main>` y `QADiscussionSection` dentro de `ExerciseDetailView.tsx` (preservando el scroll y filtro del índice lateral).
      * Renderizado de subíndices/LaTeX en el título de `ReferenceFormulaCard.tsx` mediante `FormattedMathText`.
    * **Blindaje Permanente de Transiciones, Reglas y Layout Responsivo (`scripts/audit/test_all_canvases.mjs`, `AGENTS.md`, `GEMINI.md`, `DynamicBrakingCanvas.tsx`):**
      * `scripts/audit/test_all_canvases.mjs`: `auditOneRoute` navega en caliente entre ejercicios (sin desmontar `ExerciseDetailView` pasando por `#/` cuando ya está en `#/fisica1/...`), ejecuta `collectStaleRouteIssues()` para validar la actualización de `h1`, `Consejo de Cátedra`, `Fórmula de Referencia`, `Trampas de Examen` y `Consultas y Discusión`, activa `--responsive` automáticamente al filtrar rutas específicas (salvo `--no-responsive`) y siembra una ruta previa cuando se audita 1 sola ruta para probar igualmente la transición en caliente.
      * `AGENTS.md` y `GEMINI.md`: consolidadas en permanente todas las invariantes de índice lateral limpio y unicidad de metadatos + `key`/`useEffect` (Regla #3), guardia automática de Canvas y layouts responsivos sin paneles fijos en `< 620 px` (Regla #5), subíndices KaTeX/Canvas y tarjetas `[data-audit-card]` sin truncamientos ni desbordes (Regla #6 en `AGENTS.md` y Regla de Oro #6 en `GEMINI.md`), y verificación obligatoria con `npm run test:canvas -- <ruta>` (Regla #7).
      * `src/components/simulations/dinamica/DynamicBrakingCanvas.tsx` (`dinamica-03`): diseño adaptable (`isCompact = width < 620`) que apila el panel DCL debajo de la pista con HUD compacto en móviles (`281×540`) y acorta el subtítulo en tablet (`676×600`) cuando `ctx.measureText(...)` supera el margen izquierdo del DCL.
    * **Renderizado de Negritas Markdown `**...**` y Conteo Real de Pasos (`FormattedMathText.tsx`, `SectionBlock.tsx`, `ExerciseDetailView.tsx`, `communityQuestions.ts`, `test_all_canvases.mjs`):**
      * `src/components/common/FormattedMathText.tsx`: refactorizado con `renderMathTokens` para interpretar segmentos `**...**` como `<strong>` conservando fórmulas `$...$`, bloques `$$...$$` y subíndices automáticos anidados (resolviendo los 115 pares detectados en `dinamica.ts`, `cinematica.ts`, `optica.ts` y `communityQuestions.ts`; en `communityQuestions.ts` se unificó `*Resumen Oficial de Física*` a `**Resumen Oficial de Física**`).
      * `src/components/exercise/SectionBlock.tsx` y `src/views/ExerciseDetailView.tsx`: calculado `totalExerciseSteps` y `hasGlobalSectionStepNumbers` para mostrar el total real en `{totalExerciseSteps || 5} Pasos Rigurosos` y `PASO X DE Y` cuando las secciones usan numeración corrida entre incisos (p. ej. `PASO 4 DE 4` en `dinamica-07`).
      * `scripts/audit/test_all_canvases.mjs`: `collectDomCardIssues()` ahora falla si detecta `**` sin renderizar dentro de `main`.
    * **Selector Horizontal de Unidad (5 cards anchas por fila), Síntesis `shortSummary` + `shortTitle`, Cero `.pdf` Visibles y Reglas Permanentes (`UnitView.tsx`, `exercise.ts`, `optica.ts`, `cinematica.ts`, `dinamica.ts`, `ExerciseDetailView.tsx`, `ReferenceFormulaCard.tsx`, `test_all_canvases.mjs`, `AGENTS.md`, `GEMINI.md`):**
      * `src/views/UnitView.tsx`: reemplazado el listado vertical y luego ampliado a una grilla horizontal de izquierda a derecha con **5 cards más anchas por fila en escritorio** (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4`), buscador rápido (por número, `shortTitle`, `shortSummary`, `title` o etiqueta `#tag`), insignia `{exercises.length} ejercicios resueltos`, tarjetas de altura uniforme (`px-4 py-5 min-h-[304px] h-full`, `gap-3.5`), título corto (`shortTitle`) más síntesis descriptiva fiel al enunciado (`shortSummary`, `data-card-summary="true"`) sin `line-clamp` ni `...`, hasta 2 etiquetas temáticas (`tags.slice(0, 2)` con `whitespace-normal break-words`), dificultad, cantidad real de pasos y `data-audit-card="unit-exercise-card"`.
      * `src/types/exercise.ts` y archivos de ejercicios (`optica.ts` `16`, `cinematica.ts` `32`, `dinamica.ts` `79`): añadidos `shortTitle` ($\le 34$ caracteres) y `shortSummary` (105–150 caracteres reales, exactos a los enunciados) en los **127 ejercicios** para ocupar el espacio vertical de las cards sin puntos suspensivos ni subíndices literales con `_`.
      * Eliminada toda exposición de nombres de archivos `.pdf` al usuario: quitados `{unit.pdfFilename}` en `UnitView.tsx`, `{exercise.sourcePdf}` en `ExerciseDetailView.tsx` y saneado `referenceFormula.canonDoc` en `ReferenceFormulaCard.tsx` (`'Resumen Oficial Física I — UTN FRBA'` cuando trae `.pdf`), manteniendo `pdfFilename`/`sourcePdf` únicamente como metadato interno.
      * `scripts/audit/test_all_canvases.mjs`: agregado chequeo automático sobre `document.body.innerText` (`nombre de archivo .pdf visible en el DOM`) dentro de `collectDomCardIssues()`.
      * `AGENTS.md` (Reglas #3, #6, #7) y `GEMINI.md` (Reglas de Oro #3 y #6): fijados de forma permanente el selector en grilla de **5 cards por fila** (`lg:grid-cols-5`) con `shortTitle` ($\le 40$ caracteres) + `shortSummary` (~105–145 caracteres, prohibido `line-clamp-*` o `...`) y la prohibición de exponer nombres `.pdf` en pantalla.
    * **Verificación actual (`Chrome CDP` + `tsc` + `vite build`):**
      * Verificación automatizada e inspección visual de todas las **127** cards en Chrome Headless (`verify_unit_view.mjs` + capturas `dinamica_dark_1400.png`, `dinamica-punto_light_1400.png`, `dinamica-punto_light_1024.png` y `cinematica_light_1400.png`, `exit=0`): **`optica` (`16`), `cinematica` (`32`) y `dinamica-punto` (`79`) probadas en `1400 px`, `1024 px` y `375 px` (y modo oscuro en `dinamica-punto@1400`) con `perRow = 5` en escritorio (`>= 1024 px`) y `1` en móvil (`375 px`), `overflow=0`, `clip=0` (`0` tarjetas sin resumen, `0` `...`, `0` `line-clamp`, `0` recorte vertical), `underscore=0` visible, `pdf=0` y `asterisks=false`**. Probado además el buscador interactivo en `dinamica-punto@1400` (`"peralte"` $\to$ `1` card `Problema 61`, restaurado a `79` al limpiar).
      * Auditoría multiruta previa tras ocultar `.pdf` (`npm run test:canvas -- cinematica-01 dinamica-07 optica-01`, `task-5484`): **`selfTest()` `ok: true`, `TOTAL: 3 rutas, conCanvas=3, responsiveChecks=18, flagged=0, responsiveFlagged=0` (`exit=0`)** en `1280×900` y `375 / 800 / 1400 px` Claro/Oscuro.
      * Barrido completo previo de las **126 rutas** (`npm run test:canvas`, `task-5117`, `1280×900` Claro): **`selfTest()` `ok: true`, `TOTAL: 126 rutas, conCanvas=126, flagged=0, responsiveFlagged=0` (`exit=0`)**.
  * **Compilación de cierre de tarjetas `UnitView`:** `npx tsc --noEmit` (`exit=0`) + `npm run build` (`✓ 1781 modules transformed`, `9.83 s`, `exit=0`).
  * **Tanda 1 — Auditor Endurecido (Overlays DOM + Glifos Rotos), Erradicación de Marcas Combinantes, Rediseño de `cinematica-02` y Censo de 127 Rutas (2026-11-20):**
    * **Causa raíz de la falsa seguridad previa:** el auditor previo (`check_canvas.js`) no detectaba tarjetas HTML `position: absolute` superpuestas sobre `<canvas>`, marcas Unicode combinantes rotas (`U+20D7`/`U+030C`), pastillas pegadas a `0 px` ni la ruta integradora `cinematica-ferroviario`, y `npm run test:canvas` sin filtro solo corría responsive (`375/800/1400 px`) sobre 3 rutas fijas (`dinamica-31, 36, 55`).
    * **Endurecimiento de auditoría (`scripts/audit/check_canvas.js`, `scripts/audit/test_all_canvases.mjs`):**
      * `check_canvas.js`: añadido `collectDomOverlays(canvas)` (detecta overlays HTML `absolute/fixed` que tapan textos, recuadros no-fondo o flechas), fallo por marcas combinantes en canvas (`/[\u20D0-\u20FF\u030C]/`), fallo por altura colapsada (`H < 240 px` con `W >= 200`), detección de pastillas de etiqueta pegadas/solapadas (`<= 1 px`), telemetría `literalUnderscoreTexts` y `selfTest()` ampliado a los 7 casos (`ok: true`, `falseAlarm: false`).
      * `test_all_canvases.mjs`: sumado `cinematica-ferroviario` (**127 rutas**), filtro `--unit <optica|cinematica|dinamica>` para correr por tandas con barrido responsive completo, y chequeo en DOM visible (TreeWalker excluyendo `.katex-mathml`) contra glifos combinantes rotos. (Al usar flags `--all --no-responsive --report`, ejecutar `node scripts/audit/test_all_canvases.mjs ...` directo para evitar que `npm` intercepte flags.)
    * **Erradicación total de marcas Unicode combinantes en `src/`:** limpiados todos los `U+20D7`/`U+030C`/`U+0302` combinantes (**0 archivos restantes** en `src/` mediante verificación estática Node) reemplazándolos por `<KaTeXMath />`, LaTeX `$...$` en `FormattedMathText` o precompuestos en [IntrinsicAccelerationVectorsCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/IntrinsicAccelerationVectorsCanvas.tsx) (badges movidos fuera del canvas), [ParametricCurveCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/ParametricCurveCanvas.tsx), [ProjectileWallCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/ProjectileWallCanvas.tsx), [optica.ts](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/data/exercises/optica.ts) (`optica-02`), [cinematica.ts](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/data/exercises/cinematica.ts) (`cinematica-02` y `cinematica-22`), [NotificationsDrawer.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/notifications/NotificationsDrawer.tsx) y [CatedraMaterialView.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/views/CatedraMaterialView.tsx).
    * **Rediseño 1:1 de `cinematica-02` ([VectorKinematicsCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/VectorKinematicsCanvas.tsx)):** eliminados los dos paneles HTML flotantes sobre el canvas (ubicados en tarjetas limpias debajo del gráfico con `<KaTeXMath />`), altura explícita `h-[460px] sm:h-[520px]` sin `aspect-[...]`, auto-fit centrado, trazado de todos los vectores (`r_A`, `r_B`, `Δr`, `v_A`, `v_B`, `v(t)` evitando duplicarse en `t=0`/`t=10`, y `a_m`) mediante `drawVectorArrow` (2 pasadas con subíndices tipográficos `0.76×`) y verificación visual de capturas en `1400 px` Claro/Oscuro (tras edición final) y `375 px` Oscuro (previo al ajuste `overflow-y-hidden` de tarjetas DOM).
    * **Verificación observada de Tanda 1:**
      * `npm run test:canvas -- cinematica-02 cinematica-01 cinematica-17 cinematica-22 optica-02` (`task-5757`): **`selfTest ok: true`, `TOTAL: 5 rutas, conCanvas=5, responsiveChecks=30, flagged=0, responsiveFlagged=0` (`exit=0`)** en `1280 px` y `375 / 800 / 1400 px` Claro/Oscuro (ejecutada inmediatamente antes del ajuste CSS `overflow-y-hidden py-0.5` en `VectorKinematicsCanvas.tsx`; luego re-verificada la compilación limpia con `npx tsc --noEmit` + `npm run build`: `✓ 1781 modules transformed`, `12.05 s`, `exit=0`).
      * **Censo completo 1280×900 con auditor endurecido (`node scripts/audit/test_all_canvases.mjs --all --no-responsive --report .../full_census_1280.json`, `task-5763`):** `TOTAL: 127 rutas, conCanvas=127, flagged=18` (`exit=1` esperado al revelar overlays DOM antes ciegos):
        * **Óptica (4 rutas con hallazgos):** `optica-08`, `optica-10`, `optica-12`, `optica-14` (overlay DOM sobre texto).
        * **Cinemática (9 rutas con hallazgos):** `cinematica-03`, `cinematica-04`, `cinematica-09`, `cinematica-10`, `cinematica-12`, `cinematica-14` (`overlay DOM cubre recuadro` y canvas secundario/colapsado `0x0` en estado de control), `cinematica-24`, `cinematica-29`, `cinematica-30`.
        * **Dinámica (5 rutas con hallazgos):** `dinamica-08`, `dinamica-09`, `dinamica-10`, `dinamica-21`, `dinamica-76` (overlay DOM cubriendo telemetría/DCL).
      * **Pendiente para Tandas 2–4 (reorganizado en Tandas A–D tras la auditoría completa 127 rutas):** Tanda A completada abajo; restan Tanda B (Óptica, 16 rutas), Tanda C (Cinemática restante, 27 rutas) y Tanda D (Dinámica, 79 rutas en sub-tandas).
  * **Tanda A — Motor Base de Canvas (`canvasLayoutGuard` + `check_canvas` + `KinematicGraphPlot`) y Reparación Integral de `cinematica-03` y `cinematica-04` (2026-11-20):**
    * **Causa raíz corregida en motor (`src/utils/canvasLayoutGuard.ts` y `scripts/audit/check_canvas.js`):**
      * Encadenamiento de setters `width`/`height` de `HTMLCanvasElement.prototype` para llamar a `resetFrameState` / resetear `frames` al limpiar lienzos por reasignación dimensional (eliminando textos fantasma/duplicados al redibujar dos bandas cielo+suelo como en `cinematica-03` y `cinematica-04`).
      * Exclusión de bandas de fondo de ancho completo (`fillRect` con `w >= W - 4` y `x <= 2`) para no desplazar pistas/suelos como obstáculos; preservación de rótulos completamente fuera del viewport (`> 40 px` fuera de borde) sin arrastrarlos hacia adentro; límite de desplazamiento automático (`<= 64 px` en cajas pequeñas y `<= 42 px` en textos, sin Estrategia C en `fillRect > 220x44`); y registro de `__guardTeleports` (`guard desplazó ...` cuando `> 45 px`) / `__guardDrops` en `analyze()` (`selfTest()` con `__bypassLayoutGuard = true`).
    * **Motor compartido de gráficas (`src/components/common/KinematicGraphPlot.tsx`):** eliminado el loop infinito `requestAnimationFrame` en pausa; márgenes responsivos `getPlotPads` (`padLeft: 48, padRight: 18` en `< 360 px`) sincronizados con `getTimeFromClientX`; `xLabel` alineada a derecha y ticks X sin solape (`lastTickRightX`); eliminado overlay DOM flotante `↔ Clic / Arrastrar para explorar`; y colocación de `keyPoints` en 2 pasadas reservando primero cajas de exclusión `[px - 8, py - 8, 16, 16]` sobre cada punto notable (más barrido en grilla) para que ninguna etiqueta tape otro vértice/cruce.
    * **Cinemática P03 ([WalkerMotionCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/WalkerMotionCanvas.tsx)):** `rAF` solo en Play, `h-[360px] sm:h-[420px]`, limpieza total de frame, paleta dual Claro/Oscuro (sendero, mojones, piernas), control de separación de mojones (`0..8 m` en `< 400 px`), pastilla `"Reposo (40 m)"` / `"Reposo (5 m)"` en banda dedicada debajo de la regla métrica (`groundY + 76`), vector velocidad sobre el caminante clampeado dentro del canvas, telemetría movida fuera del canvas (`data-audit-card="sim-telemetry"`) y contraste corregido en Modo Claro (`text-slate-900 dark:text-white` y `PRESET_STYLES`).
    * **Cinemática P04 ([DeceleratingCarObserverCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/DeceleratingCarObserverCanvas.tsx)):** `rAF` solo en Play, `h-[360px] sm:h-[420px]`, bandas verticales exclusivas (Observador en cielo, carriles `a` arriba y `v` abajo sobre asfalto contrastado, regla inferior priorizando `480m` y `500m` sin pisar `400m` en 375 px, pastilla `"Vértice: x = 500 m (v = 0)"` dentro del canvas), telemetría movida fuera del canvas (`data-audit-card="sim-telemetry"`) con contraste Claro/Oscuro, botones preset contrastados y `v₀` tipográfico.
    * **Verificación observada de Tanda A:**
      * Compilación tras la edición final: `npx tsc --noEmit` + `npm run build` (`exit=0`, `✓ 1781 modules transformed`, `11.67 s`).
      * Auditoría multipantalla en Chrome Headless tras la edición final (`node scripts/audit/test_all_canvases.mjs cinematica-03 cinematica-04 cinematica-05 cinematica-06 cinematica-02`): **`selfTest ok: true` (7/7), `TOTAL: 5 rutas, conCanvas=5, responsiveChecks=30, flagged=0, responsiveFlagged=0` (`exit=0`)** en `1280×900` y `375 / 800 / 1400 px` Claro/Oscuro (recorriendo `Gráfico I/II`, `Escenario 1:1`, `Gráfica x(t)`, `Gráfica v(t)` y extremos del slider).
      * Muestra de regresión en Dinámica (`dinamica-01, 07, 31, 36, 55`, ejecutada previa a los últimos 2 ajustes visuales en `KinematicGraphPlot` y texto `Vértice`): **`0` regresiones en `dinamica-31, 36, 55`** en los 30 checks; `dinamica-01@375px` conserva solo sus hallazgos preexistentes de panel fijo y `dinamica-07@375px` conserva `overlay DOM cubre recuadro` más la detección explícita `guard desplazó text ... (154px)` de su panel en `281 px` (pendiente para Tanda D).
      * Evidencia visual inspeccionada por captura PNG: `cinematica-03` (`cin03_g1_t37_dark_1400.png`, `cin03_g1_t37_light_1400.png`, `cin03_g2_light_1400.png`, `cin03_graphx_dark_1400.png`, `cin03_g1_t37_light_375.png` — nótese que el slider step 0.5 fija `37.0s`, dentro del tramo C `30<t<40s`) y `cinematica-04` tras ajustes finales (`cin04_t0_dark_1400.png`, `cin04_t10_light_1400.png`, `cin04_graph_light_1400.png`, `cin04_t10_dark_375.png`).
    * **Pendiente previo ya absorbido en Tanda B:** Óptica completa ejecutada debajo; restan Tanda C (**Cinemática restante**, 27 rutas) y Tanda D (**Dinámica**, 79 rutas en sub-tandas).
  * **Tanda B — Reparación Integral de Óptica Geométrica (16/16 rutas verificadas, 2026-11-20):**
    * **Componentes corregidos (13 archivos de simulación para cubrir `optica-01` a `optica-16`; `DivergingLensAntCanvas.tsx` / `optica-13` verificada sin cambios requeridos):**
      * `optica-01` ([DarkChamberCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/DarkChamberCanvas.tsx)): geometría compacta, rótulos clampeados dentro del lienzo y aviso inferior movido fuera de `<canvas>`.
      * `optica-02` ([RetroReflectorCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/RetroReflectorCanvas.tsx)): eliminado `rAF` inactivo, largo dinámico de espejo vertical, haz incidente/emergente clampeados, ángulos `α` posicionados fuera de la trayectoria de los rayos, contraste Claro corregido y subíndices HTML `u<sub>emergente</sub> = -u<sub>incidente</sub>` en tarjeta inferior.
      * `optica-03` ([MirrorTreePersonCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/MirrorTreePersonCanvas.tsx)): suelo dual Claro/Oscuro, rótulos compactos sin `L_mín` literal, badge Claro/Oscuro corregido y control de no-solape en regla inferior.
      * `optica-04`, `05`, `06` ([OpticsBenchCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/OpticsBenchCanvas.tsx)): dependencias `isDark, resizeTick`, separación total de texto fuera de transformaciones `zoom/pan` hacia capa CSS 1:1 con `screenBoxes` anti-colisión, badges en bordes para objetos/imágenes fuera de encuadre y barra de zoom/ayuda movida debajo de `<canvas>`.
      * `optica-07` ([DiamondLightSpeedCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/DiamondLightSpeedCanvas.tsx)): `rAF` detenido en pausa, títulos centrados por medio, telemetría movida fuera de `<canvas>` (`data-audit-card="sim-telemetry"`) y limpieza de subíndices/`$v$`.
      * `optica-08` ([TotalReflectionDispersionCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/TotalReflectionDispersionCanvas.tsx)): altura `h-[360px] sm:h-[420px]`, telemetría fuera de `<canvas>` (`data-audit-card="sim-telemetry"`), contraste Claro en Normal/rayos/presets, rótulo de vidrio y `θᵢ` libres del rayo incidente y ticks del slider responsivos sin colisión en `375 px`.
      * `optica-09` ([PoolLightConeCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/PoolLightConeCanvas.tsx)): contraste dual Claro/Oscuro y rótulos `h` / `TIR` / `Refracción` / `D` / `θc` clampeados.
      * `optica-10` ([SubmergedCoinMirrorCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/SubmergedCoinMirrorCanvas.tsx)): altura `h-[360px] sm:h-[420px]`, telemetría movida fuera de `<canvas>` (`data-audit-card="sim-telemetry"`), botones preset duales y separación limpia de cotas/espejo/monedas.
      * `optica-11` ([PrismRefractionCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/PrismRefractionCanvas.tsx)): corregida clase inválida `h-84` a `h-[360px] sm:h-[420px]` (eliminando colapso móvil `239×119`), geometría compacta, contraste Claro y declaración única de `barY`.
      * `optica-12` ([ThinLensMagnifierCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/ThinLensMagnifierCanvas.tsx)): altura `h-[360px] sm:h-[420px]`, telemetría debajo de `<canvas>` (`data-audit-card="sim-telemetry"`), auto-fit horizontal y vertical (`x = 5/10/20 cm`) y botones preset Claro/Oscuro.
      * `optica-14` ([BesselLensPositionsCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/BesselLensPositionsCanvas.tsx)): geometría responsiva con auto-fit vertical libre del riel, márgenes superiores para `Lente (F = 4 cm)` y `Pantalla (18 cm)`, corrección `"Imagen Real Enfocada"`, `h-[380px] sm:h-[430px]`, telemetría fuera de `<canvas>` (`data-audit-card="sim-telemetry"`), slider compacto en móvil y presets duales.
      * `optica-15` ([DoubleLensBenchCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/DoubleLensBenchCanvas.tsx)): contraste en Modo Claro de etiquetas, hover de filtros de rayos y tarjetas inferiores (`data-audit-card="sim-telemetry"`).
      * `optica-16` ([SlideProjectorCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/SlideProjectorCanvas.tsx)): añadido `activeTab` en dependencias y guarda `activeTab !== 'bench'`, separación responsiva entre proyector/diapositiva/lente/pantalla/soportes/cotas inferiores/banderola superior, `Vista Pantalla` sin `aspect-[16/10]` ni overlays absolutos (`data-audit-card="sim-projection-screen"`), badge superior y tarjetas slider (`data-audit-card="sim-controls"`) sin desborde en `375 px`.
    * **Verificación observada de Tanda B:**
      * Baseline previo: `9` rutas marcadas en escritorio y `64` hallazgos en barrido responsive de `96` checks (`optica_before.json`).
      * Compilación final tras todos los cambios: `npx tsc --noEmit` + `npm run build` (`exit=0`, `✓ 1781 modules transformed`, `10.91 s`).
      * Auditoría completa multipantalla en Chrome Headless tras los últimos cambios (`node scripts/audit/test_all_canvases.mjs --unit optica --report "...\optica_after.json"`): **`selfTest.ok: true` (7/7), `TOTAL: 16 rutas, conCanvas=16, responsiveChecks=96, flagged=0, responsiveFlagged=0` (`exit=0`)** cubriendo `375 / 800 / 1400 px` en Modo Claro y Oscuro y todos los controles/presets/tabs de las 16 rutas (`optica-01` a `optica-16`).
      * Evidencia visual inspeccionada mediante 12 capturas PNG frescas (`capture_tanda_b.mjs`): `opt02_light_1400.png`, `opt04_dark_1400.png`, `opt07_light_375.png`, `opt08_light_1400.png`, `opt08_dark_375.png`, `opt10_light_1400.png`, `opt11_dark_375.png`, `opt12_light_1400.png`, `opt14_light_1400.png`, `opt14_light_375.png`, `opt16_dark_1400.png` y `opt16_light_375.png`.
  * **Tanda C — Reparación Integral de Cinemática (`32/32` rutas verificadas, 2026-11-20):**
    * **Blindaje DOM global de fórmulas bloque (`StepCard.tsx`, `FormattedMathText.tsx`):** añadido `overflow-hidden`, `min-w-0 flex-1` y `min-w-0 break-words` al bloque `didacticNotes` en [StepCard.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/exercise/StepCard.tsx) y `max-w-full` en `$$...$$` dentro de [FormattedMathText.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/common/FormattedMathText.tsx), resolviendo el desborde horizontal en móvil (`cinematica-21@375px`).
    * **Tanda C1 (`cinematica-01` a `cinematica-16`):**
      * `cinematica-09` ([CarBicycleBrakingCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/CarBicycleBrakingCanvas.tsx)), `cinematica-10` ([TwoCarsVelocityGraphCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/TwoCarsVelocityGraphCanvas.tsx)), `cinematica-12` ([StoneWellAcousticCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/StoneWellAcousticCanvas.tsx)), `cinematica-13` ([RocketAscentCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/RocketAscentCanvas.tsx) + [cinematica.ts](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/data/exercises/cinematica.ts)), `cinematica-14` ([BuildingDoormanDropCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/BuildingDoormanDropCanvas.tsx)) y `cinematica-15` ([TwoStonesVerticalEncounterCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/TwoStonesVerticalEncounterCanvas.tsx)): eliminados overlays DOM `absolute` sobre `<canvas>` (movidos a tarjetas limpias con `data-audit-card`), geometría compacta para `375 px`, detención de `rAF` en pausa, paletas duales Claro/Oscuro, separación de rótulos `0 m (Origen O)`, `Móvil (1)` y torre de lanzamiento, y eliminación de guiones bajos literales.
      * Higiene aplicada además en `cinematica-05`, `06`, `07`, `08`, `11` y `16` ([ParticleVelocityGraphCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/ParticleVelocityGraphCanvas.tsx), [InclinedPlaneBallCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/InclinedPlaneBallCanvas.tsx), [CarEncounterCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/CarEncounterCanvas.tsx), [PoliceChaseCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/PoliceChaseCanvas.tsx), [HotAirBalloonCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/HotAirBalloonCanvas.tsx) y [ObliqueProjectilePlatformCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/ObliqueProjectilePlatformCanvas.tsx)).
    * **Tanda C2 (`cinematica-17` a `cinematica-31` + `cinematica-ferroviario` — 16 componentes):**
      * [ProjectileWallCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/ProjectileWallCanvas.tsx) (`17`), [HorizontalThrowBuildingCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/HorizontalThrowBuildingCanvas.tsx) (`18`), [DualArrowsComplementaryCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/DualArrowsComplementaryCanvas.tsx) (`19`), [BomberCliffTargetCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/BomberCliffTargetCanvas.tsx) (`20`), [HunterTargetDropCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/HunterTargetDropCanvas.tsx) (`21`), [IntrinsicAccelerationVectorsCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/IntrinsicAccelerationVectorsCanvas.tsx) (`22`), [CurvatureRadiusTrajectoryCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/CurvatureRadiusTrajectoryCanvas.tsx) (`23`), [CircularMotionTrajectoryCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/CircularMotionTrajectoryCanvas.tsx) (`24`), [ClockHandsEncounterCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/ClockHandsEncounterCanvas.tsx) (`25`), [BeltPulleyTransmissionCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/BeltPulleyTransmissionCanvas.tsx) (`26`), [GearRackMechanismCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/GearRackMechanismCanvas.tsx) (`27`), [RelativeMotionTrainCarCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/RelativeMotionTrainCarCanvas.tsx) (`28`), [BoatRiverCrossingCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/BoatRiverCrossingCanvas.tsx) (`29`), [AirplaneCrosswindCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/AirplaneCrosswindCanvas.tsx) (`30`), [RainTrainRelativeAngleCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/RainTrainRelativeAngleCanvas.tsx) (`31`) y [TrainEncounterCanvas.tsx](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/src/components/simulations/TrainEncounterCanvas.tsx) (`cinematica-ferroviario`): movidos todos los badges/notificaciones flotantes fuera de `<canvas>` (`data-audit-card="sim-status"`), detenido `rAF` en pausa, corregido contraste dual Claro/Oscuro (fondos/trazos canvas + `hover:text-slate-900 dark:hover:text-slate-200`), agregado `flex-wrap` en filas de controles para `375 px`, erradicados `_` literales en Canvas/DOM/`KinematicGraphPlot`, reubicados HUD vectoriales y etiquetas (`GearRack`, `CircularMotion`, `BeltPulley`, `BoatRiver`, `AirplaneCrosswind`, `DualArrows`, `CurvatureRadius`) y aumentada altura + separación estación/vagones en `TrainEncounterCanvas` (`Ir al Encuentro (26,67 s)`).
    * **Verificación observada tras la última edición (`tsc` + `vite build` + Chrome CDP):**
      * Baseline previo (`cinematica_before.json`): `32 rutas, conCanvas=32, responsiveChecks=192, flagged=4, responsiveFlagged=64` (`18` rutas con hallazgos).
      * Compilación final limpia tras la última edición: `npx tsc --noEmit` + `npm run build` (`exit=0`, `✓ 1781 modules transformed`, `9.12 s`).
      * Auditoría completa multipantalla en Chrome Headless tras la última edición (`node scripts/audit/test_all_canvases.mjs --unit cinematica --report "...\cinematica_after.json"`): **`selfTest.ok: true` (7/7), `TOTAL: 32 rutas, conCanvas=32, responsiveChecks=192, flagged=0, responsiveFlagged=0` (`exit=0`), `0` `canvasUnderscores`** cubriendo `375 / 800 / 1400 px` en Claro y Oscuro de todas las 32 rutas (`cinematica-01` a `cinematica-31` y `cinematica-ferroviario`).
      * Evidencia visual inspeccionada mediante capturas PNG en Claro/Oscuro (`1400 px` y `375 px`): C1 (`cin09_light_1400.png`, `cin09_dark_375.png`, `cin10_light_1400.png`, `cin10_light_375.png`, `cin12_dark_1400.png`, `cin12_light_375.png`, `cin13_dark_1400.png`, `cin13_light_375.png`, `cin14_light_1400.png`, `cin14_dark_375.png`, `cin15_light_1400.png`, `cin15_dark_375.png`) y C2 (`cin19_light_1400.png`, `cin21_dark_375.png`, `cin23_light_1400.png`, `cin23_dark_375.png`, `cin24_light_1400.png`, `cin24_light_375.png`, `cin26_dark_1400.png`, `cin27_light_375.png`, `cin28_light_1400.png`, `cin28_dark_375.png`, `cin29_light_375.png`, `cin30_light_1400.png`, `cin30_dark_375.png`, `cin31_light_375.png`, `cinferro_light_1400.png`, `cinferro_dark_375.png`).
    * **Tanda D y Expansión Completa de Dinámica del Punto Material (P1–P152 — 152/152 rutas verificadas, 2026-11-25):**
      * **73 ejercicios nuevos (`dinamica-80` a `dinamica-152`)** repartidos en [`src/data/exercises/dinamica_p80_p97.ts`](src/data/exercises/dinamica_p80_p97.ts), [`src/data/exercises/dinamica_p98_p119.ts`](src/data/exercises/dinamica_p98_p119.ts), [`src/data/exercises/dinamica_p120_p136.ts`](src/data/exercises/dinamica_p120_p136.ts) y [`src/data/exercises/dinamica_p137_p152.ts`](src/data/exercises/dinamica_p137_p152.ts), junto con **73 componentes Canvas 1:1** en `src/components/simulations/dinamica/s1/`..`s4/`, registrados en [`src/components/simulations/registry.ts`](src/components/simulations/registry.ts) y agregados en [`src/data/exercises/dinamica.ts`](src/data/exercises/dinamica.ts), [`src/data/units.ts`](src/data/units.ts) (`152`), [`src/data/guidesData.ts`](src/data/guidesData.ts) (`200 / 200`, `dinamica-punto: 152/152`, removido el marcador de `trabajo-energia`) y [`src/data/subjects.ts`](src/data/subjects.ts) (`200`).
      * **Reparación integral Tanda D (P1–P79 + P80–P152):** render inicial en reposo (`isPlaying = false`), `requestAnimationFrame` detenido en pausa, eliminación de overlays DOM sobre `<canvas>` y de guiones bajos literales `_` en textos Canvas, soporte compacto `<620 px` y corrección de las 34 rutas observadas en P1–P79 (incluyendo `dinamica-34` [`OpposedSpringsEquilibriumCanvas.tsx`](src/components/simulations/dinamica/OpposedSpringsEquilibriumCanvas.tsx)) y las 12 de P80–P152. También se corrigió el rótulo `x_máx` de `cinematica-06` en [`cinematica.ts`](src/data/exercises/cinematica.ts) y el desborde horizontal del [`Navbar.tsx`](src/components/common/Navbar.tsx) en `375 / 1024 / 1400 px`.
      * **Verificación observada:**
        * `python scripts/audit/scan_escapes.py` (salida `0`), `python scripts/audit/verify_dinamica.py` (`0` discrepancias en P1–P152), `node scripts/audit_exercises.mjs` (`200` ejercicios, `0` errores KaTeX, `0` errores canon), `npx tsc --noEmit` y `npm run build` limpios.
        * Auditoría headless `scripts/audit/test_all_canvases.mjs`: **152/152 rutas de Dinámica** con `flagged=0`, `responsiveFlagged=0`, `underscoreRoutes=[]` (`375 / 800 / 1400 px` Claro/Oscuro), más barrido completo de regresión sobre las **200 rutas de Física I** (`flagged=0`, re-chequeo de `cinematica-06` con `underscoreRoutes=[]`) y verificación visual de `GuidesSelectionView` (`#/guias/fisica-1`), `UnitView` (`#/fisica1/dinamica-punto`, `152` tarjetas, `5` columnas en desktop, `horizOverflow=false`, `clippedCount=0`) y capturas PNG en Claro/Oscuro.

---

### 11. Unidad 3: Cinemática del Cuerpo Rígido (12 ejercicios oficiales) — ¡100% CERRADA Y CANÓNICA! 🏆
* **Estado:** **12 de 12 problemas oficiales** de la guía de cátedra (`Cuerpo Rígido - Guía.pdf`, Unidad 3) completados, integrados, optimizados y verificados al 100% con simulaciones Canvas 1:1, pasos metodológicos con KaTeX cromático, notas de erratas/redondeos, trampas de examen y Q&A.
* **Censo Total de Física I Resuelto:** **212 ejercicios** (Óptica: 16 + Cinemática: 32 + Dinámica: 152 + Cinemática del Cuerpo Rígido: 12 = **212**).
* **Implementación e Integración:**
  * **Datos y tipos:** [`src/types/cinematica_rigido_s1_sims.ts`](src/types/cinematica_rigido_s1_sims.ts), [`src/types/cinematica_rigido_s2_sims.ts`](src/types/cinematica_rigido_s2_sims.ts), [`src/data/exercises/cinematica_rigido_p1_p6.ts`](src/data/exercises/cinematica_rigido_p1_p6.ts) (`P1`–`P6`), [`src/data/exercises/cinematica_rigido_p7_p12.ts`](src/data/exercises/cinematica_rigido_p7_p12.ts) (`P7`–`P12`) y unificación en [`src/data/exercises/cinematica_rigido.ts`](src/data/exercises/cinematica_rigido.ts) + [`src/data/exercises/index.ts`](src/data/exercises/index.ts), [`src/data/units.ts`](src/data/units.ts) (`12`), [`src/data/guidesData.ts`](src/data/guidesData.ts) (`212 / 212`, Guía 03 `12/12` `Completada`) y [`src/data/subjects.ts`](src/data/subjects.ts) (`212`).
  * **12 simulaciones físicas 1:1:** `s1/` (`UniformSpinningDiscCanvas`, `FlywheelFrictionDecelCanvas`, `AcceleratedWheel200RevCanvas`, `RouletteWheelBrakingCanvas`, `VehicleWheelRollingCanvas`, `GraphicalCirPlaneBodyCanvas`) y `s2/` (`CarWheelBrakingCanvas`, `DiskVelocitiesCompatibilityCanvas`, `GroovedCylinderRollingCanvas`, `RectangularLaminaMotionCanvas`, `WheelSlippingKinematicsCanvas`, `SlidingLadderKinematicsCanvas`), registradas con carga perezosa en [`src/components/simulations/registry.ts`](src/components/simulations/registry.ts).
  * **Censo de Ejercicios Unidad 3:**
    * **Problema 1:** Disco de $30\text{ cm}$ a $78\text{ r.p.m.}$: magnitudes angulares y periféricas ($\omega = 8{,}17\text{ s}^{-1}$, $v = 122{,}52\text{ cm/s}$, $a_n = 10{,}01\text{ m/s}^2$).
    * **Problema 2:** Volante frenando por rozamiento desde $120\text{ min}^{-1}$ ($\gamma = -24\text{ min}^{-2}$, $\omega(210\text{ s}) = 36\text{ min}^{-1}$, $n = 273\text{ vueltas}$; documenta errata impresa $43{,}45$).
    * **Problema 3:** Rueda de $20\text{ cm}$ acelerada $200$ vueltas en $20\text{ s}$ ($\pi \approx 3{,}14$, $\gamma = 5{,}024\text{ s}^{-2}$, $f_f = 1080\text{ r.p.m.}$, $t_{500} = 7{,}91\text{ s}$).
    * **Problema 4:** Ruleta frenando en $8{,}5$ vueltas y $20\text{ s}$ ($\omega_0 = 5{,}34\text{ s}^{-1}$, $f_0 = 0{,}85\text{ Hz}$, $|\gamma| = 0{,}267\text{ s}^{-2}$, $|a_t| = 2{,}67\text{ cm/s}^2$; documenta errata `cm/s`).
    * **Problema 5:** Rueda de vehículo ($D = 1\text{ m}$) en crucero sin deslizamiento ($v = 5\text{ m/s}$) y arranque acelerado ($20\text{ rev}$ en $10\text{ s}$).
    * **Problema 6:** Construcción gráfica del Centro Instantáneo de Rotación (CIR) en cuerpo rígido plano (casos a y b).
    * **Problema 7:** Frenado uniforme de automóvil desde $72\text{ km/h}$ en $40$ vueltas ($D = 0{,}8\text{ m}$, $|\omega_0| = 50\text{ s}^{-1}$, $|\gamma| = 4{,}97\text{ s}^{-2} \approx 5\text{ s}^{-2}$, $\Delta x = 100{,}53\text{ m} \approx 100\text{ m}$).
    * **Problema 8:** Compatibilidad rígida y posición del CIR en $6$ configuraciones de velocidades sobre disco de $R = 10\text{ cm}$ (casos a–f, documentando incompatibilidad en e) y errata en f)).
    * **Problema 9:** Cilindro escalonado ($b = 6\text{ cm}$, ranura $a = 2\text{ cm}$) rodando sin resbalar sobre varilla fija a $30\text{ r.p.m.}$ horario ($\vec{v}_B, \vec{v}_A, \vec{v}_C$).
    * **Problema 10:** Movimiento plano de lámina rectangular $4 \times 3\text{ cm}$ en el plano $xy$ ($v_A = 10\text{ cm/s}$, $\vec{v}_B = -3{,}42\,\check{i} + 4{,}56\,\check{j}\text{ cm/s}$, CIR sobre $AB$).
    * **Problema 11:** Rueda con deslizamiento ($v_C = 1\text{ m/s}$, $\omega = 5\text{ s}^{-1}$ horario): $\vec{v}_P$, $\vec{v}_Q = -50\,\check{i}\text{ cm/s}$ y CIR a $20\text{ cm}$ bajo $C$.
    * **Problema 12:** Escalera de $5\text{ m}$ deslizándose contra pared lisa ($h_A = 3\text{ m}$, $v_A = 3\text{ m/s}$ hacia abajo): $\text{CIR} = (4; 3)\text{ m}$, $\omega = 0{,}75\text{ s}^{-1}$, $\vec{v}_B$ y $\vec{v}_C$.
* **Optimizaciones de Build y Carga (`vite.config.ts`, `registry.ts`):**
  * Separación en chunks manuales por dominio (`data-optica`, `data-cinematica`, `data-dinamica-base`, `data-dinamica-energia`, `data-dinamica-sistemas`, `data-cinematica-rigido`, `vendor-katex`, `vendor-lucide`, `vendor-react`) y carga perezosa por simulador (`React.lazy` en `registry.ts`), eliminando todo chunk monolítico: **`0` chunks `> 1000 kB`** (chunk máximo: `data-dinamica-base` con `672.11 kB` / `161.03 kB` gzip; `data-cinematica-rigido` con `95.68 kB`).
* **Auditorías y Verificación Final (2026-11-25):**
  * Verificación matemática ([`auditorias/AUDITORIA_CINEMATICA_RIGIDO.md`](auditorias/AUDITORIA_CINEMATICA_RIGIDO.md) y [`auditorias/CINEMATICA_RIGIDO_REFERENCIA.md`](auditorias/CINEMATICA_RIGIDO_REFERENCIA.md)): `python scripts/audit/scan_escapes.py` (`0` escapes rotos), `python scripts/audit/verify_cinematica_rigido.py` (`0` discrepancias de `254`), `python scripts/audit/verify_dinamica.py` (`0` discrepancias de `439`), `node scripts/audit_exercises.mjs` (**212 ejercicios**, `0` errores KaTeX, `0` errores de canon).
  * Verificación visual y multipantalla (`node scripts/audit/test_all_canvases.mjs --unit cinematica-rigido` tras correcciones en `s1/` y `s2/`): `selfTest` `ok: true` (`7/7`), **`12/12` rutas**, **`72/72` checks responsivos** (`375 / 800 / 1400 px`, Claro/Oscuro) con **`flagged=0`**, **`responsiveFlagged=0`**, **`underscoreRoutes=[]`**, e inspección visual de capturas PNG de `P1`–`P12` en Claro/Oscuro/375px.
  * Inspección de vistas en Edge CDP (`--disable-ipc-flooding-protection --disable-hang-monitor`): `#/guias/fisica-1` (`212 / 212 RESUELTOS`, Guía 03 `12` ejercicios `100%`, sin `.pdf` ni estrellas) y `#/fisica1/cinematica-rigido` (`12` cards, `5` por fila en `1400/1024 px` y `1` en `375 px`, `horizOverflow=false`, `clippedCount=0`, `hasPdf=false`, `hasStars=false`).
  * Barrido completo de regresión sobre las **212 rutas de Física I** (`node scripts/audit/test_all_canvases.mjs --all --no-responsive`): **`totalRoutes=212`, `routesWithCanvas=212`, `flagged=0`, `underscoreRoutes=[]`**.
  * Compilación limpia: `npx.cmd tsc --noEmit` (`exit=0`) y `npm.cmd run build` (`1874` módulos transformados en `10.98 s`, `exit=0`, `0` chunks `> 1000 kB`).

---

### 12. Unidades 4 y 5: Dinámica del Cuerpo Rígido I y II (62 ejercicios oficiales) — ¡100% CERRADA Y CANÓNICA! 🏆
* **Estado:** **62 de 62 problemas oficiales** de la guía de cátedra (`Cuerpo Rígido - Guía.pdf`, P1–P32 en Unidad 4 `dinamica-rigido-1` y P33–P62 en Unidad 5 `dinamica-rigido-2`) completados, integrados y verificados al 100% con simulaciones Canvas 1:1, pasos metodológicos con KaTeX cromático, notas de erratas/redondeos, trampas de examen y Q&A.
* **Implementación e Integración:**
  * **Datos y tipos:** [`src/types/dinamica_rigido_s1_sims.ts`](src/types/dinamica_rigido_s1_sims.ts) .. [`s4_sims.ts`](src/types/dinamica_rigido_s4_sims.ts), [`src/data/exercises/dinamica_rigido_p1_p16.ts`](src/data/exercises/dinamica_rigido_p1_p16.ts), [`dinamica_rigido_p17_p32.ts`](src/data/exercises/dinamica_rigido_p17_p32.ts), [`dinamica_rigido_p33_p47.ts`](src/data/exercises/dinamica_rigido_p33_p47.ts), [`dinamica_rigido_p48_p62.ts`](src/data/exercises/dinamica_rigido_p48_p62.ts) unificados en [`dinamica_rigido_1.ts`](src/data/exercises/dinamica_rigido_1.ts) (`32`) y [`dinamica_rigido_2.ts`](src/data/exercises/dinamica_rigido_2.ts) (`30`).
  * **62 simulaciones físicas 1:1:** repartidas en `src/components/simulations/dinamica-rigido/s1/`..`s4/` y registradas con carga perezosa en [`src/components/simulations/registry.ts`](src/components/simulations/registry.ts).
* **Auditorías y Verificación (2026-11-26):**
  * **Auditoría matemática ([`auditorias/AUDITORIA_DINAMICA_RIGIDO.md`](auditorias/AUDITORIA_DINAMICA_RIGIDO.md), [`DINAMICA_RIGIDO_1_REFERENCIA.md`](auditorias/DINAMICA_RIGIDO_1_REFERENCIA.md) y [`DINAMICA_RIGIDO_2_REFERENCIA.md`](auditorias/DINAMICA_RIGIDO_2_REFERENCIA.md)):** `python scripts/audit/verify_dinamica_rigido.py` (**0 discrepancias de 697 verificaciones**, incluyendo $|g|=10\text{ m/s}^2$ en P1–P61 y $g=9{,}8\text{ m/s}^2$ explícito en P62), `python scripts/audit/scan_escapes.py` (**0 escapes rotos**).
  * **Auditoría visual y multipantalla (`test_all_canvases.mjs`):** Unidad 4 (`32/32` rutas, `192` checks responsivos) y Unidad 5 (`30/30` rutas, `180` checks responsivos) en `375 / 800 / 1400 px` Claro/Oscuro con **`flagged=0`**, **`responsiveFlagged=0`**, **`underscoreRoutes=[]`**, vistas `#/fisica1/dinamica-rigido-1` (`32` cards) y `#/fisica1/dinamica-rigido-2` (`30` cards) verificadas (`5` cols desktop / `1` móvil, `horizOverflow=false`, `clippedCount=0`, `hasPdf=false`, `hasStars=false`) y capturas PNG post-arreglo limpias.

---

### 13. Unidad 6: Movimiento Oscilatorio Armónico — MOA (17 ejercicios oficiales) — ¡100% CERRADA Y CANÓNICA! 🏆
* **Estado:** **17 de 17 problemas oficiales** (`guía MOA.pdf`, `moa-01` a `moa-17`) completados, integrados y verificados al 100% con simulaciones Canvas 1:1, pasos metodológicos con KaTeX cromático, notas de erratas, trampas de examen y Q&A.
* **Implementación e Integración:**
  * **Datos y tipos:** [`src/types/moa_sims.ts`](src/types/moa_sims.ts) y [`src/data/exercises/moa.ts`](src/data/exercises/moa.ts).
  * **17 simulaciones físicas 1:1 (`src/components/simulations/moa/`):** `MoaCosKinematicsCanvas`, `MoaSinKinematicsCanvas`, `MoaFreqAmplitudeCanvas`, `MoaVerticalSpringEqCanvas`, `MoaVerticalSpringTimeCanvas`, `MoaPhaseTrajectoryCanvas`, `MoaVerticalSpringReactionsCanvas`, `MoaVerticalHorizontalSpringCanvas`, `MoaSimplePendulumTensionCanvas`, `MoaEnergyPartitionCanvas`, `MoaSimplePendulumVmaxCanvas`, `MoaEarthMoonPendulumCanvas`, `MoaPendulumLengthRatioCanvas`, `MoaGravityLengthCalibrationCanvas`, `MoaTwoSpringsParallelCanvas`, `MoaPhysicalPendulumDiscCanvas`, `MoaPhysicalPendulumRodDiscCanvas`.
* **Auditorías y Verificación (2026-11-26):**
  * **Auditoría matemática ([`auditorias/AUDITORIA_MOA_Y_FLUIDOS.md`](auditorias/AUDITORIA_MOA_Y_FLUIDOS.md) y [`auditorias/MOA_REFERENCIA.md`](auditorias/MOA_REFERENCIA.md)):** `python scripts/audit/verify_moa.py` (**0 discrepancias de 261 verificaciones**, incluyendo corrección del signo de fuerza restitutiva en P4 `MoaVerticalSpringEqCanvas.tsx`).
  * **Auditoría visual y multipantalla (`test_all_canvases.mjs --unit moa`):** `17/17` rutas, `102/102` checks responsivos (`375 / 800 / 1400 px` Claro/Oscuro) con **`flagged=0`**, **`responsiveFlagged=0`**, **`underscoreRoutes=[]`** tras corregir subíndices faltantes `ₑ`/`ₘ` y márgenes de rótulos en P14–P17; vista `#/fisica1/moa` (`17` cards, `5`/fila en `1400/1024 px` y `1` en `375 px`, `horizOverflow=false`, `clippedCount=0`, `hasPdf=false`, `hasStars=false`).

---

### 14. Unidad 7: Fluidos — Hidrostática e Hidrodinámica (14 ejercicios oficiales) — ¡100% CERRADA Y CANÓNICA! 🏆
* **Estado:** **14 de 14 problemas oficiales** (`BF1AP4 2007 - DinamProblemPtoMaterial.pdf`, `fluidos-01` a `fluidos-14`) completados, integrados y verificados al 100% como Guía 07 oficial (reemplazando el marcador previo de repaso integrador).
* **Implementación e Integración:**
  * **Datos y tipos:** [`src/types/fluidos_sims.ts`](src/types/fluidos_sims.ts) y [`src/data/exercises/fluidos.ts`](src/data/exercises/fluidos.ts).
  * **14 simulaciones físicas 1:1 (`src/components/simulations/fluidos/`):** `PoolHydrostaticForceCanvas`, `UtubeMercuryWaterCanvas`, `CommunicatingVesselsWorkCanvas`, `HydraulicPressPistonsCanvas`, `IceFloeCarBuoyancyCanvas`, `WoodenLogsRaftCanvas`, `WoodBlockWaterOilCanvas`, `HollowIronSphereBuoyancyCanvas`, `SprinklerContinuityFlowCanvas`, `DescendingPipeBernoulliCanvas`, `AscendingNozzleBernoulliCanvas`, `TorricelliTankJetCanvas`, `VenturiMeterFlowCanvas`, `MaxRangeTorricelliJetCanvas`.
* **Auditorías y Verificación (2026-11-26):**
  * **Auditoría matemática ([`auditorias/AUDITORIA_MOA_Y_FLUIDOS.md`](auditorias/AUDITORIA_MOA_Y_FLUIDOS.md) y [`auditorias/FLUIDOS_REFERENCIA.md`](auditorias/FLUIDOS_REFERENCIA.md)):** `python scripts/audit/verify_fluidos.py` (**0 discrepancias de 175 verificaciones**, incluyendo `hA` en P4 y caudal dinámico en L/s en P13).
  * **Auditoría visual y multipantalla (`test_all_canvases.mjs --unit fluidos`):** `14/14` rutas, `84/84` checks responsivos (`375 / 800 / 1400 px` Claro/Oscuro) con **`flagged=0`**, **`responsiveFlagged=0`**, **`underscoreRoutes=[]`** tras resolver P2/P3/P7/P8, cajas vacías en `375 px`, `"H=4 m"` en P12 y etiquetas de P10/P11/P13; vista `#/fisica1/fluidos` (`14` cards, `5`/fila en `1400/1024 px` y `1` en `375 px`, `horizOverflow=false`, `clippedCount=0`, `hasPdf=false`, `hasStars=false`).

---

### 15. Cierre Global del Catálogo de Física I (305 / 305 Ejercicios en 8 Guías Oficiales) 🏆
* **Censo Final Verificado (`src/data/guidesData.ts`, `src/data/subjects.ts`, `src/data/units.ts`, `src/data/exercises/index.ts`):**
  * **8 guías oficiales al 100% (`305 / 305 RESUELTOS`):** Óptica (`16`) + Cinemática (`32`) + Dinámica del Punto (`152`) + Cinemática del Rígido (`12`) + Dinámica del Rígido I (`32`) + Dinámica del Rígido II (`30`) + MOA (`17`) + Fluidos (`14`) = **`305` ejercicios**.
* **Barrido Global y Compilación Final (2026-11-26):**
  * `node scripts/audit_exercises.mjs`: **`305` ejercicios**, `0` errores KaTeX, `0` errores de canon.
  * `python scripts/audit/scan_escapes.py`: `0` escapes rotos.
  * `node scripts/audit/test_all_canvases.mjs --all --no-responsive`: **`totalRoutes=305`**, **`routesWithCanvas=305`**, **`flagged=0`**, **`underscoreRoutes=[]`**.
  * `#/guias/fisica-1` en Edge CDP (`1400 px` y `375 px`): `305 / 305 RESUELTOS`, `8` guías completadas (`100%`), `horizOverflow=false`, `hasPdf=false`, `hasStars=false`.
  * `npx.cmd tsc --noEmit`: `exit=0`.
  * `npm.cmd run build`: `1979` módulos transformados en `13.66 s`, `exit=0`, **`0` chunks `> 1000 kB`** (chunks añadidos: `data-dinamica-rigido-1` `196.01 kB`, `data-dinamica-rigido-2` `197.73 kB`, `data-moa` `102.07 kB`, `data-fluidos` `82.19 kB`; mayor chunk `data-dinamica-base` `672.11 kB`).
* **Auditoría Integral de Canon Estricto Regla #0 y Pasada Didáctica `strategy` (2026-11-27, [`auditorias/AUDITORIA_CANON_RESUMEN.md`](auditorias/AUDITORIA_CANON_RESUMEN.md)):**
  * Unificación estricta al Resumen UTN en las 8 guías (`305` ejercicios), simulaciones Canvas (`dinamica-rigido/s1..s4` y `fluidos/`) y vistas (`guidesData.ts`, `CheatsheetsView.tsx`): `M_F` en lugar de `\tau`, `\gamma` en lugar de `\alpha`, `\delta` para densidad y `\rho = \delta g` solo para peso específico en `fluidos`, `L`/`E_c`/`E_p` en lugar de `W`/`K`/`U`, versores `\check{i}, \check{j}, \check{k}` (preservando `\hat{\tau}, \hat{n}` intrínsecos en `cinematica-22` y `cinematica-23`) y eliminación de fórmulas atajo cerradas en `referenceFormula` y pasos (deduciendo desde ecuaciones horarias, cardinales, choques 2×2, Bernoulli/continuidad y rotación/precesión).
  * **Pasada didáctica de visor (`#103`, `#110`–`#117`):** cobertura `305/305` de `strategy: { phenomenon, referenceSystem, roadmap }`, `splitKatexSystem`/`splitKatexDerivation`, modos `Paso a Paso` / `Hoja de Parcial` / `Lo intento yo`, `AttackPlanCard`, `GlossaryCompanion` y pulido de `explanation` + `\\implies`. `scripts/audit_exercises.mjs` ampliado para exigir `strategy` (`305/305`), KaTeX, Regla #0, ausencia de `_` literal fuera de `$...$` y ausencia de `.pdf` (tras corregir `@dr-s3` los 35 escapes `\\\'` en `dinamica.ts`: **0 errores KaTeX y 0 errores de canon en 305 ejercicios**); `scripts/audit/verify_fluidos.py` actualizado en P3 (`\delta`); `python scripts/audit/scan_escapes.py` con `0` escapes rotos; `npx.cmd tsc --noEmit` (`exit=0`); y los 7 verificadores numéricos con **0 discrepancias en 2026 verificaciones** (`verify_optica.py` 59, `verify_cinematica.py` 141, `verify_dinamica.py` 439, `verify_cinematica_rigido.py` 254, `verify_dinamica_rigido.py` 697, `verify_moa.py` 261, `verify_fluidos.py` 175).



