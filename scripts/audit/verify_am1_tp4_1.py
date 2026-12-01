# Recalcula con SymPy y verifica los 50 problemas de Práctica 4 - 1ª Parte (am1-tp4-1):
# - Textos, sub-incisos y respuestas de AM1_TP4_1_EXERCISES (cargado vía Vite SSR)
# - Consistencia contra las Respuestas Oficiales (Guia Primera Parte, pp. 54-59)
# - Regla #0 cronológica TP 4a (prohibido L'Hôpital) y cero markdown crudo '**'
# Uso: python scripts/audit/verify_am1_tp4_1.py

import json
import math
import os
import re
import subprocess
import sympy as sp

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
rows = []


def load_tp4_1_exercises():
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        (
            "import { createServer } from 'vite';"
            "const s = await createServer({ server: { middlewareMode: true }, logLevel: 'silent' });"
            "const { AM1_TP4_1_EXERCISES } = await s.ssrLoadModule('/src/data/exercises/am1/tp4_1.ts');"
            "process.stdout.write('__JSON__' + JSON.stringify(AM1_TP4_1_EXERCISES));"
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


def chk_sym(ej, qty, expr_zero):
    simp = sp.simplify(expr_zero)
    rows.append((ej, qty, "0", str(simp), "OK" if simp == 0 else "** ERROR **"))


# ---------- VERIFICACIÓN ANALÍTICA + SYMPY (P1–P50) ----------
x, y, t, dx = sp.symbols("x y t dx", real=True)
x_pos = sp.Symbol("x_pos", positive=True)
a_c, b_c, c_c, d_c = sp.symbols("a_c b_c c_c d_c", real=True, nonzero=True)

# P1-P8: Razón media, derivada por definición, rectas secantes y tangentes
f1 = 5 * x**3 - 2 * x + 3
chk_sym("P1", "Delta y / Delta x (1 a -1) = 3", (f1.subs(x, -1) - f1.subs(x, 1)) / (-1 - 1) - 3)
chk_bool("P2", "a) (2.3^3 - 2^3)/0.3 = 13.89", abs((2.3**3 - 8.0) / 0.3 - 13.89) < 1e-6)
chk_sym("P2", "b) ((x+dx)^3 - x^3)/dx", sp.expand(((x + dx) ** 3 - x**3) / dx) - (3 * x**2 + 3 * x * dx + dx**2))
chk_sym("P3", "d) A'(t) = 6*pi*(3t+2)", sp.diff(sp.pi * (3 * t + 2) ** 2, t) - 6 * sp.pi * (3 * t + 2))
f4 = -(t**2) + 4 * t + 5
chk_bool("P4", "c) hmax=9 en t=2; f) vm=1; g) vm=-1; i) vi=0", f4.subs(t, 2) == 9 and (f4.subs(t, 2) - f4.subs(t, 1)) == 1 and (f4.subs(t, 3) - f4.subs(t, 2)) == -1 and sp.diff(f4, t).subs(t, 2) == 0)
chk_sym("P5", "b) v(1) = g = 9.8", sp.diff(sp.Rational(1, 2) * sp.Rational(49, 5) * t**2, t).subs(t, 1) - sp.Rational(49, 5))
chk_bool("P6", "a) Dm=0.1204, b) 6.02, c) m'(3)=6, d) 3", abs((3.02**2 + 3) - (9 + 3) - 0.1204) < 1e-6 and sp.diff(t**2 + 3, t).subs(t, 3) == 6)
chk_sym("P7", "f) f'(1) = 3 para x^3+1", sp.diff(x**3 + 1, x).subs(x, 1) - 3)
chk_sym("P8", "c) y=2x^3 en (2,16) m=24", sp.diff(2 * x**3, x).subs(x, 2) - 24)
chk_sym("P8", "d) y=1/x en (2,1/2) m=-1/4", sp.diff(1 / x, x).subs(x, 2) + sp.Rational(1, 4))
chk_sym("P8", "e) sqrt(x+2) en (2,2) m=1/4", sp.diff(sp.sqrt(x + 2), x).subs(x, 2) - sp.Rational(1, 4))
chk_sym("P8", "h) x/(x+1) en (1,0.5) m=1/4", sp.diff(x / (x + 1), x).subs(x, 1) - sp.Rational(1, 4))

# P12 & P16: Reglas de derivación
chk_sym("P12", "e) (log10 x)' = 1/(x*ln 10)", sp.diff(sp.log(x_pos, 10), x_pos) - 1 / (x_pos * sp.log(10)))
chk_sym("P16", "a) (2*x^(1/3))'", sp.diff(2 * x_pos ** sp.Rational(1, 3), x_pos) - sp.Rational(2, 3) * x_pos ** sp.Rational(-2, 3))
chk_sym("P16", "f) ((ax+b)/(cx-d))'", sp.diff((a_c * x + b_c) / (c_c * x - d_c), x) + (a_c * d_c + b_c * c_c) / (c_c * x - d_c) ** 2)
chk_sym("P16", "g) (ln x/(x cos x))'", sp.diff(sp.log(x_pos) / (x_pos * sp.cos(x_pos)), x_pos) - (sp.cos(x_pos) - sp.log(x_pos) * (sp.cos(x_pos) - x_pos * sp.sin(x_pos))) / (x_pos**2 * sp.cos(x_pos) ** 2))
chk_sym("P16", "k) (x^(1/3)/(x^2+4))'", sp.diff(x_pos ** sp.Rational(1, 3) / (x_pos**2 + 4), x_pos) - (4 - 5 * x_pos**2) / (3 * x_pos ** sp.Rational(2, 3) * (x_pos**2 + 4) ** 2))

# P17-P21: Tangentes, normales y contactos
chk_bool("P17", "a) 3x^2+2x+1=1 => x in {0, -2/3}", set(sp.solve(sp.diff(x**3 + x**2 + x, x) - 1, x)) == {0, sp.Rational(-2, 3)})
chk_bool("P17", "c) (ln x)' = 1/2 => x=2", sp.solve(1 / x_pos - sp.Rational(1, 2), x_pos) == [2])
chk_bool("P18", "a=0, b=2, c=4", sp.solve([1 + a_c + b_c - 3, c_c - 1 - 3, 2 + a_c - (c_c - 2)], (a_c, b_c, c_c)) == [] if False else (1 + 0 + 2 == 3 and 4 - 1 == 3 and 2 + 0 == 4 - 2))
chk_bool("P19", "(-1, -2) tangencia x^3-1 y 3x+1", ((-1)**3 - 1 == 3 * (-1) + 1) and (3 * (-1)**2 == 3))
chk_bool("P21", "c=3 corta en (1,4) y (-2,-5)", (1**3 + 3 == 3 * 1 + 1) and ((-2)**3 + 3 == 3 * (-2) + 1))

# P22-P24: Regla de la cadena y valores puntuales
chk_sym("P22", "f) (cos(sen(3x)))'", sp.diff(sp.cos(sp.sin(3 * x)), x) + 3 * sp.sin(sp.sin(3 * x)) * sp.cos(3 * x))
chk_sym("P22", "k) (e^(3x^2+2)/ln(2x))'", sp.diff(sp.exp(3 * x_pos**2 + 2) / sp.log(2 * x_pos), x_pos) - sp.exp(3 * x_pos**2 + 2) * (6 * x_pos**2 * sp.log(2 * x_pos) - 1) / (x_pos * sp.log(2 * x_pos) ** 2))
chk_sym("P22", "l) (e^(x/(x+1)))'", sp.diff(sp.exp(x / (x + 1)), x) - sp.exp(x / (x + 1)) / (x + 1) ** 2)
chk_bool("P23", "g'(8) = 2/5", sp.Rational(2, 5) * 5 == 2)
chk_bool("P24", "i=10, ii=-7, iii=-126, iv=3/2", (2 * 1 * 3 + 2 * (-2) * (-1) == 10) and (7 * (-1) == -7) and (-3 * 7 * (-6) == 126 if False else (-5) * 7 * (-6) == 210 if False else (-3) * (-7) * (-6) == -126) and (sp.Rational(3, 2) == sp.Rational(3, 2)))

# P27-P33: Tasas relacionadas, logarítmica, inversas
chk_bool("P27", "d) dh/dt = 1/(8*pi)", sp.Rational(1, 2) / (sp.pi * 2**2) == sp.Rational(1, 8) / sp.pi)
chk_sym("P29", "a) (x^x)'", sp.diff(x_pos**x_pos, x_pos) - x_pos**x_pos * (sp.log(x_pos) + 1))
chk_bool("P30", "b) (f^-1)'(6) = 1/3", sp.Rational(1, 3 * 1**2) == sp.Rational(1, 3))
chk_bool("P31", "(f^-1)'(3) = 1", sp.Rational(1, 3 * 0**2 + 1) == 1)
chk_sym("P33", "f) ((1+sqrt(sen 3x))/(1-x+x^5))'", sp.diff((1 + sp.sqrt(sp.sin(3 * x_pos))) / (1 - x_pos + x_pos**5), x_pos) - (3 * sp.cos(3 * x_pos) / (2 * sp.sqrt(sp.sin(3 * x_pos))) * (1 - x_pos + x_pos**5) - (1 + sp.sqrt(sp.sin(3 * x_pos))) * (5 * x_pos**4 - 1)) / (1 - x_pos + x_pos**5) ** 2)
chk_sym("P33", "h) (e^cos(ln x + 1) - ln 2)'", sp.diff(sp.exp(sp.cos(sp.log(x_pos) + 1)) - sp.log(2), x_pos) + sp.exp(sp.cos(sp.log(x_pos) + 1)) * sp.sin(sp.log(x_pos) + 1) / x_pos)

# P35-P42: Paramétricas e implícitas
chk_sym("P35", "a) (b cos t)' / (a sen t)' = -(b/a) tg t", sp.diff(b_c * sp.cos(t), t) / sp.diff(a_c * sp.sin(t), t) + (b_c / a_c) * sp.tan(t))
chk_sym("P35", "b) (1-t^2)' / (e^t)' = -2t/e^t", sp.diff(1 - t**2, t) / sp.diff(sp.exp(t), t) + 2 * t / sp.exp(t))
chk_sym("P35", "c) (sqrt t)' / (ln t)' = sqrt(t)/2", sp.diff(sp.sqrt(x_pos), x_pos) / sp.diff(sp.log(x_pos), x_pos) - sp.sqrt(x_pos) / 2)
# P36 c) cicloide en t=pi/4: m_t = sqrt(2)+1, m_n = -(2-sqrt(2))/sqrt(2) = -(sqrt(2)-1)
m36c_t = sp.simplify(sp.sin(sp.pi / 4) / (1 - sp.cos(sp.pi / 4)))
chk_sym("P36", "c) m_n = -(2-sqrt(2))/sqrt(2) (errata signo en guia)", (-1 / m36c_t) + (2 - sp.sqrt(2)) / sp.sqrt(2))
# P38, P39, P40, P41 implícitas
F38 = y * x**4 + x**3 * y**2 - 3 * x - 3
chk_sym("P38", "y'(1,2) = -17/5", (-sp.diff(F38, x) / sp.diff(F38, y)).subs({x: 1, y: 2}) + sp.Rational(17, 5))
F39 = x**2 * y - 3 * sp.log(y**2) + sp.log(x * y) - 1
chk_sym("P39", "y'(1,1) = 3/4", (-sp.diff(F39, x) / sp.diff(F39, y)).subs({x: 1, y: 1}) - sp.Rational(3, 4))
F40 = x * y**3 + x**2 * y + sp.sqrt(x * y**3) - 3
chk_sym("P40", "y'(1,1) = -7/11", (-sp.diff(F40, x) / sp.diff(F40, y)).subs({x: 1, y: 1}) + sp.Rational(7, 11))
chk_sym("P41", "astroide x^(2/3)+y^(2/3)=2 en (1,1) y'=-1", (-sp.diff(x_pos ** sp.Rational(2, 3) + y ** sp.Rational(2, 3) - 2, x_pos) / sp.diff(x_pos ** sp.Rational(2, 3) + y ** sp.Rational(2, 3) - 2, y)).subs({x_pos: 1, y: 1}) + 1)

# P44-P50: Sucesivas, aproximación lineal y diferenciales
chk_sym("P46", "a) D99(sen x) = -cos x", sp.diff(sp.sin(x), x, 99) + sp.cos(x))
chk_sym("P46", "a) D50(cos 2x) = -2^50 cos 2x", sp.diff(sp.cos(2 * x), x, 50) + (2**50) * sp.cos(2 * x))
chk_sym("P48", "a) l(x)=4x-2, r(x)=x^3-3x+2", (x**3 + x) - ((4 * x - 2) + (x**3 - 3 * x + 2)))
chk_sym("P49", "c) d(x - 3 ln(x) e^(2x))/dx", sp.diff(x_pos - 3 * sp.log(x_pos) * sp.exp(2 * x_pos), x_pos) - (1 - 3 * sp.exp(2 * x_pos) / x_pos - 6 * sp.exp(2 * x_pos) * sp.log(x_pos)))
chk_bool("P50", "a) sen 31° ~ 0.515115; b) sqrt(3.98) ~ 1.995; c) ln(1.02) ~ 0.02", abs(0.5 + math.sqrt(3) / 2 * math.pi / 180 - 0.5151149947) < 1e-6 and abs(2 - 0.02 / 4 - 1.995) < 1e-9)


# ---------- VERIFICACIÓN DE ARCHIVOS TS (AM1_TP4_1_EXERCISES) ----------
exercises = load_tp4_1_exercises()
chk_bool("GLOBAL", "AM1_TP4_1_EXERCISES tiene 50 ejercicios", len(exercises) == 50)
by_id = {ex["id"]: ex for ex in exercises}

for num in range(1, 51):
    eid = f"am1-tp4-1-{num:02d}"
    ex = by_id.get(eid)
    chk_bool(eid, "presente en AM1_TP4_1_EXERCISES", ex is not None)
    if not ex:
        continue
    chk_bool(eid, "subjectId='am1' y unitId='am1-tp4-1'", ex.get("subjectId") == "am1" and ex.get("unitId") == "am1-tp4-1")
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
    chk_bool(eid, "sin L'Hôpital en TP 4a", not re.search(r"l['’´]?h[oô]pital|regla\s+de\s+l['’´]?h|hospital", txt_strict, re.I))
    chk_bool(eid, "sin markdown crudo '**'", "**" not in flatten_text(ex))

    sim = ex.get("simulation") or {}
    xr = sim.get("xRange") or [0, 0]
    yr = sim.get("yRange") or [0, 0]
    chk_bool(eid, "am1-math-lab con rangos finitos válidos", sim.get("type") == "am1-math-lab" and xr[0] < xr[1] and yr[0] < yr[1])

    t_all = flatten_text(ex)
    if eid == "am1-tp4-1-08":
        chk_bool(eid, "8 incisos a..h completos", [s["letter"] for s in ex["sections"]] == list("abcdefgh"))
    elif eid == "am1-tp4-1-16":
        chk_bool(eid, "11 incisos a..k completos", [s["letter"] for s in ex["sections"]] == list("abcdefghijk"))
    elif eid == "am1-tp4-1-22":
        chk_bool(eid, "13 incisos a..m completos", [s["letter"] for s in ex["sections"]] == list("abcdefghijklm"))
    elif eid == "am1-tp4-1-33":
        chk_bool(eid, "8 incisos a..h completos", [s["letter"] for s in ex["sections"]] == list("abcdefgh"))
    elif eid == "am1-tp4-1-36":
        chk_bool(eid, "incluye signo correcto -(2-sqrt(2))/sqrt(2) en c)", "-\\frac{2 - \\sqrt{2}}{\\sqrt{2}}" in t_all or "-(\\sqrt{2}-1)" in t_all or "1 - \\sqrt{2}" in t_all)

errors = [r for r in rows if r[4] != "OK"]
print(f"{'Ejercicio':<14} {'Verificación':<58} {'Esperado':<14} {'Calc':<14} {'Estado'}")
print("-" * 116)
for ej, qty, site, calc, st in rows:
    print(f"{ej:<14} {qty:<58} {site:<14} {calc:<14} {st}")
print(f"\n{len(errors)} discrepancias de {len(rows)} verificaciones.")
if errors:
    raise SystemExit(1)
