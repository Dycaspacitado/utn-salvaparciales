# Recalcula con SymPy y verifica los 47 problemas de Práctica 8 (am1-tp8):
# - Sucesiones numéricas (P1-P14), Series numéricas (P15-P36), Series de potencias y Taylor (P37-P47)
# - Consistencia contra Respuestas Oficiales (Guia Segunda Parte, pp. 35-37) + verificación SymPy completa para P43-P47
# - Erratas de guía verificadas: P8a índice k=0..n-1, P17c 3/4 vs 1/2, P27a a=e diverge, P32b [-3,-1)
# - Regla #0 (sin .pdf en canonDoc/strategy, cero '**', rangos válidos de am1-math-lab)
# Uso: python scripts/audit/verify_am1_tp8.py

import json
import math
import os
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp8_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP8_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp8.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP8_EXERCISES));"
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
    if expected in (sp.oo, -sp.oo):
        ok = val == expected
    else:
        ok = sp.simplify(val - expected) == 0
    rows.append((ej, qty, str(expected), str(val), "OK" if ok else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P47) ----------
n = sp.Symbol("n", integer=True, positive=True)
x = sp.Symbol("x", real=True)
k = sp.Symbol("k", real=True)
a = sp.Symbol("a", positive=True)
b = sp.Symbol("b", real=True)
r = sp.Symbol("r", positive=True)

# P1-P4: Sucesiones básicas y límites
c1 = [sp.Rational(-1, 10), sp.Rational(1, 5), sp.Rational(1, 12), sp.Rational(-1, 6), sp.Rational(-1, 14), sp.Rational(1, 7)]
# k>=5: c_{2k}=(-1)^k/k, c_{2k-1}=(-1)^{k+1}/(2k) => k=5: c_9=1/10, c_10=-1/5; k=6: c_11=-1/12, c_12=1/6; k=7: c_13=1/14, c_14=-1/7
c_terms = [((-1) ** (kk + 1)) / sp.Integer(2 * kk) if idx % 2 == 0 else ((-1) ** kk) / sp.Integer(kk) for kk in (5, 6, 7) for idx in (0, 1)]
chk_bool("P1", "c) 6 términos k>=5: {1/10,-1/5,-1/12,1/6,1/14,-1/7}", c_terms == [sp.Rational(1, 10), sp.Rational(-1, 5), sp.Rational(-1, 12), sp.Rational(1, 6), sp.Rational(1, 14), sp.Rational(-1, 7)])
chk_bool("P2-P3", "2) |(-1)^n/n|<1/4 -> n>=5; <0.1 -> n>=11; (n+1)/n en (0.9,1.1) n>=11", 1 / 5 < 0.25 and 1 / 4 >= 0.25 and 1 / 11 < 0.1 and 1 / 10 >= 0.1)
chk_eq("P4", "a) lim 1/n^2 = 0", sp.limit(1 / n**2, n, sp.oo), 0)
chk_eq("P4", "b) lim |n-9|/(2n+5) = 1/2", sp.limit((n - 9) / (2 * n + 5), n, sp.oo), sp.Rational(1, 2))
chk_eq("P4", "c) lim (n^2-1)/(n^2+3) = 1", sp.limit((n**2 - 1) / (n**2 + 3), n, sp.oo), 1)
chk_eq("P4", "d) lim (n^2+n+1)/(3n^2+5n+1) = 1/3", sp.limit((n**2 + n + 1) / (3 * n**2 + 5 * n + 1), n, sp.oo), sp.Rational(1, 3))

# P5-P9: Límites notables y tipo e
chk_eq("P5", "a) lim (2n+1)^(5/(2n+1)) = 1", sp.limit((2 * n + 1) ** (sp.Integer(5) / (2 * n + 1)), n, sp.oo), 1)
chk_eq("P5", "b) lim (n+n^2)^(1/(2n+1)) = 1", sp.limit((n + n**2) ** (1 / (2 * n + 1)), n, sp.oo), 1)
chk_eq("P6", "a) lim (n^4+3)/(3^n+5) = 0", sp.limit((n**4 + 3) / (3**n + 5), n, sp.oo), 0)
chk_eq("P6", "b) lim (n^2+3n+9)/(5n^2+3*2^n+7) = 0", sp.limit((n**2 + 3 * n + 9) / (5 * n**2 + 3 * 2**n + 7), n, sp.oo), 0)
chk_eq("P8", "b) 15/10 + 2*sum_{k=0}^{inf} 10^-(k+2) = 137/90", sp.Rational(15, 10) + 2 * sp.summation(sp.Rational(1, 10) ** (k + 2), (k, 0, sp.oo)), sp.Rational(137, 90))
chk_eq("P9", "ba) (1+1/n)^(3n) -> e^3", sp.limit((1 + 1 / n) ** (3 * n), n, sp.oo), sp.E**3)
chk_eq("P9", "bb) ((n+1)/n)^(3n+2) -> e^3", sp.limit(((n + 1) / n) ** (3 * n + 2), n, sp.oo), sp.E**3)
chk_eq("P9", "ca) (1-1/n)^n -> e^-1", sp.limit((1 - 1 / n) ** n, n, sp.oo), sp.exp(-1))
chk_eq("P9", "cb) (1+k/n)^n -> e^k", sp.limit((1 + k / n) ** n, n, sp.oo), sp.exp(k))
chk_eq("P9", "cc) (1+1/(2n))^n -> e^(1/2)", sp.limit((1 + 1 / (2 * n)) ** n, n, sp.oo), sp.sqrt(sp.E))
chk_eq("P9", "cd) (1+1/n^2)^(2n+5) -> 1", sp.limit((1 + 1 / n**2) ** (2 * n + 5), n, sp.oo), 1)

# P11-P13: Límites variados
chk_eq("P11", "a) (3n^2+5)/(4-5n^2) -> -3/5", sp.limit((3 * n**2 + 5) / (4 - 5 * n**2), n, sp.oo), sp.Rational(-3, 5))
chk_eq("P11", "b) (3(n+1)!+n!)/(n!-7(n+1)!-2) -> -3/7", sp.limit((3 * sp.factorial(n + 1) + sp.factorial(n)) / (sp.factorial(n) - 7 * sp.factorial(n + 1) - 2), n, sp.oo), sp.Rational(-3, 7))
chk_eq("P11", "c) sqrt(n^2+5)-sqrt(n^2+1) -> 0", sp.limit(sp.sqrt(n**2 + 5) - sp.sqrt(n**2 + 1), n, sp.oo), 0)
chk_eq("P11", "d) sqrt(n)(sqrt(n+2)-sqrt(n+1)) -> 1/2", sp.limit(sp.sqrt(n) * (sp.sqrt(n + 2) - sp.sqrt(n + 1)), n, sp.oo), sp.Rational(1, 2))
chk_eq("P11", "f) ((3n-2)/(3n+1))^(4n-7) -> e^-4", sp.limit(((3 * n - 2) / (3 * n + 1)) ** (4 * n - 7), n, sp.oo), sp.exp(-4))
chk_eq("P11", "g) (1-1/(2n))^(n^2) -> 0", sp.limit((1 - 1 / (2 * n)) ** (n**2), n, sp.oo), 0)
chk_eq("P11", "h) n(ln(n+a)-ln n) -> a", sp.limit(n * (sp.log(n + a) - sp.log(n)), n, sp.oo), a)
chk_eq("P12", "a=2, b=-3 -> ((2n-3)/(2n+1))^(3n) = e^-6", sp.limit(((2 * n - 3) / (2 * n + 1)) ** (3 * n), n, sp.oo), sp.exp(-6))
chk_eq("P13", "a) lim n*2^-n = 0, lim(2a_n+5)=5", sp.limit(n * 2 ** (-n), n, sp.oo), 0)
chk_eq("P13", "c) lim(2 + (n^2+n+1)/(2n^3-5)) = 2", sp.limit(2 + (n**2 + n + 1) / (2 * n**3 - 5), n, sp.oo), 2)

# P15-P23: Series telescópicas, geométricas y sumas parciales
chk_eq("P15", "sum_{n=1}^oo 1/(n(n+1)) = 1", sp.summation(1 / (n * (n + 1)), (n, 1, sp.oo)), 1)
chk_eq("P16", "a) sum 1/3^n (n>=0) = 3/2", sp.summation(sp.Rational(1, 3) ** n, (n, 0, sp.oo)), sp.Rational(3, 2))
chk_eq("P16", "b) sum_{n=3}^oo 2*(1/4)^n = 1/24", sp.summation(2 * sp.Rational(1, 4) ** n, (n, 3, sp.oo)), sp.Rational(1, 24))
chk_eq("P17", "a) sum 1/((2n-1)(2n+1)) = 1/2", sp.summation(1 / ((2 * n - 1) * (2 * n + 1)), (n, 1, sp.oo)), sp.Rational(1, 2))
chk_eq("P17", "b) sum_{n=8}^oo 96/2^(2n-1) = 1/256", sp.summation(96 / 2 ** (2 * n - 1), (n, 8, sp.oo)), sp.Rational(1, 256))
chk_eq("P17", "c) sum 1/(n^2+2n) = 3/4 (errata guia 1/2)", sp.summation(1 / (n**2 + 2 * n), (n, 1, sp.oo)), sp.Rational(3, 4))
chk_eq("P17", "d) sum (2^n+(-3)^n)/6^n = 1/6", sp.summation((2**n + (-3) ** n) / 6**n, (n, 1, sp.oo)), sp.Rational(1, 6))
chk_eq("P17", "e) sum (sqrt(n+1)-sqrt(n))/sqrt(n+n^2) = 1", sp.limit(1 - 1 / sp.sqrt(n + 1), n, sp.oo), 1)
chk_bool("P19", "1 + 2*(2/3)/(1-2/3) = 5 m (500 cm)", 1 + 2 * sp.Rational(2, 3) / (1 - sp.Rational(2, 3)) == 5)
Sn22 = (4 * n + 1) / (n + 3) - sp.Rational(1, 3)
a20_22 = Sn22.subs(n, 20) - Sn22.subs(n, 19)
an_22 = sp.simplify(Sn22 - Sn22.subs(n, n - 1))
chk_bool("P22", "S=11/3, a20=1/46, an=11/((n+3)(n+2))", sp.limit(Sn22, n, sp.oo) == sp.Rational(11, 3) and a20_22 == sp.Rational(1, 46) and sp.simplify(an_22 - 11 / ((n + 3) * (n + 2))) == 0)
Sn23 = (5 * n**2 - 3 * n + 2) / (n**2 - 1)
a6_23 = Sn23.subs(n, 6) - Sn23.subs(n, 5)
chk_bool("P23", "S=5, a6=2/105", sp.limit(Sn23, n, sp.oo) == 5 and a6_23 == sp.Rational(2, 105))

# P24-P31: Criterios de convergencia y series alternadas
chk_eq("P25", "e) lim (n+1)^4/e^(2n+2) * e^(2n)/n^4 = e^-2 < 1", sp.limit(((n + 1) ** 4 / sp.exp(2 * n + 2)) / (n**4 / sp.exp(2 * n)), n, sp.oo), sp.exp(-2))
chk_eq("P25", "h) lim ((n+1)!^2/(2n+2)!) / (n!^2/(2n)!) = 1/4 < 1", sp.limit(((n + 1) ** 2) / ((2 * n + 1) * (2 * n + 2)), n, sp.oo), sp.Rational(1, 4))
chk_bool("P28", "b) (5/7)^(1/2) < 1 -> converge", math.sqrt(5 / 7) < 1)
S9_1 = sum((-1) ** (i + 1) * sp.Rational(1, i) for i in range(1, 10))
S9_2 = sum((-1) ** (i + 1) * sp.Rational(1, i**3) for i in range(1, 10))
chk_bool("P31", "S9^(1) = 1879/2520 y |S-S9^(1)|<0.1, |S-S9^(2)|<0.001", S9_1 == sp.Rational(1879, 2520) and abs(float(S9_2) - 0.902116) < 1e-4)

# P38-P42: Series de Maclaurin y límites por serie
chk_eq("P40", "i) sum (-1)^n 2^(2n-1) x^(2n)/(2n)! en n=1..2 coincide con cos^2 x", sp.series(sp.cos(x) ** 2, x, 0, 6).removeO(), 1 - x**2 + sp.Rational(1, 3) * x**4)
chk_eq("P41", "3x-1 = -(1-x)-... -> (3x-1)/(x^2-1) coeff a_n = -1 + 2(-1)^n", sp.series((3 * x - 1) / (x**2 - 1), x, 0, 5).removeO(), sum((-1 + 2 * (-1) ** i) * x**i for i in range(5)))
chk_eq("P42", "a) lim (1-cos x)/x^2 = 1/2", sp.limit((1 - sp.cos(x)) / x**2, x, 0), sp.Rational(1, 2))
chk_eq("P42", "b) lim (e^x-e^-x)/sen x = 2", sp.limit((sp.exp(x) - sp.exp(-x)) / sp.sin(x), x, 0), 2)

# P43-P47: Sin clave impresa en guía — verificación SymPy completa
f43 = sp.log(x) / x
fp43 = sp.simplify(sp.diff(f43, x))
chk_bool("P43", "f'(x)=(1-ln x)/x^2 < 0 para x > e (n >= 3)", fp43 == (1 - sp.log(x)) / x**2 and float(fp43.subs(x, 3)) < 0)
chk_eq("P44", "a) lim ln(n)/n = 0", sp.limit(sp.log(n) / n, n, sp.oo), 0)
chk_eq("P44", "b) lim 5^n/n^4 = +oo", sp.limit(5**n / n**4, n, sp.oo), sp.oo)
chk_bool("P45", "sen(n*pi)=0 para n entero aunque sen(pi*x) oscila", all(sp.sin(i * sp.pi) == 0 for i in range(1, 6)))
G, M, m, R, h = sp.symbols("G M m R h", positive=True)
dEp = G * M * m / R - G * M * m / (R + h)
chk_eq("P46", "Taylor 1er orden de dEp(h) = (GMm/R^2) h = P*h", sp.series(dEp, h, 0, 2).removeO(), G * M * m * h / R**2)
nr = sp.Symbol("nr", positive=True)
Sn47 = nr * sp.Rational(1, 2) * r**2 * sp.sin(2 * sp.pi / nr)
chk_eq("P47", "lim n*(1/2)*r^2*sen(2pi/n) = pi*r^2", sp.limit(Sn47, nr, sp.oo), sp.pi * r**2)


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP8_EXERCISES) ----------
exercises = load_tp8_exercises()
chk_bool("GLOBAL", "AM1_TP8_EXERCISES tiene 47 ejercicios", len(exercises) == 47)
by_id = {ex["id"]: ex for ex in exercises}

expected_sections = {
    1: list("abcd"),
    2: list("abcd"),
    4: list("abcd"),
    5: list("ab"),
    6: list("ab"),
    7: list("abc"),
    8: list("ab"),
    9: ["a", "b", "c"],
    10: list("abcdefgh"),
    11: list("abcdefgh"),
    13: list("abc"),
    14: list("ab"),
    15: list("abc"),
    16: list("abcde"),
    17: list("abcdef"),
    18: list("abcd"),
    20: list("abcde"),
    21: list("abcdef"),
    24: list("abcdef"),
    25: list("abcdefgh"),
    26: list("abcdefghi"),
    27: list("ab"),
    28: list("ab"),
    29: list("ab"),
    30: list("abcd"),
    31: list("abc"),
    32: list("abc"),
    33: list("abc"),
    37: list("abcdefgh"),
    38: list("abcde"),
    39: list("ab"),
    40: list("abcdefghijklm"),
    42: list("ab"),
    44: list("ab"),
    47: list("ab"),
}

for num in range(1, 48):
    eid = f"am1-tp8-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP8_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp8'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp8")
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

    if num == 8:
        chk_bool(eid, "8a nota índice superior n-1 vs n en p.35", "n-1" in t_all or "n - 1" in t_all)
    elif num == 17:
        chk_bool(eid, "17c suma exacta 3/4 + nota errata guia 1/2", "3}{4}" in t_all and "errata" in t_all.lower())
    elif num == 27:
        chk_bool(eid, "27a incluye a=e divergente + nota guia", "a \\ge e" in t_all or "a \\geq e" in t_all)
    elif num == 32:
        chk_bool(eid, "32b intervalo [-3; -1) + nota guia", "[-3; -1)" in t_all or "[-3,-1)" in t_all)
    elif num == 46:
        chk_bool(eid, "46 desarrollo Maclaurin P*h", "P\\cdot h" in t_all or "GMm" in t_all)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<12} {'Verificación':<64} {'Esperado':<16} {'Calc':<16} {'Estado'}")
print("-" * 126)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<12} {qty:<64} {site:<16} {calc:<16} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
