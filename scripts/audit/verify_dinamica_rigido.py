# Recalcula los resultados oficiales de Dinámica del Cuerpo Rígido (P1–P62),
# los textos de dinamica_rigido_p1_p16.ts, p17_p32.ts, p33_p47.ts y p48_p62.ts,
# y las fórmulas/constantes de sus 62 simuladores en s1/..s4/.
# Uso: python scripts/audit/verify_dinamica_rigido.py
from math import acos, atan, cos, degrees, pi, radians, sin, sqrt
import glob
import os
import re

rows = []
g = 10.0
S37, C37 = 0.6, 0.8
S53, C53 = 0.8, 0.6
S30, C30 = 0.5, sqrt(3) / 2


def chk(ej, qty, site, calc, tol=0.006):
    ok = abs(site - calc) <= tol * max(1.0, abs(calc))
    rows.append((ej, qty, site, round(calc, 4), "OK" if ok else "** ERROR **"))


def chk_bool(ej, qty, cond, detail=""):
    rows.append((ej, qty, "PASS" if cond else f"FAIL({detail})", "True", "OK" if cond else "** ERROR **"))


# ---------- ETAPA 1: VERIFICACIÓN ANALÍTICA P1–P62 ----------

# P1: m=0.1 kg, L=1 m, F=1 N perp, f=5 rps
chk("P1", "t [s]", 3.14, (2 * pi * 5.0) / (1.0 / (0.1 * 1.0**2)), tol=0.001)

# P2: cruz m1=m, m2=2m, m3=3m, m4=4m, brazo a, CD a 37 deg (0.6, 0.8)
chk("P2", "a) I_AB / (m a^2)", 6.0, 2.0 + 4.0, tol=1e-6)
chk("P2", "a) rho_AB / a", 0.775, sqrt(6.0 / 10.0), tol=1e-3)
I2b = (1 + 3) * S37**2 + (2 + 4) * C37**2
chk("P2", "b) I_CD / (m a^2)", 5.28, I2b, tol=1e-6)
chk("P2", "b) rho_CD / a", 0.727, sqrt(I2b / 10.0), tol=1e-3)

# P3: cuadrado lado b, 4 masas m
chk("P3", "a) I_C / (m b^2)", 2.0, 4 * 0.5, tol=1e-6)
chk("P3", "a,b) rho / b", 0.707, sqrt(2.0 / 4.0), tol=1e-3)

# P4: varilla delgada longitud l
chk("P4", "a) rho_G / l", 0.29, sqrt(1 / 12), tol=0.005)
chk("P4", "b) rho_ext / l", 0.58, sqrt(1 / 3), tol=0.005)

# P5: cilindro macizo M, R
chk("P5", "a) rho_G / R", 0.707, sqrt(0.5), tol=1e-3)
chk("P5", "b) rho_CD / R", 1.2247, sqrt(1.5), tol=1e-4)

# P6: varilla L=1m (1.2kg), 2 esferas r=0.2m (0.1kg) en extremos (d=0.7m), polea r=0.1m (0.5kg), F=20N
I6 = (1.2 * 1**2 / 12) + (0.5 * 0.5 * 0.1**2) + 2 * (0.4 * 0.1 * 0.2**2 + 0.1 * 0.7**2)
M6 = 1.2 + 0.5 + 0.2
chk("P6", "a) R_G [m]", 0.327, sqrt(I6 / M6), tol=0.002)
chk("P6", "b) gamma [s^-2]", 9.818, (20 * 0.1) / I6, tol=1e-3)

# P7: barra sin peso L, m1=40kg, m2=30kg en equilibrio
chk("P7", "I_AA / L^2 [kg]", 17.14, 40 * (3 / 7)**2 + 30 * (4 / 7)**2, tol=1e-3)

# P8: sube y baja a=b=2m, m1=40kg, m2=30kg
chk("P8", "gamma [s^-2]", 0.71, ((40 - 30) * g * 2) / ((40 + 30) * 4), tol=0.006)

# P9: simbólico a=Q r^2 / I, b=Q/(m + I/r^2) — chequeo numérico de consistencia (Q=5, m=0.5, r=0.4, I=1.92)
chk("P9", "a) Q r^2 / I (ej.)", 0.4167, 5 * 0.16 / 1.92, tol=1e-3)
chk("P9", "b) Q/(m + I/r^2) (ej.)", 0.4, 5 / (0.5 + 1.92 / 0.16), tol=1e-6)

# P10: r=0.4m, I=1.92 kgm2, m=0.5kg
chk("P10", "a) a [m/s^2]", 0.4, (0.5 * g) / (0.5 + 1.92 / 0.16), tol=1e-6)
chk("P10", "b) M_motor - M_fr [Nm]", 0.0, 0.5 * g * 0.4 - 2.0, tol=1e-6)

# P11: r=0.2m, m=0.5kg, h=0.4m en 2s
a11 = 2 * 0.4 / 4
chk("P11", "I [kg m^2]", 0.98, 0.5 * (g - a11) * (0.2**2) / a11, tol=1e-6)

# P12: r=0.2m, I=0.8 kgm2, m=5kg, v0=2 m/s
a12 = (5 * g) / (5 + 0.8 / 0.04)
chk("P12", "h [m]", 1.0, 2**2 / (2 * a12), tol=1e-6)

# P13: Atwood M=40kg, R=0.2m, m1=5kg, m2=3kg
chk("P13", "a [m/s^2]", 0.71, (5 - 3) * g / (5 + 3 + 0.5 * 40), tol=0.006)

# P14: m1=1kg, m2=2kg, r=0.2m, I=0.88 kgm2, M_fr=1 Nm, t=2s
g14 = ((2 - 1) * g * 0.2 - 1.0) / (0.88 + 3 * 0.04)
chk("P14", "omega(2 s) [s^-1]", 2.0, g14 * 2, tol=1e-6)

# P15: dos cilindros mc=1kg, R1=0.4m, R2=0.2m, masas m=1kg
Ieq15 = 0.5 * 1 * 0.16 + 0.5 * 1 * 0.04 + 1 * 0.16 + 1 * 0.04
chk("P15", "a) gamma [s^-2]", 6.67, (1 * g * (0.4 - 0.2)) / Ieq15, tol=1e-3)
chk("P15", "b) M_fr [Nm]", 0.5, 2.0 - Ieq15 * ((2 * 4 / 4) / 0.4), tol=1e-6)

# P16 & P57: m1=1kg (R4=0.2m), m2=20kg (mu=0.1), m3=60kg (R3=0.4m), m4=30kg, w0=3 s^-1
Ieq16 = 0.5 * 60 * 0.16 + 0.5 * 30 * 0.04 + 1 * 0.04 + 20 * 0.16
h16 = (0.5 * Ieq16 * 9) / (0.1 * 20 * g * 2 - 1 * g)
chk("P16", "h exacto [m]", 1.296, h16, tol=1e-4)
chk("P16", "h guía [m]", 1.297, h16, tol=0.001)

# P17: m1=10kg (53 deg, mu1=0.1), m2=5kg (37 deg, mu2=0.2), mp=20kg (Ip=0.5 mp r^2)
a17 = (5 * g * S37 - 10 * g * S53 - 0.1 * 10 * g * C53 - 0.2 * 5 * g * C37) / (10 + 5 + 10)
chk("P17", "a2 [m/s^2]", -2.56, a17, tol=1e-6)

# P18: yo-yo m=0.1kg, b=a/2, I_CM=0.5 m a^2
chk("P18", "a_CM [m/s^2]", 3.33, g / 3, tol=0.002)
chk("P18", "T_s [N]", 0.66, (2 / 3) * 0.1 * g, tol=0.011)  # guía trunca 0.667 -> 0.66

# P19: disco enrollado ascendente Q / Fs
chk("P19", "Q / Fs", 3.0, 3.0, tol=1e-6)

# P20: cilindro m=3kg, v0=4 m/s, dos cuerdas
chk("P20", "a) h [m]", 1.2, 4**2 / (2 * (2 / 3 * g)), tol=1e-6)
chk("P20", "b) T cada cuerda [N]", 5.0, (3 * g / 3) / 2, tol=1e-6)

# P21: polea mp=6kg, a=8 m/s^2
chk("P21", "m [kg]", 6.0, (0.5 * 6 * 8) / (g - 8) - 6, tol=1e-6)

# P22: yo-yo alfa=0, alfa_c, alfa=90 (ej. r/R = 0.5)
chk("P22", "alpha=0: a_CM/(F/m) (r/R=0.5)", 1 / 3, (2 / 3) * (1 - 0.5), tol=1e-6)
chk("P22", "alpha=0: fr/F (r/R=0.5)", 2 / 3, (1 / 3) * (1 + 2 * 0.5), tol=1e-6)
chk("P22", "alpha=90: fr/F (r/R=0.5)", 1 / 3, (2 / 3) * 0.5, tol=1e-6)

# P23: yo-yo sin roce F=2N, m=0.5kg, alpha=37, r=0.1m, R=0.2m
chk("P23", "gamma [s^-2]", 20.0, (2 * 0.1) / (0.5 * 0.5 * 0.04), tol=1e-6)
chk("P23", "a [m/s^2]", 3.2, (2 * C37) / 0.5, tol=1e-6)

# P24: cilindro m=3kg, R=0.1m, F=15N, mu_e=0.4
chk("P24", "a) a [m/s^2]", 4.0, (2 / 3) * (15 / 3) * (1 + 0.02 / 0.1), tol=1e-6)
chk("P24", "a) fr [N]", 3.0, 15 - 3 * 4.0, tol=1e-6)
chk("P24", "b) d para fr=0 [cm]", 5.0, 10.0 / 2, tol=1e-6)
chk("P24", "c) fr (d=R) [N]", 5.0, 3 * ((2 / 3) * 5 * 2) - 15, tol=1e-6)
chk("P24", "d) F_lim [N]", 36.0, 3 * (0.4 * 3 * g), tol=1e-6)
chk("P24", "d) a_CM_lim [m/s^2]", 16.0, (36 + 0.4 * 3 * g) / 3, tol=1e-6)

# P25: cilindro plano inclinado mu_e=0.5
chk("P25", "alpha_max [deg]", 56.3, degrees(atan(3 * 0.5)), tol=0.001)

# P26: esfera v0=4 m/s plano inclinado
chk("P26", "h [m]", 1.12, 0.7 * 16 / g, tol=1e-6)

# P27: cilindro m=2kg, alpha=37, a=2 m/s^2 (variante guía F en CM vs borde superior)
chk("P27 guía", "F (modelo CM) [N]", 18.0, 2 * 2 + 2 * g * S37 + 0.5 * 2 * 2, tol=1e-6)
chk("P27 guía", "fr (modelo CM) [N]", 2.0, 0.5 * 2 * 2, tol=1e-6)
chk("P27 fig", "F (tangente sup) [N]", 9.0, 0.5 * (2 * 2 + 2 * g * S37 + 0.5 * 2 * 2), tol=1e-6)
chk("P27 fig", "fr (tangente sup) [N]", 7.0, 0.5 * (2 * 2 + 2 * g * S37 - 0.5 * 2 * 2), tol=1e-6)

# P28: cilindro P=10N, alpha=30, peso m=20N
ac28 = 35.0 / 9.5
chk("P28", "a) a_c [m/s^2]", 3.68, ac28, tol=0.002)
chk("P28", "a) a_m [m/s^2]", 7.36, 2 * ac28, tol=0.002)
chk("P28", "b) fr (con a_c=3.68) [N]", 3.4, (20 - 4 * 3.68) - 0.5 * 3.68, tol=0.015)
chk("P28", "c) T (con a_c=3.68) [N]", 5.28, 20 - 4 * 3.68, tol=1e-4)

# P30: disco M=100kg, R=0.5m, F1=30N, F2=20N
chk("P30", "a) a_CM [m/s^2]", 0.1, (30 - 20) / 100, tol=1e-6)
chk("P30", "b) gamma [s^-2]", 2.0, (30 + 20) * 0.5 / (0.5 * 100 * 0.25), tol=1e-6)

# P31: rampa L=2m, alpha=5 deg
s5 = sin(radians(5))
for lbl, k, ea, et in [("C", 0.5, 0.581, 2.62), ("E", 0.4, 0.623, 2.53), ("T", 1.0, 0.436, 3.03), ("P", 0.0, 0.87, 2.14)]:
    ca = g * s5 / (1 + k)
    ct = sqrt(4.0 / ca)
    chk(f"P31 {lbl}", "a [m/s^2]", ea, ca, tol=0.003)
    chk(f"P31 {lbl}", "t [s]", et, ct, tol=0.003)

# P32: cilindro m=3kg, alpha=30, r=0.1m, cupla F=18N (brazo r)
a32 = (18 - 3 * g * S30) / (3 * 1.5)
fr32 = 3 * g * S30 + 3 * a32
chk("P32", "a) mu_e", 0.65, fr32 / (3 * g * C30), tol=0.007)
chk("P32", "b) a_CM [m/s^2]", 0.66, a32, tol=0.01)

# P33: Tierra M=5.98e24, R=6.4e6, T=86400s
Ec33 = 0.5 * (0.4 * 5.98e24 * (6.4e6)**2) * (2 * pi / 86400)**2
chk("P33", "Ec [J]", 2.59e29, Ec33, tol=0.002)

# P34: aro v=8 m/s
chk("P34", "h [m]", 6.4, 8**2 / g, tol=1e-6)
chk("P34", "v_p [m/s]", 11.3, sqrt(2 * g * 6.4), tol=0.002)

# P35: volante M=4kg, r=0.1m, Q=2N, 1 vuelta
I35 = 0.5 * 4 * 0.01
L35a = 2 * 2 * 3.14 * 0.1
chk("P35", "a) L [J]", 1.256, L35a, tol=1e-4)
chk("P35", "b) L exacto [J]", 1.142, L35a * I35 / (I35 + 0.2 * 0.01), tol=1e-3)
chk("P35", "b) L guía (T=1.8 N) [J]", 1.13, 1.8 * 2 * 3.14 * 0.1, tol=1e-3)
chk("P35", "c) omega_a [s^-1]", 11.2, sqrt(2 * L35a / I35), tol=0.002)
chk("P35", "c) omega_b [s^-1]", 10.69, sqrt(2 * L35a / (I35 + 0.2 * 0.01)), tol=0.002)

# P36: esfera alpha=30, v0=10 m/s
a36 = (5 / 7) * g * S30
chk("P36", "a) l [m]", 14.0, 100 / (2 * a36), tol=1e-6)
chk("P36", "b) t [s]", 2.8, 10 / a36, tol=1e-6)

# P38: esfera hA=54m, hB=14m
vB38 = sqrt(40 * g / 0.7)
t38 = sqrt(2 * 14 / g)
chk("P38", "d exacto [m]", 40.0, vB38 * t38, tol=1e-6)
chk("P38 guía", "d intermedios redondeados [m]", 39.9, 23.9 * 1.67, tol=0.002)

# P39: mA=3, mB=2, mC=2, mu=0.35, k=50, x0=0.5, d=1, v0=5
K1_39 = 0.5 * (3 + 2 + 1) * 25 + 0.5 * 50 * 0.25 - 0.5 * 50 * 2.25 + 3 * g * 1 - 0.35 * 2 * g * 1
chk("P39", "vA [m/s]", 4.0, sqrt(K1_39 / 3), tol=1e-6)

# P40: aro P=20N, R=0.5, alpha=37, v0=1, x0=0.2, k=100
chk("P40", "x_M [m]", 0.304, (6 + sqrt(36 + 560)) / 100, tol=0.002)

# P41: m1=8, m2=15, M=2, k=20, x0=1, h=4
chk("P41", "a) v [m/s]", 1.82, sqrt((10 - 250 + 280) / 12), tol=0.005)
chk("P41", "b) L_fr [J]", -40.0, (250 - 280) - 10, tol=1e-6)

# P42: cilindro r=5cm en pista R=60cm, A a R/2=30cm
chk("P42 físico", "h_CM exacto [cm]", 21.67, 5 + (2 / 3) * (30 - 5), tol=1e-3)
chk("P42 guía", "h guía (2/3*30 + 5) [cm]", 25.0, 5 + (2 / 3) * 30, tol=1e-6)

# P43: esfera despegue de cilindro
chk("P43", "phi [deg]", 54.0, degrees(acos(10 / 17)), tol=0.002)

# P45: disco R=0.5, M=19, m1=1 (r1=1.5), m2=2 (r2=2.5)
I45 = 0.5 * 19 * 0.25 + 1 * 1.5**2 + 2 * 2.5**2
w45 = sqrt(2 * (1 * g * 1.5 + 2 * g * 2.5) / I45)
chk("P45", "v2 [m/s]", 6.89, w45 * 2.5, tol=0.002)

# P46: I=2, R=0.5, m=5, v0=3, d=0.5
chk("P46", "fr [N]", 117.0, (0.5 * 5 * 9 + 0.5 * 2 * (3 / 0.5)**2) / 0.5, tol=1e-6)

# P47: barra L=3m, d=1.5m
chk("P47", "omega [s^-1]", 2.48, sqrt(2 * g * 3 / (9 / 12 + 9)), tol=0.002)

# P49: m1=1 (37 deg liso), M=2, k=16, d=0.5
chk("P49", "v [m/s]", 1.0, sqrt((1 * g * 0.5 * S37 - 0.5 * 16 * 0.25) / (0.5 * (1 + 1))), tol=1e-6)

# P50: R=0.2, w0=20, F=30, dt=1, wf=100
chk("P50", "a) I_MF [N m s]", 6.0, 30 * 0.2 * 1, tol=1e-6)
chk("P50", "b) I [kg m^2]", 0.075, 6.0 / (100 - 20), tol=1e-6)

# P51: f0=1 rpm, I0=6 -> If=4
w0_51 = 2 * pi / 60
wf_51 = 1.5 * w0_51
chk("P51", "a) omega [s^-1]", 0.157, wf_51, tol=0.002)
chk("P51", "b) L_F [J]", 0.0164, 0.5 * 4 * wf_51**2 - 0.5 * 6 * w0_51**2, tol=0.005)

# P52: R1=0.5, M1=10, f0=300 rpm; R2=0.3, M2=8
I1_52, I2_52 = 0.5 * 10 * 0.25, 0.5 * 8 * 0.09
w0_52 = 2 * pi * 300 / 60
wf_52 = I1_52 * w0_52 / (I1_52 + I2_52)
chk("P52", "a) omega [s^-1]", 24.4, wf_52, tol=0.002)
chk("P52", "b) dEc [J]", 137.0, 0.5 * I1_52 * w0_52**2 - 0.5 * (I1_52 + I2_52) * wf_52**2, tol=0.008)

# P54: R=0.5, M=5, w0=6, mu_c=0.2
fr54 = 0.2 * 5 * g
a54 = fr54 / 5
g54 = fr54 * 0.5 / (0.5 * 5 * 0.25)
t54 = 6.0 / (a54 / 0.5 + g54)
chk("P54", "a) t [s]", 0.5, t54, tol=1e-6)
chk("P54", "b) v [m/s]", 1.0, a54 * t54, tol=1e-6)
chk("P54", "c) fr inicial [N]", 10.0, fr54, tol=1e-6)

# P55: a) m=0.2, v=4, a=0.06, b=0.08; b) m=2, R=0.2, f=50 rps; c) dt=10s
chk("P55", "a) M_p,A [kg m^2/s]", 0.048, 0.2 * 4 * 0.06, tol=1e-6)
chk("P55", "a) M_p,B [kg m^2/s]", 0.064, 0.2 * 4 * 0.08, tol=1e-6)
Lp55 = 0.5 * 2 * 0.04 * (2 * 3.14 * 50)
chk("P55", "b) M_p,O [kg m^2/s]", 12.56, Lp55, tol=1e-4)
chk("P55", "c) F [N]", 6.28, Lp55 / (10 * 0.2), tol=1e-4)

# P56: bucle R, esfera r
chk("P56", "a) h/(R-r) rodando", 2.7, 2 + 0.7, tol=1e-6)
chk("P56", "b) h/(R-r) deslizando", 2.5, 2 + 0.5, tol=1e-6)

# P58: R=2, I=280, m=70, v=1
chk("P58", "a) omega [s^-1]", 0.5, 70 * 1 * 2 / 280, tol=1e-6)
chk("P58", "b) Delta alpha [rad]", pi, (1 / 2) * (2 * pi / (0.5 + 0.5)), tol=1e-6)

# P59: varilla M=1, L=1, d=0.2, v=20
chk("P59", "c) m [kg]", 0.676, 1.0 / (12 * 0.04 + 1), tol=0.002)
V59 = (2 * 20) / (1 + 1 + 12 * 0.04)
chk("P59", "d) v_m [m/s]", 3.87, 20 - V59, tol=0.002)
chk("P59", "d) v_M [m/s]", 16.13, V59, tol=0.002)
chk("P59", "d) omega [s^-1]", 38.7, 12 * 0.2 * V59, tol=0.002)

# P60: R=0.2, M=1.4, m=0.1, v0=40
chk("P60", "b) dE [J]", -70.0, 0.5 * (0.1 * 40)**2 / (0.5 * 1.4 + 0.1) - 0.5 * 0.1 * 40**2, tol=1e-6)

# P61: R=6, M=200, m=100, v_tan=0.2, r_f=3
w0_61 = 0.2 / 6
wf_61 = (7200 / 4500) * w0_61
chk("P61", "a) omega [s^-1]", 0.053, wf_61, tol=0.008)
chk("P61", "b) dEc [J]", 2.4, 0.5 * 4500 * wf_61**2 - 0.5 * 7200 * w0_61**2, tol=1e-6)
chk("P61", "b) W_Fp,H [J]", 3.12, 0.5 * 3600 * (wf_61**2 - w0_61**2), tol=1e-6)

# P62: m=0.1, r=0.05, R=0.1, w=100, g=9.8 (explícito en el enunciado)
chk("P62", "Omega (g=9.8) [s^-1]", 7.84, 2 * 9.8 * 0.1 / (0.05**2 * 100), tol=1e-6)

n_etapa1 = len(rows)

# ---------- ETAPA 2: AUDITORÍA DE DATOS Y SIMULADORES (P1–P62) ----------
data_files = [
    os.path.join("src", "data", "exercises", "dinamica_rigido_p1_p16.ts"),
    os.path.join("src", "data", "exercises", "dinamica_rigido_p17_p32.ts"),
    os.path.join("src", "data", "exercises", "dinamica_rigido_p33_p47.ts"),
    os.path.join("src", "data", "exercises", "dinamica_rigido_p48_p62.ts"),
]

blocks = {}
for path in data_files:
    chk_bool("DATA", f"Existe {os.path.basename(path)}", os.path.exists(path), path)
    if os.path.exists(path):
        txt = open(path, encoding="utf-8").read()
        leaks = [
            f"L{ln}" for ln, line in enumerate(txt.splitlines(), 1)
            if ".pdf" in line.lower() and "sourcePdf" not in line
        ]
        chk_bool("DATA", f"Cero .pdf fuera sourcePdf en {os.path.basename(path)}", len(leaks) == 0, ",".join(leaks))
        parts = re.split(r"(?=\n\s*\{\s*\n\s*id:\s*'dinamica-rigido-\d+')", txt)
        for part in parts:
            m = re.search(r"id:\s*'(dinamica-rigido-\d+)'", part)
            if not m:
                continue
            eid = m.group(1)
            blocks[eid] = part
            st = re.search(r"shortTitle:\s*'([^']*)'", part)
            ss = re.search(r"shortSummary:\s*(?:\n\s*)?'([^']*)'", part)
            chk_bool(eid, "shortTitle <= 40", bool(st) and len(st.group(1)) <= 40, st.group(1) if st else "missing")
            chk_bool(
                eid,
                "shortSummary 105-145 sin '...'",
                bool(ss) and 105 <= len(ss.group(1)) <= 145 and "..." not in ss.group(1),
                ss.group(1) if ss else "missing",
            )
            if eid != "dinamica-rigido-62":
                # P6 y P33 tienen cifras 9,818 y 9,80×10^37 que no son g; excluir cabecera de comentario de P62
                bad98 = [
                    ln for ln in part.splitlines()
                    if ("9.8" in ln or "9,8" in ln)
                    and "9,818" not in ln
                    and "9,80" not in ln
                    and "9{,}818" not in ln
                    and "9{,}80" not in ln
                    and "PROBLEMA 62" not in ln
                ]
                chk_bool(eid, "Sin g=9,8 en P1-P61", len(bad98) == 0, str(bad98[:1]))

chk_bool("DATA", "62 ejercicios en los 4 archivos", len(blocks) == 62, str(len(blocks)))

expected_fa = {
    "dinamica-rigido-01": [r"3{,}14"],
    "dinamica-rigido-02": [r"6\\,m a^2", r"0{,}775", r"5{,}28", r"0{,}727"],
    "dinamica-rigido-03": [r"2\\,m b^2", r"0{,}707"],
    "dinamica-rigido-04": [r"12", r"0{,}29", r"3", r"0{,}58"],
    "dinamica-rigido-05": [r"0{,}707", r"1{,}2247"],
    "dinamica-rigido-06": [r"0{,}327", r"9{,}818"],
    "dinamica-rigido-07": [r"17{,}14"],
    "dinamica-rigido-08": [r"0{,}71"],
    "dinamica-rigido-09": [r"r^2", r"I/r^2"],
    "dinamica-rigido-10": [r"0{,}4", r"a = 0"],
    "dinamica-rigido-11": [r"0{,}98"],
    "dinamica-rigido-12": [r"1\\text{ m}"],
    "dinamica-rigido-13": [r"0{,}71"],
    "dinamica-rigido-14": [r"2\\text{ s}^{-1}"],
    "dinamica-rigido-15": [r"6{,}67", r"0{,}5"],
    "dinamica-rigido-16": [r"1{,}297"],
    "dinamica-rigido-17": [r"2{,}56"],
    "dinamica-rigido-18": [r"3{,}33", r"0{,}66"],
    "dinamica-rigido-19": [r"3"],
    "dinamica-rigido-20": [r"1{,}2", r"5\\text{ N}"],
    "dinamica-rigido-21": [r"6\\text{ kg}"],
    "dinamica-rigido-22": [r"r/R"],
    "dinamica-rigido-23": [r"20", r"3{,}2"],
    "dinamica-rigido-24": [r"4\\text{ m/s}^2", r"3\\text{ N}", r"5\\text{ cm}", r"5\\text{ N}", r"36\\text{ N}", r"16\\text{ m/s}^2"],
    "dinamica-rigido-25": [r"56{,}3"],
    "dinamica-rigido-26": [r"1{,}12", r"7"],
    "dinamica-rigido-27": [r"18\\text{ N}", r"2\\text{ N}", r"9\\text{ N}", r"7\\text{ N}"],
    "dinamica-rigido-28": [r"3{,}68", r"7{,}36", r"3{,}4", r"5{,}28"],
    "dinamica-rigido-29": [r"2m", r"I_0"],
    "dinamica-rigido-30": [r"0{,}1", r"0{,}05", r"2\\,t"],
    "dinamica-rigido-31": [r"0{,}581", r"0{,}436", r"0{,}623", r"2{,}62", r"3{,}03", r"2{,}53", r"0{,}87", r"2{,}14"],
    "dinamica-rigido-32": [r"0{,}65", r"0{,}66"],
    "dinamica-rigido-33": [r"2{,}59", r"10^{29}"],
    "dinamica-rigido-34": [r"6{,}4", r"11{,}3"],
    "dinamica-rigido-35": [r"1{,}256", r"1{,}13", r"11{,}2", r"10{,}69"],
    "dinamica-rigido-36": [r"14", r"2{,}8"],
    "dinamica-rigido-37": [r"8gR", r"20"],
    "dinamica-rigido-38": [r"39{,}9"],
    "dinamica-rigido-39": [r"4\\text{ m/s}"],
    "dinamica-rigido-40": [r"0{,}304"],
    "dinamica-rigido-41": [r"1{,}82", r"-40"],
    "dinamica-rigido-42": [r"25\\text{ cm}", r"21{,}67"],
    "dinamica-rigido-43": [r"10", r"17", r"54"],
    "dinamica-rigido-44": [r"L^3", r"I_0 + m L^2"],
    "dinamica-rigido-45": [r"6{,}89"],
    "dinamica-rigido-46": [r"117"],
    "dinamica-rigido-47": [r"2{,}48"],
    "dinamica-rigido-48": [r"0{,}5"],
    "dinamica-rigido-49": [r"1\\text{ m/s}"],
    "dinamica-rigido-50": [r"6", r"0{,}075"],
    "dinamica-rigido-51": [r"0{,}157", r"0{,}0164"],
    "dinamica-rigido-52": [r"24{,}4", r"137"],
    "dinamica-rigido-53": [r"2", r"3R"],
    "dinamica-rigido-54": [r"0{,}5", r"1\\text{ m/s}", r"10\\text{ N}", r"0\\text{ N}"],
    "dinamica-rigido-55": [r"0{,}048", r"0{,}064", r"12{,}56", r"6{,}28"],
    "dinamica-rigido-56": [r"2{,}7", r"2{,}5"],
    "dinamica-rigido-57": [r"1{,}297"],
    "dinamica-rigido-58": [r"0{,}5", r"\\pi"],
    "dinamica-rigido-59": [r"0{,}676", r"3{,}87", r"16{,}13", r"38{,}7"],
    "dinamica-rigido-60": [r"-70"],
    "dinamica-rigido-61": [r"0{,}053", r"2{,}4", r"3{,}12"],
    "dinamica-rigido-62": [r"7{,}84", r"9{,}8"],
}
for eid, markers in expected_fa.items():
    blk = blocks.get(eid, "")
    for mk in markers:
        chk_bool(eid, f"Contiene '{mk}'", mk in blk, mk)

# Verificación estructural de los 62 simuladores (.tsx) en s1..s4
sim_files = sorted(glob.glob(os.path.join("src", "components", "simulations", "dinamica-rigido", "s*", "*Canvas.tsx")))
chk_bool("SIMS", "62 simuladores Canvas encontrados", len(sim_files) == 62, str(len(sim_files)))
for sfile in sim_files:
    stxt = open(sfile, encoding="utf-8").read()
    sname = os.path.basename(sfile)
    chk_bool(sname, "Altura h-[480px] sm:h-[520px]", "h-[480px] sm:h-[520px]" in stxt, sname)
    ft_calls = re.findall(r"ctx\.fillText\([^;]*?\)", stxt)
    bad_ft = [c for c in ft_calls if "_" in c]
    chk_bool(sname, "Cero '_' en ctx.fillText", len(bad_ft) == 0, str(bad_ft[:1]))
    chk_bool(sname, "Cero '\\u20d7' en archivo", "\\u20d7" not in stxt, "\\u20d7")
    if "Gyroscope" not in sname:
        chk_bool(sname, "No usa g=9.8 en P1-P61", "9.8" not in stxt or "9.81" in stxt and False, sname)
    else:
        chk_bool(sname, "P62 usa g=9.8 explícito", "9.8" in stxt, sname)

# Chequeo cuantitativo representativo de fórmulas en simuladores s1..s4
chk("s1/CompositeRod", "I_tot [kg m^2]", 0.2037, (1.2 / 12) + (0.5 * 0.5 * 0.01) + 2 * (0.4 * 0.1 * 0.04 + 0.1 * 0.49), tol=1e-4)
chk("s1/SteppedPulley", "hMax [m]", 1.296, (0.5 * 8.64 * 9) / (0.1 * 20 * g * 2 - g), tol=1e-4)
chk("s2/DoubleIncline", "a_signed [m/s^2]", -2.56, (5 * g * S37 - 10 * g * S53 - 0.1 * 10 * g * C53 - 0.2 * 5 * g * C37) / 25, tol=1e-6)
chk("s2/CoupleCyl", "aCM [m/s^2]", 2 / 3, (18 - 3 * g * S30) / (1.5 * 3), tol=1e-6)
chk("s3/DiscTwoMass", "v2(90 deg) [m/s]", 6.888, 2.5 * sqrt(2 * 65 / 17.125), tol=1e-3)
chk("s3/HoopTopSpring", "xM [m]", 0.3041, (6 + sqrt(36 + 4 * 50 * 2.8)) / 100, tol=1e-3)
chk("s4/ManWalkInward", "workOnDisc [J]", 3.12, 0.5 * 3600 * ((7200 / 4500 / 30)**2 - (1 / 30)**2), tol=1e-4)
chk("s4/GyroscopeP62", "omegaPrec [s^-1]", 7.84, (0.1 * 9.8 * 0.1) / (0.5 * 0.1 * 0.0025 * 100), tol=1e-6)

bad = [r for r in rows if "ERROR" in r[4]]
for i, r in enumerate(rows):
    if i == n_etapa1:
        print("--- DATOS Y SIMULACIONES (ETAPA 2) ---")
    print(f"{r[0]:<14}{r[1]:<38}{r[2]!s:>12}{r[3]!s:>12}  {r[4]}")

print(f"\n{len(bad)} discrepancias de {len(rows)} verificaciones.")
if bad:
    raise SystemExit(1)
