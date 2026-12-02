# Progreso de Expansión — Análisis Matemático I (UTN SalvaParciales)

**Estado global:** `318 / 318` ejercicios resueltos (**100,0%**)  
**Checkpoint activo:** **Checkpoint 10 — Cierre completo Análisis Matemático I (`318 / 318`, 100%) + Wave 9 (`623 / 623` totales c/ Física I) pusheado a `main`**.  
**Documentos rectores:** [CANON_AM1.md](file:///c:/Users/Dylan/Downloads/SalvaParciales/utn-salvaparciales/docs/CANON_AM1.md) · [GEMINI.md](file:///c:/Users/Dylan/Downloads/SalvaParciales/utn-salvaparciales/GEMINI.md) · [AGENTS.md](file:///c:/Users/Dylan/Downloads/SalvaParciales/utn-salvaparciales/AGENTS.md)

---

## 📊 Tablero de Avance por Práctica (10 Unidades — 318 Ejercicios)

> **Protocolo para `optimizer` y autores:** Actualizar la fila correspondiente y el contador global en cada entrega / push a GitHub.

| `unitId` | Práctica | Archivo(s) de datos (`src/data/exercises/am1/`) | Resueltos | Total | Avance | Estado | Última verificación / Commit |
|---|---|---|---|---|---|---|---|
| `am1-tp0` | TP 0 — Revisión de Funciones | `tp0.ts`, `tp0_s1.ts`, `tp0_s2.ts` | 17 | 17 | 100% | Completado (Checkpoint 1) | `ed94bc3` · `verify_am1_tp0.py` (135/135) + Canvas (17/17) |
| `am1-tp1` | TP 1 — Hiperbólicas, Aplicaciones y Topología | `tp1.ts`, `tp1_s1.ts`, `tp1_s2.ts` | 19 | 19 | 100% | Completado (Checkpoint 2) | `532af3f` · `verify_am1_tp1.py` (174/174) + Canvas (19/19) |
| `am1-tp2` | TP 2 — Límite Funcional | `tp2.ts`, `tp2_s1.ts`..`tp2_s4.ts` | 42 | 42 | 100% | Completado (Checkpoint 3) | `7cdbd3f` · `verify_am1_tp2.py` (345/345) + Canvas (42/42) |
| `am1-tp3` | TP 3 — Asíntotas y Continuidad | `tp3.ts`, `tp3_s1.ts`..`tp3_s4.ts` | 38 | 38 | 100% | Completado (Checkpoint 4) | `595ddc2` · `verify_am1_tp3.py` (284/284) + Canvas (38/38) |
| `am1-tp4-1` | TP 4 (1ª parte) — Derivada y Diferencial | `tp4_1.ts`, `tp4_1_s1.ts`..`tp4_1_s4.ts` | 50 | 50 | 100% | Completado (Checkpoint 5) | `91a1b54` · `verify_am1_tp4_1.py` (352/352) + Canvas (50/50) |
| `am1-tp4-2` | TP 4 (2ª parte) — Teoremas, Estudio y Taylor | `tp4_2.ts`, `tp4_2_s1.ts`..`tp4_2_s4.ts` | 39 | 39 | 100% | Completado (Checkpoint 6) | `a3dcfd5` · `verify_am1_tp4_2.py` (250/250) + Canvas (39/39) |
| `am1-tp5` | TP 5 — Primitivas y EDO | `tp5.ts`, `tp5_s1.ts`..`tp5_s3.ts` | 18 | 18 | 100% | Completado (Checkpoint 7) | `48727ce` · `verify_am1_tp5.py` (204/204) + Canvas (18/18) |
| `am1-tp6` | TP 6 — Integral Definida y Aplicaciones | `tp6.ts`, `tp6_s1.ts`..`tp6_s4.ts` | 37 | 37 | 100% | Completado (Checkpoint 9) | `78f6ec4` · `verify_am1_tp6.py` (248/248) + Canvas (37/37) |
| `am1-tp7` | TP 7 — Integrales Impropias | `tp7.ts`, `tp7_s1.ts`, `tp7_s2.ts` | 11 | 11 | 100% | Completado (Checkpoint 8) | `fd650e1` · `verify_am1_tp7.py` (80/80) + Canvas (11/11) |
| `am1-tp8` | TP 8 — Sucesiones, Series y Potencias | `tp8.ts`, `tp8_s1.ts`..`tp8_s4.ts` | 47 | 47 | 100% | Completado (Checkpoint 10) | `5818789` · `verify_am1_tp8.py` (328/328) + Canvas (47/47) |
| **TOTAL** | **Análisis Matemático I (10 Prácticas)** | `src/data/exercises/am1/index.ts` | **318** | **318** | **100,0%** | **100% Completado (623/623 c/ Física I)** | `5818789` (Checkpoint 10) |

---

## 🖼️ Activos de Auditoría Visual (Gitignored)

Generados con `python scripts/audit/render_am1_pdfs.py --dpi 150` (**246 páginas PNG**):

| Carpeta (`auditorias/`) | PDF fuente (`Analisis Matematico 1/`) | Páginas | Estado |
|---|---|---|---|
| `guia_am1_resumen1/` | `AM I - Resumen 1er parcial.pdf` | 26 / 26 | Renderizado e inspeccionado 100% |
| `guia_am1_resumen2/` | `AMI - Resumen 2do parcial.pdf` | 16 / 16 | Renderizado e inspeccionado 100% |
| `guia_am1_utnianos/` | `AM-I_UTNIANOS_PDF.pdf` | 100 / 100 | Renderizado e inspeccionado (índices, tablas, erratas) |
| `guia_am1_parte1/` | `Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf` | 67 / 67 | Renderizado y rangos TP 0–4b verificados |
| `guia_am1_parte2/` | `Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf` | 37 / 37 | Renderizado, rangos TP 5–8 y Apéndices verificados |

---

## ✅ Comandos de Verificación Obligatorios (Reglas #0, #4, #6 y #7)

Ejecutar antes de cada commit / checkpoint y registrar los resultados en este archivo:

1. **Regeneración de renders PNG (si faltan localmente):**
   ```powershell
   python scripts/audit/render_am1_pdfs.py --dpi 150
   ```
2. **Chequeo de tipos TypeScript:**
   ```powershell
   npx.cmd tsc --noEmit
   ```
3. **Auditoría KaTeX, Regla #0 Cronológica, `strategy` y macros españoles:**
   ```powershell
   node scripts/audit_exercises.mjs
   ```
   *(Debe mantener **0 errores** en los 305 ejercicios de Física I + 0 errores en AM1.)*
4. **Escaneo de escapes LaTeX rotos en archivos `.ts`:**
   ```powershell
   python scripts/audit/scan_escapes.py
   ```
5. **Compilación de producción (`vite build` + `manualChunks`):**
   ```powershell
   npm.cmd run build
   ```
6. **Verificación visual multipantalla y Canvas (`375 / 800 / 1400 px`, Claro/Oscuro):**
   ```powershell
   npm.cmd run test:canvas -- --subject am1
   # O filtrado por práctica:
   npm.cmd run test:canvas -- --unit am1-tp0
   ```
7. **Verificación simbólica cruzada (SymPy) para derivadas, primitivas, límites y series:**
   ```powershell
   python -c "import sympy as sp; print(sp.__version__)"
   ```

---

## 🚦 Checklist de Checkpoints

- [x] **Checkpoint 0 (Canon y Renders):** Script `scripts/audit/render_am1_pdfs.py`, 246 PNGs a 150 dpi, fe de erratas verificada con SymPy, `docs/CANON_AM1.md` y `docs/PROGRESO_AM1.md`.
- [x] **Checkpoint 0b (Infraestructura AM1):** Macros KaTeX, `am1MathEval.ts`, `MathFunctionLabCanvas.tsx`, `hypotheses` checklist, `array` intacto, acordeón `>4` incisos, rutas `#/am1/...` y `audit_exercises.mjs` integrados en `main` (`1ffb3a0`).
- [x] **Checkpoint 1 (1er Parcial — 166 ej.):** TP 0 (17) + TP 1 (19) + TP 2 (42) + TP 3 (38) + TP 4a (50) verificados y pusheados (`ed94bc3`, `532af3f`, `7cdbd3f`, `595ddc2`, TP 4a).
- [x] **Checkpoint 2 (2do Parcial Parte A — 94 ej.):** TP 4b (39) + TP 5 (18) + TP 6 (37) verificados y pusheados (`a3dcfd5`, `48727ce`, `78f6ec4`).
- [x] **Checkpoint 3 (2do Parcial Parte B + Cierre 318/318):** TP 7 (11) + TP 8 (47) verificados, auditoría completa `318/318` AM1 (`2400/2400` checks) + `305/305` Física I (`2026/2026` checks) + `auditorias/AUDITORIA_AM1_CANON.md` y push final a `main`.
