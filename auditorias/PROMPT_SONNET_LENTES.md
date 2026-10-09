# Prompt para la sesión de corrección (Sonnet): convención de lentes en Óptica P12–P16

Copiar y pegar en una sesión nueva con el modelo **Sonnet**, abierta en esta carpeta:

---

Leé `auditorias/AUDITORIA_OPTICA.md`, en particular los hallazgos 4 a 9. Tu tarea es aplicar esas correcciones en `src/data/exercises/optica.ts` y en las simulaciones de lentes, sin cambiar ningún resultado numérico final.

**Canon obligatorio** (Resumen de cátedra V.4, pág. 2; ya está transcripto en el informe):
- Espejos: `1/x + 1/x' = 1/F`, `A = -x'/x`, `F = R/2`.
- Lentes: `1/x - 1/x' = 1/F`, `A = x'/x`, `P = 1/F`. X+ hacia la izquierda: la imagen **virtual** (del mismo lado que el objeto) tiene `x' > 0` y la imagen **real** tiene `x' < 0`.

**Qué hacer:**
1. **P12 a P16 (lentes):** reescribir los pasos (`formulaKatex`, `substitutionKatex`, `resultKatex`, `didacticNotes`), el glosario y `initialData` usando `x, x', F` y la fórmula de lentes del canon.
   - Valores esperados: P12 `x' = +10 cm` (virtual), `A = +2`. P13 `x' = +50 cm`, `F = -100 cm`, `A = +0,5`. P14 `x' = -12` / `-6 cm` (reales), `A = -2` / `-0,5`. P15 `x'₁ = -30 cm`, `x₂ = 10 cm`, `x'₂ = -40 cm`, `A₁ = -1,5`, `A₂ = -4`, `A = +6`. P16 `A = -24`, `x' = -24x`, `x = 10 cm`, `d = 250 cm`.
   - Los módulos (30 cm, 40 cm, 250 cm, etc.) no cambian. En los textos que responden "a qué distancia", informar el módulo y aclarar el signo.
   - Cuidar la coherencia interna: la `referenceFormula`, las trampas y el Q&A ya citan el canon. Revisar que la trampa del P12 ya no contradiga los pasos.
2. **P4 a P6 (espejos):** cambiar la notación `p, q, f` por `x, x', F`. Los signos ya son correctos.
3. **Hallazgos menores 6 a 9 del informe:** P11 (derivar α = 180° − 90° − 65°, con los datos 90° y 65°), P10 (`referenceFormula`), P11 (cita de canon), P5 y P1 (redacción).
4. **Simulaciones de lentes:** `ThinLensMagnifierCanvas`, `DivergingLensAntCanvas`, `BesselLensPositionsCanvas`, `DoubleLensBenchCanvas` y `SlideProjectorCanvas`, en `src/components/simulations/`. Alinear rótulos y telemetría con el canon (`x'` positivo = virtual). No cambiar la geometría dibujada.

**Reglas:**
- Todo LaTeX en `explanation`, `didacticNotes`, `keyTakeaway` y textos debe ir entre `$...$`: `FormattedMathText` no renderiza lo que está fuera.
- Al terminar:
  - actualizar en `scripts/audit/verify_optica.py` los valores con signo que cambien (P12–P16) y correr `python scripts/audit/verify_optica.py`, que debe dar 0 errores;
  - correr `npm run build`, que debe terminar limpio;
  - verificar en el navegador los ejercicios `optica-12` a `optica-16` (sin LaTeX crudo y sin `.katex-error`);
  - marcar los hallazgos 4 a 9 como corregidos en la tabla de estado del informe y actualizar la nota de Óptica en `ESTADO_ACTUAL.md`.
- No toques los docentes, el Q&A ni los sellos de "validado" (hallazgo 11): se reemplazan más adelante en otra tarea.
