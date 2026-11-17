# AGENTS.md - Directrices de Inteligencia Artificial para UTN SalvaParciales

Este repositorio utiliza el framework **BMAD Method** (Breakthrough Method for Agile AI-Driven Development) y el asistente **Antigravity**.

## Instrucciones Críticas para Todo Agente
1. **Lectura obligatoria:** Antes de proponer o ejecutar cualquier cambio, lee atentamente [GEMINI.md](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/GEMINI.md) y [ESTADO_ACTUAL.md](file:///c:/Users/User/Desktop/Pagina%20web%20UTN%20SalvaParciales/ESTADO_ACTUAL.md).
2. **Canon Matemático (Regla #0):** Fórmulas extraídas únicamente de `Resumen - Física` de UTN FRBA en `guias/`.
3. **Diseño Dual (Regla #1):** Modo Claro (Editorial Crisp Light) y Modo Oscuro (Warm Amber & Charcoal) conforme a las capturas de `IdeasFigma/`.
4. **Física 1:1 (Regla #2):** Simulaciones interactivas en Canvas/SVG con auto-fit y telemetría completa.
5. **Visor Figma (Regla #3):** Estructura paso a paso con advertencia de trampas de examen y fórmulas de cátedra.
6. **Protocolo Anti-Caídas (Regla #4):** Cada entrega o finalización de ejercicio debe actualizar `ESTADO_ACTUAL.md` y verificar compilación limpia (`npm run build`). `ESTADO_ACTUAL.md` solo registra como verificado lo que se comprobó según la Regla #6.
7. **Cero Superposición en DCL (Regla #5):** Ninguna pastilla de fuerza, aceleración o texto puede superponerse en ningún frame. Separación ontológica estricta: la aceleración no compite con las fuerzas del DCL, los rótulos se anclan en los extremos (`end`), y se provee conmutador de DCL desacoplado en sistemas de $\ge 3$ fuerzas.
8. **Verificación de Simulaciones (Regla #6):** Ninguna simulación se da por terminada sin comprobarla en el navegador, ejecutando `npm run test:canvas -- <ruta>` (que inyecta `scripts/audit/check_canvas.js` incluyendo detección de texto, recuadros y flechas atravesando rótulos/cajas en Modo Claro/Oscuro y distintos anchos) y mirando las capturas para validar física y legibilidad.
   - **Qué recorrer:** todas las figuras, vistas y modos, con los controles en su valor por defecto y en sus extremos.
   - **Dónde:** canvas de unos 280, 570 y 810 px de ancho, en modo claro y oscuro. Debe redibujarse al cambiar de tamaño o de tema.
   - **Sin posiciones fijas:** las pastillas se ubican a partir del ancho del texto y de los bordes de bloques y paneles. Si no entra todo, se oculta lo secundario; nada se pisa ni se sale de su panel.
   - **Mismos números que el texto:** g = 10 m/s²; sen 37° = 0,6 y cos 37° = 0,8 (nunca `Math.sin(37°)`). Los valores se calculan con la misma fórmula del ejercicio. Si un rótulo depende de un control, se calcula; los fijos, como "Oficial", se muestran solo con los valores de la guía.
   - **Física del dibujo:** en cada DCL, las fuerzas dibujadas deben cumplir ΣF = m·a con la aceleración que se muestra, y cada cuerpo lleva solo las fuerzas que actúan sobre él.
   - **Fiel a la guía:** la figura se compara con el PDF escaneado, no con el enunciado transcripto.
   - **Evidencia:** decir qué se recorrió y qué no. No escribir "sin superposición" o "verificado" sin haberlo medido o visto.
