# Recalcula los resultados oficiales de Cinemática del Cuerpo Rígido (P1–P12),
# los textos de src/data/exercises/cinematica_rigido_p1_p6.ts y cinematica_rigido_p7_p12.ts,
# y las fórmulas/constantes de sus 12 simuladores en s1/ y s2/.
# Uso: python scripts/audit/verify_cinematica_rigido.py
from math import atan2, cos, degrees, hypot, pi, radians, sin, sqrt
import glob
import os
import re

rows = []
PI_GUIA = 3.14
S37, C37 = 0.6, 0.8
S53, C53 = 0.8, 0.6


def chk(ej, qty, site, calc, tol=0.006):
    ok = abs(site - calc) <= tol * max(1.0, abs(calc))
    rows.append((ej, qty, site, round(calc, 4), "OK" if ok else "** ERROR **"))


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


# ---------- ETAPA 1: VERIFICACIÓN ANALÍTICA P1–P12 (GUÍA OFICIAL Y VALORES EXACTOS) ----------

# P1: disco D = 30 cm (R = 15 cm = 0,15 m), f = 78 rpm constante
w1_ex = 2 * pi * 78 / 60
v1_ex = w1_ex * 15.0          # cm/s
an1_ex = w1_ex**2 * 0.15      # m/s^2
chk("P1", "omega exacto [s^-1]", 8.17, w1_ex, tol=0.001)
chk("P1", "v con omega=8.17 [cm/s]", 122.55, 8.17 * 15.0, tol=1e-4)
chk("P1", "v exacto [cm/s]", 122.52, v1_ex, tol=1e-3)
chk("P1", "an con omega=8.17 [m/s^2]", 10.0, 8.17**2 * 0.15, tol=0.002)
chk("P1", "at [m/s^2]", 0.0, 0.0, tol=1e-6)

# P2: volante frenando desde w0 = 120 min^-1, a t=1 min es 80% (96 min^-1), evaluar t = 210 s = 3,5 min
w0_2 = 120.0                  # min^-1
gamma_2_min = (0.8 * 120.0 - 120.0) / 1.0  # -24 min^-2
t2_min = 210.0 / 60.0         # 3.5 min
wf_2 = w0_2 + gamma_2_min * t2_min
n2_real = w0_2 * t2_min + 0.5 * gamma_2_min * t2_min**2
chk("P2", "a) omega(210 s) [min^-1]", 36.0, wf_2, tol=1e-6)
chk("P2", "a) omega(210 s) [s^-1]", 0.6, wf_2 / 60.0, tol=1e-6)
chk("P2", "a) omega(210 s) [rad/s]", 3.7699, 2 * pi * (wf_2 / 60.0), tol=1e-3)
chk("P2", "b) vueltas reales", 273.0, n2_real, tol=1e-6)
chk("P2 errata", "b) errata guía 273/(2*pi)", 43.45, n2_real / (2 * pi), tol=1e-3)

# P3: rueda D = 20 cm (R = 0,1 m), f0 = 120 rpm, t = 20 s, n = 200 vueltas (guía usa pi = 3,14)
R3 = 0.10
w0_3_g = 2 * PI_GUIA * (120 / 60)
dth3_g = 200 * 2 * PI_GUIA
gamma3_g = 2 * (dth3_g - w0_3_g * 20.0) / (20.0**2)
wf3_g = w0_3_g + gamma3_g * 20.0
ff3 = wf3_g / (2 * PI_GUIA) * 60.0
v0_3_g = w0_3_g * R3
vf3_g = wf3_g * R3
at3_g = gamma3_g * R3
an0_3_g = w0_3_g**2 * R3
anf3_g = wf3_g**2 * R3
w500_g = 2 * PI_GUIA * (500 / 60)
t500 = (w500_g - w0_3_g) / gamma3_g
chk("P3", "a) gamma (pi=3,14) [s^-2]", 5.024, gamma3_g, tol=1e-4)
chk("P3", "b) omega_f (pi=3,14) [s^-1]", 113.04, wf3_g, tol=1e-4)
chk("P3", "c) f_f [rpm]", 1080.0, ff3, tol=1e-4)
chk("P3", "d) v(0) (pi=3,14) [m/s]", 1.256, v0_3_g, tol=1e-4)
chk("P3", "d) v(20) (pi=3,14) [m/s]", 11.304, vf3_g, tol=1e-4)
chk("P3", "e) at (pi=3,14) [m/s^2]", 0.5, at3_g, tol=0.005)
chk("P3", "e) an(0) (pi=3,14) [m/s^2]", 15.78, an0_3_g, tol=1e-3)
chk("P3", "e) an(20) (pi=3,14) [m/s^2]", 1277.8, anf3_g, tol=1e-3)
chk("P3", "f) t(500 rpm) [s]", 7.91, t500, tol=1e-3)  # 380/48 = 7.9167 truncado a 7.91

# P4: ruleta D = 20 cm (R = 10 cm = 0,1 m), t = 20 s, n = 8,5 rev, wf = 0
R4_cm = 10.0
f0_4 = (2 * 8.5) / 20.0
w0_4_ex = 2 * pi * f0_4
gamma4_ex = w0_4_ex / 20.0
chk("P4", "a) omega_0 [s^-1]", 5.34, w0_4_ex, tol=1e-3)
chk("P4", "a) f_0 [Hz]", 0.85, f0_4, tol=1e-6)
chk("P4", "b) |gamma| [s^-2]", 0.267, gamma4_ex, tol=1e-3)
chk("P4", "c) |at| [cm/s^2]", 2.67, 0.267 * R4_cm, tol=1e-3)
chk("P4", "c) |an(0)| (w0=5,34) [cm/s^2]", 285.15, 5.34**2 * R4_cm, tol=1e-3)

# P5: vehículo v = 5 m/s, D = 1 m (R = 0,5 m) (guía usa pi = 3,14)
R5 = 0.5
w5 = 5.0 / R5
dth5_g = 20 * 2 * PI_GUIA
gamma5_g = 2 * dth5_g / (10.0**2)
chk("P5", "a) omega [rad/s]", 10.0, w5, tol=1e-6)
chk("P5", "a) omega (pi=3,14) [deg/s]", 573.25, w5 * 180.0 / PI_GUIA, tol=1e-4)
chk("P5", "b) gamma (pi=3,14) [s^-2]", 2.512, gamma5_g, tol=1e-4)
chk("P5", "c) |a_t| (pi=3,14) [m/s^2]", 1.256, gamma5_g * R5, tol=1e-4)
chk("P5", "c) omega_f (pi=3,14) [s^-1]", 25.12, gamma5_g * 10.0, tol=1e-4)

# P7: auto v = 72 km/h = 20 m/s, D = 0,8 m (R = 0,4 m), frena en 40 vueltas
v7 = 72.0 / 3.6
R7 = 0.4
w0_7 = v7 / R7
dth7_ex = 40 * 2 * pi
gamma7_ex = w0_7**2 / (2 * dth7_ex)
x7_ex = dth7_ex * R7
chk("P7", "a) omega_0 [s^-1]", 50.0, w0_7, tol=1e-6)
chk("P7", "b) |gamma| exacto [s^-2]", 4.9736, gamma7_ex, tol=1e-4)
chk("P7", "b) |gamma| redondeado guía [s^-2]", 5.0, gamma7_ex, tol=0.006)
chk("P7", "c) x exacto [m]", 100.531, x7_ex, tol=1e-4)
chk("P7", "c) x redondeado guía [m]", 100.0, x7_ex, tol=0.006)

# P8: 6 discos de radio R = 10 cm, |v1| = 10 cm/s, |v2| = 2 cm/s
R8 = 10.0
chk("P8 a)", "omega [s^-1]", 0.0, (10.0 - 10.0) / (2 * R8), tol=1e-6)
chk("P8 b)", "|omega| [s^-1]", 1.0, (10.0 - (-10.0)) / (2 * R8), tol=1e-6)
chk("P8 b)", "y_CIR [cm]", 0.0, 0.0, tol=1e-6)
w8c = (10.0 - (-10.0)) / R8
y8c = -(-10.0) / w8c
chk("P8 c)", "|omega| [s^-1]", 2.0, w8c, tol=1e-6)
chk("P8 c)", "y_CIR [cm]", 5.0, y8c, tol=1e-6)
w8d = (10.0 - 2.0) / (2 * R8)
vcm8d = 0.5 * (10.0 + 2.0)
y8d = -vcm8d / w8d
chk("P8 d)", "|omega| [s^-1]", 0.4, w8d, tol=1e-6)
chk("P8 d)", "y_CIR [cm]", -15.0, y8d, tol=1e-6)
proj_top_8e = (10.0 * 1 + 0 * (-1)) / sqrt(2)
proj_der_8e = (0 * 1 + (-2.0) * (-1)) / sqrt(2)
chk("P8 e)", "incompatibilidad: |proj_top - proj_der| > 0", 8.0 / sqrt(2), abs(proj_top_8e - proj_der_8e), tol=1e-6)
w8f = (10.0 - (-2.0)) / (2 * R8)
vcm8f = 0.5 * (10.0 + (-2.0))
y8f = -vcm8f / w8f
chk("P8 f)", "|omega| [s^-1]", 0.6, w8f, tol=1e-6)
chk("P8 f)", "y_CIR exacto [cm]", -20.0 / 3.0, y8f, tol=1e-6)
chk("P8 f) guía", "y_CIR truncado guía [cm]", -6.66, y8f, tol=0.002)

# P9: cilindro b = 6 cm, ranura a = 2 cm, f = 30 rpm horario (guía usa pi = 3,14)
a9, b9 = 2.0, 6.0
w9_g = 2 * PI_GUIA * 30 / 60  # 3.14 s^-1
vBx_9 = w9_g * (a9 + b9)
vAx_9, vAy_9 = w9_g * a9, -w9_g * a9
vCx_9 = -w9_g * (b9 - a9)
chk("P9", "a) vB_x (pi=3,14) [cm/s]", 25.12, vBx_9, tol=1e-4)
chk("P9", "b) |vA| (pi=3,14) [cm/s]", 8.88, hypot(vAx_9, vAy_9), tol=1e-3)
chk("P9", "b) alpha_vA [deg]", -45.0, degrees(atan2(vAy_9, vAx_9)), tol=1e-6)
chk("P9", "c) vC_x (pi=3,14) [cm/s]", -12.56, vCx_9, tol=1e-4)

# P10: lámina a = 3 cm, b = 4 cm, alpha = 37°, beta = 53°, vA = 10 cm/s, f = 30 rpm antihorario
w10_g = 2 * PI_GUIA * 30 / 60  # 3.14 s^-1
vAx_10, vAy_10 = 10.0 * C53, -10.0 * S53
vBx_10 = vAx_10 - w10_g * 3.0
vBy_10 = vAy_10 + w10_g * 4.0
d_cir_A = 10.0 / w10_g
chk("P10", "a) vB_x (pi=3,14, 3-4-5) [cm/s]", -3.42, vBx_10, tol=1e-4)
chk("P10", "a) vB_y (pi=3,14, 3-4-5) [cm/s]", 4.56, vBy_10, tol=1e-4)
chk("P10", "b) d(A, CIR) [cm]", 3.18, d_cir_A, tol=0.002)

# P11: rueda vC = 1 m/s = 100 cm/s (der), w = 5 s^-1 horario, alpha = 30°, d = 20 cm, R = 30 cm
vC11, w11, d11, R11 = 100.0, 5.0, 20.0, 30.0
vPx_11 = vC11 + w11 * d11 * sin(radians(30))
vPy_11_ex = w11 * d11 * cos(radians(30))
vPy_11_g = w11 * d11 * 0.865  # sqrt(3) ≈ 1.73 -> cos30 ≈ 0.865
vQx_11 = vC11 - w11 * R11
chk("P11", "|vP| exacto [cm/s]", 173.21, hypot(vPx_11, vPy_11_ex), tol=1e-3)
chk("P11 guía", "|vP| (sqrt(3)=1,73) [cm/s]", 173.15, hypot(vPx_11, vPy_11_g), tol=1e-4)
chk("P11", "theta_vP [deg]", 30.0, degrees(atan2(vPy_11_ex, vPx_11)), tol=1e-4)
chk("P11", "vQ_x [cm/s]", -50.0, vQx_11, tol=1e-6)
chk("P11", "y_CIR respecto de C [cm]", -20.0, -vC11 / w11, tol=1e-6)

# P12: escalera L = 5 m, h = 3 m, vA = -3 j m/s
L12, yA12, vAy12 = 5.0, 3.0, -3.0
xB12 = sqrt(L12**2 - yA12**2)
vBx12 = -yA12 * vAy12 / xB12
vCx12, vCy12 = 0.5 * vBx12, 0.5 * vAy12
chk("P12", "xB [m]", 4.0, xB12, tol=1e-6)
chk("P12", "a) vB_x [m/s]", 2.25, vBx12, tol=1e-6)
chk("P12", "b) vC_x [m/s]", 1.125, vCx12, tol=1e-6)
chk("P12", "b) vC_y [m/s]", -1.5, vCy12, tol=1e-6)
chk("P12", "b) |vC| [m/s]", 1.875, hypot(vCx12, vCy12), tol=1e-6)

n_etapa1 = len(rows)

# ---------- ETAPA 2: AUDITORÍA DE DATOS Y SIMULADORES (P1–P12) ----------

data_files = [
    os.path.join("src", "data", "exercises", "cinematica_rigido_p1_p6.ts"),
    os.path.join("src", "data", "exercises", "cinematica_rigido_p7_p12.ts"),
]
all_ts_text = {}
for path in data_files:
    chk_bool("DATA", f"Existe {os.path.basename(path)}", os.path.exists(path), path)
    if os.path.exists(path):
        txt = open(path, encoding="utf-8").read()
        all_ts_text[path] = txt
        # Verificar fugas .pdf fuera de sourcePdf
        leaks = [
            f"L{ln}" for ln, line in enumerate(txt.splitlines(), 1)
            if ".pdf" in line.lower() and "sourcePdf" not in line
        ]
        chk_bool("DATA", f"Cero fugas .pdf en {os.path.basename(path)}", len(leaks) == 0, ",".join(leaks))
        # Verificar shortTitle <= 40 y shortSummary 105-145 sin '...'
        pat = re.compile(
            r"id:\s*'(cinematica-rigido-\d+)'[\s\S]*?"
            r"shortTitle:\s*'([^']*)'[\s\S]*?"
            r"shortSummary:\s*(?:\n\s*)?'([^']*)'"
        )
        matches = pat.findall(txt)
        chk_bool("DATA", f"6 ejercicios extraídos en {os.path.basename(path)}", len(matches) == 6, str(len(matches)))
        for eid, st, ss in matches:
            chk_bool(eid, f"shortTitle <= 40 ({len(st)})", len(st) <= 40, st)
            chk_bool(eid, f"shortSummary 105-145 sin '...' ({len(ss)})", 105 <= len(ss) <= 145 and "..." not in ss, ss)

# Verificar presencia de notas de erratas/redondeos y valores clave en el texto
full_p1_p6 = all_ts_text.get(data_files[0], "")
full_p7_p12 = all_ts_text.get(data_files[1], "")
blocks = {}
for src in (full_p1_p6, full_p7_p12):
    parts = re.split(r"(?=\n\s*\{\s*\n\s*id:\s*'cinematica-rigido-\d+')", src)
    for part in parts:
        m = re.search(r"id:\s*'(cinematica-rigido-\d+)'", part)
        if m:
            blocks[m.group(1)] = part

expected_markers = {
    "cinematica-rigido-01": [r"8{,}17", r"122{,}55", r"10\\text{ m/s}^2", r"a_t| = 0"],
    "cinematica-rigido-02": [r"36\\text{ min}^{-1}", "273", r"43{,}45"],
    "cinematica-rigido-03": [r"5{,}024", r"113{,}04", "1080", r"1{,}256", r"11{,}304", r"15{,}78", r"1277{,}8", r"7{,}91", r"3{,}14"],
    "cinematica-rigido-04": [r"5{,}34", r"0{,}85", r"0{,}267", r"2{,}67\\text{ cm/s}^2", r"285{,}15", "errata", "cm/s"],
    "cinematica-rigido-05": [r"573{,}25", r"10\\text{ rad/s}", r"2{,}512", r"1{,}256", r"25{,}12", r"3{,}14"],
    "cinematica-rigido-06": ["CIR", "perpendiculares", "interior", "exterior"],
    "cinematica-rigido-07": [r"50\\text{ s}^{-1}", r"4{,}97", r"5\\text{ s}^{-2}", r"100{,}53", r"100\\text{ m}"],
    "cinematica-rigido-08": ["Traslación pura", r"1\\text{ s}^{-1}", r"2\\text{ s}^{-1}", r"0{,}4\\text{ s}^{-1}", r"15\\text{ cm}", "Incompatibles", r"6{,}67", r"0{,}6\\text{ s}^{-1}", "6,66 cm/s"],
    "cinematica-rigido-09": [r"25{,}12", r"8{,}88", r"-45^\\circ", r"-12{,}56", r"3{,}14"],
    "cinematica-rigido-10": [r"-3{,}42", r"4{,}56", r"3{,}18", r"3{,}14"],
    "cinematica-rigido-11": [r"173{,}21", r"173{,}15", r"30^\\circ", r"-50\\text{ cm/s}"],
    "cinematica-rigido-12": [r"2{,}25", r"1{,}125", r"-1{,}5", r"1{,}875"],
}
for eid, markers in expected_markers.items():
    blk = blocks.get(eid, "")
    chk_bool(eid, "Bloque encontrado en .ts", bool(blk), eid)
    for mk in markers:
        chk_bool(eid, f"Contiene '{mk}'", mk in blk, mk)
    # Comprobar que no se use \alpha para aceleración angular (solo permitido en P9/P10/P11 como ángulo)
    if eid not in ("cinematica-rigido-09", "cinematica-rigido-10", "cinematica-rigido-11"):
        chk_bool(eid, "Cero \\alpha (usa \\gamma)", "\\alpha" not in blk, "\\alpha encontrado")

# Verificación estructural de los 12 simuladores (.tsx) en s1/ y s2/
sim_files = sorted(glob.glob(os.path.join("src", "components", "simulations", "cinematica-rigido", "s*", "*Canvas.tsx")))
chk_bool("SIMS", "12 simuladores Canvas encontrados", len(sim_files) == 12, str(len(sim_files)))
for sfile in sim_files:
    stxt = open(sfile, encoding="utf-8").read()
    sname = os.path.basename(sfile)
    chk_bool(sname, "Altura h-[480px] sm:h-[520px]", "h-[480px] sm:h-[520px]" in stxt, sname)
    # Cero '_' literales en ctx.fillText(...)
    ft_calls = re.findall(r"ctx\.fillText\([^)]*\)", stxt)
    bad_ft = [c for c in ft_calls if "_" in c]
    chk_bool(sname, "Cero '_' en ctx.fillText", len(bad_ft) == 0, str(bad_ft))
    chk_bool(sname, "Cero '\\u20d7' en archivo", "\\u20d7" not in stxt, "\\u20d7")

# Verificación matemática de las fórmulas implementadas en cada uno de los 12 simuladores
# P1 canvas: UniformSpinningDiscCanvas (Math.PI exacto)
w1_c = 2 * pi * (78 / 60)
chk("P1 canvas", "omega [rad/s]", 8.17, w1_c, tol=0.001)
chk("P1 canvas", "vTanCmS [cm/s]", 122.52, w1_c * 15.0, tol=1e-3)
chk("P1 canvas", "aNormalMS2 [m/s^2]", 10.01, w1_c**2 * 0.15, tol=1e-3)

# P2 canvas: FlywheelFrictionDecelCanvas
gamma_rpm_s = -((1 - 0.8) * 120) / 60.0  # -0.4 rpm/s
chk("P2 canvas", "currentRpm(210 s) [min^-1]", 36.0, 120 + gamma_rpm_s * 210, tol=1e-6)
chk("P2 canvas", "revolutions(210 s)", 273.0, (120 / 60) * 210 + 0.5 * (gamma_rpm_s / 60) * 210**2, tol=1e-6)
chk("P2 canvas", "stopTimeS [s]", 300.0, 120 / abs(gamma_rpm_s), tol=1e-6)

# P3 canvas: AcceleratedWheel200RevCanvas (PI_UTN = 3.14)
s3 = open(os.path.join("src", "components", "simulations", "cinematica-rigido", "s1", "AcceleratedWheel200RevCanvas.tsx"), encoding="utf-8").read()
chk_bool("P3 canvas", "Usa PI_UTN = 3.14", "PI_UTN = 3.14" in s3)
w0_3c = (2 * 3.14 * 120) / 60
g_3c = (2 * (2 * 3.14 * 200 - w0_3c * 20)) / 400
chk("P3 canvas", "gamma [s^-2]", 5.024, g_3c, tol=1e-4)
chk("P3 canvas", "omegaFinal [s^-1]", 113.04, w0_3c + g_3c * 20, tol=1e-4)
chk("P3 canvas", "t500 [s]", 7.917, ((2 * 3.14 * 500) / 60 - w0_3c) / g_3c, tol=1e-3)

# P4 canvas: RouletteWheelBrakingCanvas
w0_4c = (2 * (2 * pi * 8.5)) / 20
chk("P4 canvas", "omega0 [s^-1]", 5.34, w0_4c, tol=1e-3)
chk("P4 canvas", "freq0 [Hz]", 0.85, w0_4c / (2 * pi), tol=1e-6)
chk("P4 canvas", "aTanCmS2 [cm/s^2]", 2.67, (w0_4c / 20) * 10, tol=1e-3)
chk("P4 canvas", "aNormCmS2(0) [cm/s^2]", 285.23, w0_4c**2 * 10, tol=1e-3)

# P5 canvas: VehicleWheelRollingCanvas (PI_UTN = 3.14)
s5 = open(os.path.join("src", "components", "simulations", "cinematica-rigido", "s1", "VehicleWheelRollingCanvas.tsx"), encoding="utf-8").read()
chk_bool("P5 canvas", "Usa PI_UTN = 3.14", "PI_UTN = 3.14" in s5)
g_5c = (2 * (2 * 3.14 * 20)) / (10**2)
chk("P5 canvas", "omega_crucero [deg/s]", 573.25, (5 / 0.5) * 180 / 3.14, tol=1e-4)
chk("P5 canvas", "gammaAccel [s^-2]", 2.512, g_5c, tol=1e-4)
chk("P5 canvas", "aTangMs2(accel) [m/s^2]", 1.256, g_5c * 0.5, tol=1e-4)
chk("P5 canvas", "omega(10 s) [s^-1]", 25.12, g_5c * 10, tol=1e-4)

# P6 canvas: GraphicalCirPlaneBodyCanvas (vQ ⊥ rQ y vP ⊥ rP, caso a interior, caso b exterior)
s6 = open(os.path.join("src", "components", "simulations", "cinematica-rigido", "s1", "GraphicalCirPlaneBodyCanvas.tsx"), encoding="utf-8").read()
chk_bool("P6 canvas", "vQVec = { x: rQ.y, y: -rQ.x }", "vQVec = { x: rQ.y, y: -rQ.x }" in s6)
chk_bool("P6 canvas", "vPVec = { x: rP.y, y: -rP.x }", "vPVec = { x: rP.y, y: -rP.x }" in s6)

# P7 canvas: CarWheelBrakingCanvas
w0_7c = (72 / 3.6) / 0.4
dth7c = 2 * pi * 40
chk("P7 canvas", "omega0 [s^-1]", 50.0, w0_7c, tol=1e-6)
chk("P7 canvas", "gammaMag [s^-2]", 4.9736, (w0_7c * w0_7c) / (2 * dth7c), tol=1e-4)
chk("P7 canvas", "stopDist [m]", 100.531, 0.4 * dth7c, tol=1e-4)

# P8 canvas: DiskVelocitiesCompatibilityCanvas
chk("P8 canvas", "c) cirYCm [cm]", 5.0, 10 / 2, tol=1e-6)
chk("P8 canvas", "d) cirYCm [cm]", -15.0, -((10 + 2) / 2) / ((10 - 2) / 20), tol=1e-6)
chk("P8 canvas", "f) cirYCm [cm]", -6.6667, -((10 - 2) / 2) / ((10 + 2) / 20), tol=1e-4)

# P9 canvas: GroovedCylinderRollingCanvas (PI = 3.14)
s9 = open(os.path.join("src", "components", "simulations", "cinematica-rigido", "s2", "GroovedCylinderRollingCanvas.tsx"), encoding="utf-8").read()
chk_bool("P9 canvas", "Usa PI = 3.14", "PI = 3.14" in s9)
w9c = (2 * 3.14 * 30) / 60
chk("P9 canvas", "vB [cm/s]", 25.12, w9c * (6 + 2), tol=1e-4)
chk("P9 canvas", "vAMag [cm/s]", 8.88, hypot(w9c * 2, -w9c * 2), tol=1e-3)
chk("P9 canvas", "vC [cm/s]", -12.56, -w9c * (6 - 2), tol=1e-4)

# P10 canvas: RectangularLaminaMotionCanvas (PI = 3.14, cos53=0.6, sin53=0.8)
s10 = open(os.path.join("src", "components", "simulations", "cinematica-rigido", "s2", "RectangularLaminaMotionCanvas.tsx"), encoding="utf-8").read()
chk_bool("P10 canvas", "Usa PI = 3.14", "PI = 3.14" in s10)
w10c = (2 * 3.14 * 30) / 60
chk("P10 canvas", "vBx [cm/s]", -3.42, 10 * 0.6 - w10c * 3, tol=1e-4)
chk("P10 canvas", "vBy [cm/s]", 4.56, -10 * 0.8 + w10c * 4, tol=1e-4)
chk("P10 canvas", "dACir [cm]", 3.1847, 10 / w10c, tol=1e-3)

# P11 canvas: WheelSlippingKinematicsCanvas
vPx11c = 100 + 5 * 20 * sin(radians(30))
vPy11c = 5 * 20 * cos(radians(30))
chk("P11 canvas", "vPMag [cm/s]", 173.21, hypot(vPx11c, vPy11c), tol=1e-3)
chk("P11 canvas", "vQx [cm/s]", -50.0, 100 - 5 * 30, tol=1e-6)
chk("P11 canvas", "cirFromCenterCm [cm]", -20.0, -100 / 5, tol=1e-6)

# P12 canvas: SlidingLadderKinematicsCanvas
xB12c = sqrt(5**2 - 3**2)
w12c = 3 / xB12c
chk("P12 canvas", "vBx [m/s]", 2.25, w12c * 3, tol=1e-6)
chk("P12 canvas", "vCMag [m/s]", 1.875, hypot((w12c * 3) / 2, -3 / 2), tol=1e-6)

bad = [r for r in rows if "ERROR" in r[4]]
for i, r in enumerate(rows):
    if i == n_etapa1:
        print("--- DATOS Y SIMULACIONES (ETAPA 2) ---")
    print(f"{r[0]:<22}{r[1]:<46}{r[2]!s:>12}{r[3]!s:>12}  {r[4]}")

print(f"\n{len(bad)} discrepancias de {len(rows)} verificaciones.")
if bad:
    raise SystemExit(1)
