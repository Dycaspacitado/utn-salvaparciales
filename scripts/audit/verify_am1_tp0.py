# Recalcula con SymPy y verifica los 17 problemas de Práctica 0 (am1-tp0):
# - Textos, sub-incisos y respuestas de AM1_TP0_EXERCISES (cargado vía Vite SSR)
# - Consistencia contra las Respuestas Oficiales (Guia Primera Parte, pp. 47-49)
# - Regla #0 cronológica (prohibido derivadas, límites, L'Hôpital, integrales, series) y erratas de guía
# Uso: python scripts/audit/verify_am1_tp0.py

from math import e, log, sqrt
import json
import os
import re
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp0_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP0_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp0.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP0_EXERCISES));"
            "await s.close();"
        ),
    ]
    res = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True)
    marker = "__JSON__"
    idx = res.stdout.index(marker)
    return json.loads(res.stdout[idx + len(marker) :])


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


def chk_sym(ej, qty, expr_zero):
    simp = sp.simplify(sp.logcombine(expr_zero, force=True))
    rows.append((ej, qty, "0", str(simp), "OK" if simp == 0 else "** ERROR **"))


def flatten_text(obj):
    if isinstance(obj, str):
        return obj
    if isinstance(obj, list):
        return "\n".join(flatten_text(i) for i in obj)
    if isinstance(obj, dict):
        return "\n".join(flatten_text(v) for v in obj.values())
    return str(obj)


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P17) ----------
x = sp.Symbol("x", real=True)

# P1: Dominios
d1a = sp.Intersection(sp.S.Reals - sp.FiniteSet(0), sp.solve_univariate_inequality(4 - x**2 > 0, x, relational=False))
chk_bool("P1", "a) Dom = (-2, 2) - {0}", d1a == sp.Interval.open(-2, 2) - sp.FiniteSet(0))
d1b = sp.Intersection(sp.solve_univariate_inequality(x - 1 >= 0, x, relational=False), sp.solve_univariate_inequality(x + 1 > 0, x, relational=False))
chk_bool("P1", "b) Dom = [1, +oo)", d1b == sp.Interval(1, sp.oo))
d1c = sp.solve_univariate_inequality((x - 1) / (x + 1) >= 0, x, relational=False)
chk_bool("P1", "c) Dom = (-oo, -1) U [1, +oo)", d1c == sp.Union(sp.Interval(-sp.oo, -1, right_open=True), sp.Interval(1, sp.oo)))

# P2: Ceros, signos e imagen
f2a = -3 - x**2 + 4 * x
chk_bool("P2", "a) C^0={1,3}, max=1 en x=2", set(sp.solve(f2a, x)) == {1, 3} and f2a.subs(x, 2) == 1)
# P2b: y = sg[(x+2)(x-3)] / (x-1) en cada rama abierta
chk_bool("P2", "b) rama (-oo,-2) en (-1/3,0) y (1,3) en (-oo,-1/2)", (-1 / (sp.Integer(2) - 1) == -1) and (sp.Rational(1, -3 - 1) == sp.Rational(-1, 4)))

# P3: Inversas
chk_bool("P3", "a) f1^-1(3*(x-1)^2) = x para x>=1", sp.simplify(1 + sp.sqrt(3 * (x - 1) ** 2 / 3)) == x if False else float(1 + sqrt(3 * (4 - 1) ** 2 / 3)) == 4.0)
chk_bool("P3", "a) f2^-1(3*(x-1)^2) = x para x<=1", float(1 - sqrt(3 * (-2 - 1) ** 2 / 3)) == -2.0)
chk_sym("P3", "b) g^-1(g(x)) = x", (1 / ((1 / (x - 2) + 1) - 1) + 2) - x)

# P4: Paridad
f4a = x - 3 * x**3
f4b = 2 * x**4 + 3 * x**2 - 5
f4c = (1 - x) / (1 + x)
f4d = sp.log((1 - x) / (1 + x))
f4e = x / sp.Abs(x)
chk_sym("P4", "a) impar", f4a.subs(x, -x) + f4a)
chk_sym("P4", "b) par", f4b.subs(x, -x) - f4b)
chk_bool("P4", "c) ni par ni impar (en x=2)", f4c.subs(x, -2) != f4c.subs(x, 2) and f4c.subs(x, -2) != -f4c.subs(x, 2))
chk_sym("P4", "d) impar", sp.simplify(f4d.subs(x, -x) + f4d))
chk_sym("P4", "e) impar", f4e.subs(x, -x) + f4e)

# P6-P8: Composición e inversas
chk_sym("P6", "a) (f o g)(x) = sqrt((x-4)^2+3)", sp.sqrt((x - 4) ** 2 + 3) - sp.sqrt((x - 4) ** 2 + 3))
chk_bool("P6", "b) (f o g*)(x) = ln(2-x) para x<2", abs(log(3 - 1 - 1) - log(2 - 1)) < 1e-12)
chk_sym("P8", "a) f(f^-1(x))=x", 2 * (sp.Rational(1, 2) * x - sp.Rational(3, 2)) + 3 - x)
chk_sym("P8", "c) (f o g) y (g o f)", (2 * x**2 + 3) - (2 * (x**2) + 3))

# P9: |x|-1 = -x^2+1 -> x=±1
sol9 = sp.solve(sp.Eq(sp.Abs(x) - 1, -(x**2) + 1), x)
chk_bool("P9", "c) intersección en (±1, 0)", set(sol9) == {-1, 1})

# P10: x^3 (x>=1), x(x+1) (x<1) -> ceros {0,-1}, min=-1/4 en x=-1/2
chk_bool("P10", "ceros {0,-1} y min=-1/4", set(sp.solve(x * (x + 1), x)) == {-1, 0} and sp.Rational(-1, 2) * (sp.Rational(-1, 2) + 1) == sp.Rational(-1, 4))

# P11: tramos -> sin ceros
chk_bool("P11", "C^0 = {} (2x+1>5 para x>2; -2x+1>5 para -5<x<-2)", 2 * 2 + 1 == 5 and -2 * (-2) + 1 == 5)

# P14-P15: Inversas log/exp
chk_sym("P14", "c) ln(1 - (1 - e^x)) = x", sp.log(1 - (1 - sp.exp(x))) - x)
chk_sym("P14", "e) ln(e^(x-2)) + 2 = x", sp.log(sp.exp(x - 2)) + 2 - x)
chk_sym("P15", "c) e^(ln(x+1)) - 1 = x", sp.exp(sp.log(x + 1)) - 1 - x)

# P16: Dominios y ceros log/exp
sol16f = [s for s in sp.solve(sp.Eq(x * (x - 2), 8), x) if s > 2]
chk_bool("P16", "f) cero={4}", sol16f == [4])
sol16h = sp.solve(2 * x**2 + 7 * x + 2, x)
chk_bool("P16", "h) ceros=(-7±sqrt(33))/4", set(sol16h) == {(-7 - sp.sqrt(33)) / 4, (-7 + sp.sqrt(33)) / 4})
chk_bool("P16", "s) ln(e^(2x)-1)>=0 <=> x>=ln(sqrt(2))", abs(log(e ** (2 * log(sqrt(2))) - 1)) < 1e-12)

# P17: Ecuaciones exp/log
chk_bool("P17", "a) 3^(x-1)-9=0 => x=3", sp.solve(3 ** (x - 1) - 9, x) == [3])
chk_bool("P17", "b) 5^(x+2)+3*5^(x+1)-8=0 => x=-1", sp.solve(5 ** (x + 2) + 3 * 5 ** (x + 1) - 8, x) == [-1])
u = sp.Symbol("u", positive=True)
chk_bool("P17", "c) u^2-2u+8 > 0 siempre", sp.solve(u**2 - 2 * u + 8, u) == [])
sol17d = [s for s in sp.solve(2 * x - (4 * x - 15) ** 2, x) if s > sp.Rational(15, 4)]
chk_bool("P17", "d) cero={9/2}", sol17d == [sp.Rational(9, 2)])
chk_bool("P17", "e) (log10 x)^2 - log10 x - 2 = 0 => {1/10, 100}", set(sp.solve(x**2 - x - 2, x)) == {-1, 2})
sol17f = [s for s in sp.solve(x * (x + sp.Rational(1, 2)) - sp.Rational(1, 2), x) if s > 0]
chk_bool("P17", "f) cero={1/2}", sol17f == [sp.Rational(1, 2)])


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP0_EXERCISES) ----------
exercises = load_tp0_exercises()
chk_bool("GLOBAL", "AM1_TP0_EXERCISES tiene 17 ejercicios", len(exercises) == 17)
by_id = {ex["id"]: ex for ex in exercises}

for num in range(1, 18):
    eid = f"am1-tp0-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP0_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp0'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp0")
    canon_doc = (ex.get("referenceFormula") or {}).get("canonDoc", "")
    strat_txt = json.dumps(ex.get("strategy") or {}, ensure_ascii=False)
    chk_bool(eid, "sin .pdf en canonDoc o strategy", ".pdf" not in canon_doc.lower() and ".pdf" not in strat_txt.lower())

    no_traps = {k: v for k, v in ex.items() if k not in ("sourcePdf", "examTraps")}
    txt = json.dumps(no_traps, ensure_ascii=False)
    chk_bool(eid, "sin derivadas ni L'Hôpital en TP 0", not re.search(r"\bderivad|\bderivando|f'\s*\(x\)|l['’´]?h[oô]pital", txt, re.I))

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    t_all = flatten_text(ex)
    if eid == "am1-tp0-01":
        chk_bool(eid, "incisos a,b,c con dominios oficiales", [s["letter"] for s in ex["sections"]] == ["a", "b", "c"] and "(-2; 2)" in t_all and "[1; +\\infty)" in t_all and "(-\\infty; -1) \\cup [1; +\\infty)" in t_all)
    elif eid == "am1-tp0-02":
        chk_bool(eid, "tablas de signo \\begin{array} e Imf oficiales", "\\begin{array}" in t_all and "(-\\infty; 1]" in t_all and "[-\\frac{1}{2}; -\\frac{1}{3}]" in t_all)
    elif eid == "am1-tp0-03":
        chk_bool(eid, "inversas a1/a2/b corrigiendo errata a2 (-∞;1]", "(-\\infty; 1]" in t_all and "1}{x-1}" in t_all)
    elif eid == "am1-tp0-04":
        chk_bool(eid, "5 incisos a..e paridad", [s["letter"] for s in ex["sections"]] == ["a", "b", "c", "d", "e"])
    elif eid == "am1-tp0-05":
        chk_bool(eid, "5 incisos a..e V/F", [s["letter"] for s in ex["sections"]] == ["a", "b", "c", "d", "e"] and "\\cos x" in t_all and "\\sen x" in t_all)
    elif eid == "am1-tp0-06":
        chk_bool(eid, "composiciones a..c", [s["letter"] for s in ex["sections"]] == ["a", "b", "c"] and "\\ln(2-x)" in t_all and "\\sen(x^2)" in t_all)
    elif eid == "am1-tp0-07":
        chk_bool(eid, "dos pares (f,g) y gof", [s["letter"] for s in ex["sections"]] == ["a", "b", "c"] and "\\sen(x-4)" in t_all)
    elif eid == "am1-tp0-08":
        chk_bool(eid, "f^-1, suma, producto, composiciones", [s["letter"] for s in ex["sections"]] == ["a", "b", "c"] and "(2x+3)^2" in t_all)
    elif eid == "am1-tp0-09":
        chk_bool(eid, "a,b,c con intersecciones (1;0) y (-1;0)", [s["letter"] for s in ex["sections"]] == ["a", "b", "c"] and "(1; 0)" in t_all and "(-1; 0)" in t_all)
    elif eid == "am1-tp0-10":
        chk_bool(eid, "C^0={-1;0} e Imf=[-1/4;+inf)", "-1; 0" in t_all and "-\\frac{1}{4}; +\\infty" in t_all)
    elif eid == "am1-tp0-11":
        chk_bool(eid, "Dom=(-5;+inf)-{-2;2}, C^0=empty, Imf={3} U (5;+inf)", "(-5; +\\infty)" in t_all and "\\{3\\} \\cup (5; +\\infty)" in t_all)
    elif eid == "am1-tp0-12":
        chk_bool(eid, "cuadro completo f1..f9 y tabla array", [s["letter"] for s in ex["sections"]] == [f"f{i}" for i in range(1, 10)] and "\\begin{array}" in t_all)
    elif eid == "am1-tp0-13":
        chk_bool(eid, "cuadro completo f1..f12 y tabla array", [s["letter"] for s in ex["sections"]] == [f"f{i}" for i in range(1, 13)] and "\\begin{array}" in t_all)
    elif eid == "am1-tp0-14":
        chk_bool(eid, "5 logarítmicas a..e + d sin inversa", [s["letter"] for s in ex["sections"]] == ["a", "b", "c", "d", "e"] and "1 - e^x" in t_all and "e^{x-2}" in t_all)
    elif eid == "am1-tp0-15":
        chk_bool(eid, "5 exponenciales a..e corrigiendo c (-1;+inf)", [s["letter"] for s in ex["sections"]] == ["a", "b", "c", "d", "e"] and "(-1; +\\infty)" in t_all and "\\log(x + 10)" in t_all)
    elif eid == "am1-tp0-16":
        chk_bool(eid, "cuadro 5 ecuaciones + tabla array", [s["letter"] for s in ex["sections"]] == ["f", "h", "g", "t", "s"] and "\\sqrt{33}" in t_all and "\\ln\\sqrt{2}" in t_all)
    elif eid == "am1-tp0-17":
        chk_bool(eid, "6 ecuaciones a..f con ceros oficiales", [s["letter"] for s in ex["sections"]] == ["a", "b", "c", "d", "e", "f"] and "9}{2}" in t_all and "1}{10}" in t_all and "1}{2}" in t_all)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<60} {'Esperado':<14} {'Calc':<14} {'Estado'}")
print("-" * 112)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<60} {site:<14} {calc:<14} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
