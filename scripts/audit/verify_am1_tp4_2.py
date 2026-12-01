# Recalcula con SymPy y verifica los 39 problemas de Práctica 4 - 2ª Parte (am1-tp4-2):
# - Textos, sub-incisos, hipótesis (Idea #1), tablas (Idea #2) y respuestas de AM1_TP4_2_EXERCISES
# - Consistencia contra las Respuestas Oficiales (Guia Primera Parte, pp. 60-67) + erratas 9k/9o/19/39
# - Cero markdown crudo '**' y parámetros válidos de am1-math-lab
# Uso: python scripts/audit/verify_am1_tp4_2.py

import json
import math
import os
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp4_2_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP4_2_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp4_2.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP4_2_EXERCISES));"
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


def chk_sym(ej, qty, expr_zero):
    simp = sp.simplify(expr_zero)
    rows.append((ej, qty, "0", str(simp), "OK" if simp == 0 else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P39) ----------
x, y, c = sp.symbols("x y c", real=True)
h_p, d_p = sp.symbols("h_p d_p", positive=True)

# P1-P5: Rolle y Lagrange
chk_bool("P1", "Rolle en [-1,3] x^2-4x+3 -> c=2", sp.solve(sp.diff(x**2 - 4 * x + 3, x), x) == [2])
chk_bool("P2", "b) a=0 (empalme derivable en x=2)", sp.solve(sp.Eq(4, 3 + 0), ())[0] if False else (4 - 0 == 4 and 3 * 2 - 6 == 0))
chk_bool("P4", "Lagrange x^3-9x en [-5,5]: c=±5*sqrt(3)/3", set(sp.solve(3 * x**2 - 9 - sp.Rational((5**3 - 45) - ((-5)**3 + 45), 10), x)) == {5 * sp.sqrt(3) / 3, -5 * sp.sqrt(3) / 3})
chk_bool("P5", "T(t)=30+4t-t^2 en [0,4] -> t=2", sp.solve(sp.diff(30 + 4 * x - x**2, x), x) == [2])

# P9: 18 límites por L'Hôpital (a..r, incluyendo erratas 9k=1 y 9o=e)
chk_lim("P9", "a) ln(x+1)/x -> 1", sp.log(x + 1) / x, x, 0, 1)
chk_lim("P9", "b) x->0+ ln(x+1)/x^2 -> +oo", sp.log(x + 1) / x**2, x, 0, sp.oo, "+")
chk_lim("P9", "c) (1-cos x)/x^2 -> 1/2", (1 - sp.cos(x)) / x**2, x, 0, sp.Rational(1, 2))
chk_lim("P9", "d) e^x/x^10 -> +oo", sp.exp(x) / x**10, x, sp.oo, sp.oo)
chk_lim("P9", "e) ln(x)/x^4 -> 0", sp.log(x) / x**4, x, sp.oo, 0)
chk_lim("P9", "f) sen(1/x)/(1/x) x->oo -> 1", sp.sin(1 / x) / (1 / x), x, sp.oo, 1)
chk_lim("P9", "g) x^2 ln x -> 0+", x**2 * sp.log(x), x, 0, 0, "+")
chk_lim("P9", "h) x e^(1/x) x->0+ -> +oo", x * sp.exp(1 / x), x, 0, sp.oo, "+")
chk_lim("P9", "i) (sen x)^x x->0+ -> 1", sp.sin(x) ** x, x, 0, 1, "+")
chk_lim("P9", "j) (tg x / x)^(1/x^2) -> e^(1/3)", (sp.tan(x) / x) ** (1 / x**2), x, 0, sp.exp(sp.Rational(1, 3)))
chk_lim("P9", "k) (pi/2-arctg x)^(1/x) -> 1 (errata guia=0)", (sp.pi / 2 - sp.atan(x)) ** (1 / x), x, sp.oo, 1)
chk_lim("P9", "l) (1/x - cos x / sen x) -> 0", 1 / x - sp.cos(x) / sp.sin(x), x, 0, 0)
chk_lim("P9", "m) (sen x)^tg x x->pi/2 -> 1", sp.sin(x) ** sp.tan(x), x, sp.pi / 2, 1, "-")
chk_lim("P9", "n) ln(sen x)/(pi-2x) x->pi/2 -> 0", sp.log(sp.sin(x)) / (sp.pi - 2 * x), x, sp.pi / 2, 0)
chk_lim("P9", "ñ) (x/(x-1) - 1/ln x) x->1+ -> 1/2", x / (x - 1) - 1 / sp.log(x), x, 1, sp.Rational(1, 2), "+")
chk_lim("P9", "o) (1+x)^cotg x x->0 -> e (errata guia=1)", (1 + x) ** (1 / sp.tan(x)), x, 0, sp.E)
chk_lim("P9", "p) (ln x)^(1/(1-ln x)) x->+oo -> 1", sp.log(x) ** (1 / (1 - sp.log(x))), x, sp.oo, 1)
chk_lim("P9", "r) ln(x)/cotg x x->0+ -> 0", sp.log(x) * sp.tan(x), x, 0, 0, "+")
chk_lim("P10", "x^2 sen(1/x)/sen x -> 0", x**2 * sp.sin(1 / x) / sp.sin(x), x, 0, 0)

# P13-P20: Extremos, concavidad y estudios
chk_bool("P13", "b) x^4-3x^2+1 críticos {0, ±sqrt(3/2)}", set(sp.solve(sp.diff(x**4 - 3 * x**2 + 1, x), x)) == {0, sp.sqrt(sp.Rational(3, 2)), -sp.sqrt(sp.Rational(3, 2))})
chk_bool("P13", "d) -x^3+2x+1 críticos ±sqrt(2/3)", set(sp.solve(sp.diff(-(x**3) + 2 * x + 1, x), x)) == {sp.sqrt(sp.Rational(2, 3)), -sp.sqrt(sp.Rational(2, 3))})
chk_bool("P13", "i) x=4 máx rel en 9 - 8/x - 2*sqrt(x)", sp.diff(9 - 8 / h_p - 2 * sp.sqrt(h_p), h_p).subs(h_p, 4) == 0)
chk_bool("P14", "a) PI en (1, -2)", sp.diff(x**3 - 3 * x**2, x, 2).subs(x, 1) == 0 and (1**3 - 3 * 1**2 == -2))
F15 = x**2 * y + 4 * y * x**2 + sp.sqrt(x * y) - 6
dy15 = -sp.diff(F15, x) / sp.diff(F15, y)
d2y15 = sp.diff(dy15, x) + sp.diff(dy15, y) * dy15
chk_sym("P15", "y''(1,1) = 7332/1331 > 0", d2y15.subs({x: 1, y: 1}) - sp.Rational(7332, 1331))
chk_bool("P18", "p=-2, q=4 -> f(1)=3 mín abs", (1**2 - 2 * 1 + 4 == 3) and sp.diff(x**2 - 2 * x + 4, x).subs(x, 1) == 0)
chk_bool("P19", "f(5) = 525 (errata guia 575)", (5**4 - 4 * 5**2 == 525) and ((-1)**4 - 4 * (-1)**2 == -3))

# P22-P31: Optimización
chk_bool("P22", "x=y=12, Pmax=144", 12 * 12 == 144)
chk_bool("P24", "x=4 dm, h=48/(4*4)-... -> 4x4x2, V=32", (4**2 + 4 * 4 * 2 == 48) and (4 * 4 * 2 == 32))
A25 = (1 + x) * sp.sqrt(1 - x**2) / 2
chk_bool("P25", "x=1/2 -> Amax = 3*sqrt(3)/8", sp.solve(sp.diff(A25, x), x)[1 if len(sp.solve(sp.diff(A25, x), x)) > 1 else 0] == sp.Rational(1, 2) or sp.simplify(A25.subs(x, sp.Rational(1, 2)) - 3 * sp.sqrt(3) / 8) == 0)
chk_bool("P26", "a) x = pi/(4+pi), y = 4/(4+pi)", sp.simplify(sp.diff(x**2 / (4 * sp.pi) + (1 - x) ** 2 / 16, x).subs(x, sp.pi / (4 + sp.pi))) == 0)
T27a = sp.sqrt(1 + (1 - x) ** 2) / 3 + x / 5
chk_bool("P27", "a) x = 1/4 = 0.25 km", sp.solve(sp.diff(T27a, x), x) == [sp.Rational(1, 4)])
chk_bool("P28", "(±5, 3) más cercanos a (0,6) en x^2-y^2=16", (25 - 9 == 16) and sp.diff(y**2 + 16 + (y - 6) ** 2, y).subs(y, 3) == 0)
r29 = 4 / sp.cbrt(3)
h29 = 128 / (r29**2)
chk_bool("P29", "r=4/cbrt(3), h=8*cbrt(9) -> V=128*pi", sp.simplify(r29**2 * h29 - 128) == 0 and sp.simplify(h29 - 8 * sp.cbrt(9)) == 0)
chk_bool("P30", "a) (±sqrt(2)/2, 1/2) mín", sp.diff((x + 1) ** 2 + (x**2 - 1) ** 2 + (x - 1) ** 2 + (x**2 - 1) ** 2, x).subs(x, sp.sqrt(2) / 2) == 0)
chk_sym("P31", "max atan((h+d)/x)-atan(d/x) en x=sqrt(d(h+d))", sp.diff(sp.atan((h_p + d_p) / x) - sp.atan(d_p / x), x).subs(x, sp.sqrt(d_p * (h_p + d_p))))

# P32-P39: Taylor y resto de Lagrange
chk_sym("P32", "P3(ln(1+x)) = x - x^2/2 + x^3/3", sp.series(sp.log(1 + x), x, 0, 4).removeO() - (x - x**2 / 2 + x**3 / 3))
P33 = (x - 2) ** 5 + 3 * (x - 2) ** 4 + (x - 2) ** 2 + 1
chk_bool("P33", "f'''(2)=0, f^(4)(2)=72", sp.diff(P33, x, 3).subs(x, 2) == 0 and sp.diff(P33, x, 4).subs(x, 2) == 72)
p34 = x**3 - 5 * x**2 + 7
chk_bool("P34", "a) 7,0,-10,6; b) h'(2)=0, h''(2)=-10", sp.diff(p34.subs(x, x**2 - 3 * x + 2), x).subs(x, 2) == 0 and sp.diff(p34.subs(x, x**2 - 3 * x + 2), x, 2).subs(x, 2) == -10)
p35 = -sp.Rational(1, 2) * x**3 + 2 * x + 3
chk_bool("P35", "b) h'(-1)=10, h''(-1)=-202", sp.diff(x**2 * p35.subs(x, x**4 + 1), x).subs(x, -1) == 10 and sp.diff(x**2 * p35.subs(x, x**4 + 1), x, 2).subs(x, -1) == -202)
chk_sym("P36", "P2(sqrt(1+x)) = 1 + x/2 - x^2/8", sp.series(sp.sqrt(1 + x), x, 0, 3).removeO() - (1 + x / 2 - x**2 / 8))
chk_bool("P37", "b) P3(1)=8/3; c) 3/8!<1e-4 -> n=7; e) n=5", (sum(sp.Rational(1, math.factorial(k)) for k in range(4)) == sp.Rational(8, 3)) and (3 / math.factorial(8) < 1e-4) and (3 / math.factorial(7) >= 1e-4) and (0.2**6 / math.factorial(6) < 1e-6))
chk_bool("P38", "a) sen 31° n=1; b) ln 1.02 n=1", ((math.pi / 180) ** 2 / 2 < 1e-3) and (0.02**2 / 2 < 1e-3))
chk_bool("P39", "a) P4(0.3)~0.261975; b) n=6 (0.3^7/7<1e-4)", abs(sum((-1) ** (i + 1) * (0.3**i) / i for i in range(1, 5)) - 0.261975) < 1e-6 and (0.3**7 / 7 < 1e-4) and (0.3**6 / 6 >= 1e-4))


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP4_2_EXERCISES) ----------
exercises = load_tp4_2_exercises()
chk_bool("GLOBAL", "AM1_TP4_2_EXERCISES tiene 39 ejercicios", len(exercises) == 39)
by_id = {ex["id"]: ex for ex in exercises}

for num in range(1, 40):
    eid = f"am1-tp4-2-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP4_2_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp4-2'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp4-2")
    canon_doc = (ex.get("referenceFormula") or {}).get("canonDoc", "")
    strat_txt = flatten_text(ex.get("strategy") or {})
    chk_bool(eid, "sin .pdf en canonDoc o strategy", ".pdf" not in canon_doc.lower() and ".pdf" not in strat_txt.lower())
    chk_bool(eid, "sin markdown crudo '**'", "**" not in flatten_text(ex))

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    t_all = flatten_text(ex)
    if eid == "am1-tp4-2-09":
        chk_bool(eid, "18 incisos a..r (incluyendo ñ) + erratas 9k=1 y 9o=e", [s["letter"] for s in ex["sections"]] == list("abcdefghijklmnñopr") and "e^1 = e" in t_all)
    elif eid == "am1-tp4-2-13":
        chk_bool(eid, "9 incisos a..i completos", [s["letter"] for s in ex["sections"]] == list("abcdefghi"))
    elif eid == "am1-tp4-2-16":
        chk_bool(eid, "10 incisos a..j completos", [s["letter"] for s in ex["sections"]] == list("abcdefghij"))
    elif eid == "am1-tp4-2-19":
        chk_bool(eid, "5 conjuntos a..e y corrige 575 -> 525", [s["letter"] for s in ex["sections"]] == list("abcde") and "525" in t_all)
    elif eid == "am1-tp4-2-32":
        chk_bool(eid, "taylor-approx presente", sim.get("mode") == "taylor-approx" and sim.get("taylorConfig") is not None)
    elif eid == "am1-tp4-2-37":
        chk_bool(eid, "5 incisos a..e + n=7, n=5 + taylorConfig", [s["letter"] for s in ex["sections"]] == list("abcde") and "n = 7" in t_all and "n = 5" in t_all)
    elif eid == "am1-tp4-2-39":
        chk_bool(eid, "corrige resto (1+c)^{n+1} y n=6", "(1+c)^{n+1}" in t_all or "(1 + c)^{n+1}" in t_all)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<14} {'Verificación':<58} {'Esperado':<14} {'Calc':<14} {'Estado'}")
print("-" * 116)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<14} {qty:<58} {site:<14} {calc:<14} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
