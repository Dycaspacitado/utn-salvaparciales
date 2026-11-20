# Reglas de Oro y Contexto Permanente - Plataforma UTN SalvaParciales

> **PROPÓSITO CENTRAL DEL PROYECTO:**  
> Plataforma académica universitaria de resolución rigurosa de guías y parciales de la Universidad Tecnológica Nacional (UTN) y universidades afines (FIUBA, Exactas).
> **Foco inicial absoluto (MVP):** Física I (Mecánica Clásica y Óptica) completada al 100% con excelencia antes de habilitar el resto de materias (Álgebra, AM1, AM2, PyE, Física II).

---

## 🛑 REGLA DE ORO #0: CANON MATEMÁTICO DE CÁTEDRA (RESÚMENES OFICIALES UTN)
1. **Fuente de verdad matemática obligatoria:** Todas las fórmulas, ecuaciones horarias, deducciones y convenios de signos deben provenir **estricta y exclusivamente** de los documentos oficiales ubicados en:
   `guias/Resumen - Física*.pdf` (particularmente `Resumen - Física 16.12.12 V.4.pdf` de Ciencias Básicas UTN FRBA).
2. **Prohibición de fórmulas inventadas o externas:** Queda terminantemente prohibido utilizar artificios, notaciones o fórmulas de libros extranjeros o autores externos que no figuren en los resúmenes de cátedra.
3. **Cita explícita de fórmula:** Toda resolución debe identificar la fórmula canónica de la cátedra utilizada (ej: Ley de Snell, Fórmula de Descartes $\frac{1}{x} + \frac{1}{x'} = \frac{1}{F}$, Lámina de caras paralelas $d = \frac{e}{\cos r} \sin(i-r)$, Convención $X^+$ a la izquierda, Ecuaciones horarias estándar de MRUV).

---

## 🎨 REGLA DE ORO #1: SISTEMA DE DISEÑO DUAL OBLIGATORIO (FIGMA SPEC)
El proyecto implementa fielmente los mockups de Figma ubicados en `IdeasFigma/` en sus **dos modalidades nativas**:
1. **Modo A: Editorial Crisp Light (Modo Claro):**
   - Fondos: Blanco puro (`#ffffff`) y pizarra suave (`#f8fafc` / `#f1f5f9`).
   - Texto: Pizarra oscuro (`#0f172a`), tipografía académica legible.
   - Tarjetas de "Trampas de Examen": Fondo pastel carmesí (`#fff1f2`), borde `#fecdd3`, texto `#9f1239`.
   - Tarjeta de "Consejo de Cátedra": Fondo azul cielo (`#eff6ff`), borde `#bfdbfe`.
   - Botón principal de acción: Azul noche / slate (`#0f172a`) con texto blanco.
2. **Modo B: Warm Amber & Charcoal (Modo Oscuro):**
   - Fondos: Grafito profundo y charcoal (`#0d0f12`, `#121316`).
   - Acentos: Ámbar dorado cálido (`#f59e0b`, `#fbbf24`), resplandor sutil.
   - Tarjetas de "Trampas de Examen": Borde ámbar/rojo con acento oscuro.
   - Bordes: `border-neutral-800`.
3. **Persistencia e Interactividad:** Switch de tema Día/Noche en la Navbar, persistido en `localStorage` mediante clase `dark` en Tailwind.

---

## 🔬 REGLA DE ORO #2: FIDELIDAD FÍSICA 1:1 EN CADA SIMULACIÓN / CANVAS
1. **Prohibición de cajas genéricas:** Si el enunciado describe un tren, se dibuja un tren en vías; si describe una refracción en prisma o lámina de caras paralelas, el haz de luz se refracta con el ángulo exacto $\theta_r$ y se trazan las normales punteadas; si describe un tiro balístico, la trayectoria es una parábola física real calculada punto a punto.
2. **Interactividad y telemetría completa:**
   - Botón Play / Pausa y botón de Reinicio.
   - Slider de control temporal continuo.
   - Botón de salto al evento clave (*"Saltar al Encuentro"*, *"Saltar al Impacto"*).
   - Telemetría en tiempo real con valores numéricos y unidades del Sistema Internacional (SI).
3. **Adaptabilidad Dual en Canvas:** El canvas renderiza sobre fondo técnico claro con grilla milimetrada en Modo Claro, y sobre fondo oscuro espacial de alto contraste en Modo Oscuro.

---

## 📑 REGLA DE ORO #3: ESTRUCTURA DEL VISOR DE EJERCICIO RESUELTO (FIGMA)
Todo ejercicio presentado en la plataforma debe respetar los módulos del diseño de Figma:
1. **Header & Breadcrumbs:** `Facultad / Materia / Guía / Ejercicio`, badges de *Frecuencia en Exámenes* (ej: `85% Alta`), *Dificultad*, *Validado por Cátedra* y botón *Descargar PDF*.
2. **Selector de Unidad (`UnitView.tsx`) y Sidebar Izquierdo (Índice y Cátedra):** El selector de ejercicios por unidad debe disponerse en grilla compacta horizontal de izquierda a derecha (**5 cards por fila en escritorio** `lg:grid-cols-5`, adaptable en tablet/móvil, con buscador rápido y `data-audit-card="unit-exercise-card"`). Cada ejercicio debe definir tanto `shortTitle` ($\le 40$ caracteres, título breve) como `shortSummary` (síntesis descriptiva de ~105–145 caracteres fiel al enunciado para ocupar la tarjeta sin vacío vertical) y que entre completo en la card sin truncamiento `...` (`line-clamp-*` prohibido en cards de unidad). Dentro del visor, el índice lateral muestra la lista de ejercicios (`Problema {ex.number}`), widget *"Consejo de Cátedra"* y tarjeta *"Fórmula de Referencia"*.
3. **Bloque Central - Enunciado Oficial:** Texto idéntico a las guías oficiales con variables de borde destacadas en pastillas interactivas (sin exponer nombres de archivos `.pdf`).
4. **Bloque Central - Simulación Interactiva 1:1:** Canvas dinámico con controles.
5. **Desarrollo Metodológico Paso a Paso (01 a 05):**
   - Pasos numerados con títulos técnicos (ej: *01 Verificación de Hipótesis*, *02 Cálculo Analítico*, *03 Técnica de Examen*, *04 Sustitución y Resultado*, *05 Comprobación Cruzada*).
   - KaTeX cromático con colores semánticos para variables.
   - Caja dorada/azul destacada con el resultado final.
6. **Trampas y Errores Típicos en Exámenes:** Tarjetas de alerta que explican los 2 o 3 errores comunes por los que los profesores anulan el ejercicio en un parcial.
7. **Consultas y Discusión de Cátedra:** Hilo de preguntas frecuentes con soporte KaTeX.

---

## 🛡️ REGLA DE ORO #4: PROTOCOLO ANTI-CAÍDAS Y PERSISTENCIA DE CONTEXTO
1. **El estado nunca vive en la memoria de la conversación:** El estado del proyecto vive en el archivo `ESTADO_ACTUAL.md` en la raíz del repositorio.
2. **Contenido de `ESTADO_ACTUAL.md`:**
   - Censo exacto de ejercicios terminados y pendientes.
   - Sprint activo y tarea inmediata.
   - Últimos commits de Git.
3. **Procedimiento ante reinicio o caída de chat:**
   Cualquier agente que inicie una nueva sesión debe comenzar leyendo `GEMINI.md` y `ESTADO_ACTUAL.md` para continuar inmediatamente desde la última línea de código sin requerir re-explicaciones.

---

## 🚫 REGLA DE ORO #5: PROTOCOLO DE CERO SUPERPOSICIÓN EN DCL Y SIMULACIONES (ZERO-COLLISION LAYOUT PROTOCOL)
1. **Invariante de Cero Superposición:** Ningún rótulo, pastilla (`pill`), número ni vector puede superponerse con otro elemento textual o gráfico en ningún fotograma de la animación ni en reposo.
2. **Separación Ontológica Estricta (Fuerzas vs Cinemática):** La aceleración $\vec{a}$ y la velocidad $\vec{v}$ **NO son fuerzas** y queda terminantemente prohibido dibujarlas compartiendo el lomo o el origen de los vectores de fuerza del DCL ($\vec{N}, \vec{P}, \vec{F}, \vec{f}_r$). Se ubican siempre en un carril paralelo dedicado (desplazado fuera del cuerpo), en un indicador flotante o en el HUD.
3. **Anclaje Periférico de Rótulos de Fuerzas (`labelPosition: 'end'`):** Las etiquetas de fuerzas deben situarse en la punta exterior del vector (`end`) alejándose del cuerpo, jamás en el punto medio ni sobre el móvil.
4. **Asignación Angular por Cuadrantes Libres:** Cada vector de fuerza debe tener un cuadrante de 90° reservado para su etiqueta (ej: $\vec{P}$ abajo, $\vec{N}$ normal hacia arriba-izquierda, $\vec{F}$ hacia arriba-derecha).
5. **Altura Mínima Obligatoria de Canvas:** Los lienzos interactivos deben tener altura vertical garantizada (`h-[480px] sm:h-[520px]`). Queda prohibido `aspect-[2/1]`.
6. **DCL Desacoplado o Selector Multi-Vista:** En problemas con $\ge 3$ fuerzas concurrentes u oblicuas, el simulador debe ofrecer conmutador de vista (`Montaje Físico 1:1` vs `DCL Canónico Ejes X'-Y'`) para garantizar claridad pedagógica total.

---

## 📐 REGLA DE ORO #6: TIPOGRAFÍA MATEMÁTICA DE SUBÍNDICES, TARJETAS DOM SIN DESBORDE Y AUDITORÍA AUTOMÁTICA MULTICAPA
1. **Subíndices tipográficos obligatorios en DOM y Canvas:**
   - Ningún variable física debe mostrarse con guion bajo literal (`P_A`, `N_AB`, `f_mesa`, `μ_e`). Todo texto académico (enunciados, títulos, pasos, notas, trampas, consejos, fórmulas de referencia, discusiones y `DclNomenclatureCard`) se renderiza mediante `FormattedMathText` / `KaTeXMath`.
   - En Canvas, toda etiqueta con subíndices o subetiquetas se dibuja mediante `drawVectorArrow` / `VectorUtils.ts` (`splitSubscriptRuns` + `measureAndLayoutRuns` con escala `0.76×`) e instalada la guardia automática en `useCanvasThemeResize` (`installCanvasLayoutGuard`), evitando anchos fijos de paneles laterales cuando el lienzo es compacto (`width < 620 px`).
2. **Tarjetas DOM `[data-audit-card]` sin truncamientos ni desbordes:**
   - Prohibido truncar títulos importantes con `line-clamp-1` o `truncate` junto a insignias sin apilar/envolver (`flex-wrap`, `break-words`, `overflow-hidden`, `max-w-full overflow-x-auto` en fórmulas bloque con `shrink-0` en íconos y grilla dinámica en `ExamTrapsCard`). Toda tarjeta debe portar `data-audit-card` para que `collectDomCardIssues()` detecte cualquier exceso horizontal.
3. **Aislamiento de estado, cero nombres `.pdf` y verificación obligatoria (`npm run test:canvas`):**
   - Prohibido renderizar nombres de archivos `.pdf` (`pdfFilename`, `sourcePdf`, `canonDoc` terminado en `.pdf`) en cualquier vista o tarjeta visible al estudiante; quedan solo como metadatos internos.
   - Cada bloque dependiente del ejercicio en `ExerciseDetailView.tsx` lleva `key` ligada a `exercise.id` (y `useEffect` en subcomponentes con estado interno), preservando el scroll del índice lateral (`Problema {ex.number}` único sin filtros redundantes).
   - Al ejecutar `npm run test:canvas -- <ruta>`, la suite corre automáticamente sobre `375 / 800 / 1400 px` Claro/Oscuro verificando Canvas (`check_canvas.js`), tarjetas DOM (`collectDomCardIssues()`, `**` literal y nombres `.pdf` visibles) y transiciones en caliente entre ejercicios (`collectStaleRouteIssues()`).
