# Auditoría Matemática y de Canon Estricto (Regla #0) — Catálogo Completo (305 Ejercicios)

**Fecha:** 2026-11-27  
**Auditor:** `@math-auditor`  
**Alcance:**
- **305 ejercicios** de las 8 guías oficiales de Física I en `src/data/exercises/*.ts` (Óptica 16, Cinemática 32, Dinámica 152, Cinemática del Cuerpo Rígido 12, Dinámica del Cuerpo Rígido I 32, Dinámica del Cuerpo Rígido II 30, MOA 17, Fluidos 14).
- **Simulaciones Canvas** de `src/components/simulations/dinamica-rigido/s1/`..`s4/` y `src/components/simulations/fluidos/`.
- **Herramientas de verificación:** `scripts/audit_exercises.mjs`, `scripts/audit/scan_escapes.py` y los 7 verificadores numéricos `scripts/audit/verify_*.py`.

**Fuente canónica oficial:** `guias/Resumen - Física*.pdf` (Regla #0 de `GEMINI.md`).

---

## 1. Blindaje Automático Agregado en `scripts/audit_exercises.mjs`

Se amplió `scripts/audit_exercises.mjs` con la sección de validación estricta de **Regla #0** sobre todos los campos textuales y matemáticos de cada ejercicio (`statement`, `referenceFormula`, `steps`, `sections`, `glossary`, `initialData`, `examTraps`, `catedraAdvice`, `qaDiscussion`), con salida no nula (`process.exitCode = 1`) ante cualquier infracción:

1. **Momento de fuerza (`M_F`) vs `\tau` (`9a`):** prohíbe `\tau` en todo el catálogo, con la única excepción canónica del versor tangente intrínseco `\hat{\tau}` en `cinematica-22` y `cinematica-23` (Resumen pág. 7).
2. **Versores cartesianos (`9b`):** prohíbe `\hat{i}`, `\hat{j}`, `\hat{k}` y `\hat{\imath}`, `\hat{\jmath}` (unificados a `\check{i}`, `\check{j}`, `\check{k}`).
3. **Aceleración angular (`\gamma` vs `\alpha`, `9c`):** prohíbe `\alpha` utilizado como aceleración angular (conservando los usos válidos como ángulo geométrico, `\Delta\alpha` o ángulos críticos `\alpha_c`).
4. **Densidad (`\delta`) vs Peso específico (`\rho = \delta g`) en Fluidos (`9d`):** prohíbe `\rho` como densidad de masa en la unidad `fluidos`; solo se admite `\delta`, o `\rho` en ejercicios que explicitan peso específico `\rho = \delta g` (`fluidos-05` y `fluidos-06`).
5. **Trabajo (`L`) y Energías (`E_c`, `E_p`) (`9e`):** prohíbe `W` (trabajo mecánico), `K` (energía cinética) y `U` (energía potencial) en fórmulas matemáticas (sustituidos por `L`, `E_c`, `E_p` / `E_{PG}` / `E_{PE}`).
6. **Fórmulas atajo cerradas en `referenceFormula` (`9f`):** bloquea fórmulas cerradas sin deducción desde ecuaciones primarias del Resumen (`v^2 - v_0^2 = 2a\Delta x`, `\omega^2 - \omega_0^2 = 2\gamma\Delta\theta`, `(m_1 - m_2)/(m_1 + m_2)`, masa reducida `\mu`, König relativo, rodadura pre-despejada `g\sin\alpha/(1+...)`, Venturi cerrado `1-(A_2/A_1)^2` / `1-(D_2/D_1)^4`, alcance cerrado `v_0^2\sin(2\theta)/g`).
7. **Plan de Ataque (`strategy: { phenomenon, referenceSystem, roadmap }`, `8b` + `9g`):** exige los tres campos no vacíos en los `305/305` ejercicios, valida toda expresión matemática con `checkTextKatex` y Regla #0 (`9a`–`9e`), y bloquea guiones bajos literales `_` fuera de `$...$` y referencias `.pdf`.

---

## 2. Hallazgos Detectados y Resueltos Durante la Auditoría

1. **Aserción de texto heredada en `scripts/audit/verify_fluidos.py` (línea 133):**
   - El verificador de Fluidos P3 aún esperaba la cadena literal `\\frac{1}{4}\\rho g A (h_2 - h_1)^2` tras la migración de `fluidos.ts` a densidad `\delta`.
   - **Resolución:** actualizado por `@math-auditor` a `\\frac{1}{4}\\delta g A (h_2 - h_1)^2`, manteniendo intactas las verificaciones numéricas (`0 discrepancias de 175`).
2. **Dos escapes LaTeX simples tras la edición de Regla #0 en Dinámica (`#94` -> `#95`):**
   - `src/data/exercises/dinamica_p120_p136.ts:1778` (`qa-din-131`): `($\sum F_{ext}=0$)` tenía barra invertida simple (`\s` interpretado como `s` en JS).
   - `src/data/exercises/dinamica_p137_p152.ts:620` (`dinamica-140`): `'\\frac{1}{2} V^{\'\,2} = ...'` tenía `\,` con barra simple.
   - **Resolución:** reportado a `@moa-author` (`#94`) y corregido (`#95`, `\\sum` y `\\,`).
3. **35 errores de parseo KaTeX en `strategy` de `src/data/exercises/dinamica.ts` tras la pasada didáctica (`#119` -> `#120`):**
   - En `dinamica-08, 10, 11, 20, 21, 41, 42, 44, 45, 46, 47, 51, 53, 54` (22 líneas entre `1413` y `11146`), las primas dentro de strings `'...'` estaban escritas como `\\\'` (evaluado a `\'` en JS y rechazado por KaTeX como `Expected group as argument to '\''`).
   - **Resolución:** reportado a `@dr-s3` (`#119`) y corregido (`#120`, reemplazando `\\\'` por `\'`). En `cinematica-23`, se habilitó `\hat{\tau}` en `9a` como versor tangente intrínseco canónico de pág. 7 junto a `cinematica-22`.

---

## 3. Auditoría de Canvas (`dinamica-rigido/s1..s4` y `fluidos/`)

- Barrido sobre los Canvas de `src/components/simulations/dinamica-rigido/s1/`, `s2/`, `s3/`, `s4/` y `src/components/simulations/fluidos/`:
  - **0 ocurrencias** residuales de `\tau` / `τ`.
  - **0 ocurrencias** residuales de `W` para trabajo mecánico ni de `K` / `U` para energías.
  - **0 ocurrencias** de `ρ` como densidad de masa en `fluidos/` (unificado a `δ`, y conservando `ρ = δ·g` únicamente donde corresponde a peso específico).

---

## 4. Resultados Finales Tras la Última Edición

| Verificación / Script | Alcance | Resultado observado |
|---|---|---|
| `node scripts/audit_exercises.mjs` | **305 ejercicios** (8 unidades) + KaTeX + campos obligatorios + `strategy` (`305/305`) + Regla #0 | **0 errores KaTeX, 0 errores de Canon y Campos Obligatorios** (`exit 0`) |
| `python scripts/audit/scan_escapes.py` | Todos los archivos `src/data/exercises/*.ts` | **0 escapes LaTeX rotos** (`exit 0`) |
| `npx.cmd tsc --noEmit` | Compilación de tipos TypeScript (`strategy` y UI didáctica) | **Sin errores** (`exit 0`) |
| `python scripts/audit/verify_optica.py` | Óptica Geométrica (P1–P16) | **ERRORES: 0 de 59** (`exit 0`) |
| `python scripts/audit/verify_cinematica.py` | Cinemática del Punto Material (P1–P31 + Integrador) | **ERRORES: 0 de 141** (`exit 0`) |
| `python scripts/audit/verify_dinamica.py` | Dinámica del Punto Material (P1–P152) | **0 discrepancias de 439** (`0` en texto, `0` en simulaciones; `exit 0`) |
| `python scripts/audit/verify_cinematica_rigido.py` | Cinemática del Cuerpo Rígido (P1–P12) | **0 discrepancias de 254 verificaciones** (`exit 0`) |
| `python scripts/audit/verify_dinamica_rigido.py` | Dinámica del Cuerpo Rígido I y II (P1–P62) | **0 discrepancias de 697 verificaciones** (`exit 0`) |
| `python scripts/audit/verify_moa.py` | Movimiento Oscilatorio Armónico (P1–P17) | **0 discrepancias de 261 verificaciones** (`exit 0`) |
| `python scripts/audit/verify_fluidos.py` | Fluidos: Hidrostática e Hidrodinámica (P1–P14) | **0 discrepancias de 175 verificaciones** (`exit 0`) |

**Totales verificados:** **305/305 ejercicios** con `0` errores de KaTeX, `0` escapes rotos, `0` infracciones de Canon Regla #0 y **`2026 / 2026` verificaciones numéricas/textuales aprobadas sin discrepancias** en los 7 scripts.
