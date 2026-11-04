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

bad=[r for r in rows if 'ERROR' in r[4]]
for i,r in enumerate(rows):
    if i==n_texto: print('--- SIMULACIONES ---')
    print(f'{r[0]:<16}{r[1]:<62}{r[2]!s:>10}{r[3]!s:>12}  {r[4]}')
print(f'\n{len(bad)} discrepancias de {len(rows)} ({sum("ERROR" in r[4] for r in rows[:n_texto])} en el texto, {sum("ERROR" in r[4] for r in rows[n_texto:])} en simulaciones)')
