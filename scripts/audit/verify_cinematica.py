# Recalcula cada resultado numérico publicado en src/data/exercises/cinematica.ts (P1–P16).
# Uso: python scripts/audit/verify_cinematica.py  (los valores "sitio" están copiados del archivo de datos)
# g = 10 m/s², igual que las respuestas de la guía (P11–P16 solo cierran con g = 10).
from math import *
rows=[]
def chk(ej, qty, site, calc, tol=0.006):
    ok = abs(site-calc) <= tol*max(1,abs(calc))
    rows.append((ej,qty,site,round(calc,4),'OK' if ok else '** ERROR **'))
d=degrees; g=10
# P1: r = 2t² i − 2t j
chk('P1','vx(1) [m/s]',4,4*1); chk('P1','ax [m/s²]',4,4); chk('P1','x(y=-2) = y²/2 [m]',2,2*1**2)
# P2
chk('P2','Δx [m]',8,10-2); chk('P2','Δy [m]',10,14-4); chk('P2','|Δr| [m]',12.81,hypot(8,10))
chk('P2','vm_x [m/s]',0.8,0.8); chk('P2','|vm| [m/s]',1.28,hypot(.8,1)); chk('P2','am_x [m/s²]',0.3,(3-0)/10)
chk('P2','am_y [m/s²]',-0.3,(0-3)/10); chk('P2','|am| [m/s²]',0.424,hypot(.3,.3))
# P3, gráfico I (el sitio no resuelve el gráfico II)
chk('P3-I','vA',2,20/10); chk('P3-I','vB',1,20/20); chk('P3-I','vD',-3,(10-40)/10)
chk('P3-I','Δx [m]',10,10-0); chk('P3-I','L [m]',70,20+20+30)
# P3, gráfico II (la guía imprime Δx = 3 m: errata de signo)
chk('P3-II','vA',0.1,(8-4)/40); chk('P3-II','vB',-0.15,(5-8)/20); chk('P3-II','vD',-0.2,(1-5)/20)
chk('P3-II','Δx [m]',-3,1-4); chk('P3-II','L [m]',11,4+3+0+4)
# P4
tv=100/10; chk('P4','t_v [s]',10,tv); chk('P4','t1 [s]',8,tv-2); chk('P4','x(8) [m]',480,100*8-5*64)
chk('P4','x_max [m]',500,100**2/20)
# P5: x = −5 − 3t + t²/2
chk('P5','x(3) [m]',-9.5,-5-9+4.5); chk('P5','t(x=0) [s]',7.36,3+sqrt(19)); chk('P5','x(4) [m]',-9,-5-12+8); chk('P5 Q&A','t(x=+9,5) [s]',9.2,3+sqrt(38),tol=0.01)
# P6: x = 7 + 6t − t²
chk('P6','x(7) [cm]',0,7+42-49); chk('P6','x_max [cm]',16,7+18-9)
chk('P6 refFormula','x(t_v), t_v = −v0/a [cm]',16,7+6*3-3**2)
chk('P6 Q&A','t_bajada (vértice→base) [s]',4,sqrt(16/1)); chk('P6 Q&A','t vuelta a x0 [s]',6,6)
# P7
chk('P7','te opuesto [s]',120,(5400+20*30)/50); chk('P7','xe opuesto [m]',3600,30*120)
chk('P7','te mismo sentido [s]',480,(5400-20*30)/10); chk('P7','xe mismo sentido [m]',14400,30*480)
# P8
vc=100/3.6; te=216/(36-vc)
chk('P8','te [s]',26.27,te,tol=5e-4); chk('P8','xe [m]',729.7,vc*te,tol=5e-4); chk('P8','Δt tras 12 s [s]',14.27,(vc*12-216)/(36-vc),tol=5e-4)
chk('P8 trampa','½·3·t² = v·t → t [s] (> 12 s, no válida)',18.5,2*vc/3,tol=0.002)
# P9
chk('P9','te1 [s]',10,(50-30)/2); chk('P9','xe1 [m]',250,200+5*10); chk('P9','t_stop [s]',30,30/1)
chk('P9','x_stop [m]',450,30*30-0.5*900); chk('P9','te2 [s]',50,(450-200)/5)
# P10
te=5+3*sqrt(5)
chk('P10','te [s]',11.71,te); chk('P10','xe = te² [m]',137.1,te**2,tol=5e-4)
chk('P10','x2(11,708) [m]',137.08,30+15*te-0.5*te**2); chk('P10','x2max [m]',142.5,30+15*15-0.5*225)
chk('P10','Δx máx (t=5) [m]',67.5,(30+75-12.5)-25)
# P11
chk('P11','t_sub [s]',0.6,6/g); chk('P11','h [m]',241.8,240+36/(2*g)); chk('P11','yG [m]',243.6,240+6*0.6)
chk('P11','t suelo [s]',7.55,(6+sqrt(36+4*5*240))/10)
# P12
t1=(-340+sqrt(340**2+4*5*2040))/10
chk('P12','t caída [s]',5.548,t1); chk('P12','h [m]',153.9,5*t1**2); chk('P12','v impacto [m/s]',55.48,g*t1); chk('P12 trampa','½·g·6² [m]',180,5*36); chk('P12 trampa','exceso [m]',26,5*36-5*t1**2,tol=0.01)
# P13
v1=19.5*60; y1=0.5*19.5*3600; h=y1+v1**2/(2*g)
chk('P13','v1 [m/s]',1170,v1); chk('P13','y1 [m]',35100,y1); chk('P13','h_max [m]',103545,h)
chk('P13','t total [s]',320.9,60+v1/g+sqrt(2*h/g)); chk('P13','Mach',3.44,v1/340)
# P14
v1=(2-0.5*g*0.15**2)/0.15; h=2+v1**2/(2*g)
chk('P14','v1 [m/s]',12.583,v1); chk('P14','h [m]',9.9,h,tol=0.01); chk('P14','piso',3,floor(h/3))
v98=(2-0.5*9.8*0.15**2)/0.15; chk('P14','h con g=9,8 [m]',10.1,2+v98**2/19.6,tol=0.01)
chk('P14','dif. v1 9,8 vs 10 [%]',0.12,100*(v98-v1)/v1,tol=0.001)
# P15
chk('P15','te [s]',4,40/10); chk('P15','ye [m]',40,30*4-5*16); chk('P15','vA [m/s]',-10,30-40)
chk('P15','vB [m/s]',-20,-10*2); chk('P15','vA piso [m/s]',-30,30-60); chk('P15','vB piso [m/s]',-34.6,-sqrt(2*g*60))
chk('P15','t B piso [s]',5.46,2+sqrt(12))
# P16
vx,vy0=20*0.8,20*0.6+g*1
chk('P16','v0 [m/s]',27.2,hypot(vx,vy0)); chk('P16','alfa [°]',54,d(atan2(vy0,vx)),tol=0.01)
chk('P16','x(ymax) [m]',35.2,vx*vy0/g); chk('P16','ymax [m]',39.2,15+vy0**2/(2*g))
tf=(vy0+sqrt(vy0**2+4*5*15))/10
chk('P16','t vuelo [s]',5,tf); chk('P16','|v| piso [m/s]',32.25,hypot(vx,vy0-g*tf)); chk('P16','ángulo piso [°]',-60.25,d(atan2(vy0-g*tf,vx)))
w=max(len(r[1]) for r in rows)
for e,q,s,c,st in rows: print(f'{e:<13} {q:<{w}}  sitio={s:<9} calculado={c:<10} {st}')
print('\nERRORES:',sum(1 for r in rows if 'ERROR' in r[4]),'de',len(rows))
