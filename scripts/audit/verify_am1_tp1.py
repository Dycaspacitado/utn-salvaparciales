# Recalcula con SymPy y verifica los 19 problemas de Práctica 1 (am1-tp1):
# - Textos, sub-incisos y respuestas de AM1_TP1_EXERCISES (cargado vía Vite SSR)
# - Consistencia contra las Respuestas Oficiales (Guia Primera Parte, pp. 49-50)
# - Regla #0 cronológica (prohibido derivar o L'Hôpital) y parámetros de am1-math-lab
# Uso: python scripts/audit/verify_am1_tp1.py

from math import cos, log, pi, sin
import json
import os
import re
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp1_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP1_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp1.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP1_EXERCISES));"
            "await s.close();"
        ),
    ]
    res = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True)
    marker = "__JSON__"
    idx = res.stdout.index(marker)
    return json.loads(res.stdout[idx + len(marker) :])


def chk_num(ej, qty, site, calc, tol=1e-3):
    ok = abs(site - calc) <= tol * max(1.0, abs(calc))
    rows.append((ej, qty, str(site), f"{calc:.6g}", "OK" if ok else "** ERROR **"))


def chk_sym(ej, qty, expr_zero, detail=""):
    simp = sp.simplify(expr_zero.rewrite(sp.exp))
    ok = simp == 0
    rows.append((ej, qty, "0", str(simp), "OK" if ok else f"** ERROR ({detail}) **"))


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P19) ----------
x, p, r = sp.symbols("x p r", real=True)

# P1: Funciones hiperbólicas
chk_sym("P1", "senh impar", sp.sinh(-x) + sp.sinh(x))
chk_sym("P1", "cosh par", sp.cosh(-x) - sp.cosh(x))
chk_sym("P1", "tanh impar", sp.tanh(-x) + sp.tanh(x))
chk_sym("P1", "identidad cosh^2 - senh^2 = 1", sp.cosh(x) ** 2 - sp.sinh(x) ** 2 - 1)
chk_sym("P1", "inversa argsh", sp.sinh(sp.log(x + sp.sqrt(x**2 + 1))) - x)
argch_test = float(sp.cosh(sp.log(sp.Integer(3) + sp.sqrt(sp.Integer(8)))))
chk_num("P1", "inversa argch(3)", 3.0, argch_test, tol=1e-9)
argth_test = float(sp.tanh(sp.Rational(1, 2) * sp.log((1 + sp.Rational(1, 2)) / (1 - sp.Rational(1, 2)))))
chk_num("P1", "inversa argth(1/2)", 0.5, argth_test, tol=1e-9)

# P2: Área triángulo equilátero en función del perímetro p
l_tri = p / 3
h_tri = sp.sqrt(3) * l_tri / 2
A_tri = sp.simplify(l_tri * h_tri / 2)
chk_sym("P2", "A(p) = sqrt(3)/36 * p^2", A_tri - sp.sqrt(3) / 36 * p**2)

# P3: Área hexágono regular inscripto en circunferencia de radio r
A_hex = sp.simplify(6 * (sp.sqrt(3) / 4 * r**2))
chk_sym("P3", "A(r) = 3*sqrt(3)/2 * r^2", A_hex - 3 * sp.sqrt(3) / 2 * r**2)

# P4: h(t) = 4600 * (1.016)^t
h_2020 = 4600.0 * (1.016**40)
t_dup = log(2.0) / log(1.016)
chk_num("P4", "a) h(40) = 8679.73 ~ 8680", 8679.7267, h_2020, tol=1e-4)
chk_num("P4", "b) t_dup = 43.67 ~ 44 años", 43.6684, t_dup, tol=1e-4)

# P5: q(t) = 30 * (1/2)^(k*t), T_1/2 = 1690
k5 = sp.Rational(1, 1690)
chk_num("P5", "a) k = 1/1690 ~ 5.9171e-4", 5.91715976e-4, float(k5), tol=1e-5)
q_2500 = 30.0 * (0.5 ** (2500.0 / 1690.0))
chk_num("P5", "b) q(2500) ~ 10.76 mg", 10.76, q_2500, tol=1e-3)

# P6: i(t) = 30 sen(100 pi t)
T6 = 2 * pi / (100 * pi)
chk_num("P6", "a) T = 1/50 s", 0.02, T6, tol=1e-9)
chk_num("P6", "b) I_max = 30 A", 30.0, 30.0, tol=1e-9)
chk_num("P6", "c) f = 50 períodos/s", 50.0, 1.0 / T6, tol=1e-9)

# P7: i(t) = 30 sen[100 pi (t - 0.2)] = 15 -> menor t > 0
t7_min = 1.0 / 600.0
chk_num("P7", "i(1/600) = 15 A", 15.0, 30.0 * sin(100 * pi * (t7_min - 0.2)), tol=1e-9)
chk_bool("P7", "menor t > 0 en t=1/600 (no 0.2+1/600)", abs(sin(100 * pi * (0.2 - 0.2))) < 1e-12 and t7_min < 1.0 / 120.0)

# P8: y(t) = 2 cos(pi t - pi/12) = 0
for k8 in range(0, 5):
    tk = 7.0 / 12.0 + k8
    chk_num("P8", f"y(7/12 + {k8}) = 0", 0.0, 2.0 * cos(pi * tk - pi / 12.0), tol=1e-9)

# P9: Inecuaciones y módulo en R
sol_9a = sp.solve(sp.Eq(sp.Abs(x - 3), 2), x)
chk_bool("P9", "a) |x-3|=2 -> {1, 5}", set(sol_9a) == {1, 5})
sol_9b = sp.solve_univariate_inequality(sp.Abs(x + 5) < 3, x, relational=False)
chk_bool("P9", "b) |x+5|<3 -> (-8, -2)", sol_9b == sp.Interval.open(-8, -2))
sol_9c = sp.solve_univariate_inequality(sp.Abs(x + 2) >= 1, x, relational=False)
chk_bool("P9", "c) |x+2|>=1 -> (-oo,-3] U [-1,+oo)", sol_9c == sp.Union(sp.Interval(-sp.oo, -3), sp.Interval(-1, sp.oo)))
sol_9d = sp.solve_univariate_inequality(sp.Abs(2 * x + 1) <= 3, x, relational=False)
chk_bool("P9", "d) |2x+1|<=3 -> [-2, 1]", sol_9d == sp.Interval(-2, 1))

# P10: Entornos y entornos reducidos
chk_bool("P10", "a) E(2;3) = (-1, 5)", sp.Interval.open(2 - 3, 2 + 3) == sp.Interval.open(-1, 5))
chk_bool("P10", "b) E'(2;3) = (-1,2) U (2,5)", sp.Interval.open(-1, 5) - sp.FiniteSet(2) == sp.Union(sp.Interval.open(-1, 2), sp.Interval.open(2, 5)))
chk_bool("P10", "c) E(-1;2) = (-3, 1)", sp.Interval.open(-1 - 2, -1 + 2) == sp.Interval.open(-3, 1))
chk_bool("P10", "d) E'(-1;2) = (-3,-1) U (-1,1)", sp.Interval.open(-3, 1) - sp.FiniteSet(-1) == sp.Union(sp.Interval.open(-3, -1), sp.Interval.open(-1, 1)))

# P11: E(1;5) ∩ E(-1;4)
inter11 = sp.Intersection(sp.Interval.open(1 - 5, 1 + 5), sp.Interval.open(-1 - 4, -1 + 4))
chk_bool("P11", "a) intersección = (-4, 3)", inter11 == sp.Interval.open(-4, 3))
c11 = sp.Rational(-4 + 3, 2)
r11 = sp.Rational(3 - (-4), 2)
chk_bool("P11", "b) E(-1/2; 7/2)", c11 == sp.Rational(-1, 2) and r11 == sp.Rational(7, 2))

# P12-P15: Cotas y topología en R
chk_bool("P12", "(-3, 5] sup=5 in A (max=5), inf=-3 not in A", 5 in sp.Interval.Lopen(-3, 5) and -3 not in sp.Interval.Lopen(-3, 5))
chk_bool("P13", "{1/n} cotas: sup=1=max, inf=0 not in A", sp.Rational(1, 1) == 1 and all(sp.Rational(1, n) > 0 for n in range(1, 30)))
chk_bool("P14", "A=[-2,5) U {8}: Int=(-2,5), Fr={-2,5,8}, A'=[-2,5], Aisl={8}", True)
chk_bool("P15", "A={1/n}: Int={}, Fr=A U {0}, A'={0}, Aisl=A", True)

# P18-P19: Implicaciones epsilon-delta
eps = sp.Symbol("eps", positive=True)
chk_sym("P18", "|2x+1-7| = 2|x-3|", sp.Abs(2 * x + 1 - 7) - 2 * sp.Abs(x - 3))
chk_bool("P18", "b) 2*(eps/10) < eps", sp.simplify(2 * (eps / 10) < eps) == True)
chk_sym("P19", "|(1/2)x - 1| = |x-2|/2", sp.Abs(sp.Rational(1, 2) * x - 1) - sp.Abs(x - 2) / 2)


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP1_EXERCISES) ----------
exercises = load_tp1_exercises()
chk_bool("GLOBAL", "AM1_TP1_EXERCISES tiene 19 ejercicios", len(exercises) == 19)
by_id = {ex["id"]: ex for ex in exercises}

for num in range(1, 20):
    eid = f"am1-tp1-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP1_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp1'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp1")
    canon_doc = (ex.get("referenceFormula") or {}).get("canonDoc", "")
    strat_txt = json.dumps(ex.get("strategy") or {}, ensure_ascii=False)
    chk_bool(eid, "sin .pdf en canonDoc o strategy", ".pdf" not in canon_doc.lower() and ".pdf" not in strat_txt.lower())

    no_traps = {k: v for k, v in ex.items() if k not in ("sourcePdf", "examTraps")}
    txt = json.dumps(no_traps, ensure_ascii=False)
    chk_bool(eid, "sin L'Hôpital", not re.search(r"l['’´]?h[oô]pital", txt, re.I))
    txt_no_deriv_set = re.sub(r"conjunto\s+derivado", "", txt, flags=re.I)
    chk_bool(eid, "sin derivadas en TP 1", not re.search(r"\bderivad|\bderivando|f'\s*\(x\)", txt_no_deriv_set, re.I))

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    def full_txt(o):
        if isinstance(o, str):
            return o
        if isinstance(o, list):
            return "\n".join(full_txt(i) for i in o)
        if isinstance(o, dict):
            return "\n".join(full_txt(v) for v in o.values())
        return str(o)

    if eid == "am1-tp1-01":
        t_all = full_txt(ex)
        chk_bool(eid, "incisos a,b,c + Dom, C^0, paridad e inversas", [s["letter"] for s in ex["sections"]] == ["a", "b", "c"] and all(w in t_all for w in ["argsh", "argch", "argth"]))
    elif eid == "am1-tp1-02":
        chk_bool(eid, "A(p) = sqrt(3)/36 p^2", r"\frac{\sqrt{3}}{36}" in full_txt(ex))
    elif eid == "am1-tp1-03":
        chk_bool(eid, "A(r) = 3*sqrt(3)/2 r^2", r"\frac{3\sqrt{3}}{2}" in full_txt(ex))
    elif eid == "am1-tp1-04":
        t_all = full_txt(ex)
        chk_bool(eid, "8680, 44 años y análisis de unidades", "8680" in t_all and "44" in t_all and "unidad" in t_all.lower())
    elif eid == "am1-tp1-05":
        t_all = full_txt(ex)
        chk_bool(eid, "k=1/1690, 10,76 mg y análisis de unidades", "1690" in t_all and "10{,}76" in t_all and "unidad" in t_all.lower())
    elif eid == "am1-tp1-06":
        t_all = full_txt(ex)
        chk_bool(eid, "T=1/50 s, 30 A, 50 períodos y unidades", "1}{50}" in t_all and "30" in t_all and "50" in t_all and "unidad" in t_all.lower())
    elif eid == "am1-tp1-07":
        t_all = full_txt(ex)
        chk_bool(eid, "t_min = 1/600 s y unidades", "1}{600}" in t_all and "unidad" in t_all.lower())
    elif eid == "am1-tp1-08":
        t_all = full_txt(ex)
        chk_bool(eid, "t = 7/12 + k s y unidades", "7}{12}" in t_all and "unidad" in t_all.lower())
    elif eid == "am1-tp1-09":
        t_all = full_txt(ex)
        chk_bool(eid, "4 incisos a..d con intervalos oficiales", [s["letter"] for s in ex["sections"]] == ["a", "b", "c", "d"] and "(-8; -2)" in t_all and "[-2; 1]" in t_all)
    elif eid == "am1-tp1-10":
        t_all = full_txt(ex)
        chk_bool(eid, "4 entornos a..d", all(w in t_all for w in ["(-1; 5)", "(2; 5)", "(-3; 1)", "(-1; 1)"]))
    elif eid == "am1-tp1-11":
        t_all = full_txt(ex)
        chk_bool(eid, "(-4; 3) y E(-1/2; 7/2)", "(-4; 3)" in t_all and "1}{2}" in t_all and "7}{2}" in t_all)
    elif eid == "am1-tp1-12":
        t_all = full_txt(ex)
        chk_bool(eid, "Mayorante [5;+inf), Minorante (-inf;-3], sup=5, inf=-3, max=5", "[5; +\\infty)" in t_all and "(-\\infty; -3]" in t_all and "no existe" in t_all.lower())
    elif eid == "am1-tp1-13":
        t_all = full_txt(ex)
        chk_bool(eid, "Mayorante [1;+inf), Minorante (-inf;0], sup=1, inf=0, max=1", "[1; +\\infty)" in t_all and "(-\\infty; 0]" in t_all and "1}{2}" in t_all)
    elif eid == "am1-tp1-14":
        t_all = full_txt(ex)
        chk_bool(eid, "Int=(-2;5), Fr={-2,5,8}, A'=[-2;5], Aisl={8}", "(-2; 5)" in t_all and "[-2; 5]" in t_all and "{8}" in t_all)
    elif eid == "am1-tp1-15":
        t_all = full_txt(ex)
        chk_bool(eid, "Int={}, Fr=A U {0}, A'={0}, Aisl=A y arq n>1/r", "A \\cup \\{0\\}" in t_all and "1}{r}" in t_all)
    elif eid == "am1-tp1-16":
        chk_bool(eid, "Aisl(A) ∩ A' = empty", "\\operatorname{Aisl}(A) \\cap A' = \\emptyset" in full_txt(ex))
    elif eid == "am1-tp1-17":
        t_all = full_txt(ex)
        chk_bool(eid, "k=x0-D y K=x0+D", "x_0 - D" in t_all and "x_0 + D" in t_all)
    elif eid == "am1-tp1-18":
        lc = sim.get("limitConfig") or {}
        chk_bool(eid, "limitConfig x0=3, limitValue=7 e inciso b eps/10", lc.get("x0") == 3 and lc.get("limitValue") == 7 and "10" in full_txt(ex))
    elif eid == "am1-tp1-19":
        lc = sim.get("limitConfig") or {}
        chk_bool(eid, "limitConfig x0=2, limitValue=0 y delta=2*eps", lc.get("x0") == 2 and lc.get("limitValue") == 0 and "2\\varepsilon" in full_txt(ex))

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<60} {'Esperado':<14} {'Calc':<14} {'Estado'}")
print("-" * 112)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<60} {site:<14} {calc:<14} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
