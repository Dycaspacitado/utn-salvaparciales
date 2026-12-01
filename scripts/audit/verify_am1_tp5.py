# Recalcula con SymPy y verifica los 18 problemas de Práctica 5 (am1-tp5):
# - Primitivas (P1-P12): d/dx(primitiva) - integrando == 0 con SymPy
# - Ecuaciones diferenciales y problemas de aplicación (P13-P18) con SymPy
# - Consistencia contra Respuestas Oficiales (Guia Segunda Parte, pp. 30-33) + erratas 5f/9j/9l/12c2/12c3
# - Regla #0 (sin .pdf en canonDoc/strategy, cero '**', rangos válidos de am1-math-lab)
# Uso: python scripts/audit/verify_am1_tp5.py

import json
import os
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp5_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP5_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp5.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP5_EXERCISES));"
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


def ln_abs(expr):
    # (1/2)*ln(expr^2) tiene la misma derivada u'/u que ln|u| para todo u real != 0
    return sp.Rational(1, 2) * sp.log(expr**2)


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


def chk_deriv(ej, qty, prim, integrand, pt=None):
    diff_expr = sp.diff(prim, x) - integrand
    simp = sp.simplify(diff_expr)
    ok = simp == 0
    if not ok and pt is not None:
        val = complex(sp.N(diff_expr.subs(x, pt)))
        ok = abs(val) < 1e-10
        rows.append((ej, qty, "0", f"{val:.2e}@{pt}", "OK" if ok else "** ERROR **"))
    else:
        rows.append((ej, qty, "0", str(simp), "OK" if ok else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P18) ----------
x = sp.Symbol("x", real=True)
xp = sp.Symbol("xp", positive=True)
t = sp.Symbol("t", real=True, nonnegative=True)
k = sp.Symbol("k", real=True)

# P1: V/F sobre primitivas
chk_deriv("P1", "a) (1/x)' = -1/x^2 != ln x (F)", 1 / x, -1 / x**2)
chk_deriv("P1", "b) (x^2 - 3)' = 2x (V)", x**2 - 3, 2 * x)
chk_deriv("P1", "c) (e^(2x)+sqrt(2))' = 2e^(2x) != e^(2x) (F)", sp.exp(2 * x) + sp.sqrt(2), 2 * sp.exp(2 * x))
chk_deriv("P1", "d) (2^x * 3^x + 2)' = 6^x ln 6 (V)", 2**x * 3**x + 2, 6**x * sp.log(6))
chk_bool("P1", "e-f) (ln|x|)' = 1/x para x != 0 (V)", sp.simplify(sp.diff(ln_abs(x), x) - 1 / x) == 0)

# P3-P4: F(x) = x|x/2| y cinemática rectilínea
chk_bool(
    "P3",
    "F'(x)=|x| para x>0 y x<0",
    sp.diff(x * x / 2, x) == x and sp.diff(-x * x / 2, x) == -x,
)
v_4 = sp.integrate(5 * t, t)
x_4 = sp.integrate(v_4, t) + 3
chk_bool(
    "P4",
    "v(t)=(5/2)t^2, x(t)=(5/6)t^3+3, x(0)=3, v(0)=0",
    v_4 == sp.Rational(5, 2) * t**2 and x_4 == sp.Rational(5, 6) * t**3 + 3,
)

# P5: Inmediatas (a-j) — incluye errata 5f (+5 sen x)
chk_deriv("P5", "a) x^2 + 3x", x**2 + 3 * x, 2 * x + 3)
chk_deriv("P5", "b) x^4/2 - x^3/12 + sqrt(3)x", x**4 / 2 - x**3 / 12 + sp.sqrt(3) * x, 2 * x**3 - x**2 / 4 + sp.sqrt(3))
chk_bool(
    "P5",
    "c) (2/3)x^(3/2)+(5/9)x^(9/5)-3ln|x| (derivada simbólica x>0)",
    sp.simplify(
        sp.diff(sp.Rational(2, 3) * xp ** sp.Rational(3, 2) + sp.Rational(5, 9) * xp ** sp.Rational(9, 5) - 3 * sp.log(xp), xp)
        - (sp.sqrt(xp) + xp ** sp.Rational(4, 5) - 3 / xp)
    )
    == 0,
)
chk_deriv("P5", "d) x^5/20 + 3x^4/16 - x/2", x**5 / 20 + 3 * x**4 / 16 - x / 2, (x**5 + 3 * x**4 - 2 * x) / (4 * x))
chk_bool(
    "P5",
    "e) -5/(2x^2) + 3x^(2/3) (x>0)",
    sp.simplify(sp.diff(-sp.Rational(5, 2) * xp ** (-2) + 3 * xp ** sp.Rational(2, 3), xp) - (5 / xp**3 + 2 * xp / xp ** sp.Rational(4, 3))) == 0,
)
chk_deriv("P5", "f) 4e^x + 5 sen x - 7x/2 (errata guia)", 4 * sp.exp(x) + 5 * sp.sin(x) - sp.Rational(7, 2) * x, 4 * sp.exp(x) + 5 * sp.cos(x) - sp.Rational(7, 2))
chk_deriv("P5", "g) 3 arctg x + cos x", 3 * sp.atan(x) + sp.cos(x), 3 / (1 + x**2) - sp.sin(x))
chk_deriv("P5", "h) 2 arcsen x + x", 2 * sp.asin(x) + x, (2 + sp.sqrt(1 - x**2)) / sp.sqrt(1 - x**2), pt=0.3)
chk_bool(
    "P5",
    "i) (2/5)x^(5/2)+(8/3)x^(3/2)+8sqrt(x)",
    sp.simplify(
        sp.diff(sp.Rational(2, 5) * xp ** sp.Rational(5, 2) + sp.Rational(8, 3) * xp ** sp.Rational(3, 2) + 8 * sp.sqrt(xp), xp)
        - (xp + 2) ** 2 / sp.sqrt(xp)
    )
    == 0,
)
chk_deriv("P5", "j) tg x + cotg x", sp.tan(x) + sp.cot(x), sp.sec(x) ** 2 - sp.csc(x) ** 2)

# P6: Sustitución (a-n)
chk_deriv("P6", "a) ln(e^x + 3)", sp.log(sp.exp(x) + 3), sp.exp(x) / (sp.exp(x) + 3))
chk_deriv("P6", "b) -(1/2)ln|3 + cos(2x)|", -sp.Rational(1, 2) * ln_abs(3 + sp.cos(2 * x)), sp.sin(2 * x) / (3 + sp.cos(2 * x)))
chk_deriv("P6", "c) -(cos x + 3)^11 / 11", -((sp.cos(x) + 3) ** 11) / 11, ((sp.cos(x) + 3) ** 10) * sp.sin(x))
chk_deriv("P6", "d) (5/18)(sen(3x))^(6/5)", sp.Rational(5, 18) * (sp.sin(3 * x)) ** sp.Rational(6, 5), (sp.sin(3 * x)) ** sp.Rational(1, 5) * sp.cos(3 * x), pt=0.2)
chk_deriv("P6", "e) ln^2(x+2)/2", sp.log(x + 2) ** 2 / 2, sp.log(x + 2) / (x + 2), pt=1.5)
chk_deriv("P6", "f) (1/2)ln(x^2 + 1)", sp.Rational(1, 2) * sp.log(x**2 + 1), x / (x**2 + 1))
chk_deriv("P6", "g) -(1/2)cos(x^2)", -sp.Rational(1, 2) * sp.cos(x**2), x * sp.sin(x**2))
chk_deriv("P6", "h) (2/15)(e^(5x)+3)^(3/2)", sp.Rational(2, 15) * (sp.exp(5 * x) + 3) ** sp.Rational(3, 2), sp.exp(5 * x) * sp.sqrt(sp.exp(5 * x) + 3))
chk_deriv("P6", "i) x + 5 ln|x - 3|", x + 5 * ln_abs(x - 3), (2 + x) / (x - 3))
chk_deriv("P6", "j) arctg^2(x) / 2", sp.atan(x) ** 2 / 2, sp.atan(x) / (1 + x**2))
chk_deriv("P6", "k) -cos(2x - 1)/2", -sp.cos(2 * x - 1) / 2, sp.sin(2 * x - 1))
chk_deriv("P6", "l) 1/cos x - 3 tg x", 1 / sp.cos(x) - 3 * sp.tan(x), (sp.sin(x) - 3) / sp.cos(x) ** 2)
chk_deriv("P6", "m) sen(ln x)", sp.sin(sp.log(x)), sp.cos(sp.log(x)) / x, pt=1.7)
chk_deriv("P6", "n) (2/3) arctg((x-2)/3)", sp.Rational(2, 3) * sp.atan((x - 2) / 3), 2 / (9 + (x - 2) ** 2))

# P7: Potencias trigonométricas (a-d)
chk_deriv("P7", "a) x/2 + sen(2x)/4", x / 2 + sp.sin(2 * x) / 4, sp.cos(x) ** 2)
chk_deriv("P7", "b) sen x - sen^3(x)/3", sp.sin(x) - sp.sin(x) ** 3 / 3, sp.cos(x) ** 3)
chk_deriv("P7", "c) 3x/8 + sen(2x)/4 + sen(4x)/32", sp.Rational(3, 8) * x + sp.sin(2 * x) / 4 + sp.sin(4 * x) / 32, sp.cos(x) ** 4)
chk_deriv("P7", "d) x/8 - sen(4x)/32", x / 8 - sp.sin(4 * x) / 32, sp.cos(x) ** 2 * sp.sin(x) ** 2)

# P8: Integración por partes (a-n)
chk_deriv("P8", "a) e^x(x - 1)", sp.exp(x) * (x - 1), x * sp.exp(x))
chk_deriv("P8", "b) e^x(x^2 - 2x + 2)", sp.exp(x) * (x**2 - 2 * x + 2), x**2 * sp.exp(x))
chk_deriv("P8", "c) -(3 + x)cos x + sen x", -(3 + x) * sp.cos(x) + sp.sin(x), (3 + x) * sp.sin(x))
chk_deriv("P8", "d) (4 - x^2)sen x - 2x cos x", (4 - x**2) * sp.sin(x) - 2 * x * sp.cos(x), (2 - x**2) * sp.cos(x))
chk_deriv("P8", "e) (1/2)[x - sen(2x)/2]", sp.Rational(1, 2) * (x - sp.sin(2 * x) / 2), sp.sin(x) ** 2)
chk_deriv(
    "P8",
    "f) (2/3)x^2(x+2)^(3/2)-(4/3)[(2/5)x(x+2)^(5/2)-(4/35)(x+2)^(7/2)]",
    sp.Rational(2, 3) * x**2 * (x + 2) ** sp.Rational(3, 2)
    - sp.Rational(4, 3) * (sp.Rational(2, 5) * x * (x + 2) ** sp.Rational(5, 2) - sp.Rational(4, 35) * (x + 2) ** sp.Rational(7, 2)),
    x**2 * sp.sqrt(x + 2),
    pt=1.0,
)
chk_deriv("P8", "g) (x^3/3)ln x - x^3/9", (x**3 / 3) * sp.log(x) - x**3 / 9, x**2 * sp.log(x), pt=2.0)
chk_deriv("P8", "h) x(ln x - 1)", x * (sp.log(x) - 1), sp.log(x), pt=2.0)
chk_deriv("P8", "i) (x/2)(sen(ln x) - cos(ln x))", (x / 2) * (sp.sin(sp.log(x)) - sp.cos(sp.log(x))), sp.sin(sp.log(x)), pt=2.0)
chk_deriv("P8", "j) 2[x(2+x)^(1/2) - (2/3)(2+x)^(3/2)]", 2 * (x * sp.sqrt(2 + x) - sp.Rational(2, 3) * (2 + x) ** sp.Rational(3, 2)), x / sp.sqrt(2 + x), pt=1.0)
chk_deriv("P8", "k) (3^x / ln 3)(x - 1/ln 3)", (3**x / sp.log(3)) * (x - 1 / sp.log(3)), x * 3**x)
chk_deriv("P8", "l) (3/10)e^(x/3)(cos x + 3 sen x)", sp.Rational(3, 10) * sp.exp(x / 3) * (sp.cos(x) + 3 * sp.sin(x)), sp.cos(x) * sp.exp(x / 3))
chk_deriv("P8", "m) x arcsen x + sqrt(1 - x^2)", x * sp.asin(x) + sp.sqrt(1 - x**2), sp.asin(x), pt=0.3)
chk_deriv("P8", "n) -(2/3)x(2-x)^(3/2) - (4/15)(2-x)^(5/2)", -sp.Rational(2, 3) * x * (2 - x) ** sp.Rational(3, 2) - sp.Rational(4, 15) * (2 - x) ** sp.Rational(5, 2), x * sp.sqrt(2 - x), pt=0.5)

# P9: Fracciones simples (a-l) — incluye erratas 9j y 9l
chk_deriv("P9", "a) (1/4)[ln|x+2| + 3 ln|x-2|]", sp.Rational(1, 4) * (ln_abs(x + 2) + 3 * ln_abs(x - 2)), (x + 1) / (x**2 - 4))
chk_deriv("P9", "b) -x + (3/2)ln|(x+3)/(x-3)|", -x + sp.Rational(3, 2) * ln_abs((x + 3) / (x - 3)), x**2 / (9 - x**2))
chk_deriv("P9", "c) (2/3)ln|x-1| + (4/3)ln|x+2|", sp.Rational(2, 3) * ln_abs(x - 1) + sp.Rational(4, 3) * ln_abs(x + 2), (2 * x) / (x**2 + x - 2))
chk_deriv("P9", "d) -ln|x+1| - 6/(x+1)", -ln_abs(x + 1) - 6 / (x + 1), (5 - x) / (x**2 + 2 * x + 1))
chk_deriv("P9", "e) x^2/2 - 4x + 12 ln|x+2| + 8/(x+2)", x**2 / 2 - 4 * x + 12 * ln_abs(x + 2) + 8 / (x + 2), x**3 / (x**2 + 4 * x + 4))
chk_deriv("P9", "f) (1/2)ln(x^2+1) - 2 arctg x", sp.Rational(1, 2) * sp.log(x**2 + 1) - 2 * sp.atan(x), (x - 2) / (x**2 + 1))
chk_deriv("P9", "g) (5/9)ln|x| - (5/9)ln|x-3| - 8/(3(x-3))", sp.Rational(5, 9) * ln_abs(x) - sp.Rational(5, 9) * ln_abs(x - 3) - sp.Rational(8, 3) / (x - 3), (x + 5) / (x**3 - 6 * x**2 + 9 * x))
chk_deriv("P9", "h) -2 ln|x-1| + 3 ln|x-2| + 2/(x-2)", -2 * ln_abs(x - 1) + 3 * ln_abs(x - 2) + 2 / (x - 2), (x**2 - 3 * x) / ((x - 1) * (x**2 - 4 * x + 4)))
chk_deriv("P9", "i) (3/13)ln|(x-2)/sqrt(x^2+9)| - (2/13)arctg(x/3)", sp.Rational(3, 13) * ln_abs((x - 2) / sp.sqrt(x**2 + 9)) - sp.Rational(2, 13) * sp.atan(x / 3), 3 / ((x - 2) * (x**2 + 9)))
chk_deriv("P9", "j) (1/10)ln|(x^5+1)/(x^5-1)| (errata guia)", sp.Rational(1, 10) * ln_abs((x**5 + 1) / (x**5 - 1)), x**4 / (1 - x**10))
chk_deriv("P9", "k) (1/4)ln|(e^x-2)/(e^x+2)|", sp.Rational(1, 4) * ln_abs((sp.exp(x) - 2) / (sp.exp(x) + 2)), sp.exp(x) / (sp.exp(2 * x) - 4))
chk_deriv(
    "P9",
    "l) -(1/2)ln|ln x|+(2/3)ln|ln x-1|-(1/6)ln|ln x+2| (errata guia)",
    -sp.Rational(1, 2) * ln_abs(sp.log(x)) + sp.Rational(2, 3) * ln_abs(sp.log(x) - 1) - sp.Rational(1, 6) * ln_abs(sp.log(x) + 2),
    (sp.log(x) + 1) / (x * (sp.log(x) ** 3 + sp.log(x) ** 2 - 2 * sp.log(x))),
    pt=3.5,
)

# P10: Cuadráticas irreducibles (a-c)
chk_deriv("P10", "a) (1/2)arctg((x+1)/2)", sp.Rational(1, 2) * sp.atan((x + 1) / 2), 1 / (x**2 + 2 * x + 5))
chk_deriv("P10", "b) (1/2)ln(x^2+2x+5) - 2 arctg((x+1)/2)", sp.Rational(1, 2) * sp.log(x**2 + 2 * x + 5) - 2 * sp.atan((x + 1) / 2), (x - 3) / (x**2 + 2 * x + 5))
chk_deriv(
    "P10",
    "c) (2/13)ln|x-2|-(1/13)ln(x^2+2x+5)+(7/26)arctg((x+1)/2)",
    sp.Rational(2, 13) * ln_abs(x - 2) - sp.Rational(1, 13) * sp.log(x**2 + 2 * x + 5) + sp.Rational(7, 26) * sp.atan((x + 1) / 2),
    x / ((x - 2) * (x**2 + 2 * x + 5)),
)

# P11: Técnicas combinadas (a-l)
chk_deriv("P11", "a) (1/3)(e^(3x)sen(e^(3x))+cos(e^(3x)))", sp.Rational(1, 3) * (sp.exp(3 * x) * sp.sin(sp.exp(3 * x)) + sp.cos(sp.exp(3 * x))), sp.exp(6 * x) * sp.cos(sp.exp(3 * x)))
chk_deriv("P11", "b) (sqrt(2x)+3)^(4/3)((3/7)sqrt(2x)-27/28)", ((sp.sqrt(2 * x) + 3) ** sp.Rational(4, 3)) * (sp.Rational(3, 7) * sp.sqrt(2 * x) - sp.Rational(27, 28)), (sp.sqrt(2 * x) + 3) ** sp.Rational(1, 3), pt=2.0)
chk_deriv("P11", "c) -ln(2x)cos(ln(2x))+sen(ln(2x))", -sp.log(2 * x) * sp.cos(sp.log(2 * x)) + sp.sin(sp.log(2 * x)), sp.log(2 * x) * sp.sin(sp.log(2 * x)) / x, pt=2.0)
chk_deriv("P11", "d) arctg(sen x)", sp.atan(sp.sin(x)), sp.cos(x) / (sp.sin(x) ** 2 + 1))
chk_deriv("P11", "e) (2/3)x^(3/2)(ln^2 x - (4/3)ln x + 8/9)", sp.Rational(2, 3) * x ** sp.Rational(3, 2) * (sp.log(x) ** 2 - sp.Rational(4, 3) * sp.log(x) + sp.Rational(8, 9)), sp.sqrt(x) * sp.log(x) ** 2, pt=2.5)
chk_deriv("P11", "f) -(1/2)ln(1+e^(2/x))", -sp.Rational(1, 2) * sp.log(1 + sp.exp(2 / x)), sp.exp(2 / x) / (x**2 * (1 + sp.exp(2 / x))), pt=1.5)
chk_deriv("P11", "g) 3 arctg(e^(2x))", 3 * sp.atan(sp.exp(2 * x)), 6 / (sp.exp(2 * x) + sp.exp(-2 * x)))
chk_deriv("P11", "h) (x^2+1)(ln^2(x^2+1)-2ln(x^2+1)+2)", (x**2 + 1) * (sp.log(x**2 + 1) ** 2 - 2 * sp.log(x**2 + 1) + 2), 2 * x * sp.log(x**2 + 1) ** 2)
chk_deriv("P11", "i) (1/2)ln|4 - cos^2 x|", sp.Rational(1, 2) * sp.log(4 - sp.cos(x) ** 2), sp.sin(x) * sp.cos(x) / (4 - sp.cos(x) ** 2))
chk_deriv("P11", "j) -(9/2)((2-x)/3)^(4/3)+(27/7)((2-x)/3)^(7/3)", -sp.Rational(9, 2) * ((2 - x) / 3) ** sp.Rational(4, 3) + sp.Rational(27, 7) * ((2 - x) / 3) ** sp.Rational(7, 3), x * ((2 - x) / 3) ** sp.Rational(1, 3), pt=0.5)
chk_deriv("P11", "k) (2x^2+4x)ln(1/x)+x^2+4x", (2 * x**2 + 4 * x) * sp.log(1 / x) + x**2 + 4 * x, (4 * x + 4) * sp.log(1 / x), pt=2.0)
chk_deriv("P11", "l) 2 sqrt(x) - 2 sqrt(3) arctg(sqrt(x)/sqrt(3))", 2 * sp.sqrt(x) - 2 * sp.sqrt(3) * sp.atan(sp.sqrt(x) / sp.sqrt(3)), sp.sqrt(x) / (x + 3), pt=2.0)

# P12: Radicales cuadráticos (a, b1-b3, c1-c3)
chk_deriv("P12", "a) (1/2)arcsen x + (1/2)x sqrt(1-x^2)", sp.Rational(1, 2) * sp.asin(x) + sp.Rational(1, 2) * x * sp.sqrt(1 - x**2), sp.sqrt(1 - x**2), pt=0.4)
chk_deriv("P12", "b1) 2 arcsen(x/2) + (x/2)sqrt(4-x^2)", 2 * sp.asin(x / 2) + sp.Rational(1, 2) * x * sp.sqrt(4 - x**2), sp.sqrt(4 - x**2), pt=0.7)
chk_deriv("P12", "b2) 2 arcsen((x-2)/2) + ((x-2)/2)sqrt(4x-x^2)", 2 * sp.asin((x - 2) / 2) + ((x - 2) / 2) * sp.sqrt(4 * x - x**2), sp.sqrt(4 * x - x**2), pt=2.5)
chk_deriv("P12", "b3) (2/sqrt(3))arcsen(sqrt(3)(x-2)/2)+((x-2)/2)sqrt(12x-3x^2-8)", (2 / sp.sqrt(3)) * sp.asin(sp.sqrt(3) * (x - 2) / 2) + ((x - 2) / 2) * sp.sqrt(12 * x - 3 * x**2 - 8), sp.sqrt(12 * x - 3 * x**2 - 8), pt=2.2)
chk_deriv("P12", "c1) (x/2)sqrt(x^2+4) + 2 ln(x+sqrt(x^2+4))", (x / 2) * sp.sqrt(x**2 + 4) + 2 * sp.log(x + sp.sqrt(x**2 + 4)), sp.sqrt(x**2 + 4), pt=1.5)
chk_deriv("P12", "c2) (x/2)sqrt(x^2-4) - 2 ln|x+sqrt(x^2-4)|", (x / 2) * sp.sqrt(x**2 - 4) - 2 * sp.log(x + sp.sqrt(x**2 - 4)), sp.sqrt(x**2 - 4), pt=3.0)
chk_deriv("P12", "c3) sqrt(3)(x+2)/2 sqrt((x+2)^2-4) - 2sqrt(3) ln|...| (errata guia)", sp.sqrt(3) * (x + 2) / 2 * sp.sqrt((x + 2) ** 2 - 4) - 2 * sp.sqrt(3) * sp.log(x + 2 + sp.sqrt((x + 2) ** 2 - 4)), sp.sqrt(12 * x + 3 * x**2), pt=2.0)

# P13-P18: Ecuaciones diferenciales ordinarias y aplicaciones
chk_bool("P13", "a) x(kx)' = kx", sp.simplify(x * sp.diff(k * x, x) - k * x) == 0)
chk_bool("P13", "b) d/dx(y^2+cos(x^2)=k) -> y y' = x sen(x^2)", sp.simplify(sp.diff(k - sp.cos(x**2), x) - 2 * x * sp.sin(x**2)) == 0)
y_13c = -1 / (xp + sp.log(xp) + k)
chk_bool("P13", "c) x y' - y^2 = x y^2", sp.simplify(xp * sp.diff(y_13c, xp) - y_13c**2 - xp * y_13c**2) == 0)
y_13d = k * (xp / (4 - xp)) ** sp.Rational(1, 4)
chk_bool("P13", "d) (4x - x^2)dy = y dx", sp.simplify((4 * xp - xp**2) * sp.diff(y_13d, xp) - y_13d) == 0)
y_13e = k * sp.exp(-3 * x) + sp.Rational(2, 3)
chk_bool("P13", "e) y' + 3y = 2", sp.simplify(sp.diff(y_13e, x) + 3 * y_13e - 2) == 0)
y_13f = k * (1 + x**3) ** sp.Rational(1, 3)
chk_bool("P13", "f) (1+x^3)y' = x^2 y", sp.simplify((1 + x**3) * sp.diff(y_13f, x) - x**2 * y_13f) == 0)

# P14-P16: Familias de curvas
chk_bool("P14", "P14 rectas y=kx cumplen xy'=y", sp.simplify(x * sp.diff(k * x, x) - k * x) == 0)
y_15 = sp.sqrt(x**2 + k)
chk_bool("P15", "P15 hipérbolas y^2-x^2=k cumplen y'=x/y", sp.simplify(sp.diff(y_15, x) - x / y_15) == 0)
y_16 = 6 / xp**4
chk_bool("P16", "P16 y=6/x^4 cumple P(1,6) y 5y - (-x)y' = y", y_16.subs(xp, 1) == 6 and sp.simplify(5 * y_16 + xp * sp.diff(y_16, xp) - y_16) == 0)

# P17: Ley de enfriamiento de Newton
T_17 = 20 - 10 * 2 ** (-t)
t_17b = sp.solve(sp.Eq(20 - T_17, 1), t)[0]
chk_bool(
    "P17",
    "T(0)=10, T(1)=15, T'(t)=k(20-T), t(diff=1)=ln(10)/ln(2)",
    T_17.subs(t, 0) == 10 and T_17.subs(t, 1) == 15 and sp.simplify(sp.diff(T_17, t) - sp.log(2) * (20 - T_17)) == 0 and sp.simplify(t_17b - sp.log(10) / sp.log(2)) == 0,
)

# P18: Esfera que se disuelve (dr/dt constante)
r_18 = -sp.Rational(1, 20) * t + sp.Rational(5, 2)
t_18 = sp.solve(sp.Eq(2 * r_18, 1), t)[0]
chk_bool(
    "P18",
    "r(0)=5/2, r(10)=2 -> r(t)=-t/20+5/2 -> d=1 en t=40 min",
    r_18.subs(t, 0) == sp.Rational(5, 2) and r_18.subs(t, 10) == 2 and t_18 == 40,
)


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP5_EXERCISES) ----------
exercises = load_tp5_exercises()
chk_bool("GLOBAL", "AM1_TP5_EXERCISES tiene 18 ejercicios", len(exercises) == 18)
by_id = {ex["id"]: ex for ex in exercises}

expected_sections = {
    1: list("abcdef"),
    2: list("abcde"),
    4: list("ab"),
    5: list("abcdefghij"),
    6: list("abcdefghijklmn"),
    7: list("abcd"),
    8: list("abcdefghijklmn"),
    9: list("abcdefghijkl"),
    10: list("abc"),
    11: list("abcdefghijkl"),
    12: ["a", "b1", "b2", "b3", "c1", "c2", "c3"],
    13: list("abcdef"),
    17: list("ab"),
}

for num in range(1, 19):
    eid = f"am1-tp5-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP5_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp5'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp5")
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

    if num == 5:
        chk_bool(eid, "nota errata guia 5f (+5 sen x vs -5 sen x)", "errata" in t_all.lower() and "5\\sen x" in t_all)
    elif num == 6:
        chk_bool(eid, "6c -(cos x + 3)^11/11 + C", "\\cos x + 3)^{11}" in t_all)
    elif num == 9:
        chk_bool(eid, "9j nota errata guia y 9l signo -1/2 ln|ln x|", "errata" in t_all.lower() and "-\\frac{1}{2}\\ln|\\ln x|" in t_all)
    elif num == 12:
        chk_bool(eid, "12c2/c3 signo -2 ln|...| y nota apunte", "- 2\\ln" in t_all and "- 2\\sqrt{3}\\ln" in t_all)
    elif num == 17:
        chk_bool(eid, "17b ln(10)/ln(2) approx 3,32 min", "3{,}32" in t_all and "\\ln 10" in t_all)
    elif num == 18:
        chk_bool(eid, "18 t = 40 minutos", "40" in t_all and "\\frac{5}{2}" in t_all)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<60} {'Esperado':<14} {'Calc':<14} {'Estado'}")
print("-" * 118)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<60} {site:<14} {calc:<14} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
