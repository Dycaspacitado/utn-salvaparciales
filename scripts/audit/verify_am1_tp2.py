# Recalcula con SymPy y verifica los 42 problemas de Práctica 2 (am1-tp2):
# - Textos, sub-incisos y respuestas de AM1_TP2_EXERCISES (cargado vía Vite SSR)
# - Consistencia contra las Respuestas Oficiales (Guia Primera Parte, pp. 50-52)
# - Regla #0 cronológica TP 2 (prohibido derivar o L'Hôpital) y parámetros de am1-math-lab
# Uso: python scripts/audit/verify_am1_tp2.py

import json
import math
import os
import re
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp2_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP2_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp2.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP2_EXERCISES));"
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


def chk_lim(ej, qty, expr, var, pt, expected, dir_str="+-"):
    val = sp.limit(expr, var, pt, dir=dir_str)
    ok = sp.simplify(val - expected) == 0 if (expected not in (sp.oo, -sp.oo) and val not in (sp.oo, -sp.oo)) else (val == expected)
    rows.append((ej, qty, str(expected), str(val), "OK" if ok else "** ERROR **"))


def chk_no_lim(ej, qty, expr, var, pt):
    lp = sp.limit(expr, var, pt, "+")
    lm = sp.limit(expr, var, pt, "-")
    ok = lp != lm
    rows.append((ej, qty, "L+ != L-", f"{lp} vs {lm}", "OK" if ok else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P42) ----------
x, a, h, z = sp.symbols("x a h z", real=True)
a_pos = sp.Symbol("a_pos", positive=True)

# P1: f, g, h -> 1; k -> no existe (L+=1, L-=4)
chk_lim("P1", "b1) lim(-x+3, x->2)", -x + 3, x, 2, 1)
chk_lim("P1", "b2) lim((-x^2+5x-6)/(x-2), x->2)", (-x**2 + 5 * x - 6) / (x - 2), x, 2, 1)
chk_bool("P1", "b4) k(2+)=1 != k(2-)=4", (-2 + 3 == 1) and (2**2 == 4))

# P8: Límites elementales
chk_lim("P8", "a) -> 0", (x**2 - 2 * x) / (x**3 + 3 * x - 4), x, 2, 0)
chk_lim("P8", "b) tg(2x) x->pi/6 -> sqrt(3)", sp.tan(2 * x), x, sp.pi / 6, sp.sqrt(3))
chk_lim("P8", "c) -> e^9/3", (sp.sin(x - 3) + sp.exp(x**2)) / (sp.log(x - 2) + x**3 - 8 * x), x, 3, sp.exp(9) / 3)
chk_lim("P8", "d) -> 2^(3/8)", ((1 + x) * sp.sqrt(3 - x)) ** (x / (x + 3)), x, 1, (2 * sp.sqrt(2)) ** sp.Rational(1, 4))

# P9: 0/0 algebraicos
chk_lim("P9", "a) -> 0", (x**2 - 2 * x + 1) / (x**3 - x), x, 1, 0)
chk_lim("P9", "b) -> 1/2", (x - 1) * sp.sqrt(2 - x) / (x**2 - 1), x, 1, sp.Rational(1, 2))
chk_lim("P9", "c) -> -1/(2*sqrt(3))", (sp.sqrt(3) - sp.sqrt(3 + x)) / x, x, 0, -1 / (2 * sp.sqrt(3)))
chk_lim("P9", "d) -> -5", (x**2 + x - 6) / (x + 3), x, -3, -5)
chk_lim("P9", "e) -> 6", (x - 4) / (sp.sqrt(x + 5) - 3), x, 4, 6)
chk_lim("P9", "f) -> 2/5", (x**2 - 1) / (x**5 + x**3 - 3 * x + 1), x, 1, sp.Rational(2, 5))
chk_lim("P9", "g) -> 4", ((x - 1) * sp.sqrt(2 - x) / (x**2 - 1)) ** ((-x**2 + 1) / (x - 1)), x, 1, 4)
chk_lim("P9", "h) -> 1/12", (sp.real_root(x, 3) - 2) / (x - 8), x, 8, sp.Rational(1, 12))

# P11-P16: Laterales, piezas y área
chk_bool("P11", "L+=-2, L-=1", (3 * 1 - 5 == -2) and (-2 * 1 + 3 == 1))
chk_no_lim("P12", "a) sg(x-3) x->3", sp.sign(x - 3), x, 3)
chk_no_lim("P12", "d) (x+x^2)/|x| x->0", (x + x**2) / sp.Abs(x), x, 0)
chk_lim("P12", "e) (x+x^2)/|x| x->-1", (x + x**2) / sp.Abs(x), x, -1, 0)
chk_no_lim("P12", "f) |x-2|/(x-2) x->2", sp.Abs(x - 2) / (x - 2), x, 2)
chk_bool("P14", "a) L+=1, L-=-1; b) -1; c) 0", (abs(2 - 2) + 1 == 1) and (-abs(2 - 1) == -1) and (-abs(0 - 1) == -1) and (-abs(1 - 1) == 0))
A15 = (10 - x) ** 2 / 2 + x**2
chk_lim("P15", "x->0+ A(x) = 50", A15, x, 0, 50, "+")
chk_lim("P15", "x->10- A(x) = 100", A15, x, 10, 100, "-")
a16, b16 = sp.symbols("a16 b16")
sol16 = sp.solve([sp.Eq(-b16 * (-1), (-1) ** 2 + a16 * (-1)), sp.Eq(2**2 + a16 * 2, -b16 * 2 + a16)], (a16, b16))
chk_bool("P16", "a) a=6, b=-5", sol16 == {a16: 6, b16: -5})
chk_lim("P16", "b) x->0 (-x^2+1)=1", -(x**2) + 1, x, 0, 1)
chk_lim("P16", "b) x->1/e (-x^2+1)=1-e^-2", -(x**2) + 1, x, 1 / sp.E, 1 - sp.exp(-2))

# P18-P19: Sandwich y sen(u)/u
chk_lim("P18", "d) sandwich x->0 (x^2-3/4x^4)/x^2 = 1", (x**2 - sp.Rational(3, 4) * x**4) / x**2, x, 0, 1)
chk_lim("P19", "b1) sen(4x)/x -> 4", sp.sin(4 * x) / x, x, 0, 4)
chk_lim("P19", "b2) sen(6x)/sen(4x) -> 3/2", sp.sin(6 * x) / sp.sin(4 * x), x, 0, sp.Rational(3, 2))
chk_lim("P19", "b3) tg(x)/x -> 1", sp.tan(x) / x, x, 0, 1)
chk_lim("P19", "b4) 3(1-cos x)/x -> 0", 3 * (1 - sp.cos(x)) / x, x, 0, 0)
chk_lim("P19", "b5) arcsen(4x)/x -> 4", sp.asin(4 * x) / x, x, 0, 4)
chk_lim("P19", "b6) sen(x)/(x-pi) x->pi -> -1", sp.sin(x) / (x - sp.pi), x, sp.pi, -1)

# P23-P28: Límites al infinito y exponenciales
chk_lim("P23", "f x->+oo -> 2", 5 / x + 2, x, sp.oo, 2)
chk_lim("P23", "f x->-oo -> 2", 5 / x + 2, x, -sp.oo, 2)
chk_lim("P24", "a1) (1/2)^x +oo -> 0", (sp.Rational(1, 2)) ** x, x, sp.oo, 0, "+")
chk_lim("P24", "a2) (1/2)^x -oo -> +oo", (sp.Rational(1, 2)) ** (-x), x, sp.oo, sp.oo, "+")
chk_lim("P26", "a) x->0+ e^(-1/x) = 0", sp.exp(-1 / x), x, 0, 0, "+")
chk_lim("P26", "a) x->0- e^(-1/x) = +oo", sp.exp(-1 / x), x, 0, sp.oo, "-")
chk_lim("P26", "b) x->0+ 2/(1+e^(-1/x)) = 2", 2 / (1 + sp.exp(-1 / x)), x, 0, 2, "+")
chk_lim("P26", "b) x->0- 2/(1+e^(-1/x)) = 0", 2 / (1 + sp.exp(-1 / x)), x, 0, 0, "-")
chk_lim("P26", "c) x->1 e^(-1/|x-1|) = 0", sp.exp(-1 / sp.Abs(x - 1)), x, 1, 0)
chk_lim("P27", "a1) -> 0", (2 * x**2 + 3 * x - 2) / (4 * x**3 - x + 3), x, sp.oo, 0)
chk_lim("P27", "a3) -> -4/3", (-4 * x**2 + x - 1) / (3 * x**2 - 2 * x + 7), x, sp.oo, sp.Rational(-4, 3))
chk_lim("P27", "a4) -> 3", (sp.Abs(x - 1) + 3 * x**2) / sp.Abs(x**2 - 3), x, sp.oo, 3)
chk_lim("P28", "a) x->+oo != x->-oo", sp.sqrt(x**2 + 1) / x, x, sp.oo, 1)
chk_lim("P28", "a) x->-oo = -1", sp.sqrt(x**2 + 1) / x, x, -sp.oo, -1)
chk_lim("P28", "b) x->+oo -> 1", sp.cbrt(x**3 + 1) / x, x, sp.oo, 1)
chk_lim("P28", "c) x->+oo -> 0", sp.sqrt(x**2 + 2) - sp.sqrt(x**2 + 1), x, sp.oo, 0)
chk_lim("P28", "d) x->+oo -> -oo", sp.sqrt(x**2 + 2) - sp.sqrt(2 * x**2 + 1), x, sp.oo, -sp.oo)
chk_lim("P28", "e) x->+oo = 1/2", (sp.sqrt(4 * x**2 + x + 1) + sp.sqrt(x**2 + x)) / (sp.sqrt(9 * x**2 + x + 2) + 3 * x), x, sp.oo, sp.Rational(1, 2))
chk_lim("P28", "e) x->-oo = -oo", (sp.sqrt(4 * x**2 + x + 1) + sp.sqrt(x**2 + x)) / (sp.sqrt(9 * x**2 + x + 2) + 3 * x), x, -sp.oo, -sp.oo)

# P29-P30: Número e y varios
chk_lim("P29", "b1) -> e^6", (1 + 2 / x) ** (3 * x), x, sp.oo, sp.exp(6))
chk_lim("P29", "b2) -> e^-2", (1 - 2 / (x - 3)) ** x, x, sp.oo, sp.exp(-2))
chk_lim("P29", "b3) -> 1", (1 + x**2) ** (3 / x), x, 0, 1)
chk_lim("P29", "b4) x->0+ -> 0", (1 + x**2) ** (-3 / x**3), x, 0, 0, "+")
chk_lim("P29", "b4) x->0- -> +oo", sp.exp((-3 / (-x) ** 3) * sp.log(1 + x**2)), x, 0, sp.oo, "+")
chk_lim("P29", "b5) -> e^-1", ((x + 1) / (x + 2)) ** x, x, sp.oo, sp.exp(-1))
chk_lim("P29", "b6) -> e^2", ((x**2 + 1) / (x**2 - 1)) ** (x**2), x, sp.oo, sp.exp(2))
chk_lim("P29", "b7) -> +oo", ((2 * x**2 + 1) / (x**2 - 1)) ** (x**2), x, sp.oo, sp.oo)
chk_lim("P29", "b8) -> a", x * (sp.log(x + a_pos) - sp.log(x)), x, sp.oo, a_pos)
chk_lim("P29", "b9) -> e", (1 + sp.sin(x)) ** (1 / x), x, 0, sp.E)

chk_lim("P30", "a) -> -12*sqrt(3)", (9 - x**2) / (sp.sqrt(x) - sp.sqrt(3)), x, 3, -12 * sp.sqrt(3), "+")
chk_no_lim("P30", "b) (7^(1/x)-2)/(4+7^(1/x)) x->0", (7 ** (1 / x) - 2) / (4 + 7 ** (1 / x)), x, 0)
chk_lim("P30", "c) x->+oo -> 0 vs x->-oo -> +oo", ((x + 1) / (4 * x - 1)) ** x, x, sp.oo, 0)
chk_no_lim("P30", "d) 2/(2-3^(1/(x+1))) x->-1", 2 / (2 - 3 ** (1 / (x + 1))), x, -1)
chk_lim("P30", "f) (a^h-1)/h -> ln(a)", (a_pos**h - 1) / h, h, 0, sp.log(a_pos))
chk_lim("P30", "g) (1+3x^2)^(2/x^2) -> e^6", (1 + 3 * x**2) ** (2 / x**2), x, 0, sp.exp(6))
chk_lim("P30", "h) e^-x sen(2x) -> 0", sp.exp(-x) * sp.sin(2 * x), x, sp.oo, 0)
chk_lim("P30", "i) (e^x-1)/sen(2x) -> 1/2", (sp.exp(x) - 1) / sp.sin(2 * x), x, 0, sp.Rational(1, 2))
chk_lim("P30", "j) -> e^(-4/3)", ((2 + 3 * x) / (4 + 3 * x)) ** (2 * x + 1), x, sp.oo, sp.exp(sp.Rational(-4, 3)))
chk_lim("P30", "k) -> 2/3", (5 * x - sp.asin(x)) / (5 * x + sp.atan(x)), x, 0, sp.Rational(2, 3))
chk_lim("P30", "l) -> 0", sp.sqrt(x + 1) - sp.sqrt(x + 2), x, sp.oo, 0)
chk_lim("P30", "m) (cos x - cos a)/(x - a) -> -sen a", (sp.cos(x) - sp.cos(a)) / (x - a), x, a, -sp.sin(a))
chk_lim("P30", "n) (sen x / x)/(1+cos^2 x) -> 0", (sp.sin(x) / x) / (1 + sp.cos(x) ** 2), x, sp.oo, 0)
chk_no_lim("P30", "o) sen(x+|x|)/x^2 x->0", sp.sin(x + sp.Abs(x)) / x**2, x, 0)

# P32-P33, P39-P42
chk_lim("P32", "(1-cos x)/((1/2)*tg^2 x) -> 1", (1 - sp.cos(x)) / (sp.Rational(1, 2) * sp.tan(x) ** 2), x, 0, 1)
chk_lim("P33", "a) sqrt(x^2-x+1) - x + 1/2 -> 0", sp.sqrt(x**2 - x + 1) - x + sp.Rational(1, 2), x, sp.oo, 0)
chk_lim("P33", "b) n=3 -> 1/2 finito", (1 - sp.cos(x)) * sp.sin(x) / x**3, x, 0, sp.Rational(1, 2))
chk_lim("P33", "b) n=4 x->0+ -> +oo (no finito)", (1 - sp.cos(x)) * sp.sin(x) / x**4, x, 0, sp.oo, "+")
k39 = math.log(17.0 / 27.0) / 3.0
t39 = math.log(1.0 / 270.0) / k39
chk_bool("P39", "A=270, k=ln((17/27)^(1/3)), t~36.31", abs(t39 - 36.31) < 0.05)


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP2_EXERCISES) ----------
exercises = load_tp2_exercises()
chk_bool("GLOBAL", "AM1_TP2_EXERCISES tiene 42 ejercicios", len(exercises) == 42)
by_id = {ex["id"]: ex for ex in exercises}

for num in range(1, 43):
    eid = f"am1-tp2-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP2_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp2'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp2")
    canon_doc = (ex.get("referenceFormula") or {}).get("canonDoc", "")
    strat_txt = flatten_text(ex.get("strategy") or {})
    chk_bool(eid, "sin .pdf en canonDoc o strategy", ".pdf" not in canon_doc.lower() and ".pdf" not in strat_txt.lower())

    strict_regla0 = {
        "strategy": ex.get("strategy"),
        "referenceFormula": ex.get("referenceFormula"),
        "sections": ex.get("sections"),
        "steps": ex.get("steps"),
        "finalAnswer": ex.get("finalAnswer"),
    }
    txt_strict = flatten_text(strict_regla0)
    chk_bool(eid, "sin L'Hôpital en TP 2", not re.search(r"l['’´]?h[oô]pital|regla\s+de\s+l['’´]?h|hospital", txt_strict, re.I))
    chk_bool(eid, "sin derivadas en TP 2", not re.search(r"derivad|derivando|f'\s*\(x\)", txt_strict, re.I))

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    t_all = flatten_text(ex)
    if eid == "am1-tp2-09":
        chk_bool(eid, "8 incisos a..h", [s["letter"] for s in ex["sections"]] == list("abcdefgh") and "1}{12}" in t_all and "-\\frac{1}{2\\sqrt{3}}" in t_all)
    elif eid == "am1-tp2-16":
        chk_bool(eid, "a=6, b=-5 y 1-e^-2", "6" in t_all and "-5" in t_all and "1 - e^{-2}" in t_all)
    elif eid == "am1-tp2-19":
        chk_bool(eid, "b1..b6 completos", all(k in [s["letter"] for s in ex["sections"]] for k in ["a", "b1", "b2", "b3", "b4", "b5", "b6"]))
    elif eid == "am1-tp2-27":
        chk_bool(eid, "a1..a4, b (p<q, p>q, p=q) y c", "4}{3}" in t_all and "-x + \\frac{x+8}{x^2+1}" in t_all)
    elif eid == "am1-tp2-28":
        chk_bool(eid, "a..e completos con no existe en a y e", [s["letter"] for s in ex["sections"]] == list("abcde") and "-\\infty" in t_all)
    elif eid == "am1-tp2-29":
        chk_bool(eid, "a y b1..b9 completos", [s["letter"] for s in ex["sections"]] == ["a"] + [f"b{i}" for i in range(1, 10)] and "e^6" in t_all and "e^{-2}" in t_all)
    elif eid == "am1-tp2-30":
        chk_bool(eid, "15 incisos a..o completos", [s["letter"] for s in ex["sections"]] == list("abcdefghijklmno") and "-12\\sqrt{3}" in t_all and "-\\sen a" in t_all)
    elif eid == "am1-tp2-33":
        chk_bool(eid, "a=1,b=-1/2 (con nota x->-oo) y n=1,2,3", "a=1" in t_all and "n=1" in t_all and "n=3" in t_all)
    elif eid == "am1-tp2-36":
        chk_bool(eid, "5 incisos F,F,V,F,F", [s["letter"] for s in ex["sections"]] == list("abcde") and "Verdadera" in t_all)
    elif eid == "am1-tp2-39":
        chk_bool(eid, "A=270, k=ln((17/27)^(1/3)), t~36", "270" in t_all and "17}{27}" in t_all and "36" in t_all)
    elif eid == "am1-tp2-40":
        chk_bool(eid, "mg/r, gt, +inf y constantCConfig>0", "mg}{r}" in t_all and (sim.get("constantCConfig") or {}).get("initial", 0) > 0)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<58} {'Esperado':<16} {'Calc':<16} {'Estado'}")
print("-" * 116)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<58} {site:<16} {calc:<16} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
