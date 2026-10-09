# Recalcula cada resultado numérico publicado en src/data/exercises/optica.ts.
# Uso: python scripts/audit/verify_optica.py  (los valores "sitio" están copiados del archivo de datos)
from math import *
rows=[]
def chk(ej, qty, site, calc, tol=0.006):
    ok = abs(site-calc) <= tol*max(1,abs(calc))
    rows.append((ej,qty,site,round(calc,4),'OK' if ok else '** ERROR **'))
d=degrees; r=radians
# Espejos (canon: 1/x+1/x'=1/F, A=-x'/x). Lentes (canon: 1/x-1/x'=1/F, A=x'/x)
chk('P1','h\' [m]',0.45,1.8*3/12)
chk('P3','L_min [m]',1.2,3*2/5); chk('P3','y_sup [m]',2.16,1.6+0.4*1.4); chk('P3','y_inf [m]',0.96,1.6-0.4*1.6)
F=1/(1/25+1/100); chk('P4','F [cm]',20,F); chk('P4','R [cm]',40,2*F); chk('P4','A',-4,-100/25)
xp=1/(1/30-1/20); chk('P5','x\' [cm]',-60,xp); chk('P5','A',3,-xp/20); chk('P5','y\' [cm]',9,3*-xp/20)
F=1/(1/6-1/4); chk('P6','F [cm]',-12,F); chk('P6','R [cm]',-24,2*F); chk('P6','y\' [cm]',2,3*4/6)
F=1/(1/6+1/4); chk('P6 trampa','R si x\'=+4 [cm]',4.8,2*F)
chk('P7','v [1e8 m/s]',1.24,3/2.42); chk('P7','lambda_n/lambda_0 [%]',41.3,100/2.42); chk('P7','c*n [1e8]',7.26,3*2.42)
chk('P8','iL rojo [°]',41.47,d(asin(1/1.51))); chk('P8','iL violeta [°]',40.81,d(asin(1/1.53)))
chk('P8','n umbral 1/sin41',1.524,1/sin(r(41))); chk('P8','refracción rojo [°]',82.16,d(asin(1.51*sin(r(41)))))
n=4/3; th=asin(1/n)
chk('P9','theta_c [°]',48.59,d(th)); chk('P9','tan(theta_c)',1.1339,tan(th))
chk('P9','R [m]',2.268,2*tan(th)); chk('P9','D [m]',4.536,4*tan(th))
chk('P9','2/sqrt(n²-1) [m]',2.268,2/sqrt(16/9-1))
chk('P10','p=h -> h(n+1)/n (h=1,n=4/3)',1+(1/n),2-(n-1)/n)
b=d(asin(1.5*sin(r(25)))); chk('P11','alpha [°]',25,180-90-65); chk('P11','beta [°]',39.3405,b); chk('P11','delta [°]',14.34,b-25)
chk('P11','beta minutos',20.43,(b-39)*60)
xp=1/(1/5-1/10); chk('P12','x\' canon [cm] (+ = virtual)',10,xp); chk('P12','A canon x\'/x',2,xp/5); chk('P12','y\' [cm]',4,2*xp/5)
F=1/(1/100-1/50); chk('P13','F canon [cm]',-100,F); chk('P13','P [D]',-1,100/F); chk('P13','A',0.5,50/100)
chk('P13 nota','canon 1/x-1/x\' con x=100, x\'=+50 -> F [cm]',-100,1/(1/100-1/50))
D,f=18,4; s1=(D-sqrt(D*D-4*D*f))/2; s2=(D+sqrt(D*D-4*D*f))/2
chk('P14','x1 [cm]',6,s1); chk('P14','x2 [cm]',12,s2); chk('P14','|y\'1| [cm]',10,5*(D-s1)/s1); chk('P14','|y\'2| [cm]',2.5,5*(D-s2)/s2)
# P14 canon lentes: imagen real en pantalla => x' = -(D - x) < 0, A = x'/x, 1/x - 1/x' = 1/F
for nm,xx,xps,As in (('1',s1,-12,-2),('2',s2,-6,-0.5)):
    xpc=-(D-xx); chk('P14','x\''+nm+' canon [cm]',xps,xpc); chk('P14','A'+nm+' = x\'/x',As,xpc/xx); chk('P14','1/x-1/x\' = 1/F (x'+nm+')',1/f,1/xx-1/xpc)
# P15 canon lentes: x' < 0 real; x2 = d + x'1
x1=20; x1p=1/(1/x1-1/12); x2=40+x1p; x2p=1/(1/x2-1/8)
chk('P15','x\'1 canon [cm]',-30,x1p); chk('P15','x2 = d + x\'1 [cm]',10,x2); chk('P15','x\'2 canon [cm]',-40,x2p)
chk('P15','A1 = x\'1/x1',-1.5,x1p/x1); chk('P15','A2 = x\'2/x2',-4,x2p/x2); chk('P15','A total',6,(x1p/x1)*(x2p/x2))
# P16 canon lentes: A = x'/x = -24 => x' = -24x ; 1/x - 1/x' = 1/F ; d = x + |x'|
x=9.6*25/24; xp=-24*x; chk('P16','x [cm]',10,x); chk('P16','x\' canon [cm]',-240,xp); chk('P16','A = x\'/x',-24,xp/x)
chk('P16','1/x-1/x\' = 1/F',1/9.6,1/x-1/xp); chk('P16','d = x+|x\'| [cm]',250,x+abs(xp))
w=max(len(r[1]) for r in rows)
for e,q,s,c,st in rows: print(f'{e:<10} {q:<{w}}  sitio={s:<9} calculado={c:<10} {st}')
print('\nERRORES:',sum(1 for r in rows if 'ERROR' in r[4]),'de',len(rows))
