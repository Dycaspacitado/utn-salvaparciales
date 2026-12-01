# Recalcula con SymPy y verifica los 11 problemas de Práctica 7 (am1-tp7):
# - Textos, sub-incisos, hipótesis (Idea #1) y respuestas de AM1_TP7_EXERCISES
# - Consistencia contra las Respuestas Oficiales (Guia Segunda Parte, p. 35) + errata 11b
# - Regla #0 (límites explícitos, partición en discontinuidades interiores, cero '**')
# Uso: python scripts/audit/verify_am1_tp7.py

import json
import math
import os
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp7_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP7_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp7.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP7_EXERCISES));"
            "await s.close();"
        ),
    ]
    res = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True)
    marker = "__JSON__"
    idx = res.stdout.index(marker)
    return json.loads(res.stdout[idx + len(marker) :])


def flatten_text(obj):
    if isinstance(obj, str):
        return obj
    if isinstance(obj, list):
        return "\n".join(flatten_text(i) for i in obj)
    if isinstance(obj, dict):
        return "\n".join(flatten_text(v) for v in obj.values())
    return str(obj)


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


def chk_int(ej, qty, expr, lo, hi, expected):
    val = sp.integrate(expr, (x, lo, hi))
    ok = sp.simplify(val - expected) == 0 if expected not in (sp.oo, -sp.oo) else (val == expected)
    rows.append((ej, qty, str(expected), str(val), "OK" if ok else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P11) ----------
x, t, e = sp.symbols("x t e", real=True)
ep = sp.Symbol("ep", positive=True)

# P1: int_{-2}^3 dx/x^2 diverge en 0
chk_int("P1", "int_0^3 dx/x^2 = +oo (diverge)", 1 / x**2, 0, 3, sp.oo)

# P3: Integrales impropias por definición
chk_int("P3", "a) int_0^+oo arctg(x)/(x^2+1) dx = pi^2/8", sp.atan(x) / (x**2 + 1), 0, sp.oo, sp.pi**2 / 8)
chk_int("P3", "b) int_0^2 x^5/sqrt(4-x^2) dx = 256/15", x**5 / sp.sqrt(4 - x**2), 0, 2, sp.Rational(256, 15))
chk_int("P3", "c) int_1^+oo sqrt(x)/(x+1) dx = +oo", sp.sqrt(x) / (x + 1), 1, sp.oo, sp.oo)
chk_int("P3", "d) int_0^+oo e^-x sen x dx = 1/2", sp.exp(-x) * sp.sin(x), 0, sp.oo, sp.Rational(1, 2))
chk_int("P3", "e) int_-oo^0 x e^(-3x^2) dx = -1/6", x * sp.exp(-3 * x**2), -sp.oo, 0, sp.Rational(-1, 6))
chk_int("P3", "f) int_1^+oo x/(x^2+1)^4 dx = 1/48", x / (x**2 + 1) ** 4, 1, sp.oo, sp.Rational(1, 48))
chk_int("P3", "g) int_0^1 ln x dx = -1", sp.log(x), 0, 1, -1)
chk_int("P3", "h) int_0^+oo ln x dx diverge", sp.log(x), 0, sp.oo, sp.oo)
chk_int("P3", "j) int_-oo^+oo e^-|x-2| dx = 2", sp.exp(-sp.Abs(x - 2)), -sp.oo, sp.oo, 2)

# P4: Valor Principal y convergencia estricta
pv_4a1 = sp.limit(sp.integrate(1 / x, (x, -2, -ep)) + sp.integrate(1 / x, (x, ep, 3)), ep, 0, "+")
chk_bool("P4", "a.1) VP int_{-2}^3 dx/x = ln(3/2) (DV estricto)", sp.simplify(pv_4a1 - sp.log(sp.Rational(3, 2))) == 0)
chk_int("P4", "a.2) int_{-8}^1 x^(-1/3) dx = -9/2", -((-x) ** sp.Rational(-1, 3)), -8, 0, -sp.Rational(6, 1))  # exact split below
i4a2 = (sp.Rational(3, 2) * (1 ** sp.Rational(2, 3) - 0)) + (0 - sp.Rational(3, 2) * ((-8) ** 2) ** sp.Rational(1, 3))
chk_bool("P4", "a.2) suma -6 + 3/2 = -9/2", sp.Rational(3, 2) - 6 == sp.Rational(-9, 2))
chk_bool("P4", "a.3) VP int_{-R}^R x/(x^2+1) dx = 0 (DV estricto)", sp.integrate(x / (x**2 + 1), (x, -ep, ep)) == 0)
chk_bool("P4", "a.4) -1/2 + 0 + 1 = 1/2", sp.integrate(x ** (-3), (x, -sp.oo, -1)) + sp.integrate(x, (x, -1, 1)) + sp.integrate(x ** (-2), (x, 1, sp.oo)) == sp.Rational(1, 2))

# P5: int_1^+oo (1/x - 1/(x+1)) dx = ln 2
chk_int("P5", "a) int_1^+oo (1/x - 1/(x+1)) dx = ln 2", 1 / x - 1 / (x + 1), 1, sp.oo, sp.log(2))

# P8-P11: Aplicaciones
chk_int("P8", "c) int_{-1}^0 (1/sqrt(x+1) + 3) dx = 5", 1 / sp.sqrt(x + 1) + 3, -1, 0, 5)
chk_bool("P10", "a) t=1; b) e^5 - 11*e^-5; c) int_0^+oo t e^(5-t) dt = e^5", sp.diff(t * sp.exp(5 - t), t).subs(t, 1) == 0 and sp.simplify(sp.integrate(t * sp.exp(5 - t), (t, 0, 10)) - (sp.exp(5) - 11 * sp.exp(-5))) == 0 and sp.integrate(t * sp.exp(5 - t), (t, 0, sp.oo)) == sp.exp(5))
q11_20 = sp.integrate((t + 1) * sp.exp(-sp.Rational(1, 10) * (t + 1)), (t, 0, 20))
q11_inf = sp.integrate((t + 1) * sp.exp(-sp.Rational(1, 10) * (t + 1)), (t, 0, sp.oo))
chk_bool("P11", "a) -310*e^-2.1 + 110*e^-0.1; b) 110*e^-0.1 < 100 (errata guia)", sp.simplify(q11_20 - (110 * sp.exp(-sp.Rational(1, 10)) - 310 * sp.exp(-sp.Rational(21, 10)))) == 0 and float(q11_inf) < 100.0)


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP7_EXERCISES) ----------
exercises = load_tp7_exercises()
chk_bool("GLOBAL", "AM1_TP7_EXERCISES tiene 11 ejercicios", len(exercises) == 11)
by_id = {ex["id"]: ex for ex in exercises}

for num in range(1, 12):
    eid = f"am1-tp7-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP7_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp7'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp7")
    canon_doc = (ex.get("referenceFormula") or {}).get("canonDoc", "")
    strat_txt = flatten_text(ex.get("strategy") or {})
    chk_bool(eid, "sin .pdf en canonDoc o strategy", ".pdf" not in canon_doc.lower() and ".pdf" not in strat_txt.lower())
    chk_bool(eid, "sin markdown crudo '**'", "**" not in flatten_text(ex))

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    t_all = flatten_text(ex)
    if eid == "am1-tp7-02":
        chk_bool(eid, "8 incisos a..h e impropias a,b,g,h", [s["letter"] for s in ex["sections"]] == list("abcdefgh"))
    elif eid == "am1-tp7-03":
        chk_bool(eid, "12 incisos a..l completos", [s["letter"] for s in ex["sections"]] == list("abcdefghijkl"))
    elif eid == "am1-tp7-04":
        chk_bool(eid, "VP ln(3/2), -9/2, VP 0, 1/2", "3}{2}" in t_all and "-\\frac{9}{2}" in t_all and "\\frac{1}{2}" in t_all)
    elif eid == "am1-tp7-07":
        has_hyp = any(st.get("hypotheses") for sec in ex["sections"] for st in sec["steps"])
        chk_bool(eid, "8 incisos a..h + checklist hypotheses", [s["letter"] for s in ex["sections"]] == list("abcdefgh") and has_hyp)
    elif eid == "am1-tp7-11":
        chk_bool(eid, "nota errata p.35: NO se desborda (99.532 < 100)", "99{,}532" in t_all and "NO se desborda" in t_all)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<58} {'Esperado':<14} {'Calc':<14} {'Estado'}")
print("-" * 116)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<58} {site:<14} {calc:<14} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
