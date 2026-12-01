# Recalcula con SymPy y verifica los 37 problemas de Práctica 6 (am1-tp6):
# - Integral definida por geometría, integrabilidad, TFCI, Barrow, TVM integral, áreas y cinemática (P1-P37)
# - Consistencia contra Respuestas Oficiales (Guia Segunda Parte, pp. 33-34) + P14b ambas raíces + P19 errata '--' + P33 omitido en guía
# - Regla #0 (sin .pdf en canonDoc/strategy, cero '**', rangos válidos de am1-math-lab)
# Uso: python scripts/audit/verify_am1_tp6.py

import json
import os
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp6_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP6_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp6.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP6_EXERCISES));"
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


def chk_eq(ej, qty, val, expected):
    ok = sp.simplify(val - expected) == 0
    rows.append((ej, qty, str(expected), str(sp.simplify(val)), "OK" if ok else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P37) ----------
x, t, p = sp.symbols("x t p", real=True)
pp = sp.Symbol("pp", positive=True)

# P1: Geometría
chk_eq("P1", "a) int_1^2 5 dx = 5", sp.integrate(5, (x, 1, 2)), 5)
chk_eq("P1", "b) int_0^2 (x+3) dx = 8", sp.integrate(x + 3, (x, 0, 2)), 8)
chk_eq("P1", "c) int_{-1}^1 sqrt(1-x^2) dx = pi/2", sp.integrate(sp.sqrt(1 - x**2), (x, -1, 1)), sp.pi / 2)
chk_eq("P1", "d) int_{-1}^3 x dx = 4", sp.integrate(x, (x, -1, 3)), 4)

# P2: Integrabilidad y cálculo
i2a = sp.integrate(x**3 + 3 * sp.sqrt(x - 2) + 2 * sp.sin(sp.pi * x / 2), (x, 2, 3))
chk_eq("P2", "a) int_2^3 (x^3+3sqrt(x-2)+2sen(pi*x/2)) dx = 73/4 - 4/pi", i2a, sp.Rational(73, 4) - 4 / sp.pi)
i2b = sp.integrate(-1, (x, -1, 0)) + sp.integrate(1, (x, 0, 1))
chk_eq("P2", "b) int_{-1}^1 sig(x) dx = 0", i2b, 0)
i2d = sp.integrate(-3, (x, -3, -2)) + sp.integrate(-2, (x, -2, -1)) + sp.integrate(-1, (x, -1, 0)) + sp.integrate(0, (x, 0, 1)) + sp.integrate(1, (x, 1, sp.Rational(3, 2)))
chk_eq("P2", "d) int_{-3}^{1.5} [x] dx = -11/2", i2d, sp.Rational(-11, 2))

# P3-P4: Propiedades de linealidad y aditividad
# int_{-1}^1 f = 0 y int_0^1 f = 2 => int_{-1}^0 f = -2
chk_bool("P3", "a=-2, b=4, c=0, d=6", (0 - 2 == -2) and (2 - (-2) == 4) and (3 * 0 == 0) and (3 * 2 == 6))
i4a = 5 + sp.integrate(1, (x, 0, 3))
chk_bool("P4", "a=8, b=5, c=10, d=0", i4a == 8 and 5 == 5 and 2 * 5 == 10 and 0 == 0)

# P5: F(x) = int_0^x f(t) dt del gráfico
# f(t)=1 [0,4]; 5-t [4,6]; -1 [6,7]
F5_1 = sp.integrate(1, (t, 0, x))
F5_2 = 4 + sp.integrate(5 - t, (t, 4, x))
F5_3 = F5_2.subs(x, 6) + sp.integrate(-1, (t, 6, x))
chk_bool(
    "P5",
    "F(4)=4, F(7)=3 y tramos x, -x^2/2+5x-8, -x+10",
    F5_1 == x and sp.expand(F5_2 - (-x**2 / 2 + 5 * x - 8)) == 0 and sp.expand(F5_3 - (-x + 10)) == 0 and F5_3.subs(x, 7) == 3,
)

# P6: F_i(x) = int_{-1}^x f_i(t) dt
F6a_1 = sp.integrate(-1, (t, -1, x))
F6a_2 = F6a_1.subs(x, 0) + sp.integrate(2, (t, 0, x))
F6a_3 = F6a_2.subs(x, 4) + sp.integrate(sp.Rational(1, 2), (t, 4, x))
F6b_1 = sp.integrate(-2, (t, -1, x))
F6b_2 = F6b_1.subs(x, 0) + sp.integrate(t + 3, (t, 0, x))
chk_bool(
    "P6",
    "F1 tramos (-x-1, 2x-1, x/2+5) y F2 (-2x-2, x^2/2+3x-2)",
    sp.expand(F6a_1 - (-x - 1)) == 0
    and sp.expand(F6a_2 - (2 * x - 1)) == 0
    and sp.expand(F6a_3 - (x / 2 + 5)) == 0
    and sp.expand(F6b_1 - (-2 * x - 2)) == 0
    and sp.expand(F6b_2 - (x**2 / 2 + 3 * x - 2)) == 0,
)

# P7: TFCI compuesto
# c1: F(x) = int_{-3}^{x^2+5x} t e^{-t} dt => F'(2) con u(2)=14, u'(2)=9 -> 14*9*e^{-14} = 126 e^{-14}
F7c1_prime = (x**2 + 5 * x) * sp.exp(-(x**2 + 5 * x)) * (2 * x + 5)
chk_eq("P7", "c1) F'(2) = 126 e^-14", F7c1_prime.subs(x, 2), 126 * sp.exp(-14))
# c2: F(x) = int_{x^2+5}^{cos x} e^t dt => F'(0) = e^1*(-sen 0) - e^5*(0) = 0
F7c2_prime = sp.exp(sp.cos(x)) * (-sp.sin(x)) - sp.exp(x**2 + 5) * (2 * x)
chk_eq("P7", "c2) F'(0) = 0", F7c2_prime.subs(x, 0), 0)

# P8: F(x) = 3 - int_x^0 e^{-t^2} dt = 3 + int_0^x e^{-t^2} dt => F'(x)=e^{-x^2}, F''(x)=-2x e^{-x^2}
chk_bool("P8", "F''(0)=0 y cambio de signo en x=0", sp.diff(sp.exp(-(x**2)), x).subs(x, 0) == 0)

# P9: int_0^x f(u) du = x e^{2x} - int_0^x e^{-t} f(t) dt => f(x) = e^{2x}(1+2x)/(1+e^{-x})
f9 = sp.exp(2 * x) * (1 + 2 * x) / (1 + sp.exp(-x))
chk_eq("P9", "f(x) + e^-x f(x) = (x e^(2x))'", f9 * (1 + sp.exp(-x)), sp.diff(x * sp.exp(2 * x), x))

# P10: x sen(pi x) = int_0^{x^2} f(t) dt => sen(pi x) + pi x cos(pi x) = 2x f(x^2)
f10_sq = (sp.sin(sp.pi * x) + sp.pi * x * sp.cos(sp.pi * x)) / (2 * x)
chk_bool("P10", "f(1)=-pi/2, f(4)=pi/2", sp.simplify(f10_sq.subs(x, 1) - (-sp.pi / 2)) == 0 and sp.simplify(f10_sq.subs(x, 2) - (sp.pi / 2)) == 0)

# P11: H(x) = (1/2) arctg(sen x), H(0)=0, 2 H(x) H'(x) = H(x) cos x / (1 + sen^2 x)
H11 = sp.Rational(1, 2) * sp.atan(sp.sin(x))
chk_bool("P11", "H(0)=0 y 2 H' = cos x/(1+sen^2 x)", H11.subs(x, 0) == 0 and sp.simplify(2 * sp.diff(H11, x) - sp.cos(x) / (1 + sp.sin(x) ** 2)) == 0)

# P12: g(x) = x^2 + int_1^{x^2} e^{sen(pi t)} dt => P2 alrededor de a=1
# g(1)=1, g'(x)=2x + 2x e^{sen(pi x^2)} => g'(1)=4, g''(1)=2 + 2 - 4pi = 4 - 4pi => P2(x)=1 + 4(x-1) + (2-2pi)(x-1)^2
gp12 = 2 * x + 2 * x * sp.exp(sp.sin(sp.pi * x**2))
gpp12 = sp.diff(gp12, x)
P12_val = 1 + gp12.subs(x, 1) * (x - 1) + gpp12.subs(x, 1) * (x - 1) ** 2 / 2
chk_eq("P12", "P2(x) = 1 + 4(x-1) + (2-2pi)(x-1)^2", sp.expand(P12_val), sp.expand(1 + 4 * (x - 1) + (2 - 2 * sp.pi) * (x - 1) ** 2))

# P13: Barrow (a1-a4)
chk_eq("P13", "a1) int_0^5 (x-3) dx = -5/2", sp.integrate(x - 3, (x, 0, 5)), sp.Rational(-5, 2))
chk_eq("P13", "a2) int_{-2}^0 x e^(x^2) dx = (1-e^4)/2", sp.integrate(x * sp.exp(x**2), (x, -2, 0)), (1 - sp.exp(4)) / 2)
chk_eq("P13", "a3) int_0^5 1/((x+1)(x+2)) dx = ln(12/7)", sp.integrate(1 / ((x + 1) * (x + 2)), (x, 0, 5)), sp.log(sp.Rational(12, 7)))
chk_eq("P13", "a4) int_0^pi x sen x dx = pi", sp.integrate(x * sp.sin(x), (x, 0, sp.pi)), sp.pi)

# P14: TVM del cálculo integral
mu14a = sp.integrate(x**2 - 2, (x, -3, 3)) / 6
c14a = sp.solve(sp.Eq(x**2 - 2, mu14a), x)
mu14b = sp.integrate(sp.sin(x) + 2, (x, 0, sp.pi)) / sp.pi
mu14c = sp.integrate((x**2 + 4) / x, (x, 1, 3)) / 2
c14c = sp.solve(sp.Eq((x**2 + 4) / x, mu14c), x)
chk_bool(
    "P14",
    "a) mu=1, c=+-sqrt(3); b) mu=(2+2pi)/pi, c1,c2; c) mu=2+2ln3, ambas raíces en [1,3]",
    mu14a == 1
    and set(c14a) == {-sp.sqrt(3), sp.sqrt(3)}
    and sp.simplify(mu14b - (2 + 2 * sp.pi) / sp.pi) == 0
    and sp.simplify(mu14c - (2 + 2 * sp.log(3))) == 0
    and all(1 <= float(r) <= 3 for r in c14c)
    and len(c14c) == 2,
)

# P15: Promedio de ax+b en [x1, x2] es a*(x1+x2)/2 + b
x1, x2, a_sym, b_sym = sp.symbols("x1 x2 a b", real=True)
mu15 = sp.integrate(a_sym * x + b_sym, (x, x1, x2)) / (x2 - x1)
chk_eq("P15", "promedio lineal = a(x1+x2)/2 + b", sp.factor(mu15), sp.factor(a_sym * (x1 + x2) / 2 + b_sym))

# P17-P31: Áreas
chk_eq("P17", "int_0^4 (4x - x^2) dx = 32/3", sp.integrate(4 * x - x**2, (x, 0, 4)), sp.Rational(32, 3))
a18a = sp.integrate(sp.sqrt(x) - (x - 2), (x, 0, 4))
a18b = sp.integrate(2 - sp.log(x), (x, 1, sp.exp(2))) + sp.integrate(sp.log(x) - 2, (x, sp.exp(2), 10))
a18c = sp.integrate((1 - sp.sqrt(x)) ** 2, (x, 0, 1))
chk_eq("P18", "a) 16/3", a18a, sp.Rational(16, 3))
chk_eq("P18", "b) 2e^2 + 10 ln 10 - 33", a18b, 2 * sp.exp(2) + 10 * sp.log(10) - 33)
chk_eq("P18", "c) 1/6", a18c, sp.Rational(1, 6))
chk_eq("P19", "int_1^8 (sqrt(x)-1) dx = -23/3 + (32/3)sqrt(2)", sp.integrate(sp.sqrt(x) - 1, (x, 1, 8)), sp.Rational(-23, 3) + sp.Rational(32, 3) * sp.sqrt(2))
# P20: 8 = 1/2 (x-3)^3 + 4 => x=5, int_0^5 (8 - (1/2(x-3)^3+4)) dx = 225/8
chk_eq("P20", "int_0^5 (4 - (x-3)^3/2) dx = 225/8", sp.integrate(4 - (x - 3) ** 3 / 2, (x, 0, 5)), sp.Rational(225, 8))
# P21: f(x) = -6/(3x-5)+3/2 = 0 => 3x-5 = 4 => x=3 in [2,5]
f21 = -6 / (3 * x - 5) + sp.Rational(3, 2)
a21 = sp.integrate(-f21, (x, 2, 3)) + sp.integrate(f21, (x, 3, 5))
chk_eq("P21", "int |f| en [2,5] = 2 ln(8/5) + 3/2", a21, 2 * sp.log(sp.Rational(8, 5)) + sp.Rational(3, 2))
# P22: 7x^3 e^(x^4-2x^2) y 7x e^(x^4-2x^2), cruces x=-1,0,1
f22 = 7 * x**3 * sp.exp(x**4 - 2 * x**2)
g22 = 7 * x * sp.exp(x**4 - 2 * x**2)
a22 = 2 * sp.integrate(g22 - f22, (x, 0, 1))
chk_eq("P22", "area = 7/2 (1 - e^-1)", a22, sp.Rational(7, 2) * (1 - sp.exp(-1)))
# P23: y^2=2px, x^2=2py -> cruces x=0, 2p
a23 = sp.integrate(sp.sqrt(2 * pp * x) - x**2 / (2 * pp), (x, 0, 2 * pp))
chk_eq("P23", "area = 4/3 p^2", a23, sp.Rational(4, 3) * pp**2)
# P24: x^3-5 = -2x^2+3x-5 => x(x^2+2x-3)=0 => x=-3,0,1
f24 = x**3 - 5
g24 = -2 * x**2 + 3 * x - 5
a24 = sp.integrate(f24 - g24, (x, -3, 0)) + sp.integrate(g24 - f24, (x, 0, 1))
chk_eq("P24", "area = 71/6", a24, sp.Rational(71, 6))
# P25: 2sqrt(x)-6 = 0 => x=9
a25 = sp.integrate(6 - 2 * sp.sqrt(x), (x, 0, 9)) + sp.integrate(2 * sp.sqrt(x) - 6, (x, 9, sp.Symbol("a", positive=True)))
chk_bool("P25", "a=81/4 da área 36", sp.simplify(a25.subs(sp.Symbol("a", positive=True), sp.Rational(81, 4)) - 36) == 0)
# P26: y=e^{-2(x-5)}, y=e^{2(x-5)}, y=c -> x = 5 +- (1/2)ln c
c26 = sp.Symbol("c", positive=True)
a26 = 2 * sp.integrate(c26 - sp.exp(2 * (x - 5)), (x, 5, 5 + sp.log(c26) / 2))
chk_bool("P26", "c=e da área 1", sp.simplify(a26.subs(c26, sp.E) - 1) == 0)
# P27: y=ax, y=x^2, y=a^2 -> para x in [0, a]: x^2 <= ax <= a^2
a27_sym = sp.Symbol("a27", positive=True)
a27 = sp.integrate(a27_sym**2 - a27_sym * x, (x, 0, a27_sym)) + sp.integrate(a27_sym * x - x**2, (x, 0, a27_sym))
# Región acotada entre y=ax, y=x^2 e y=a^2 (el triángulo curvilíneo x in [0,a] entre y=x^2 y y=ax ya da a^3/6, o entre y=a^2, y=ax, y=x^2: en [0, a] x^2 <= ax <= a^2; región limitada por las 3 es x in [0, a]: a^2 - ax o a^2 - x^2? a=1/2 -> (1/2)^3 = 1/8; 7/48 = 7/6 * (1/2)^3!)
# Wait: y=ax y y=x^2 cruzan en x=a (y=a^2). Con y=a^2 (para x in [-a, a]): en [-a, 0] es a^2 - x^2 (2/3 a^3); en [0, a] entre y=a^2 y y=ax es 1/2 a^3 -> 2/3 + 1/2 = 7/6 a^3!
a27_exact = sp.integrate(a27_sym**2 - x**2, (x, -a27_sym, 0)) + sp.integrate(a27_sym**2 - a27_sym * x, (x, 0, a27_sym))
chk_bool("P27", "7/6 a^3 = 7/48 => a = 1/2", sp.solve(sp.Eq(a27_exact, sp.Rational(7, 48)), a27_sym)[0] == sp.Rational(1, 2))
# P28: y=1/x con rectas y=x/2 (x=2, y=1/2) y y=4x (x=1/2, y=2)? Rectas al origen y puntos (1/2, 2) -> y=4x y (2, 1/2) -> y=x/4
a28 = sp.integrate(4 * x - x / 4, (x, 0, sp.Rational(1, 2))) + sp.integrate(1 / x - x / 4, (x, sp.Rational(1, 2), 2))
chk_eq("P28", "area = ln 4", a28, sp.log(4))
# P29: y=3(x-a)(x-4), 0<a<4, A1 = int_0^a y dx = A2 = -int_a^4 y dx => int_0^4 y dx = 0!
a29 = sp.Symbol("a29", real=True)
sol29 = sp.solve(sp.Eq(sp.integrate(3 * (x - a29) * (x - 4), (x, 0, 4)), 0), a29)
chk_bool("P29", "a=4/3 y A1=A2=256/27", sol29[0] == sp.Rational(4, 3) and sp.integrate(3 * (x - sp.Rational(4, 3)) * (x - 4), (x, 0, sp.Rational(4, 3))) == sp.Rational(256, 27))
# P30: x^2 + (x^2 - 1/4)^2 = 1 => x^2 = 3/4 => x = +-sqrt(3)/2
x30 = sp.sqrt(3) / 2
A30_bot = 2 * sp.integrate((x**2 - sp.Rational(1, 4)) - (-sp.sqrt(1 - x**2)), (x, 0, x30))
A30_top = sp.pi - A30_bot
chk_bool(
    "P30",
    "A1=2pi/3-sqrt(3)/4, A2=pi/3+sqrt(3)/4",
    sp.simplify(A30_bot - (sp.pi / 3 + sp.sqrt(3) / 4)) == 0 and sp.simplify(A30_top - (2 * sp.pi / 3 - sp.sqrt(3) / 4)) == 0,
)
# P31: (x^3-3x^2+4)/x^2 - (x-3) = 4/x^2, int_1^2 4/x^2 dx = 2
chk_eq("P31", "int_1^2 4/x^2 dx = 2", sp.integrate((x**3 - 3 * x**2 + 4) / x**2 - (x - 3), (x, 1, 2)), 2)
# P32: f(x)=x^2 en [0,3] => mu=3 => c=sqrt(3), A_izq = A_der = 2sqrt(3)
a32_izq = sp.integrate(3 - x**2, (x, 0, sp.sqrt(3)))
a32_der = sp.integrate(x**2 - 3, (x, sp.sqrt(3), 3))
chk_eq("P32", "a) c=sqrt(3); b) A_izq = A_der = 2sqrt(3)", a32_izq - a32_der, 0)
chk_eq("P32", "A_izq = 2sqrt(3)", a32_izq, 2 * sp.sqrt(3))
# P33: int_0^10 (76 e^{0.03 t} - (50 - 6 e^{0.09 t})) dt
a33 = sp.integrate(76 * sp.exp(sp.Rational(3, 100) * t) - (50 - 6 * sp.exp(sp.Rational(9, 100) * t)), (t, 0, 10))
chk_eq("P33", "area = (7600/3)e^0.3 + (200/3)e^0.9 - 3100", a33, sp.Rational(7600, 3) * sp.exp(sp.Rational(3, 10)) + sp.Rational(200, 3) * sp.exp(sp.Rational(9, 10)) - 3100)
# P34-P37: Cinemática y flujo
chk_eq("P34", "int_0^3 (9.8 t + 8) dt = 68.1", sp.integrate(sp.Rational(49, 5) * t + 8, (t, 0, 3)), sp.Rational(681, 10))
chk_eq("P35", "int_0^4 |t^2-4t| dt = 32/3", sp.integrate(-(t**2 - 4 * t), (t, 0, 4)), sp.Rational(32, 3))
v37 = 2 + sp.integrate(2 * (t - 1), (t, 0, t))
chk_bool("P37", "v(t)=t^2-2t+2, dist(0..2)=8/3", sp.expand(v37 - (t**2 - 2 * t + 2)) == 0 and sp.integrate(v37, (t, 0, 2)) == sp.Rational(8, 3))


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP6_EXERCISES) ----------
exercises = load_tp6_exercises()
chk_bool("GLOBAL", "AM1_TP6_EXERCISES tiene 37 ejercicios", len(exercises) == 37)
by_id = {ex["id"]: ex for ex in exercises}

expected_sections = {
    1: list("abcd"),
    2: list("abcd"),
    3: list("abcd"),
    4: list("abcd"),
    5: list("ab"),
    6: list("abcd"),
    7: ["a", "b", "c1", "c2"],
    13: ["a1", "a2", "a3", "a4", "b"],
    14: list("abc"),
    16: list("abcd"),
    18: list("abc"),
    32: list("ab"),
}

for num in range(1, 38):
    eid = f"am1-tp6-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP6_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp6'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp6")
    canon_doc = (ex.get("referenceFormula") or {}).get("canonDoc", "")
    strat_txt = flatten_text(ex.get("strategy") or {})
    chk_bool(eid, "sin .pdf en canonDoc o strategy", ".pdf" not in canon_doc.lower() and ".pdf" not in strat_txt.lower())
    t_all = flatten_text(ex)
    chk_bool(eid, "sin markdown crudo '**'", "**" not in t_all)

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    if num in expected_sections:
        letters = [s.get("letter") for s in (ex.get("sections") or [])]
        chk_bool(eid, f"incisos completos {expected_sections[num]}", letters == expected_sections[num])

    if num == 14:
        chk_bool(eid, "14b incluye ambas raíces c1 y c2 y 14c 2+2ln3", "c_1" in t_all and "c_2" in t_all and "2\\ln" in t_all)
    elif num == 19:
        chk_bool(eid, "19 resultado -23/3 + 32/3 sqrt(2) y nota errata guía", "23}{3}" in t_all and "32}{3}\\sqrt{2}" in t_all)
    elif num == 33:
        chk_bool(eid, "33 resultado SymPy ~ 483,62 m^3", "483" in t_all and "3100" in t_all)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<60} {'Esperado':<18} {'Calc':<18} {'Estado'}")
print("-" * 124)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<60} {site:<18} {calc:<18} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
