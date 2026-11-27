# Referencia para la auditoría de Dinámica (P1–P79)

**Fuente:** `BF1AP4 2007 - DinamProblemPtoMaterial.pdf` (CEIT FRBA, 50 páginas **escaneadas, sin capa de texto**).
**Versión del sitio auditada:** commit `af85b72` (Dinámica P1–P79 tal como la dejó Antigravity).
**Para ver las páginas:** `python scripts/audit/render_guia.py` las genera en `auditorias/guia_dinamica/pNN.png` (carpeta ignorada por git). Para una página puntual con más resolución: `python scripts/audit/render_guia.py <pdf> <carpeta> 160 12-12`.

## Convenciones de la guía

- **"En todos los casos adoptar |g| = 10 m/s²"** (pág. 1 de la guía, PDF p03). Cualquier uso de 9,8 m/s² es un desvío.
  - Hallado en `af85b72`: `dinamica.ts` usa 9,8 en **P7** (línea 1143), **P64** (12282), **P65** (12415) y **P76** (14034, 14163; tiene un Q&A que *justifica* usar 9,8). Simulaciones con 9,8 o 9,81: `HotAirBalloonBallastCanvas` (P8, `g = 9.8` fijo), `MarsMassDynamometerCanvas`, `EarthGravitationalMassCanvas`, `SatelliteOrbitGravityCanvas`, `KeplerThirdLawOrbitCanvas`, `SolarMassEarthOrbitCanvas` y `StokesFallingSphereViscosityCanvas`. En gravitación (P64–P74), revisar caso por caso: si el problema da G y M, g no interviene. (`DoubleCaseInclineForceCanvas` es un falso positivo: 259,81 N.)
- La numeración impresa de las páginas es la del PDF menos 2 (p. ej., la página impresa 39 es la p41 del PDF).

## Alcance: la guía sigue después del P79

La guía tiene 152 problemas más una sección de Fluidos (14). El sitio cubre P1–P79.

| Sección (encabezado en la guía) | Problemas |
|---|---|
| Dinámica del punto material | 1–28 |
| Fuerzas elásticas | 29–37 |
| Fuerza de rozamiento | 38–56 |
| Dinámica del movimiento circular y fuerza gravitatoria | 57–74 |
| Fuerza viscosa | 75–76 |
| Impulso – Cantidad de movimiento – Trabajo – Energía – Potencia | 77–~121 |
| Sistemas de partículas, choques (sin encabezado verificado) | ~122–152 |

**Ojo:** P77–P79 son los primeros tres de la sección de Impulso/Trabajo/Energía. El corte en 79 queda a mitad de sección (P85–P87 también son de impulso). `ESTADO_ACTUAL.md` dice "GUÍA OFICIAL 100% CERRADA Y COMPLETA", y eso no es exacto.

## Índice: página del PDF donde está cada enunciado

| PDF | Problemas | PDF | Problemas |
|---|---|---|---|
| p03 | 1–5 (enunciado del 5) | p13 | 38–41 (enunciado del 41) |
| p04 | 5 (figuras a–d), 6–9 | p14 | 41 (figuras I y II), 42–45 |
| p05 | 10–13 | p15 | 46–49 |
| p06 | 14–17 | p16 | 50–52 |
| p07 | 18–21 | p17 | 53–55 |
| p08 | 22–24 | p18 | 56–59 |
| p09 | 25–27 | p19 | 60–69 |
| p10 | 28 | p20 | 70–76 |
| p11 | 29–32 | p21 | 77–78 (gráfico v(t) del 78) |
| p12 | 33–37 | p22 | 79 |

Respuestas: **p41** (1–19), **p42** (20–37), **p43** (38–55), **p44** (56–79).

## Respuestas oficiales P1–P79 (transcriptas de p41–p44)

Se transcriben tal como figuran, incluidas las rarezas, que se marcan con ⚠️. Los problemas 5, 6 y 7 no tienen respuesta en la guía.

| P | Respuesta oficial |
|---|---|
| 1 | a) m(T) = 7200 kg, P(T) = 7,2·10⁴ N · b) m(T) = 7200 kg, P(L) = 1,2·10⁴ N |
| 2 | a) F · b) F · c) F · d) V |
| 3 | d = 1000 m |
| 4 | b) t = 40 s · c) Δx = 50 cm · d) d = 250 cm |
| 5–7 | (sin respuesta) |
| 8 | q = 2Qa / (g + a) |
| 9 | a) N = 26 N **j** · b) **a** = 6,4 m/s² **i** · c) No existe N; **a** = (16 **i** + 2 **j**) m/s² |
| 10 | a) a = 2/3 m/s² (hacia arriba sobre el plano) · b) R_N = 178 N · c) F′ = 452 N |
| 11 | I) a = 1,5 m/s², R_N = 496,4 N · II) a = 11,5 m/s², R_N = 196,4 N |
| 12 | **v** = 60 m/s **i** − 40 m/s **j** |
| 13 | a = 2 m/s², T = 80 N |
| 14 | a) a = 0,5 m/s², T = 1 N · b) a = 0,47 m/s², T = 0,95 N · c) idem b) |
| 15 | a = 2,22 m/s² · b) F = 0,89 N |
| 16 | a) T = 240 N · b) a = 4 m/s² ⚠️ (el enunciado pide a) aceleración y b) fuerza de la soga: los rótulos están invertidos) |
| 17 | a) 20 N · b) 20 N · c) 24 N · d) 16 N · e) 24 N · f) 16 N · g) 0 |
| 18 | a) T₁ = 3 N, T₂ = 2 N · b) T₁ = 3,3 N, T₂ = 2,2 N · c) T₁ = 2,7 N, T₂ = 1,8 N · d) T₁ = 0, T₂ = 0 |
| 19 | a) F_C = 12 N · b) F_C = 9,6 N |
| 20 | a) a = 2,80 m/s² (hacia abajo por el plano) · b) T = 128 N · c) R_N = 320 N |
| 21 | a) a = 5 m/s² · b) T = 60 N · c) T′ = 120 N · d) m_A = m_B |
| 22 | a) m = 0,22 kg · b) v = 2 m/s |
| 23 | a) a = 6 m/s² · b) T₁ = 30 N, T₂ = 90 N |
| 24 | Tabla (F = 240 / 400 / 720 / 912 / 1200 N): a₁ = 0 / 0 / 0 / 1,4 / 5 m/s² · a₂ = 0 / 0 / 5 / 9 / 15 m/s² |
| 25 | a) a = 2 m/s² · b) T₂ = 48 N · c) T₁ = 36 N (el inciso d no tiene respuesta) |
| 26 | ΔP = −(m₁ − m₂)²·g / (m₁ + m₂) (hay que quitar ΔP de Mg = m₁g + m₂g) |
| 27 | a) v = 12 m/s hacia la derecha · b) x = 10 m hacia la derecha de la posición inicial · c) L = 26 m y d = 10 m |
| 28 | a) a_M = 2,5 m/s², a_m = 5 m/s² · b) T = 75 N |
| 29 | Δx = 5 cm |
| 30 | a) kₑ = k₁ + k₂ · b) kₑ = k₁k₂ / (k₁ + k₂) · c) kₑ = k₁ + k₂ |
| 31 | d = 3,75 cm |
| 32 | k = 250 N/m |
| 33 | F = 2 N |
| 34 | x = 27,5 cm |
| 35 | Δx = 0,2 m |
| 36 | a) a_A = 12,5 m/s², a_B = 0 · b) a_A = 6,5 m/s², a_B = 4 m/s² · c) L = 25 cm |
| 37 | a) k = 40 N/m · b) a = 20/3 m/s² · c) Δx = 0,6 m |
| 38 | F = 50 N |
| 39 | a) F_m = 2,5 N · b) cae con a = 7 m/s² · c) no cae |
| 40 | a) P = 40 N · b) μₑ = 0,25 |
| 41 | a) T = 2 N · b) T₁₂ = 3,2 N, T₂₃ = 1,6 N, a = 2 m/s² |
| 42 | a) F_r = 9 N · b) μ_c = 0,56 |
| 43 | a) f_r = 2 N · b) μ_c = 0,028 |
| 44 | a) F = 44 N · b) μ_c = 0,256 · c) F = 36,8 N |
| 45 | a) f_r = 5,2 N · b) t = 2,9 s · c) d = 31,8 m · d) t = 5,16 s · e) v = 12,33 m/s (el inciso f no tiene respuesta) |
| 46 | a) m = 5 kg · b) f_r = 10 N |
| 47 | a) a = 4 m/s² · b) T = 60 N · c) f_r = 10 N |
| 48 | a) F = 63 N · b) T = 25 N |
| 49 | a) a = 5,2 m/s² · b) T = 192 N · c) t = 0,385 s; h = 0,39 m · d) no vuelve |
| 50 | a) μₑ = 0,66 · b) μ_c = 0,29 |
| 51 | a) no se mueve, a = 0; T = 20 N; f_r = 4 N (hacia arriba por el plano) · b) se mueve hacia la izquierda con a = 0,8 m/s²; T = 21,6 N; f_r = 9,6 N · c) no se mueve, a = 0; T = 30 N; f_r = 6 N · d) m′ = 1,36 kg; se mueve hacia la derecha con a = 0,435 m/s²; T = 32,14 N; f_r = 6,4 N |
| 52 | a) f_r = 36 N; μₑ = 0,75 · b) a = 0,5 m/s² hacia la izquierda · c) \|a₂\| = 5,71 m/s²; el carrito 1 sube con \|a₁\| = 11,66 m/s² hasta que se detiene y luego desciende con \|a₁\| = 3,66 m/s² |
| 53 | I) a) f_r = 32 N · b) a = 2,16 m/s² · c) T = 121,6 N — II) a) f_r = 140 N · b) a = 0 · c) T = 100 N |
| 54 | a) x = 1,16 t² · b) f = f_BA = 27 N |
| 55 | a) 30 N · b) 40 N · c) 50 N |
| 56 | a) d = 1,67 m · b) **f** = −75 N **i** + 100 N **j** |
| 57 | v = 3,16 m/s |
| 58 | μₑ = 0,11 |
| 59 | m = 2,25 kg; R = 0,82 m |
| 60 | T₁ = 0,52 N; T₂ = 0,48 N |
| 61 | θ = 11,39° |
| 62 | b) v = 2,4 m/s · c) T = 4,6 N |
| 63 | T = 1,85 s |
| 64 | m_T ≈ 6·10²⁴ kg |
| 65 | g_P = 8,1 m/s² |
| 66 | T² = (4π² / (G₀·M_S))·R³ |
| 67 | r ≈ 4,2·10⁷ m; v = 11113 km/h |
| 68 | v = 7,5 km/s |
| 69 | d = 7,2 m del cuerpo de masa mayor |
| 70 | M_S ≈ 2·10³⁰ kg |
| 71 | d = 4,386·10⁸ km |
| 72 | a) **F** = (2,65 **i** + 2,48 **j**)·10⁻¹¹ N · b) **F** = (−7,37 **i** − 15 **j**)·10⁻¹¹ N |
| 73 | d = 3,45·10⁵ km de la Tierra |
| 74 | R_P = R_T |
| 75 | k_v = 100 N·s/m |
| 76 | a) f = 3,33·10⁻² N · b) k_v = 7,4·10⁻² N·s/m · "b)" η = 0,79 N·s/m² ⚠️ (dos incisos "b"; el segundo corresponde al c) |
| 77 | a) 250 N, en sentido contrario a v · b) 4·10³ N, hacia arriba · c) 10 N, hacia la izquierda |
| 78 | b) F = −2·10⁻³ N; F = 0 (el inciso a, el gráfico, no tiene respuesta) |
| 79 | a) **I** = −20 N·s **j** · b) **p** = −20 N·s **i** + 10 N·s **j** · c) **v**(3 s) = −2 m/s **i** + 1 m/s **j** |
| 80 | L_P = 0 J · L_N = 0 J · L_fr = −800 J |
| 81 | a) L_F = 3 J · b) L_F = a·d + ½·b·d² |
| 82 | a) v(3 s) = 11 m/s, v(6 s) = 14 m/s · b) v(5 m) ≈ 12,58 m/s, v(10 m) = 15 m/s |
| 83 | a) L_AB > 0 (+) · b) L_BC = 0 · c) L_CD < 0 (−) · d) L_DE > 0 (+) |
| 84 | L_Fe = 3,4·10⁻¹³ J |
| 85 | a) F_x = 0 [0,1], +2 N [1,2], −0,75 N [2,5] · b) v(0)=1, v(1)=1, v(2)=3, v(5)=0 m/s · c) **I** = −0,5 kg·m/s **i** |
| 86 | a) I = 1000 N·s · b) v = 10 m/s · c) L_F = 5000 J = 5 kJ |
| 87 | a) p₁ = 1,5·10⁵ kg·m/s · b) I) v₂ = 30 m/s · II) v₂ = 10√5 m/s ≈ 22,36 m/s |
| 88 | a) L_R = 0 J · b) T = 640 N · c) L_T = 64 kJ · d) L_fr = −16 kJ |
| 89 | a) L_R = 240 J · b) v = 8 m/s |
| 90 | a) E_c(suelo) = 2 kJ · b) v = 20 m/s · c) v₁ = 10 m/s |
| 91 | h = 20 m |
| 92 | L_F = 2430 J |
| 93 | a) L_F = −10·d² J · b) d = 3 m |
| 94 | a) h_máx = 31,25 m > 20 m (sí alcanza) · b) d = 31,25 m |
| 95 | a) v_C = √(v₀² + g·h) · b) μ_c = (v₀² + 2gh)/(2·d_DE·g) |
| 96 | a) f_r = 3,5 N · b) d_BC = 24 m |
| 97 | f_r = 4375 N |
| 98 | a) v_B = √20 m/s · b) v_C = √12 m/s · c) T_B = 15 N, T_C = 9 N · d) a_A = 10 m/s², a_B = 20 m/s², a_C ≈ 14,4 m/s² |
| 99 | a) α ≈ 45° · b) v_37° ≈ 0,96 m/s |
| 100 | d ≥ (3/5)l = 0,6 l (nota: v_clavo mínima implica v_C = √(gr); la guía imprime v = 1,41 m/s para l=1 m por errata de enunciado/redondeo) |
| 101 | h_mín = 2,5 R |
| 102 | Δx = 0,10 m = 10 cm |
| 103 | a) d = 3 m · b) v ≈ 5,37 m/s · c) d' ≈ 2,73 m (nota sobre 2,775 m con roce despreciado en compresión) |
| 104 | h_máx = 5000 m |
| 105 | Δx = 1 m |
| 106 | No llega al resorte (se detiene antes) |
| 107 | v₀ = 4 m/s |
| 108 | h = 19,9 m |
| 109 | a) h_máx = 11,52 m (la guía imprime 11,96 m) · b) v_piso = 16 m/s |
| 110 | a) L_fr = −750 J · b) v_C = 25 m/s · c) L_P = 7000 J |
| 111 | d ≈ 2,1 m por debajo de la posición inicial |
| 112 | a) \|f_r\| = 0,3 N · b) v_B = 5 m/s · c) L_fe = −0,36 J |
| 113 | a) E_p,máx = 2 kJ · b) x = 15 m |
| 114 | a) m = 2/9 kg ≈ 0,22 kg |
| 115 | h = 5/13 m ≈ 0,385 m |
| 116 | a) I) k = 100 N/m · II) k = 100/3 ≈ 33,33 N/m · b) I) h' = 0,5 m, v_máx ≈ 1,67 m/s · II) h' = 0,5 m, v_máx ≈ 0,745 m/s (nota sobre convención de la guía) |
| 117 | P_motor ≈ 0,43 HP |
| 118 | P = 8,4 kW |
| 119 | P_mín = 125000/745 HP ≈ 168 HP |
| 120 | x_CM = 0,514·10⁻⁸ cm (la guía redondea a 0,5·10⁻⁸ cm) |
| 121 | r_CM ≈ 4900 km (desde el centro de la Tierra) |
| 122 | a) El CM permanece en reposo · b) Δx_A = 0,8 m |
| 123 | x_CM = 4 m |
| 124 | **r**_CM = (1,5 m; 2 m) |
| 125 | a) **v**_CM(0) = (0,6; 0,36) m/s, **a**_CM = 0 · b) **r**_CM(4 s) = (2,4; 1,04) m · c) E_c,CM = 1,224 J (la guía imprime 1,244 J por errata) |
| 126 | a) x_CM = 1,2 m a la derecha de A · b) AC' = 7,5 m |
| 127 | a) El CM del sistema perro-bote no se desplaza respecto al agua · b) d = 4,4 m de la orilla |
| 128 | a) F₁ = 2 N · b) v₂ = 4 m/s · c) L_F = 1,2 J |
| 129 | v_A ≈ 22413 km/h · v_B = 29740 km/h |
| 130 | a) v_B = 6 m/s · b) L_F = 810 J |
| 131 | I) x_CM = 2 + 1,33t m · II) x_CM = 2 + 1,33t m (v_CM = cte) / caso opuesto x_CM = 2 − 1,33t y reposo en 2 m |
| 132 | v_f ≈ 1,59 m/s (la guía imprime 1,58 m/s por redondeo intermedio) |
| 133 | a) v'_A = −2 m/s, v'_B = 8 m/s · b) I_A = −1200 N·s, I_B = 1200 N·s |
| 134 | a) \|**I**\| = 16 N·s · b) \|**I**\| = 8 N·s · c) \|**I**\| = 8√3 N·s ≈ 13,86 N·s |
| 135 | E₁ = 2,5 J · E₂ = 1 J |
| 136 | v₂ = √1,5 ≈ 1,225 m/s · v₁ = 4·v₂ ≈ 4,9 m/s |
| 137 | Δx = 16 m |
| 138 | a) **v**_B = −1 m/s **j** · b) **v**_f = (1,2 **i** − 0,9 **j**) m/s |
| 139 | a) d = 0,64 m = 64 cm · b) t = 0,8 s |
| 140 | a) v_p ≈ 83,5 m/s · b) m' ≈ 92,5 g |
| 141 | d = 5 m |
| 142 | a) m = 50 kg · b) μ_c = 0,8 |
| 143 | v₁ = 3 m/s · v₂ = −1 m/s |
| 144 | μ_c = 0,53 |
| 145 | v_f = 25 km/h · α = 37° al Norte del Este |
| 146 | a) v'₁ = −28 m/s, v'₂ = 2 m/s · b) v'₂ = 0, ΔE_c = −1000 J · c) v'₁ = −22 m/s, ΔE_c = −787,5 J |
| 147 | m₂ = 3 g |
| 148 | E_c1 = 400 J · E_c2 = 1300 J |
| 149 | n = 4 rebotes en total (3 adicionales tras el 1°) |
| 150 | d = 19440 m (con g = 10 m/s²; la guía imprime 19437 m por truncado/g) |
| 151 | √[Fl(2M+m)/(Mm)] < v₀ < √[Fl(4M+3m)/(Mm)] (≈ √2·v₁) |
| 152 | a) \|**v**₃\| ≈ 67,27 m/s, α ≈ −132° · b) ΔE_c = 3225 J ≈ 3,23 kJ (nota sobre 67,25 m/s) |

## Qué revisar en cada ejercicio (patrones que aparecieron en Óptica y Cinemática)

1. **Resultados forzados** para coincidir con la guía, cuando la guía redondea o tiene erratas (Óptica P9, Cinemática P8 y P10). Criterio del usuario: publicar el valor correcto, con una nota sobre la errata o el redondeo.
2. **Simulación vs. texto:** canvas que calculan con otros datos o con trigonometría exacta y muestran un número distinto del texto de la misma página. Los valores fijos escritos en el canvas suelen quedar desactualizados.
3. **Tarjetas** (consejo, fórmula de referencia, trampas, Q&A) que corresponden a otro ejercicio o contradicen los pasos. No cambiar el formato de "docentes y sellos" (decisión del usuario: se reemplazan más adelante), pero sí corregir su contenido.
4. **Enunciado distinto del de la guía** (pedidos agregados o datos cambiados). Decisión del usuario: el enunciado debe ser idéntico a la guía, y el material extra va como complemento rotulado.
5. **LaTeX:** fuera de `$...$` no se renderiza; las barras simples (`\circ` en vez de `\\circ`) se rompen. Usar `scripts/audit/scan_escapes.py`.
6. **Propio de Dinámica:**
   - g = 10 m/s² en todo el ejercicio, también en el canvas;
   - cada fuerza del DCL aplicada sobre el cuerpo correcto, y los pares de acción y reacción en cuerpos distintos;
   - sentido del rozamiento (estático vs. cinético, y si el cuerpo realmente se mueve);
   - signos de la aceleración según el sistema de referencia declarado;
   - vínculos (poleas móviles: a_M = a_m/2).
