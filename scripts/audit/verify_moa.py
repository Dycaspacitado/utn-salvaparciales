# Recalcula los resultados oficiales de MOA (P1–P17),
# los textos de src/data/exercises/moa.ts,
# y las fórmulas/constantes de sus 17 simuladores en src/components/simulations/moa/.
# Uso: python scripts/audit/verify_moa.py
from math import acos, asin, cos, pi, radians, sin, sqrt
import glob
import os
import re

rows = []
PI_GUIA = 3.14
G_UTN = 10.0


def chk(ej, qty, site, calc, tol=0.006):
    ok = abs(site - calc) <= tol * max(1.0, abs(calc))
    rows.append((ej, qty, site, round(calc, 4), "OK" if ok else "** ERROR **"))


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


# ---------- ETAPA 1: VERIFICACIÓN ANALÍTICA P1–P17 (GUÍA OFICIAL Y VALORES EXACTOS) ----------

# P1: x(t) = 5 cos(100 t + 2.1) cm
chk("P1", "a) A [cm]", 5.0, 5.0, tol=1e-6)
chk("P1", "a) T exacto [s]", 0.06283, 2 * pi / 100.0, tol=1e-3)
chk("P1", "a) T (pi=3,14) [s]", 0.0628, 2 * PI_GUIA / 100.0, tol=1e-6)
chk("P1", "a) x0 [cm]", -2.52, 5.0 * cos(2.1), tol=0.003)
chk("P1", "b) v_amp [m/s]", 5.0, 0.05 * 100.0, tol=1e-6)
chk("P1", "b) a_amp [m/s^2]", 500.0, 0.05 * 100.0**2, tol=1e-6)

# P2: x(t) = 8 sen(3pi/2 * t + pi/2) cm
w2 = 1.5 * pi
chk("P2", "a) x0 [cm]", 8.0, 8.0 * sin(pi / 2), tol=1e-6)
chk("P2", "a) v0 [cm/s]", 0.0, 8.0 * w2 * cos(pi / 2), tol=1e-6)
chk("P2", "b) T [s]", 4.0 / 3.0, 2 * pi / w2, tol=1e-6)
chk("P2", "b) omega [s^-1]", 1.5 * pi, w2, tol=1e-6)
chk("P2", "b) f [Hz]", 0.75, w2 / (2 * pi), tol=1e-6)
chk("P2", "c) x(2 s) [cm]", -8.0, 8.0 * sin(w2 * 2 + pi / 2), tol=1e-6)
chk("P2", "c) v(2 s) [cm/s]", 0.0, 8.0 * w2 * cos(w2 * 2 + pi / 2), tol=1e-6)
chk("P2", "c) a(2 s) [cm/s^2]", 18.0 * pi**2, -8.0 * w2**2 * sin(w2 * 2 + pi / 2), tol=1e-6)
chk("P2", "c) fase(2 s) [rad]", 3.5 * pi, w2 * 2 + pi / 2, tol=1e-6)

# P3: A = 15 cm, f = 4 Hz
w3_ex = 2 * pi * 4
w3_g = 2 * PI_GUIA * 4  # 25.12 s^-1
chk("P3", "a) v_M exacto [m/s]", 3.77, w3_ex * 0.15, tol=1e-3)
chk("P3", "a) a_M (pi=3,14) [m/s^2]", 94.65, w3_g**2 * 0.15, tol=1e-3)
chk("P3", "a) a_M exacto [m/s^2]", 94.75, w3_ex**2 * 0.15, tol=1e-3)
chk("P3", "b) |v(9 cm)| exacto [m/s]", 3.016, w3_ex * sqrt(0.15**2 - 0.09**2), tol=1e-3)
chk("P3", "b) a(9 cm) (pi=3,14) [m/s^2]", -56.8, -(w3_g**2) * 0.09, tol=1e-3)
chk("P3", "c) t(0 -> 12 cm) [s]", 0.037, asin(12.0 / 15.0) / w3_ex, tol=0.005)

# P4: l0 = 1 m, m = 0.5 kg, leq = 1.05 m (dl = 0.05 m), A = 15 cm
k4 = 0.5 * G_UTN / 0.05
w4 = sqrt(k4 / 0.5)
chk("P4", "a) k [N/m]", 100.0, k4, tol=1e-6)
chk("P4", "a) omega [s^-1]", 10.0 * sqrt(2), w4, tol=1e-6)
chk("P4", "a) T [s]", 0.1 * sqrt(2) * pi, 2 * pi / w4, tol=1e-6)
chk("P4", "a) f [Hz]", 5.0 * sqrt(2) / pi, w4 / (2 * pi), tol=1e-6)
chk("P4", "b) v_max [cm/s]", 150.0 * sqrt(2), 15.0 * w4, tol=1e-6)
chk("P4", "b) a_max [cm/s^2]", 3000.0, 15.0 * w4**2, tol=1e-6)
chk("P4", "b) F_rest_max [N]", 15.0, k4 * 0.15, tol=1e-6)

# P5: l0 = 15 cm, m = 50 g = 0.05 kg, leq = 17 cm (dl = 0.02 m), A = 1 cm
k5 = 0.05 * G_UTN / 0.02
w5 = sqrt(k5 / 0.05)
f5 = w5 / (2 * pi)
chk("P5", "a) f [Hz]", 3.56, f5, tol=1e-3)
chk("P5", "b) t(y=-1 -> +0.5 cm) [s]", 0.0936, (2 * pi / 3) / w5, tol=1e-3)

# P6: T = 8 s, L_traj = 12 cm -> A = 6 cm; x0 = -3 cm, v0 > 0
w6_ex = 2 * pi / 8.0
w6_g = 2 * PI_GUIA / 8.0
chk("P6", "a) A [cm]", 6.0, 12.0 / 2.0, tol=1e-6)
chk("P6", "a) omega (pi=3,14) [s^-1]", 0.785, w6_g, tol=1e-6)
chk("P6", "a) phi [rad]", 4 * pi / 3, 2 * pi - acos(-3.0 / 6.0), tol=1e-6)
chk("P6", "b) t(x=+1 cm) [s]", 0.88, (2 * pi / 3 - acos(1.0 / 6.0)) / w6_ex, tol=1e-3)
chk("P6", "c) fase(25 s) / pi", 7.58, (w6_ex * 25.0 + 4 * pi / 3) / pi, tol=1e-3)

# P7: l0 = 30 cm, m = 20 g = 0.02 kg, k = 4 N/m, A = 5 cm
T7 = 2 * pi * sqrt(0.02 / 4.0)
dl7 = 0.02 * G_UTN / 4.0
chk("P7", "a) T [s]", 0.44, T7, tol=0.01)
chk("P7", "b) l_eq [cm]", 35.0, 30.0 + dl7 * 100.0, tol=1e-6)
chk("P7", "c) R_max [N]", 0.4, 0.02 * G_UTN + 4.0 * 0.05, tol=1e-6)
chk("P7", "c) R_min real [N]", 0.0, 0.02 * G_UTN - 4.0 * 0.05, tol=1e-6)

# P8: m = 1 kg, k = 25 N/m, A = 10 cm = 0.1 m
w8 = sqrt(25.0 / 1.0)
chk("P8", "a/c) v_max real [m/s]", 0.5, w8 * 0.1, tol=1e-6)
chk("P8", "b/c) T (pi=3,14) [s]", 1.256, 2 * PI_GUIA / w8, tol=1e-6)

# P9: L = 2 m, m = 0.5 kg, theta_max = 6 deg
th9 = radians(6.0)
chk("P9", "a) T [s]", 2.81, 2 * pi * sqrt(2.0 / G_UTN), tol=1e-3)
chk("P9", "a) A [rad]", 0.1047, th9, tol=1e-3)
chk("P9", "b) Ec_max [J]", 0.05478, 0.5 * G_UTN * 2.0 * (1 - cos(th9)), tol=1e-3)
chk("P9", "c) R_min [N]", 4.97, 0.5 * G_UTN * cos(th9), tol=1e-3)
chk("P9", "c) R_max [N]", 5.055, 0.5 * G_UTN * (3 - 2 * cos(th9)), tol=1e-3)

# P10: resorte en MAS
chk("P10", "a) Ep/EM en x=A/2", 0.25, 0.5**2, tol=1e-6)
chk("P10", "a) Ec/EM en x=A/2", 0.75, 1.0 - 0.5**2, tol=1e-6)
chk("P10", "b) |x|/A cuando Ec=Ep", sqrt(2) / 2, sqrt(0.5), tol=1e-6)

# P11: m = 0.5 kg, L = 1 m, theta0 = 7 deg
chk("P11", "a) T [s]", 1.99, 2 * pi * sqrt(1.0 / G_UTN), tol=2e-3)
chk("P11", "b) v_max [m/s]", 0.386, sqrt(2 * G_UTN * 1.0 * (1 - cos(radians(7.0)))), tol=1e-3)

# P12: g_L = g_T / 6, T = 4 s
L12a = G_UTN * (4.0 / (2 * pi))**2
chk("P12", "a) L_Tierra [m]", 4.05, L12a, tol=1e-3)
chk("P12", "b) L_Luna [m]", 0.68, L12a / 6.0, tol=0.008)

# P13: N1 = 144/min, N2 = 180/min
chk("P13", "L1/L2", 1.5625, (180.0 / 144.0)**2, tol=1e-6)

# P14: g1 = 9.80, g2 = 9.81
chk("P14", "Delta L / L [%]", 0.102, (9.81 / 9.80 - 1.0) * 100.0, tol=1e-3)

# P15: k_eq = k1 + k2
chk("P15", "k_eq con k1=100, k2=150 [N/m]", 250.0, 100.0 + 150.0, tol=1e-6)

# P16: disco m = 0.5 kg, R = 0.14 m, d = 0.10 m
L16_eq = (0.14**2) / (2 * 0.10) + 0.10
chk("P16", "b) L_eq [cm]", 19.8, L16_eq * 100.0, tol=1e-6)
chk("P16", "a) T [s]", 0.884, 2 * pi * sqrt(L16_eq / G_UTN), tol=1e-3)

# P17: varilla m = 0.2 kg, L = 1.4 m; disco M = 1 kg, R = 0.1 m, d = 1.024 m
I17_E = (1.0 / 3.0) * 0.2 * 1.4**2 + 0.5 * 1.0 * 0.1**2 + 1.0 * 1.024**2
mgd17 = (0.2 * 0.7 + 1.0 * 1.024) * G_UTN
chk("P17", "a) I_E [kg*m^2]", 1.1842, I17_E, tol=1e-3)
chk("P17", "b) T [s]", 2.004, 2 * pi * sqrt(I17_E / mgd17), tol=1e-3)

n_etapa1 = len(rows)

# ---------- ETAPA 2: AUDITORÍA DE DATOS Y SIMULADORES (P1–P17) ----------
data_file = os.path.join("src", "data", "exercises", "moa.ts")
chk_bool("DATA", "Existe moa.ts", os.path.exists(data_file), data_file)
if os.path.exists(data_file):
    txt = open(data_file, encoding="utf-8").read()
    leaks = [f"L{ln}" for ln, line in enumerate(txt.splitlines(), 1) if ".pdf" in line.lower() and "sourcePdf" not in line]
    chk_bool("DATA", "Cero fugas .pdf en moa.ts", len(leaks) == 0, ",".join(leaks))
    pat = re.compile(
        r"id:\s*'(moa-\d+)'[\s\S]*?"
        r"shortTitle:\s*'([^']*)'[\s\S]*?"
        r"shortSummary:\s*(?:\n\s*)?'([^']*)'"
    )
    matches = pat.findall(txt)
    chk_bool("DATA", "17 ejercicios en moa.ts", len(matches) == 17, str(len(matches)))
    for eid, st, ss in matches:
        chk_bool(eid, f"shortTitle <= 40 ({len(st)})", len(st) <= 40, st)
        chk_bool(eid, f"shortSummary 105-145 sin '...' ({len(ss)})", 105 <= len(ss) <= 145 and "..." not in ss, ss)

    parts = re.split(r"(?=\n\s*\{\s*\n\s*id:\s*'moa-\d+')", txt)
    blocks = {}
    for part in parts:
        m = re.search(r"id:\s*'(moa-\d+)'", part)
        if m:
            blocks[m.group(1)] = part

    expected_markers = {
        "moa-01": [r"5\\text{ cm}", r"0{,}0628", r"-2{,}52", r"5\\text{ m/s}", r"10^2"],
        "moa-02": [r"x_0 = 8\\text{ cm}", r"\\frac{4}{3}", r"\\frac{3\\pi}{2}", r"18\\pi^2\\text{ cm/s}^2", r"\\frac{7\\pi}{2}", "errata"],
        "moa-03": [r"3{,}77", r"94{,}65", r"56{,}8", r"0{,}037", r"25{,}12"],
        "moa-04": [r"100\\text{ N/m}", r"0{,}1\\sqrt{2}\\pi", r"15\\cos", r"n\\,T"],
        "moa-05": [r"3{,}56", r"0{,}0936"],
        "moa-06": [r"6\\text{ cm}", r"0{,}785", r"\\frac{4\\pi}{3}", r"0{,}88", r"7{,}58\\pi"],
        "moa-07": [r"0{,}44", r"35\\text{ cm}", r"R_{\\min} = 0\\text{ N}", r"R_{\\max} = 0{,}4\\text{ N}", r"0{,}2\\text{ N}"],
        "moa-08": [r"0{,}5\\text{ m/s}", r"1{,}256\\text{ s}", r"1{,}5\\text{ m/s}", "1/s"],
        "moa-09": [r"2{,}8", r"0{,}1047", r"0{,}0547", r"4{,}97", r"5{,}055"],
        "moa-10": [r"\\frac{3}{4}E_M", r"\\frac{1}{4}E_M", r"\\pm A\\frac{\\sqrt{2}}{2}", r"\\frac{\\pi}{4}"],
        "moa-11": [r"1{,}99", r"0{,}386"],
        "moa-12": [r"4{,}05", r"0{,}68"],
        "moa-13": [r"1{,}563", r"1{,}5625"],
        "moa-14": [r"9{,}80", r"9{,}81", r"0{,}102"],
        "moa-15": [r"k_1 + k_2", r"l_{10} + l_{20}"],
        "moa-16": [r"0{,}884", r"19{,}8"],
        "moa-17": [r"1{,}1842", r"T \\approx 2\\text{ s}"],
    }
    for eid, markers in expected_markers.items():
        blk = blocks.get(eid, "")
        chk_bool(eid, "Bloque encontrado en moa.ts", bool(blk), eid)
        for mk in markers:
            chk_bool(eid, f"Contiene '{mk}'", mk in blk, mk)

# Verificación estructural de los 17 simuladores (.tsx)
sim_dir = os.path.join("src", "components", "simulations", "moa")
sim_files = sorted(glob.glob(os.path.join(sim_dir, "*Canvas.tsx")))
chk_bool("SIMS", "17 simuladores Canvas encontrados", len(sim_files) == 17, str(len(sim_files)))
for sfile in sim_files:
    stxt = open(sfile, encoding="utf-8").read()
    sname = os.path.basename(sfile)
    chk_bool(sname, "Altura h-[480px] sm:h-[520px]", "h-[480px] sm:h-[520px]" in stxt, sname)
    ft_calls = re.findall(r"ctx\.fillText\([^)]*\)", stxt)
    bad_ft = [c for c in ft_calls if "_" in c]
    chk_bool(sname, "Cero '_' en ctx.fillText", len(bad_ft) == 0, str(bad_ft))
    chk_bool(sname, "Cero '\\u20d7' en archivo", "\\u20d7" not in stxt, "\\u20d7")
    chk_bool(sname, "Inicia en pausa (useState(false))", "useState(false)" in stxt or "useState<boolean>(false)" in stxt, sname)

# Chequeos de fórmulas/signos en los 17 simuladores MOA
sim_checks = [
    ("P1", "MoaCosKinematicsCanvas.tsx", "ampCm * Math.cos(arg)"),
    ("P2", "MoaSinKinematicsCanvas.tsx", "ampCm * Math.sin(phaseNow)"),
    ("P3", "MoaFreqAmplitudeCanvas.tsx", "Math.asin(ratio) / omega"),
    ("P4", "MoaVerticalSpringEqCanvas.tsx", "(massKg * g) / deltaEqM"),
    ("P5", "MoaVerticalSpringTimeCanvas.tsx", "Math.acos(-Math.min(1, targetYCm / Math.max(0.1, ampCm))) / omega"),
    ("P6", "MoaPhaseTrajectoryCanvas.tsx", "(4 * Math.PI) / 3"),
    ("P7", "MoaVerticalSpringReactionsCanvas.tsx", "k * elongationM"),
    ("P8", "MoaVerticalHorizontalSpringCanvas.tsx", "Math.sqrt(springK / defM)"),
    ("P9", "MoaSimplePendulumTensionCanvas.tsx", "massKg * g * (3 - 2 * Math.cos(thetaMaxRad))"),
    ("P10", "MoaEnergyPartitionCanvas.tsx", "ratio * ratio"),
    ("P11", "MoaSimplePendulumVmaxCanvas.tsx", "Math.sqrt(2 * g * lengthM * (1 - Math.cos(theta0Rad)))"),
    ("P12", "MoaEarthMoonPendulumCanvas.tsx", "gEarth * Math.pow(period / (2 * Math.PI), 2)"),
    ("P13", "MoaPendulumLengthRatioCanvas.tsx", "Math.pow(n2 / n1, 2)"),
    ("P14", "MoaGravityLengthCalibrationCanvas.tsx", "((g2 - g1) / g1) * 100"),
    ("P15", "MoaTwoSpringsParallelCanvas.tsx", "k1 + k2"),
    ("P16", "MoaPhysicalPendulumDiscCanvas.tsx", "(radiusM * radiusM) / (2 * dM) + dM"),
    ("P17", "MoaPhysicalPendulumRodDiscCanvas.tsx", "(1 / 3) * rodMass * rodLength * rodLength"),
]
for label, fn, snippet in sim_checks:
    stxt = open(os.path.join(sim_dir, fn), encoding="utf-8").read()
    chk_bool(f"{label} canvas", f"Fórmula '{snippet[:34]}'", snippet in stxt, fn)

s_p4 = open(os.path.join(sim_dir, "MoaVerticalSpringEqCanvas.tsx"), encoding="utf-8").read()
chk_bool("P4 canvas", "Flecha F restitutiva apunta hacia eq (usa fRestN, no -fRestN)", "(-fRestN /" not in s_p4, "signo invertido en fLen")

bad = [r for r in rows if "ERROR" in r[4]]
for i, r in enumerate(rows):
    if i == n_etapa1:
        print("--- DATOS Y SIMULACIONES (ETAPA 2) ---")
    print(f"{r[0]:<22}{r[1]:<54}{r[2]!s:>12}{r[3]!s:>12}  {r[4]}")

print(f"\n{len(bad)} discrepancias de {len(rows)} verificaciones.")
if bad:
    raise SystemExit(1)
