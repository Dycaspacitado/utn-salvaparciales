# Recalcula los resultados oficiales de Fluidos (P1–P14),
# los textos de src/data/exercises/fluidos.ts,
# y las fórmulas/constantes de sus 14 simuladores en src/components/simulations/fluidos/.
# Uso: python scripts/audit/verify_fluidos.py
from math import ceil, pi, sqrt
import glob
import os
import re

rows = []
G_UTN = 10.0
RHO_AGUA = 1000.0
P_ATM = 1.013e5


def chk(ej, qty, site, calc, tol=0.006):
    ok = abs(site - calc) <= tol * max(1.0, abs(calc))
    rows.append((ej, qty, site, round(calc, 4), "OK" if ok else "** ERROR **"))


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


# ---------- ETAPA 1: VERIFICACIÓN ANALÍTICA P1–P14 ----------

# P1: piscina 30 m x 10 m x 3 m llena de agua
A_fondo = 30.0 * 10.0
F_fondo_abs = (P_ATM + RHO_AGUA * G_UTN * 3.0) * A_fondo
F_fondo_man = (RHO_AGUA * G_UTN * 3.0) * A_fondo
F_1corta_abs = (P_ATM + RHO_AGUA * G_UTN * 1.5) * (10.0 * 3.0)
F_4lados_abs = (P_ATM + RHO_AGUA * G_UTN * 1.5) * (2 * 30.0 * 3.0 + 2 * 10.0 * 3.0)
F_4lados_man = (RHO_AGUA * G_UTN * 1.5) * (2 * 30.0 * 3.0 + 2 * 10.0 * 3.0)
chk("P1", "a) F_fondo_abs [N]", 3.939e7, F_fondo_abs, tol=1e-4)
chk("P1", "a) F_fondo_man [N]", 9.0e6, F_fondo_man, tol=1e-6)
chk("P1 guía", "b) 1 pared corta abs [N]", 3.489e6, F_1corta_abs, tol=1e-4)
chk("P1", "b) 4 lados abs [N]", 2.7912e7, F_4lados_abs, tol=1e-4)
chk("P1", "b) 4 lados man [N]", 3.60e6, F_4lados_man, tol=1e-6)

# P2: tubo en U con Hg (13.6 g/cm^3), derecha 13.6 cm agua
dh_hg = (1.0 * 13.6) / 13.6
chk("P2", "sube rama izq [cm]", 0.5, dh_hg / 2.0, tol=1e-6)

# P3: cilindros idénticos área A, alturas h1, h2 -> L = 1/4 * rho * g * A * (h2 - h1)^2
chk("P3", "coeficiente numérico", 0.25, 0.5 - 0.25, tol=1e-6)

# P4: d = 5 cm, D = 60 cm, F = 2000 kgf, dh_a = 30 cm
ratio_A = (5.0 / 60.0) ** 2
chk("P4", "b) f [kgf]", 13.89, 2000.0 * ratio_A, tol=1e-3)
chk("P4", "c) h_A [cm]", 0.2083, 30.0 * ratio_A, tol=1e-3)

# P5: hielo 0.9 g/cm^3, H = 2 m, auto = 1200 kgf
chk("P5", "A_min [m^2]", 6.0, 1200.0 / ((1000.0 - 900.0) * 2.0), tol=1e-6)

# P6: 3 niños * 40 kgf, troncos D = 0.3 m, L = 1.8 m, rho_mad = 0.8 g/cm^3
V_tronco = pi * 0.15**2 * 1.8
carga_tronco = (1000.0 - 800.0) * V_tronco
chk("P6", "n mínimo troncos", 5, ceil(120.0 / carga_tronco), tol=1e-6)

# P7: 2/3 en agua, 9/10 en aceite
rho_m = 2.0 / 3.0
rho_a = rho_m / 0.9
chk("P7", "a) rho_madera [g/cm^3]", 0.6667, rho_m, tol=1e-3)
chk("P7", "b) rho_aceite [g/cm^3]", 0.7407, rho_a, tol=1e-3)

# P8: esfera hueca Fe (7.8 g/cm^3), R_e = 0.3 m
r_i = 0.3 * (1.0 - 1.0 / 7.8) ** (1.0 / 3.0)
chk("P8", "r_i [m]", 0.287, r_i, tol=2e-3)

# P9: D1 = 2 cm, v1 = 1 m/s, 24 orificios D2 = 1 cm
chk("P9", "v2 [m/s]", 0.167, 1.0 * (2.0**2) / (24.0 * 1.0**2), tol=3e-3)

# P10: v1 = 5 m/s, A1 = 4 cm^2, dh = -10 m, A2 = 8 cm^2, p1 = 1.5e5 Pa
Q10 = 5.0 * 4e-4
v2_10 = Q10 / 8e-4
p2_10_98 = 1.5e5 + RHO_AGUA * 9.8 * 10.0 + 0.5 * RHO_AGUA * (5.0**2 - v2_10**2)
p2_10_10 = 1.5e5 + RHO_AGUA * G_UTN * 10.0 + 0.5 * RHO_AGUA * (5.0**2 - v2_10**2)
chk("P10", "a) Q [m^3/s]", 2e-3, Q10, tol=1e-6)
chk("P10", "a) v2 [m/s]", 2.5, v2_10, tol=1e-6)
chk("P10 guía", "b) p2 (g=9,8) [Pa]", 2.57375e5, p2_10_98, tol=1e-4)
chk("P10 UTN", "b) p2 (g=10) [Pa]", 2.59375e5, p2_10_10, tol=1e-4)

# P11: D1 = 2.5 cm, v1 = 1 m/s, p1 = 2 kgf/cm^2 = 2e5 Pa, h2 = 8 m, D2 = 1 cm
v2_11 = 1.0 * (2.5 / 1.0) ** 2
p2_11 = 2e5 - RHO_AGUA * G_UTN * 8.0 - 0.5 * RHO_AGUA * (v2_11**2 - 1.0**2)
chk("P11", "a) v2 [m/s]", 6.25, v2_11, tol=1e-6)
chk("P11", "b) p2 (g=10, 1kgf/cm2=1e5Pa) [Pa]", 1.0097e5, p2_11, tol=1e-3)

# P12: x = 2 sqrt(h(H-h)), h' = H - h
H12, h12 = 10.0, 2.0
chk("P12", "simetría h' = H-h", 2 * sqrt(h12 * (H12 - h12)), 2 * sqrt((H12 - h12) * h12), tol=1e-6)

# P13: Venturi D1 = 25 cm, D2 = 7.5 cm, dp = 0.3 kgf/cm^2 = 30000 Pa
A1_13 = pi * 0.125**2
A2_13 = pi * 0.0375**2
v2_13 = sqrt(2 * 0.3e5 / (RHO_AGUA * (1.0 - (A2_13 / A1_13) ** 2)))
Q13 = A2_13 * v2_13
chk("P13", "Q (1kgf/cm2=1e5Pa) [m^3/s]", 0.0344, Q13, tol=0.005)

# P14: h_max = H/2, x_max = H
chk("P14", "b) x_max / H", 1.0, 2 * sqrt(0.5 * 0.5), tol=1e-6)

n_etapa1 = len(rows)

# ---------- ETAPA 2: AUDITORÍA DE DATOS Y SIMULADORES (P1–P14) ----------
data_file = os.path.join("src", "data", "exercises", "fluidos.ts")
chk_bool("DATA", "Existe fluidos.ts", os.path.exists(data_file), data_file)
if os.path.exists(data_file):
    txt = open(data_file, encoding="utf-8").read()
    leaks = [f"L{ln}" for ln, line in enumerate(txt.splitlines(), 1) if ".pdf" in line.lower() and "sourcePdf" not in line]
    chk_bool("DATA", "Cero fugas .pdf en fluidos.ts", len(leaks) == 0, ",".join(leaks))
    pat = re.compile(
        r"id:\s*'(fluidos-\d+)'[\s\S]*?"
        r"shortTitle:\s*'([^']*)'[\s\S]*?"
        r"shortSummary:\s*(?:\n\s*)?'([^']*)'"
    )
    matches = pat.findall(txt)
    chk_bool("DATA", "14 ejercicios en fluidos.ts", len(matches) == 14, str(len(matches)))
    for eid, st, ss in matches:
        chk_bool(eid, f"shortTitle <= 40 ({len(st)})", len(st) <= 40, st)
        chk_bool(eid, f"shortSummary 105-145 sin '...' ({len(ss)})", 105 <= len(ss) <= 145 and "..." not in ss, ss)

    parts = re.split(r"(?=\n\s*\{\s*\n\s*id:\s*'fluidos-\d+')", txt)
    blocks = {}
    for part in parts:
        m = re.search(r"id:\s*'(fluidos-\d+)'", part)
        if m:
            blocks[m.group(1)] = part

    expected_markers = {
        "fluidos-01": [r"3{,}94 \\times 10^7", r"3{,}49 \\times 10^6", r"2{,}79 \\times 10^7", r"9{,}00 \\times 10^6"],
        "fluidos-02": [r"13{,}6", r"0{,}5\\text{ cm}", r"1{,}0\\text{ cm}"],
        "fluidos-03": [r"\\frac{1}{4}\\delta g A (h_2 - h_1)^2"],
        "fluidos-04": [r"13{,}89", r"0{,}21\\text{ cm}"],
        "fluidos-05": [r"6\\text{ m}^2", r"0{,}9"],
        "fluidos-06": [r"n = 5", r"0{,}8"],
        "fluidos-07": [r"0{,}667", r"0{,}666", r"0{,}74"],
        "fluidos-08": [r"0{,}287\\text{ m}", r"7{,}8"],
        "fluidos-09": [r"0{,}167\\text{ m/s}"],
        "fluidos-10": [r"2 \\times 10^{-3}", r"2{,}5\\text{ m/s}", r"2{,}59 \\times 10^5", r"2{,}57 \\times 10^5"],
        "fluidos-11": [r"6{,}25\\text{ m/s}", r"10^5\\text{ Pa}", r"1{,}01 \\times 10^5"],
        "fluidos-12": [r"2\\sqrt{h(H - h)}", r"H - h"],
        "fluidos-13": [r"0{,}034\\text{ m}^3", r"7{,}78"],
        "fluidos-14": [r"\\frac{H}{2}", r"x_M = H"],
    }
    for eid, markers in expected_markers.items():
        blk = blocks.get(eid, "")
        chk_bool(eid, "Bloque encontrado en fluidos.ts", bool(blk), eid)
        for mk in markers:
            chk_bool(eid, f"Contiene '{mk}'", mk in blk, mk)

# Verificación estructural de los 14 simuladores (.tsx)
sim_dir = os.path.join("src", "components", "simulations", "fluidos")
sim_files = sorted(glob.glob(os.path.join(sim_dir, "*Canvas.tsx")))
chk_bool("SIMS", "14 simuladores Canvas encontrados", len(sim_files) == 14, str(len(sim_files)))
for sfile in sim_files:
    stxt = open(sfile, encoding="utf-8").read()
    sname = os.path.basename(sfile)
    chk_bool(sname, "Altura h-[480px] sm:h-[520px]", "h-[480px] sm:h-[520px]" in stxt, sname)
    ft_calls = re.findall(r"ctx\.fillText\([^)]*\)", stxt)
    bad_ft = [c for c in ft_calls if "_" in c]
    chk_bool(sname, "Cero '_' en ctx.fillText", len(bad_ft) == 0, str(bad_ft))
    chk_bool(sname, "Cero '\\u20d7' en archivo", "\\u20d7" not in stxt, "\\u20d7")
    chk_bool(sname, "Inicia en pausa (useState(false))", "useState(false)" in stxt or "useState<boolean>(false)" in stxt, sname)

# Chequeos de fórmulas/constantes en los 14 simuladores Fluidos
sim_checks = [
    ("P1", "PoolHydrostaticForceCanvas.tsx", "p0 + rho * g * (depthM / 2)"),
    ("P2", "UtubeMercuryWaterCanvas.tsx", "(rhoWater * waterCm) / rhoHg"),
    ("P3", "CommunicatingVesselsWorkCanvas.tsx", "0.25 * rho * g * areaM2 * Math.pow(h2M - h1M, 2)"),
    ("P4", "HydraulicPressPistonsCanvas.tsx", "(DCm / dCm) * (DCm / dCm)"),
    ("P5", "IceFloeCarBuoyancyCanvas.tsx", "carWeightKgf / ((rhoWater - rhoIce) * 1000 * thicknessM)"),
    ("P6", "WoodenLogsRaftCanvas.tsx", "Math.ceil(childrenLoadKgf / netLiftPerLogKgf)"),
    ("P7", "WoodBlockWaterOilCanvas.tsx", "rhoWood / fracOil"),
    ("P8", "HollowIronSphereBuoyancyCanvas.tsx", "Re * Math.cbrt(1 - rhoWater / rhoIron)"),
    ("P9", "SprinklerContinuityFlowCanvas.tsx", "(d1Cm * d1Cm) / (nNozzles * d2Cm * d2Cm)"),
    ("P10", "DescendingPipeBernoulliCanvas.tsx", "p1Pa + rho * gMode * dropM + 0.5 * rho * (v1Ms * v1Ms - v2Ms * v2Ms)"),
    ("P11", "AscendingNozzleBernoulliCanvas.tsx", "p1Pa - rho * g * riseM + 0.5 * rho * (v1Ms * v1Ms - v2Ms * v2Ms)"),
    ("P12", "TorricelliTankJetCanvas.tsx", "2 * Math.sqrt(holeDepthM * (H - holeDepthM))"),
    ("P13", "VenturiMeterFlowCanvas.tsx", "Math.sqrt((2 * deltaPPa) / (rho * (1 - dRatio4)))"),
    ("P14", "MaxRangeTorricelliJetCanvas.tsx", "2 * Math.sqrt(holeH * (H - holeH))"),
]
for label, fn, snippet in sim_checks:
    stxt = open(os.path.join(sim_dir, fn), encoding="utf-8").read()
    chk_bool(f"{label} canvas", f"Fórmula '{snippet[:34]}'", snippet in stxt, fn)

s_p4f = open(os.path.join(sim_dir, "HydraulicPressPistonsCanvas.tsx"), encoding="utf-8").read()
chk_bool("P4 canvas", "Etiqueta ascenso pistón mayor usa hA (no hₐ)", "hₐ=${curLargeRise" not in s_p4f, "dice hₐ en lugar de hA")

s_p13f = open(os.path.join(sim_dir, "VenturiMeterFlowCanvas.tsx"), encoding="utf-8").read()
chk_bool("P13 canvas", "Caudal en L/s dinámico (sin '(34 L/s)' fijo)", "(34 L/s)" not in s_p13f, "hardcodeado (34 L/s)")

bad = [r for r in rows if "ERROR" in r[4]]
for i, r in enumerate(rows):
    if i == n_etapa1:
        print("--- DATOS Y SIMULACIONES (ETAPA 2) ---")
    print(f"{r[0]:<22}{r[1]:<54}{r[2]!s:>12}{r[3]!s:>12}  {r[4]}")

print(f"\n{len(bad)} discrepancias de {len(rows)} verificaciones.")
if bad:
    raise SystemExit(1)
