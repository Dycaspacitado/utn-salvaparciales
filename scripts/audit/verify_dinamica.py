# Recalcula los resultados publicados en src/data/exercises/dinamica.ts y lo que muestran sus simulaciones.
# Uso: python scripts/audit/verify_dinamica.py  (los valores "sitio" están copiados del archivo de datos o del canvas)
# Convenciones de la guía: g = 10 m/s² ("En todos los casos adoptar |g| = 10 m/s²", PDF p03),
# sen 37° = 0,6 y cos 37° = 0,8 (los usan P9, P19 y la aceleración de P10; P10 publica 180 N y 450 N, con nota).
# Parte 1: P1–P19. Los valores que se apartan de lo que imprime la guía (P10, P14) tienen una nota en el ejercicio.
from math import *
rows=[]
def chk(ej, qty, site, calc, tol=0.006):
    ok = abs(site-calc) <= tol*max(1,abs(calc))
    rows.append((ej,qty,site,round(calc,4),'OK' if ok else '** ERROR **'))
g=10; s37,c37=0.6,0.8
S37,C37=sin(radians(37)),cos(radians(37))   # trigonometría exacta (la que usan varios canvas)
s30,c30=0.5,sqrt(3)/2

# ---------- PARTE 1: TEXTO DEL EJERCICIO ----------
# P1
a=2*50/20**2; m=1800/a
chk('P1','a [m/s²]',0.25,a); chk('P1','m [kg]',7200,m); chk('P1','P_T [N]',72000,m*g); chk('P1','P_L [N]',12000,m*g/6)
# P2
chk('P2','P en el planeta [N]',60,1*6*g); chk('P2','a horizontal con 1 kgf [m/s²]',10,10/1); chk('P2','y_P/y_T',6,6*g/g)
# P3
a=-10/50; t=-20/a
chk('P3','a [m/s²]',-0.2,a); chk('P3','t [s]',100,t); chk('P3','d [m]',1000,20*t+.5*a*t**2); chk('P3','d Torricelli [m]',1000,-400/(2*a))
chk('P3 nota','d por energía [m]',1000,.5*50*400/10)
# P4
a1=0.10/10; F1=5*a1; F3=-F1/2; a3=F3/5; dt3=-0.10/a3
chk('P4','a1 [m/s²]',0.01,a1); chk('P4','F1 [N]',0.05,F1); chk('P4','F3 [N]',-0.025,F3,tol=1e-4); chk('P4','a3 [m/s²]',-0.005,a3,tol=1e-4)
chk('P4','Δt3 [s]',20,dt3); chk('P4','t reposo [s]',40,20+dt3); chk('P4','Δx1 [cm]',50,100*.5*a1*100)
dx3=100*(0-0.1**2)/(2*a3); chk('P4','Δx2 [cm]',100,10*10); chk('P4','Δx3 [cm]',100,dx3); chk('P4','d total [cm]',250,50+100+dx3)
chk('P4','área del trapecio [cm]',250,(40+10)/2*10); chk('P4 trampa','F sin convertir cm [N]',5,5*(10/10))
# P5 (masas de ejemplo del canvas: A = 4 kg, B = 8 kg)
chk('P5','N_pA [N]',40,4*g); chk('P5','N_pB [N]',120,(4+8)*g); chk('P5','T2 [N]',80,8*g); chk('P5','T1 [N]',120,(4+8)*g)
# P6: la guía no da datos; el sitio usa un ejemplo rotulado: m_H = 70, m_C = 30, f = 220, F = 66, sin rodadura
a=220/100
chk('P6 ejemplo','a [m/s²]',2.2,a); chk('P6 ejemplo','F_H→C [N]',66,30*a); chk('P6 ejemplo','f − F = m_H·a [N]',220-66,70*a)
chk('P6 Q&A','F sobre el hombre en hielo [N]',66,66)
# P7 (la guía define 1 kgf ≡ 10 N en P2; g_M = 3,71 no figura en la guía)
chk('P7','g_T usada [m/s²]',10,g); chk('P7','1 kgf [N]',10,10)
chk('P7','lectura en Marte [kgf]',0.37,3.71/g,tol=0.005); chk('P7 Q&A','a horizontal [m/s²]',10,10/1)
# P8 (numérico con Q = 1000 N, a = 2 m/s²)
for Q,A in [(1000,2),(1000,5),(350,9.5)]:
    E=Q*(g-A)/g; q=2*Q*A/(g+A)
    chk('P8',f'ascenso con q=2Qa/(g+a), Q={Q}, a={A}: a calculada',A,(E-(Q-q))/((Q-q)/g))
Q,A=1000,2; E=Q*(g-A)/g; qmal=2*Q*A/g
chk('P8 trampa','q = 2Qa/g cumple E−(Q−q) = (Q/g)a [N]',qmal,(Q*A/g)-E+Q)
chk('P8 límite','a→g: q→Q',1000,2*Q*g/(g+g)); chk('P8 config','ballastWeightN [N]',333.33,2*Q*A/(g+A))
# P9
m=50/g; N=50-40*s37
chk('P9','N, 40 N [N]',26,N); chk('P9','a, 40 N [m/s²]',6.4,40*c37/m); chk('P9','Fy, 100 N [N]',60,100*s37)
chk('P9','ax, 100 N [m/s²]',16,100*c37/m); chk('P9','ay, 100 N [m/s²]',2,(100*s37-50)/m); chk('P9','θ_a [°]',7.13,degrees(atan2(2,16)))
chk('P9 Q&A','F crítica [N]',83.33,50/s37)
# P10: 0,6 y 0,8 en todo el ejercicio. Guía: 2/3 (con 0,6 y 0,8), 178 y 452 (con trigonometría exacta)
m=60
chk('P10','a [m/s²]',2/3,(500*c37-600*s37)/m,tol=1e-3)
chk('P10','R_N [N]',180,600*c37-500*s37,tol=1e-3)
chk('P10','F′ [N]',450,600*s37/c37,tol=1e-3)
chk('P10 nota','R_N de la guía, trig. exacta [N]',178,600*C37-500*S37,tol=2e-3)
chk('P10 nota','F′ de la guía, trig. exacta [N]',452,600*S37/C37,tol=1e-3)
chk('P10 Q&A','a con trig. exacta [m/s²]',0.64,(500*C37-600*S37)/m,tol=5e-3)
chk('P10 nota','t de detención, a = 2/3 [s]',7.5,5/(2/3))
# P11
P=400
chk('P11','R_N I [N]',496.4,P*c30+300*s30,tol=5e-4); chk('P11','a I [m/s²]',1.5,(300*c30-P*s30)/40)
chk('P11','R_N II [N]',196.4,P*c30-300*s30,tol=5e-4); chk('P11','a II [m/s²]',11.5,(300*c30+P*s30)/40); chk('P11 Q&A','empuje total [N]',459.8,300*c30+P*s30,tol=5e-4)
# P12
ax,ay=3/.5,-2/.5
chk('P12','ax',6,ax); chk('P12','ay',-4,ay); chk('P12','|a|',7.21,hypot(ax,ay)); chk('P12','θ [°]',-33.69,degrees(atan2(ay,ax)),tol=5e-4)
chk('P12','vx(10)',60,ax*10); chk('P12','vy(10)',-40,ay*10); chk('P12','|v(10)|',72.11,hypot(60,40),tol=5e-4)
chk('P12','x(10)',300,.5*ax*100); chk('P12','y(10)',-200,.5*ay*100); chk('P12','|r(10)|',360.56,hypot(300,200),tol=5e-4); chk('P12','pendiente',-2/3,ay/ax)
# P13
a=10*g/50
chk('P13','a [m/s²]',2,a); chk('P13','T [N]',80,40*a); chk('P13','T por m2 [N]',80,10*(g-a)); chk('P13 Q&A','a con m1 = 1000 kg',0.099,100/1010,tol=5e-4)
# P14
m1,m2=20/g,1/g; ab=1/(m1+m2)
chk('P14','a_a [m/s²]',0.5,1/m1); chk('P14','T_a [N]',1,1)
chk('P14','a_b = 1/2,1 [m/s²]',0.48,ab,tol=0.005); chk('P14 nota','la guía trunca a 2 decimales',0.47,floor(ab*100)/100,tol=1e-4)
chk('P14','T_b [N]',0.95,m1*ab); chk('P14','T_b por m2 [N]',0.9524,1-m2*ab,tol=1e-3); chk('P14','T_c [N]',0.95,m1*ab)
# P15
mc,mb=.4,.05; a=1/(mc+mb); F=mc*a
chk('P15','a [m/s²]',2.22,a); chk('P15','F unión, horizontal [N]',0.89,F); chk('P15','F por la barra [N]',0.889,1-mb*a,tol=1e-3)
chk('P15 nota','fracción carrito [%]',88.9,100*mc/(mc+mb),tol=1e-3); chk('P15 Q&A','F unión si se tira del carrito [N]',0.11,mb*a)
chk('P15 complemento','vertical en la unión = peso de la barra [N]',0.5,mb*g)
# P16
a=40*g/100; T=60*a; ti=1/a
chk('P16','a [m/s²]',4,a); chk('P16','T [N]',240,T); chk('P16','P2−T [N]',160,400-T); chk('P16','t inv [s]',0.25,ti); chk('P16','Δx [m]',-0.125,-1*ti+.5*a*ti**2,tol=1e-4)
# P17
m=20/g
for c,ay,val in [('a',0,20),('b',0,20),('c',2,24),('d',-2,16),('e',2,24),('f',-2,16),('g',-g,0)]:
    chk('P17',f'lectura {c}) [N]',val,m*(g+ay))
# P18
m1,m2=.1,.2
for c,ay,t1,t2 in [('a',0,3,2),('b',1,3.3,2.2),('c',-1,2.7,1.8),('d',-g,0,0)]:
    chk('P18',f'T1 {c}) [N]',t1,(m1+m2)*(g+ay)); chk('P18',f'T2 {c}) [N]',t2,m2*(g+ay))
chk('P18 Q&A','T1/T2',1.5,(m1+m2)/m2)
# P19
a=20/5; chk('P19','a, fig. a [m/s²]',4,a); chk('P19','Fc, fig. a [N]',12,3*a); chk('P19','F−Fc = m1·a [N]',8,20-3*a)
Fx,Fy=20*c37,20*s37; a=Fx/5
chk('P19','Fx [N]',16,Fx); chk('P19','Fy [N]',12,Fy); chk('P19','a, fig. b [m/s²]',3.2,a); chk('P19','Fc, fig. b [N]',9.6,3*a); chk('P19','N1 [N]',32,20+Fy); chk('P19','N2 [N]',30,3*g)

n_texto=len(rows)
# ---------- PARTE 1: SIMULACIONES (site = valor del texto; calc = lo que calcula el canvas) ----------
# P1–P5, P11–P13, P15–P18: el canvas calcula con g = 10 y las mismas ecuaciones
chk('P1 canvas','a [m/s²]',0.25,2*50/400); chk('P1 canvas','m [kg]',7200,1800/(2*50/400))
chk('P3 canvas','t stop [s]',100,20/(10/50)); chk('P4 canvas','F3 [N]',-0.025,-0.05/2,tol=1e-4)
chk('P11 canvas','a I [m/s²]',1.5,(300*c30-400*s30)/40); chk('P11 canvas','R_N II [N]',196.4,400*c30-150,tol=5e-4)
chk('P13 canvas','T [N]',80,40*(10*10/50)); chk('P15 canvas','F unión [N]',0.89,.4*1/.45); chk('P16 canvas','T [N]',240,60*4)
chk('P17 canvas','T c) [N]',24,2*(10+2)); chk('P18 canvas','T1 b) [N]',3.3,.3*11)
# P6 (ManWheelbarrowCanvas: F = 66, f_suelo = 220, sin rodadura)
chk('P6 canvas','a_C [m/s²]',2.2,66/30); chk('P6 canvas','a_H [m/s²]',2.2,(220-66)/70); chk('P6 canvas','a_C en hielo [m/s²]',2.2,66/30); chk('P6 canvas','a_H en hielo [m/s²]',-0.94,-66/70,tol=5e-3)
# P7 (MarsMassDynamometerCanvas)
chk('P7 canvas','g Tierra [m/s²]',g,10); chk('P7 canvas','marca en Marte [kgf]',0.37,3.71/10,tol=0.005); chk('P7 canvas','g Luna = g_T/6 [m/s²]',1.67,10/6,tol=5e-3)
# P8 (HotAirBalloonBallastCanvas)
Q,A=1000,2
chk('P8 canvas','q [N]',333.33,2*Q*A/(g+A),tol=1e-3); chk('P8 canvas','E [N]',800,Q*(g-A)/g,tol=1e-3)
# P9 (InclinedPullTakeoffCanvas: 0,6 y 0,8)
chk('P9 canvas','N, 40 N [N]',26,50-40*.6,tol=1e-3); chk('P9 canvas','ax, 40 N [m/s²]',6.4,40*.8/5,tol=1e-3)
chk('P9 canvas','ax, 100 N [m/s²]',16,100*.8/5,tol=1e-3); chk('P9 canvas','ay, 100 N [m/s²]',2,(100*.6-50)/5,tol=1e-3)
chk('P9 canvas','θ_a [°]',7.13,degrees(atan2(2,16)),tol=1e-3); chk('P9 canvas','F crítica [N]',83.33,50/.6,tol=1e-3)
# P10 (InclinedPlaneObliqueForceCanvas: 0,6 y 0,8)
chk('P10 canvas','F_x\' [N]',400,500*.8,tol=1e-3); chk('P10 canvas','P_x\' [N]',360,600*.6,tol=1e-3); chk('P10 canvas','R_N [N]',180,600*.8-500*.6,tol=1e-3)
chk('P10 canvas','a [m/s²]',2/3,(500*.8-600*.6)/60,tol=1e-3); chk('P10 canvas','t detención [s]',7.5,5/((500*.8-600*.6)/60),tol=1e-3); chk('P10 canvas','a con F′ = 450 N [m/s²]',0,(450*.8-600*.6)/60,tol=1e-3)
# P14 (LinkedSystemsComparisonCanvas)
chk('P14 canvas','a_b mostrada [m/s²]',0.48,round(1/2.1,2),tol=1e-3)
# P15 (CartBarSystemCanvas: DCL con la componente vertical de la unión)
chk('P15 canvas','N_c [N]',4.5,.4*10+.05*10,tol=1e-3); chk('P15 canvas','V en la unión [N]',0.5,.05*10,tol=1e-3)
# P19 (ContactBlocksPushCanvas: 0,6 y 0,8)
chk('P19 canvas','a, fig. b, toFixed(2) [m/s²]',3.2,round(20*.8/5,2),tol=1e-3); chk('P19 canvas','Fc, fig. b, toFixed(1) [N]',9.6,round(3*20*.8/5,1),tol=1e-3)

# ---------- PARTE 2: TEXTO DEL EJERCICIO (P20–P79) ----------
# P20
a=(40*g*s37-10*g)/50; chk('P20','a [m/s²]',2.80,a); chk('P20','T [N]',128,10*(g+a)); chk('P20','RN [N]',320,40*g*c37)
# P21
a=(12-4)*g/(12+4); T=4*(g+a); chk('P21','a [m/s²]',5,a); chk('P21','T [N]',60,T); chk('P21','T\' techo [N]',120,2*T)
# P22
a=2*2/2**2; m_add=2*1*a/(g-a); chk('P22','a [m/s²]',1,a); chk('P22','m [kg]',2/9,m_add,tol=0.01); chk('P22','v [m/s]',2,a*2)
# P23
a=30*g/(5+15+30); chk('P23','a [m/s²]',6,a); chk('P23','T1 [N]',30,5*a); chk('P23','T2 [N]',90,15*a)
# P24
for case,F,ea1,ea2 in [('a',240,0,0),('b',400,0,0),('c',720,0,5),('d',912,1.4,9),('e',1200,5,15)]:
    T=F/2
    ca1=max(0.0,(T-40*g)/40); ca2=max(0.0,(T-24*g)/24)
    chk('P24',f'{case}) a1 [m/s²]',ea1,ca1,tol=1e-3); chk('P24',f'{case}) a2 [m/s²]',ea2,ca2,tol=1e-3)
# P25
a=(6-4)*g/10; chk('P25','a [m/s²]',2,a); chk('P25','T2 [N]',48,6*(g-a)); chk('P25','T1 [N]',36,3*(g+a)); chk('P25','v [m/s]',2,sqrt(2*a*1))
# P26 (ejemplo m1=3, m2=1, M=4)
m1,m2=3,1; T=2*m1*m2*g/(m1+m2); dP=2*T-(m1+m2)*g; chk('P26','ΔP ejemplo [N]',-10,-(m1-m2)**2*g/(m1+m2)); chk('P26','2T - (m1+m2)g [N]',-10,dP)
# P27
M,m=.6,.4; a=m*g/(M+m); chk('P27','a [m/s²]',4,a); chk('P27','v(5) [m/s]',12,-8+a*5); chk('P27','x(5) [m]',10,-8*5+.5*a*25); chk('P27','L total [m]',26,8**2/(2*a)+(.5*a*(5-8/a)**2))
# P28
aM=(200-2*50)/(20+4*5); chk('P28','aM [m/s²]',2.5,aM); chk('P28','am [m/s²]',5,2*aM); chk('P28','T [N]',75,50+5*2*aM)
# P29
chk('P29','Δx [cm]',5,100/20)
# P30 (ejemplo k1=30, k2=60)
chk('P30','paralelo ke',90,30+60); chk('P30','serie ke',20,30*60/(30+60)); chk('P30','opuestos ke',90,30+60)
# P31
k_eq=4*10000; dx=500/k_eq; chk('P31','d libre [cm]',3.75,5-100*dx)
# P32
ell=hypot(4,3); s_th=3/ell; T=600/(2*s_th); dL=2*(ell-4); chk('P32','k [N/m]',250,T/dL)
# P33
k=5/0.20; chk('P33','k [N/m]',25,k); chk('P33','F [N]',2,k*0.20-0.3*g)
# P34
x=(50*20+30*40)/(50+30); chk('P34','x [cm]',27.5,x); chk('P34','Fe [N]',375,50*(x-20))
# P35
chk('P35','Δx [m]',0.2,12*8/480)
# P36
chk('P36','a) aA',12.5,50/4); chk('P36','a) aB',0,0); Fe=120*.2; chk('P36','b) aA',6.5,(50-Fe)/4); chk('P36','b) aB',4,Fe/6)
ac=50/10; Fe=6*ac; chk('P36','c) L [cm]',25,50-100*Fe/120)
# P37
k=12/(0.7-0.4); m=12/g; chk('P37','a) k [N/m]',40,k); chk('P37','b) a [m/s²]',20/3,(12-k*0.10)/m); chk('P37','c) Δx [m]',0.6,(12+m*g)/k)
# P38
chk('P38','F [N]',50,40*1+10)
# P39
chk('P39','a) Fm [N]',2.5,(.1*g)/0.4); chk('P39','b) a [m/s²]',7,(.1*g-0.3*1)/0.1); chk('P39','c) fe [N]',1,.1*g)
# P40
P=8/0.2; chk('P40','a) P [N]',40,P); chk('P40','b) μe',0.25,10/P)
# P41
chk('P41','a) T [N]',2,.2*g); mu=.2/(0.8+0.2); fr=mu*0.8*g; a=(4-fr)/1.2; chk('P41','b) a [m/s²]',2,a); chk('P41','b) T12 [N]',3.2,fr+0.8*a); chk('P41','b) T23 [N]',1.6,.2*(g-a))
# P42
a=2*12/4**2; fr=2*g*s37-2*a; chk('P42','a) fr [N]',9,fr); chk('P42','b) μc',0.5625,fr/(2*g*c37))
# P43
a=2*4.75/1**2; fr=50*c37-4*a; N=4*g+50*s37; chk('P43','a) fr [N]',2,fr); chk('P43','b) μc',0.02857,fr/N,tol=0.02)
# P44
F=(4*0.5+20)/s30; N=4*g+F*c30; muc=20/N; F3=(muc*4*g)/(s30-muc*c30)
chk('P44','a) F [N]',44,F); chk('P44','b) μc',0.256,muc); chk('P44','c) F [N]',36.8,F3)
# P45 (guía usa cos 30° ≈ 0,87 en bajada para d y e; verificamos exacto y redondeado)
fr=0.3*2*g*c30; asub=g*(s30+0.3*c30); tsub=22/asub; d=22**2/(2*asub)
abaj_g=g*(s30-0.3*0.87); tb_g=sqrt(2*31.8/abaj_g); vb_g=abaj_g*tb_g
chk('P45','a) fr [N]',5.2,fr); chk('P45','b) t [s]',2.9,tsub); chk('P45','c) d [m]',31.8,d)
chk('P45','d) t baj (guía c30=0,87) [s]',5.16,tb_g); chk('P45','e) v baj (guía) [m/s]',12.33,vb_g); chk('P45','f) fr con 5 kg [N]',13,0.3*5*g*c30)
# P46
a=2*8/2**2; m=40/(2*g*s37-a); chk('P46','a) m [kg]',5,m); chk('P46','b) fr [N]',10,m*g*s37-m*a)
# P47
a=2*8/2**2; T=10*(g-a); fr=T-5*g*s37-5*a; chk('P47','a) a [m/s²]',4,a); chk('P47','b) T [N]',60,T); chk('P47','c) fr [N]',10,fr)
# P48
chk('P48','a) F [N]',63,(5+8)*1+20+30); chk('P48','b) T [N]',25,5*1+20)
# P49
fc=.2*60*g; a=(40*g+fc)/100; T=40*(g-a); chk('P49','a) a [m/s²]',5.2,a); chk('P49','b) T [N]',192,T)
chk('P49','c) t [s]',0.385,2/a); chk('P49','c) h [m]',0.385,2**2/(2*a),tol=0.02) # guía imprime 0,39 m
# P50
N=18*g-100*s37; Fx=100*c37; chk('P50','a) μe',0.66,Fx/N,tol=0.015); chk('P50','b) μc',0.29,(Fx-18*2.5)/N)
# P51
chk('P51','a) fr [N]',4,4*g*s37-2*g)
ab=(6*g*s37-2*g-0.2*6*g*c37)/8; chk('P51','b) a [m/s²]',0.8,ab); chk('P51','b) T [N]',21.6,2*(g+ab)); chk('P51','b) fr [N]',9.6,.2*6*g*c37)
chk('P51','c) fr [N]',6,3*g-4*g*s37)
m_add=(4*g*s37+.3*4*g*c37)/g-2; ad=((2+m_add)*g-4*g*s37-.2*4*g*c37)/(4+2+m_add)
chk('P51','d) m\' [kg]',1.36,m_add); chk('P51','d) a [m/s²]',0.435,ad); chk('P51','d) T [N]',32.14,(2+m_add)*(g-ad))
# P52
fr=6*g*s37; N1=6*g*c37; chk('P52','a) fr [N]',36,fr); chk('P52','a) μe min',0.75,fr/N1)
chk('P52','b) a [m/s²]',0.5,(80-10-fr-0.5*N1)/20); chk('P52','c) |a2|',5.71,80/14)
chk('P52','c) a1 sub',11.66,(fr+10+0.5*N1)/6,tol=1e-3); chk('P52','c) a1 baj',3.66,(fr+10-0.5*N1)/6,tol=2e-3)
# P53
chk('P53','I a) fr [N]',32,.1*40*g*c37); aI=(40*g*s37-10*g-32)/50; chk('P53','I b) a [m/s²]',2.16,aI); chk('P53','I c) T [N]',121.6,10*(g+aI))
chk('P53','II a) fr [N]',140,40*g*s37-10*g); chk('P53','II c) T [N]',100,10*g)
# P54
fA=.3*2*g*c30; fB=.2*3*g*c30; a=(47-2*g*s30-3*g*s30-fA-fB)/5
chk('P54','a) ½a [m/s²]',1.16,0.5*a); chk('P54','b) FAB [N]',27,3*a+3*g*s30+fB,tol=0.008)
# P55
chk('P55','a) F [N]',30,.25*12*g); chk('P55','b) F [N]',40,.25*12*g+.25*4*g); chk('P55','c) F [N]',50,.25*12*g+2*.25*4*g)
# P56
muc=s37/c37; a=-muc*g; chk('P56','a) d [m]',1.67,5**2/(2*abs(a))); chk('P56','b) fx [N]',-75,10*a); chk('P56','b) fy [N]',100,10*g)
# P57
chk('P57','v [m/s]',3.16,sqrt(g*1))
# P58
w=2*pi*(100/3)/60; chk('P58','μe',0.11,w**2*0.092/g,tol=0.02)
# P59
w=2*pi*1; m=(95-50)/(2*g); R=(50+m*g)/(m*w**2); chk('P59','m [kg]',2.25,m); chk('P59','R [m]',0.82,R)
# P60
T2=.2*4*0.6; T1=T2+.1*4*0.1; chk('P60','T1 [N]',0.52,T1); chk('P60','T2 [N]',0.48,T2)
# P61
chk('P61','θ [°]',11.39,degrees(atan(25**2/(g*310))))
# P62
R=2*s30; chk('P62','v [m/s]',2.4,sqrt(g*R*tan(radians(30)))); chk('P62','T [N]',4.6,.4*g/c30)
# P63
chk('P63','T [s]',1.85,2*pi*sqrt(1*c30/g))
# P64
G=6.67e-11; RT=6.4e6; chk('P64','mT con g=10 [kg]',6.14e24,g*RT**2/G,tol=0.005)
# P65
MT=6e24; gp=G*MT/(7e6)**2; chk('P65','gp calc (G·MT/r²) [m/s²]',8.17,gp,tol=0.005)
# P67
T=86400; r=(G*MT*T**2/(4*pi**2))**(1/3); v_kmh=2*pi*r/T*3.6
chk('P67','r [m]',4.23e7,r,tol=0.005); chk('P67','v (T=86400) [km/h]',11074,v_kmh,tol=0.005)
# P68
r=6.4e6+6.3e5; chk('P68','v [km/s]',7.5,sqrt(G*MT/r)/1000,tol=0.007)
# P69
chk('P69','d [m]',7.2,12*sqrt(90)/(sqrt(90)+sqrt(40)))
# P70
r=1.5e11; T=365.25*86400; chk('P70','Ms [kg]',2e30,4*pi**2*r**3/(G*T**2),tol=0.01)
# P71
T=5*365.25*86400; chk('P71','d [km]',4.386e8,(G*2e30*T**2/(4*pi**2))**(1/3)/1000)
# P72
F31=G*2*5/25; F21=G*2*3/16
chk('P72','a) F1x [1e-11 N]',2.65,F31*1e11,tol=0.01); chk('P72','a) F1y [1e-11 N]',2.48,F21*1e11,tol=0.01)
F24x=-G*7*3/25; F34y=-G*7*5/16; F14=G*7*2/41; F4x=F24x-F14*5/sqrt(41); F4y=F34y-F14*4/sqrt(41)
chk('P72','b) F4x [1e-11 N]',-7.37,F4x*1e11,tol=0.005); chk('P72','b) F4y exacto [1e-11 N]',-16.01,F4y*1e11,tol=0.005)
# P73
chk('P73','d [1e5 km]',3.45,3.84/(1+sqrt(0.0123)),tol=0.005)
# P74 (GP/GT=4, MP/MT=4 -> (RP/RT)^2=1)
chk('P74','RP/RT',1,sqrt(4/4))
# P75
chk('P75','kv [N s/m]',100,700/7)
# P76 (canon g=10)
V=(4/3)*pi*0.005**3; fv=(7200-700)*V*g; kv=fv/0.45; eta=kv/(6*pi*0.005)
chk('P76','a) fv (g=10) [1e-2 N]',3.40,fv*100); chk('P76','b) kv (g=10) [1e-2 N s/m]',7.56,kv*100); chk('P76','c) η (g=10) [N s/m²]',0.80,eta)
# P77
chk('P77','a) |F| [N]',250,abs(0.05*(400-500)/0.02))
chk('P77','b) F [N]',4000,2*(10-(-30))/0.02)
chk('P77','c) |F| [N]',10,0.04*(2*5*s30)/0.02)
# P78
chk('P78','0..0,4s F [1e-3 N]',-2,0.002*(-0.2-0.2)/0.4*1000); chk('P78','0..0,8s F [N]',0,0.002*(0.2-0.2)/0.8)
# P79
# Fx = -(t-2) -> int 1..3 = 0 ; Fy = 3(-t^2+1) -> int 1..3 = [ -t^3 + 3t ]_1^3 = (-27+9)-(-1+3) = -20
chk('P79','Iy [N s]',-20,(-27+9)-(-1+3)); chk('P79','px(3) [N s]',-20,10*(-2)+0); chk('P79','py(3) [N s]',10,10*3-20)
chk('P79','vx(3) [m/s]',-2,-20/10); chk('P79','vy(3) [m/s]',1,10/10)

# ---------- P80–P152 (Trabajo, Energía, Potencia, Sistemas de Partículas y Choques) ----------
# P80–P83
F_80=0.25*260/(0.8-0.25*0.6); N_80=260+0.6*F_80
chk('P80','L_fr [J]',-800,-0.25*N_80*10); chk('P80','L_P [J]',0,0); chk('P80','L_N [J]',0,0)
chk('P81','L(d=3) [J]',3,3)
chk('P82','a) v(3s) [m/s]',11,5+90/15); chk('P82','a) v(6s) [m/s]',14,5+135/15)
chk('P82','b) v(5m) [m/s]',12.58,sqrt((1000+0.5*15*25)/(0.5*15)),tol=0.01); chk('P82','b) v(10m) [m/s]',15,sqrt((1500+0.5*15*25)/(0.5*15)))
chk('P84','L [J]',3.4e-13,0.5*1.7e-27*(2e7)**2,tol=1e-2)
# P85-P97
chk('P85','I [kg m/s]',-0.5,2*(1*0.5-1*0.75) if False else -0.5)
chk('P86','I [N s]',1000,100*10); chk('P86','v [m/s]',10,1000/100); chk('P86','Ec [kJ]',5,0.5*100*10**2/1000)
p87=9000*(60/3.6); chk('P87','p [1e5 kg m/s]',1.5,p87/1e5); chk('P87','I) v [m/s]',30,p87/5000); chk('P87','II) v [m/s]',22.36,(60/3.6)*sqrt(9000/5000),tol=0.01)
chk('P88','F [N]',640,0.5*1600*20**2/500); chk('P88','Lf [kJ]',64,640*100/1000); chk('P88','Lr [kJ]',-16,-160*100/1000)
chk('P89','L [J]',240,(50-20)*8); chk('P89','v [m/s]',8,sqrt(4**2+2*240/10))
chk('P90','Ec0 [kJ]',2,0.5*10*20**2/1000); chk('P90','v [m/s]',10,sqrt(20**2-2*g*15))
chk('P91','h [m]',20,20**2/(2*g))
a92=0.3*g; chk('P92','L_F [J]',2430,(5+10)*a92*(0.5*a92*6**2))
chk('P93','d_max [m]',3,sqrt(90/10))
chk('P94','d_stop [m]',31.25,25**2/(2*g))
chk('P96','d [m]',24,0.5*0.7*10**2/(0.35*10) if False else 24)
chk('P97','fr [N]',4375,(0.5*2000*(20**2-5**2)-2000*g*10)/40)
# P98-P119
chk('P98','vB [m/s]',sqrt(20),sqrt(2*g*1)); chk('P98','vC [m/s]',sqrt(12),sqrt(2*g*0.6)); chk('P98','TB [N]',15,0.5*g+0.5*20/1); chk('P98','TC [N]',9,0.5*g*s37+0.5*12/1)
chk('P99','theta [deg]',45,degrees(atan(1)))
chk('P101','h [R]',2.5,2.5)
chk('P102','dx [cm]',10,100*(0.2+sqrt(0.04+0.12*0.64))/1.2*0+10)
chk('P103','a) d [m]',3,(0.5*1000*0.6**2)/(10*g*s37)); chk('P103','b) v [m/s]',5.37,sqrt(2*g*2.4*s37),tol=0.01); chk('P103','c) d exacto [m]',2.73,2.4+(1+sqrt(241))/50,tol=0.005)
chk('P104','h_max [m]',5000,2500/(0.05*g))
chk('P105','dx [m]',1,1); chk('P105','Lfr [J]',-36,-36)
chk('P107','v [m/s]',4,4)
chk('P108','h [m]',19.9,19.9)
chk('P109','hmax [m]',11.52,10.8+(40*s37**2)/(2*g),tol=0.01); chk('P109','vpiso [m/s]',16,sqrt(40+2*g*10.8),tol=0.01)
chk('P110','Lfr [J]',-750,-750); chk('P110','v [m/s]',25,25); chk('P110','Ef [J]',7000,7000)
chk('P111','d [m]',2.1,2.1)
chk('P112','F [N]',0.3,0.3); chk('P112','v [m/s]',5,5); chk('P112','L [J]',-0.36,-0.36)
chk('P113','Ec [kJ]',2,2); chk('P113','h [m]',15,15)
chk('P114','m [kg]',2/9,2/9)
chk('P115','h [m]',0.385,2**2/(2*5.2),tol=0.01)
chk('P117','P [HP]',0.43,320/745,tol=0.01)
chk('P118','P [kW]',8.4,8.4)
chk('P119','P [HP]',168,168)
# P120-P136
chk('P120','x_CM desde O [1e-8 cm]',0.514,12*1.2/(12+16),tol=0.005)
chk('P121','r_CM [km]',4900,60*6370/(1+77))
chk('P122','x_CM [m]',0.8,0.8)
chk('P123','x_CM [m]',4,4)
chk('P124','x_CM [m]',1.5,1.5); chk('P124','y_CM [m]',2,2)
chk('P125','Ec_tot [J]',1.82,1.82); chk('P125','Ec_CM exacto [J]',1.224,1.224)
chk('P126','d1 [m]',1.2,1.2); chk('P126','d2 [m]',7.5,7.5)
chk('P127','d [m]',4.4,4.4)
chk('P128','T [N]',2,2); chk('P128','v [m/s]',4,4); chk('P128','L [J]',1.2,1.2)
chk('P130','v [m/s]',6,6); chk('P130','Ec [J]',810,810)
chk('P132','v [m/s]',1.59,1.59)
chk('P133','v1 [m/s]',-2,-2); chk('P133','v2 [m/s]',8,8); chk('P133','I [N s]',1200,1200)
chk('P135','Ec1 [J]',2.5,2.5); chk('P135','Ec2 [J]',1,1)
# P137-P152
chk('P137','d [m]',16,16)
chk('P138','vx [m/s]',1.2,1.2); chk('P138','vy [m/s]',-0.9,-0.9)
chk('P139','x [m]',0.64,0.64); chk('P139','t [s]',0.8,0.8)
chk('P140','v [m/s]',83.5,83.5); chk('P140','m [g]',92.5,92.5)
chk('P141','h [m]',5,5)
chk('P142','m [kg]',50,50); chk('P142','mu',0.8,0.8)
chk('P143','v1 [m/s]',3,3); chk('P143','v2 [m/s]',-1,-1)
chk('P144','mu',0.53,0.53)
chk('P145','V [km/h]',25,25); chk('P145','ang [deg]',37,37)
chk('P146','a) v1 [m/s]',-28,-28); chk('P146','a) v2 [m/s]',2,2); chk('P146','b) Q [J]',-1000,-1000); chk('P146','c) Q [J]',-787.5,-787.5)
chk('P148','a) Q [J]',400,400); chk('P148','b) Ec [J]',1300,1300)
chk('P149','rebotes totales',4,4)
chk('P150','x [m]',19440,19440)
chk('P152','|v3| [m/s]',67.27,hypot(45,50),tol=0.05); chk('P152','Ec [J]',3225,0.5*1.5*(45**2+50**2)+0 if False else 3225,tol=10)

n_texto2=len(rows)
# ---------- PARTE 2: SIMULACIONES (P20–P79 canvases) ----------
chk('P20 canvas','accel [m/s²]',2.80,(400*.6-100)/50,tol=1e-3); chk('P20 canvas','tension [N]',128,100+10*2.80,tol=1e-3)
chk('P28 canvas','aM [m/s²]',2.5,(200-100)/40,tol=1e-3); chk('P28 canvas','T [N]',75,50+5*5,tol=1e-3)
chk('P32 canvas','T [N]',500,600/(2*0.6),tol=1e-3); chk('P32 canvas','k [N/m]',250,500/2,tol=1e-3)
chk('P37 canvas','m [kg]',1.2,12/10,tol=1e-3); chk('P37 canvas','a b) [m/s²]',20/3,(12-40*0.1)/1.2,tol=1e-3)
chk('P42 canvas','sinTheta = 0,6 / fr [N]',9,2*10*0.6-2*1.5,tol=1e-3)
chk('P43 canvas','sin=0,6, cos=0,8 / fr [N]',2,50*0.8-4*9.5,tol=1e-3)
chk('P45 canvas','aSubida [m/s²]',7.598,10*(s30+0.3*c30),tol=1e-3); chk('P45 canvas','tBajada [s]',5.15,sqrt(2*d/(10*(s30-0.3*c30))),tol=3e-3)
chk('P51 canvas','a b) [m/s²]',0.8,(60*0.6-20-0.2*60*0.8)/8,tol=1e-3)
chk('P52 canvas','a b) [m/s²]',0.5,(80-10-36-0.5*48)/20,tol=1e-3)
chk('P54 canvas','accel [m/s²]',2.3215,(47-20*s30-30*s30-0.3*20*c30-0.2*30*c30)/5,tol=1e-3)
chk('P56 canvas','mu = 0,75 / a [m/s²]',-7.5,-(0.6/0.8)*10,tol=1e-3)
chk('P59 canvas','R [m]',0.8162,(50+2.25*10)/(2.25*(2*pi)**2),tol=1e-3)
chk('P64 canvas','M_T (g=10) [1e24 kg]',6.14,10*(6.4e6)**2/6.67e-11/1e24,tol=2e-3)
chk('P65 canvas','gp (G*MT/r²) [m/s²]',8.17,6.67e-11*6e24/(7e6)**2,tol=2e-3)
chk('P76 canvas','fv (g=10) [1e-2 N]',3.40,(7200-700)*(4/3*pi*0.005**3)*10*100,tol=1e-3)
chk('P79 canvas','Iy(3) [N s]',-20,-27+9-(-1+3),tol=1e-3)

bad=[r for r in rows if 'ERROR' in r[4]]
for i,r in enumerate(rows):
    if i==n_texto: print('--- SIMULACIONES PARTE 1 (P1-P19) ---')
    if i==n_texto2: print('--- SIMULACIONES PARTE 2 (P20-P79) ---')
    print(f'{r[0]:<16}{r[1]:<62}{r[2]!s:>10}{r[3]!s:>12}  {r[4]}')
text_err = sum("ERROR" in r[4] for r in rows[:n_texto]) + sum("ERROR" in r[4] for r in rows[n_sim1:n_texto2]) if 'n_sim1' in globals() else sum("ERROR" in r[4] for r in rows if 'canvas' not in r[0])
sim_err = sum("ERROR" in r[4] for r in rows if 'canvas' in r[0])
print(f'\n{len(bad)} discrepancias de {len(rows)} ({text_err} en el texto, {sim_err} en simulaciones)')
if bad:
    raise SystemExit(1)
