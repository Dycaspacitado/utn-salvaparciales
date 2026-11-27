# Referencia para la auditoría de Fluidos (P1–P14)

**Fuente oficial de enunciados y respuestas:** `guias/BF1AP4 2007 - DinamProblemPtoMaterial.pdf` (UTN FRBA, Física I — 2005, páginas escaneadas sin capa de texto: enunciados en páginas impresas **36–38**, respuestas en página impresa **47**).  
**Canon teórico y simbólico:** `guias/Resumen - Física 16.12.12 V.4.pdf` y `guias/Resumen - Física 6.12.13.pdf` (Unidad V — Fluidos, **pp. 12–18**).

---

## Convenciones oficiales UTN FRBA (Resumen pp. 12–18)

1. **Magnitudes y símbolos:**
   - Densidad: $\delta$ o $\rho$ ($\rho_{\text{agua}} = 1\text{ g/cm}^3 = 1000\text{ kg/m}^3$; $\rho_{\text{Hg}} = 13{,}6\text{ g/cm}^3$; $\rho_{\text{hielo}} = 0{,}9\text{ g/cm}^3$; $\rho_{\text{Fe}} = 7{,}8\text{ g/cm}^3$).
   - Presión hidrostática: $P = P_0 + \rho g h$ (absoluta) o $\Delta P = \rho g h$ (manométrica). En la guía se usa $P_{\text{atm}} = 1{,}013\times 10^5\text{ Pa}$ en P1.
   - Prensa hidráulica: $\frac{f}{a} = \frac{F}{A}$ y conservación del volumen desplazado $a\,h_a = A\,h_A$.
   - Empuje de Arquímedes: $E = \rho_{\text{líq}}\,V_{\text{sum}}\,g$.
   - Caudal y continuidad: $Q = \frac{V}{t} = A_1 v_1 = A_2 v_2$.
   - Teorema de Bernoulli: $p_1 + \rho g h_1 + \frac{1}{2}\rho v_1^2 = p_2 + \rho g h_2 + \frac{1}{2}\rho v_2^2$.
   - Teorema de Torricelli: $v_s = \sqrt{2gh}$.
2. **Constantes y conversiones usadas en la guía:**
   - Aceleración gravitatoria: canon UTN $|g| = 10\text{ m/s}^2$ en P1, P11, P13 (con nota explícita en **P11b**: `1 kgf/cm² = 10⁵ Pa`), mientras que en **P10b** la guía numérica coincide con $g = 9{,}8\text{ m/s}^2$ ($2{,}57\times 10^5\text{ N/m}^2$ vs $2{,}59\times 10^5\text{ N/m}^2$ con $g=10$).
   - Coma decimal en textos LaTeX: `13{,}89`, `0{,}667`, etc.

---

## Índice de páginas inspeccionadas (`guia_fluidos`)

| Imagen | Página impresa | Contenido |
|---|---|---|
| `p38.png` | 36 | Enunciados P1–P7 (incluye diagrama de prensa hidráulica en P4) |
| `p39.png` | 37 | Enunciados P8–P13 (incluye diagrama de depósito y chorro en P12) |
| `p40.png` | 38 | Enunciado P14 |
| `p49.png` | 47 | Respuestas oficiales P1–P14 |

---

## Datos, diagramas y respuestas oficiales P1–P14

| P | Datos / Diagrama | Respuesta oficial impresa en la guía | Valor analítico exacto / notas |
|---|---|---|---|
| **1** | Piscina $30\text{ m} \times 10\text{ m}$ de base, altura $3\text{ m}$, llena de agua | a) $3{,}94\cdot 10^7\text{ N}$ · b) $3{,}49\cdot 10^6\text{ N}$ ⚠️ | Con $P_{\text{atm}} = 1{,}013\times 10^5\text{ Pa}$ y $g = 10\text{ m/s}^2$: **a)** $F_{\text{fondo, abs}} = (1{,}013\times 10^5 + 1000\cdot 10\cdot 3)\cdot 300 = 3{,}939\times 10^7\text{ N} \approx 3{,}94\times 10^7\text{ N}$ (manométrica: $9{,}00\times 10^6\text{ N}$). **b) Errata / alcance parcial:** `3,49·10⁶ N` corresponde a **una sola pared corta** ($10\text{ m}\times 3\text{ m} = 30\text{ m}^2$) con presión absoluta media: $(1{,}013\times 10^5 + 15000)\cdot 30 = 3{,}489\times 10^6\text{ N}$. Las 4 paredes juntas dan $F_{\text{lados, abs}} = 2{,}791\times 10^7\text{ N}$ (absoluta) y $F_{\text{lados, man}} = 3{,}60\times 10^6\text{ N}$ (solo agua; $3{,}53\times 10^6\text{ N}$ con $g=9{,}8$). |
| **2** | Tubo en U con Hg ($\rho_{\text{Hg}} = 13{,}6\text{ g/cm}^3$); se vierten $13{,}6\text{ cm}$ de agua en la rama derecha | Sube $0{,}5\text{ cm}$ por encima del nivel original | Diferencia total entre columnas de Hg: $\Delta h_{\text{Hg}} = \frac{1\cdot 13{,}6}{13{,}6} = 1\text{ cm}$. Por simetría de ramas de igual sección, baja $0{,}5\text{ cm}$ a la derecha y sube **$0{,}5\text{ cm}$** a la izquierda. |
| **3** | Dos recipientes cilíndricos idénticos de área $A$, líquido de densidad $\rho$, alturas $h_1$ y $h_2$ | $L = \frac{1}{4}\rho g A (h_2 - h_1)^2$ | Altura común $h_f = \frac{h_1+h_2}{2}$; $L_g = U_i - U_f = \rho A g \frac{h_1^2+h_2^2}{2} - \rho A g \frac{(h_1+h_2)^2}{4} = \frac{1}{4}\rho g A (h_2-h_1)^2$. |
| **4** | Prensa hidráulica (diagrama p. 36: pistón izq. área $a$ con $\vec{f}$ hacia abajo, pistón der. área $A$): $d=5\text{ cm}$, $D=60\text{ cm}$, $F=2\text{ t}$, $\Delta h_a = 30\text{ cm}$ | a) $F = f(A/a)$ · b) $13{,}89\text{ kgf}$ · c) $h_A = 0{,}21\text{ cm}$ | b) $f = 2000\cdot(5/60)^2 = 125/9 = 13{,}889\text{ kgf}$ ($138{,}9\text{ N}$ con $g=10$). c) $h_A = 30\cdot(5/60)^2 = 5/24 = 0{,}2083\text{ cm} \approx 0{,}21\text{ cm}$. |
| **5** | Bloque de hielo ($\rho_{\text{hielo}} = 0{,}9\text{ gf/cm}^3$), $H = 2\text{ m}$, auto de $1200\text{ kgf}$ | $A = 6\text{ m}^2$ | $(1000 - 900)\,A\cdot 2 = 1200 \Rightarrow A = 6\text{ m}^2$. |
| **6** | 3 niños de $40\text{ kgf}$ c/u ($120\text{ kgf}$ total); troncos $D=30\text{ cm}$, $L=1{,}8\text{ m}$, $\delta_{\text{madera}} = 0{,}8\text{ g/cm}^3$ | $n = 5$ | Carga neta por tronco: $(1000-800)\,\pi\,(0{,}15)^2\cdot 1{,}8 = 25{,}447\text{ kgf}$. $n_{\min} = \lceil 120 / 25{,}447 \rceil = \lceil 4{,}716 \rceil = 5$. |
| **7** | Madera con $2/3$ sumergido en agua y $9/10$ sumergido en aceite | a) $\rho_m = 0{,}666\text{ g/cm}^3$ · b) $\rho_a = 0{,}74\text{ g/cm}^3$ | $\rho_m = \frac{2}{3}\text{ g/cm}^3 = 0{,}667\text{ g/cm}^3$ (guía trunca a $0{,}666\text{ g/cm}^3$); $\rho_a = \frac{2/3}{9/10} = \frac{20}{27} = 0{,}7407\text{ g/cm}^3 \approx 0{,}74\text{ g/cm}^3$. |
| **8** | Esfera hueca de hierro ($\rho_{\text{Fe}} = 7{,}8\text{ g/cm}^3$), $D_{\text{ext}} = 0{,}6\text{ m}$ ($R_e = 0{,}3\text{ m}$), flota casi totalmente sumergida | $r_i = 0{,}287\text{ m}$ | $r_i = 0{,}3\,(1 - 1/7{,}8)^{1/3} = 0{,}2866\text{ m} \approx 0{,}287\text{ m}$. |
| **9** | Manguera $D_1 = 2\text{ cm}$, $v_1 = 1\text{ m/s}$; rociador con $24$ orificios de $D_2 = 1\text{ cm}$ | $v = 0{,}167\text{ m/s}$ | $v_2 = 1\cdot\frac{2^2}{24\cdot 1^2} = \frac{1}{6}\text{ m/s} \approx 0{,}167\text{ m/s}$. |
| **10** | Agua a $v_1 = 5\text{ m/s}$, $A_1 = 4\text{ cm}^2$; desciende $10\text{ m}$ y ensancha a $A_2 = 8\text{ cm}^2$; $p_1 = 1{,}5\cdot 10^5\text{ N/m}^2$ | a) $Q = 2\cdot 10^{-3}\text{ m}^3/\text{s}$; $v = 2{,}5\text{ m/s}$ · b) $p_2 = 2{,}57\cdot 10^5\text{ N/m}^2$ | $Q = 2\times 10^{-3}\text{ m}^3/\text{s}$, $v_2 = 2{,}5\text{ m/s}$. **Nota sobre $g$ en b):** con $g = 9{,}8\text{ m/s}^2$ da $p_2 = 2{,}57375\times 10^5\text{ Pa} \approx 2{,}57\times 10^5\text{ N/m}^2$ (guía); con $g = 10\text{ m/s}^2$ (canon UTN) da $p_2 = 2{,}59375\times 10^5\text{ Pa} \approx 2{,}59\times 10^5\text{ N/m}^2$. |
| **11** | $D_1 = 2{,}5\text{ cm}$, $v_1 = 1\text{ m/s}$, $p_1 = 2\text{ kgf/cm}^2$; sube $8\text{ m}$ con $D_2 = 1\text{ cm}$ | a) $v = 6{,}25\text{ m/s}$ · b) $p = 1\text{ kgf/cm}^2 = 10^5\text{ Pa}$ | $v_2 = 1\cdot(2{,}5/1)^2 = 6{,}25\text{ m/s}$. Con $g = 10\text{ m/s}^2$ y $1\text{ kgf/cm}^2 = 10^5\text{ Pa}$: $p_2 = 2\times 10^5 - 80000 - 19031{,}25 = 100969\text{ Pa} \approx 1{,}01\times 10^5\text{ Pa} \approx 1\text{ kgf/cm}^2$ (con $g=9{,}8$: $98569\text{ Pa} \approx 1{,}006\text{ kgf/cm}^2$). |
| **12** | Diagrama p. 37: depósito altura $H$, orificio a profundidad $h$, alcance $x$ | a) $x = 2\sqrt{h(H-h)}$ · b) $h' = H - h$ | $v_s = \sqrt{2gh}$, $t = \sqrt{2(H-h)/g} \Rightarrow x = 2\sqrt{h(H-h)}$; simétrico respecto a $h = H/2$, luego $h' = H - h$. |
| **13** | Medidor de Venturi: $D_1 = 25\text{ cm}$ (tubería, $p_1 = 1\text{ kgf/cm}^2$), $D_2 = 7{,}5\text{ cm}$ (estrangulación, $p_2 = 0{,}7\text{ kgf/cm}^2$) | $Q = 0{,}034\text{ m}^3/\text{s}$ | $\Delta p = 0{,}3\text{ kgf/cm}^2 = 30000\text{ Pa}$ ($g=10$, $1\text{ kgf/cm}^2=10^5\text{ Pa}$): $v_2 = 7{,}778\text{ m/s}$, $Q = 0{,}03436\text{ m}^3/\text{s} \approx 0{,}034\text{ m}^3/\text{s}$ (con $g=9{,}8$, $\Delta p = 29400\text{ Pa}$: $Q = 0{,}03401\text{ m}^3/\text{s} \approx 0{,}034\text{ m}^3/\text{s}$). |
| **14** | Depósito altura $H$, alcance máximo del chorro horizontal | a) $h = H/2$ · b) $x_M = H$ | $\frac{d}{dh}[h(H-h)] = H - 2h = 0 \Rightarrow h = H/2$; $x_{\max} = 2\sqrt{(H/2)(H/2)} = H$. |

---

## Checklist de erratas y notas críticas para `src/data/exercises/fluidos.ts`

1. **P1 (absoluta vs manométrica y 1 pared corta vs 4 paredes):** Mostrar el cálculo completo de $F_{\text{fondo, abs}} = 3{,}94\times 10^7\text{ N}$ (y manométrica $9{,}00\times 10^6\text{ N}$), y aclarar que `3,49·10⁶ N` de la guía corresponde solo a una pared corta ($10\text{ m}\times 3\text{ m}$) con presión absoluta, mientras que las 4 paredes suman $2{,}79\times 10^7\text{ N}$ (absoluta) o $3{,}60\times 10^6\text{ N}$ (manométrica con $g=10$).
2. **P7 ($\rho_{\text{madera}} = 2/3 \approx 0{,}667\text{ g/cm}^3$):** Señalar que la guía trunca $2/3$ a `0,666 g/cm³` (redondeado correcto `0,667 g/cm³`).
3. **P10 b ($g = 9{,}8$ vs $10\text{ m/s}^2$):** Publicar la cuenta con $g = 10\text{ m/s}^2$ ($2{,}59\times 10^5\text{ Pa}$) y explicar que el valor oficial `2,57·10⁵ N/m²` proviene de usar $g = 9{,}8\text{ m/s}^2$.
4. **P11 b y P13 (equivalencia `1 kgf/cm² = 10⁵ Pa`):** Documentar la convención explícita de la guía (`1 kgf/cm² = 10⁵ Pa`, consistente con $g = 10\text{ m/s}^2$) y que en P13 tanto $g = 10$ como $g = 9{,}8$ redondean a $Q = 0{,}034\text{ m}^3/\text{s}$ (y distinguir claramente presión en tubería $1\text{ kgf/cm}^2$ vs estrangulación $0{,}7\text{ kgf/cm}^2$).
