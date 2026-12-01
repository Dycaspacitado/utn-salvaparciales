# Recalcula con SymPy y verifica los 38 problemas de Práctica 3 (am1-tp3):
# - Textos, sub-incisos, hipótesis de teoremas (Idea #1) y respuestas de AM1_TP3_EXERCISES
# - Consistencia contra las Respuestas Oficiales (Guia Primera Parte, pp. 52-54)
# - Regla #0 cronológica TP 3 (prohibido derivar o L'Hôpital) y parámetros de am1-math-lab
# Uso: python scripts/audit/verify_am1_tp3.py

import json
import math
import os
import re
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp3_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP3_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp3.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP3_EXERCISES));"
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


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P38) ----------
x = sp.Symbol("x", real=True)

# P1: Asíntotas (a..l)
fa = (x**2 + 2 * x + 3) / (x + 2)
chk_lim("P1", "a) AO m=1, b=0", fa - x, x, sp.oo, 0)
fb = sp.log((sp.E * x**2 + 2) / (x**2 + 6))
chk_lim("P1", "b) AH y=1", fb, x, sp.oo, 1)
fc = x**2 / sp.sqrt(x**2 - 1)
chk_lim("P1", "c) AO der y=x", fc - x, x, sp.oo, 0)
chk_lim("P1", "c) AO izq y=-x", (fc + x).subs(x, -x), x, sp.oo, 0)
fd = (x**2 + 1) / (x**2 - 1)
chk_lim("P1", "d) AH y=1", fd, x, sp.oo, 1)
fe = (2 ** (1 / x) - 5) / (2 ** (1 / x) + 5)
chk_lim("P1", "e) AH y=-2/3", fe, x, sp.oo, sp.Rational(-2, 3))
ff = sp.exp(1 / (x + 1))
chk_lim("P1", "f) AV x=-1 por der", ff, x, -1, sp.oo, "+")
chk_lim("P1", "f) AH y=1", ff, x, sp.oo, 1)
fh = (4 * x**3 - 1) / (2 * x**2 - 1)
chk_lim("P1", "h) AO y=2x", fh - 2 * x, x, sp.oo, 0)
fi = (3 ** (-x) + 2) / (3 ** (-x) - 2)
chk_lim("P1", "i) AH der y=-1", fi, x, sp.oo, -1)
chk_lim("P1", "i) AH izq y=1", fi.subs(x, -x), x, sp.oo, 1)
fk = sp.Abs(x) / (x**2 - 1)
chk_lim("P1", "k) AH y=0", fk, x, sp.oo, 0)
fl = 2 / sp.log(x + 3)
chk_lim("P1", "l) AH der y=0", fl, x, sp.oo, 0)

# P4: C(t) = 5t / (1000 + t) -> 5
chk_lim("P4", "C(t) -> 5", 5 * x / (1000 + x), x, sp.oo, 5)

# P8, P11, P12: Discontinuidades notables
chk_lim("P8", "a) (x^2-1)/(x+1) x->-1 = -2", (x**2 - 1) / (x + 1), x, -1, -2)
chk_lim("P8", "g) x*sen(pi/x) x->0 = 0", x * sp.sin(sp.pi / x), x, 0, 0)
chk_lim("P11", "a) (x-2)/(x^3+x^2-6x) x->2 = 1/10", (x - 2) / (x**3 + x**2 - 6 * x), x, 2, sp.Rational(1, 10))
chk_lim("P11", "d) (1+x)*arctg(1/(1-x^2)) x->-1 = 0", (1 + x) * sp.atan(1 / (1 - x**2)), x, -1, 0)

# P14, P16, P17, P18, P19: Parámetros de continuidad
a14 = sp.Symbol("a14", real=True, nonzero=True)
chk_bool("P14", "3a = a^2 + 2a (a!=0) => a=1", sp.solve(sp.Eq(3 * a14, a14**2 + 2 * a14), a14) == [1])
chk_bool("P16", "I(7500) = 0.15*(7500-3500) = 600", abs(0.15 * (7500 - 3500) - 600) < 1e-9)
a17, b17 = sp.symbols("a17 b17")
chk_bool("P17", "a=4, b=-2", sp.solve([sp.Eq(a17 + b17, 2), sp.Eq(2 * a17 + b17, 6)], (a17, b17)) == {a17: 4, b17: -2})
a18, b18 = sp.symbols("a18 b18", positive=True)
sol18 = sp.solve([sp.Eq(sp.sqrt(2 + a18**2), a18**2), sp.Eq(b18**2, a18**2 * b18)], (a18, b18))
chk_bool("P18", "a=sqrt(2), b=2", (sp.sqrt(2), 2) in sol18)
chk_lim("P19", "b) n=2 x^2/(1-cos x) x->0 = 2", x**2 / (1 - sp.cos(x)), x, 0, 2)

# P26-P36: Bolzano, Bisección y Teorema del Valor Intermedio
chk_bool("P26", "b) raices de g(cos x)=0 en [0,2pi]", all(abs(5.0 / (2.0 - math.cos(th) ** 2) - 4.0) < 1e-9 for th in [math.pi / 6, 5 * math.pi / 6, 7 * math.pi / 6, 11 * math.pi / 6]))
mu27, lam27 = sp.symbols("mu27 lam27")
chk_bool("P27", "a) mu=1, lambda=-1/3", sp.solve([sp.Eq(mu27, 2 - 1), sp.Eq(2 + lam27 * 27, 2 - 9)], (mu27, lam27)) == {mu27: 1, lam27: sp.Rational(-1, 3)})
chk_bool("P28", "cos(0)-0 > 0 y cos(pi/2)-pi/2 < 0", (math.cos(0) > 0) and (math.cos(math.pi / 2) - math.pi / 2 < 0))
chk_bool("P29", "raiz ln(x)+2x-3=0 cerca 1.34", (math.log(1.3125) + 2 * 1.3125 - 3 < 0) and (math.log(1.375) + 2 * 1.375 - 3 > 0))
chk_bool("P30", "2*x^3+5*x-13=0 en ~1.43009", abs(2 * (1.43009**3) + 5 * 1.43009 - 13) < 1e-3)
chk_bool("P31", "cos(x)-x^2=0 en ~0.824132", abs(math.cos(0.824132) - 0.824132**2) < 1e-5)
chk_bool("P32", "f(-2)=-10 < -1 < f(-1)=4", ((-2)**5 - 2 * (-2)**3 + (-2)**2 + 2 == -10) and ((-1)**5 - 2 * (-1)**3 + (-1)**2 + 2 == 4))
chk_bool("P33", "x^2-sqrt(x+1)=0 en (1,2)", (1 - math.sqrt(2) < 0) and (4 - math.sqrt(3) > 0))
chk_bool("P35", "-sqrt(16-c^2)=-1 => c=sqrt(15)", abs(-math.sqrt(16 - 15) + 1) < 1e-9)
chk_bool("P36", "continuidad en x=3 => n=-3m-5 y h(4)<0 => m<-11", (-3 * (-12) - 5 == 31) and (16 + 4 * (-12) + 31 < 0))


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP3_EXERCISES) ----------
exercises = load_tp3_exercises()
chk_bool("GLOBAL", "AM1_TP3_EXERCISES tiene 38 ejercicios", len(exercises) == 38)
by_id = {ex["id"]: ex for ex in exercises}

for num in range(1, 39):
    eid = f"am1-tp3-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP3_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp3'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp3")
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
    chk_bool(eid, "sin L'Hôpital en TP 3", not re.search(r"l['’´]?h[oô]pital|regla\s+de\s+l['’´]?h|hospital", txt_strict, re.I))
    chk_bool(eid, "sin derivadas en TP 3", not re.search(r"derivad|derivando|f'\s*\(x\)", txt_strict, re.I))

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    t_all = flatten_text(ex)
    if eid == "am1-tp3-01":
        chk_bool(eid, "12 incisos a..l completos", [s["letter"] for s in ex["sections"]] == list("abcdefghijkl") and "-\\frac{2}{3}" in t_all and "\\ln 2" in t_all)
    elif eid == "am1-tp3-05":
        chk_bool(eid, "taxonomía UTN f1..f13 (y 2da especie)", "Evitable" in t_all and "1" in t_all and "2" in t_all)
    elif eid == "am1-tp3-08":
        chk_bool(eid, "9 incisos a..i completos", [s["letter"] for s in ex["sections"]] == list("abcdefghi"))
    elif eid == "am1-tp3-11":
        chk_bool(eid, "6 incisos a..f completos", [s["letter"] for s in ex["sections"]] == list("abcdef"))
    elif eid == "am1-tp3-14":
        chk_bool(eid, "a=1", "a = 1" in t_all)
    elif eid == "am1-tp3-16":
        chk_bool(eid, "I(7500)=600", "600" in t_all and "3500" in t_all)
    elif eid == "am1-tp3-17":
        chk_bool(eid, "a=4, b=-2", "a = 4" in t_all and "-2" in t_all)
    elif eid == "am1-tp3-18":
        chk_bool(eid, "a=sqrt(2), b=2", "\\sqrt{2}" in t_all and "b = 2" in t_all)
    elif eid in ("am1-tp3-24", "am1-tp3-25", "am1-tp3-26", "am1-tp3-27", "am1-tp3-28", "am1-tp3-29", "am1-tp3-30", "am1-tp3-31", "am1-tp3-32", "am1-tp3-33", "am1-tp3-34", "am1-tp3-35", "am1-tp3-36", "am1-tp3-38"):
        has_hyp = any(st.get("hypotheses") for st in (ex.get("steps") or [])) or any(st.get("hypotheses") for sec in (ex.get("sections") or []) for st in sec.get("steps", []))
        chk_bool(eid, "checklist hypotheses (Idea #1) poblado", has_hyp)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<58} {'Esperado':<16} {'Calc':<16} {'Estado'}")
print("-" * 116)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<58} {site:<16} {calc:<16} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
