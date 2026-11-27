# Referencia para la auditoría de Cinemática del Cuerpo Rígido (P1–P12)

**Fuente oficial de enunciados y respuestas:** `guias/Cuerpo Rígido - Guía.pdf` (UTN FRBA, Física I — 2012, páginas escaneadas sin capa de texto: enunciados en PDF **p02–p04**, respuestas en PDF **p19–p20** / páginas impresas 18–19).  
**Canon teórico y simbólico:** `guias/Resumen - Física 16.12.12 V.4.pdf` (Unidad IX — Cinemática del cuerpo rígido, **pp. 24–28**).  
**Páginas renderizadas para inspección:** `auditorias/guia_cuerpo_rigido/p02.png`–`p04.png` y `p19.png`–`p20.png` (carpeta ignorada por git).

---

## Convenciones oficiales UTN FRBA (Resumen pp. 24–28)

1. **Notación de magnitudes angulares y vectoriales:**
   - Velocidad angular: $\omega$ (en $\text{s}^{-1}$ o $\text{rad/s}$; en la guía también $\text{r.p.m.}$ o $\text{min}^{-1}$).
   - Aceleración angular: $\gamma$ (en $\text{s}^{-2}$ o $\text{rad/s}^2$; **nunca** $\alpha$).
   - Versores cartesianos: $\check{i}, \check{j}, \check{k}$ (la guía imprime $\mathbf{i}, \mathbf{j}$).
   - Coma decimal en textos LaTeX: `0{,}85`, `5{,}024`, etc.
2. **Clasificación de movimientos del cuerpo rígido (pp. 25–27):**
   - **Traslación pura:** $\vec{v}_A = \vec{v}_B = \vec{v}_{\text{CM}}$.
   - **Rotación pura alrededor de un eje fijo:** $v_A = \omega \cdot r_A$, $\vec{v}_A = \vec{\omega} \times \vec{r}_{A,e}$ ($\omega$ común a todo el sólido); $a_t = \gamma R$, $a_n = \omega^2 R = v^2 / R$.
   - **Rototraslación (movimiento plano):** $\vec{v}_A = \vec{\omega} \times \vec{r}_{A,\text{eje}} + \vec{v}_{\text{eje}}$ (superposición de rotación + traslación).
   - **Rodadura sin resbalar:** $v_{\text{CM}} = \omega \cdot R$; el punto de contacto tiene velocidad instantánea nula ($v_{\text{CIR}} = 0$). En general, en el esquema de p. 27 se distinguen los casos $\omega R > v_{\text{traslación}}$, $\omega R = v_{\text{traslación}}$ y $\omega R < v_{\text{CM}}$.
3. **Centro Instantáneo de Rotación (CIR / Eje instantáneo de rotación, p. 28):**
   - Punto respecto al cual el cuerpo rígido solo rota en ese instante (velocidad instantánea nula).
   - Geométricamente se ubica en la intersección de las rectas perpendiculares a las velocidades de dos puntos no colineales ($\vec{v}_P \perp \vec{r}_{P,\text{CIR}}$ y $\vec{v}_Q \perp \vec{r}_{Q,\text{CIR}}$).
   - Relación con el centro de masa: $V_{\text{CM}} = \omega \cdot d$.
4. **Criterio numérico de la guía (P3, P5, P9, P10):**
   - La guía trunca $\pi \approx 3{,}14$ en varios problemas (P3, P5, P9 y P10) y utiliza las razones del triángulo $3\text{-}4\text{-}5$ ($\sin 37^\circ = \cos 53^\circ = 0{,}6$ y $\cos 37^\circ = \sin 53^\circ = 0{,}8$) en P10.

---

## Índice de páginas del PDF

| PDF | Página impresa | Contenido |
|---|---|---|
| `p02` | 1 | Enunciados P1–P5 (Cinemática de la rotación del cuerpo rígido) |
| `p03` | 2 | Enunciados P6–P8 (CIR en cuerpo plano y discos a–f) |
| `p04` | 3 | Enunciados P9–P12 (Cilindro con ranura, lámina, rueda con deslizamiento, escalera) |
| `p19` | 18 | Respuestas oficiales P1–P5 |
| `p20` | 19 | Respuestas oficiales P7–P12 (P6 no tiene respuesta impresa por ser gráfico) |

---

## Respuestas oficiales P1–P12 (transcriptas de p19–p20)

| P | Respuesta oficial impresa en la guía | Valor analítico exacto / con $\pi\approx 3{,}14$ | Estado / Nota |
|---|---|---|---|
| **1** | $\|\omega\| = 8{,}17\text{ s}^{-1}$; $\|\mathbf{v}\| = 122{,}55\text{ cm/s}$; $\|a_n\| = 10\text{ m/s}^2$; $\|a_t\| = 0$ | Exacto: $\omega = 8{,}168\text{ s}^{-1}$, $v = 122{,}52\text{ cm/s}$, $a_n = 10{,}01\text{ m/s}^2$ | Guía multiplica usando $\omega = 8{,}17\text{ s}^{-1}$ ($8{,}17\cdot 15 = 122{,}55\text{ cm/s}$; $8{,}17^2\cdot 0{,}15 = 10{,}01 \approx 10\text{ m/s}^2$). |
| **2** | a) $\|\omega\| = 36\text{ min}^{-1}$ · b) $n = 43{,}45\text{ vueltas}$ ⚠️ | a) $36\text{ min}^{-1}$ ($0{,}6\text{ s}^{-1} \approx 3{,}77\text{ rad/s}$) · b) **$273\text{ vueltas}$** | **Errata oficial en b):** la guía divide erróneamente $273 / (2\pi) = 43{,}449 \approx 43{,}45$, tratando $\Delta\theta = 273\text{ rev}$ como si estuviera en radianes. |
| **3** | a) $\|\gamma\| = 5{,}024\text{ s}^{-2}$ · b) $\|\omega\| = 113{,}04\text{ s}^{-1}$ · c) $\|f_f\| = 1080\text{ r.p.m.}$ · d) $\|v(0)\| = 1{,}256\text{ m/s}$, $\|v(20)\| = 11{,}304\text{ m/s}$ · e) $\|a_t(0)\| = 0{,}5\text{ m/s}^2$, $\|a_n(0)\| = 15{,}78\text{ m/s}^2$, $\|a_t(20)\| = 0{,}5\text{ m/s}^2$, $\|a_n(20)\| = 1277{,}8\text{ m/s}^2$ · f) $t = 7{,}91\text{ s}$ | Con $\pi \approx 3{,}14$: $\omega_0 = 12{,}56$, $\gamma = 5{,}024$, $\omega_f = 113{,}04$, $a_t = 0{,}5024\text{ m/s}^2$, $a_n(0) = 15{,}775$, $a_n(20) = 1277{,}804$. Con $\pi$ exacto: $\gamma = 5{,}027$, $\omega_f = 113{,}10$, $a_n(0) = 15{,}79$, $a_n(20) = 1279{,}1$. | **Usa $\pi \approx 3{,}14$** en todos los incisos. Además, en f) $380/48 = 7{,}91\overline{6}\text{ s}$ se trunca a $7{,}91\text{ s}$ (redondeado sería $7{,}92\text{ s}$), y en e) $a_t = 0{,}5024\text{ m/s}^2$ se redondea a $0{,}5\text{ m/s}^2$. |
| **4** | a) $\|\omega_0\| = 5{,}34\text{ s}^{-1}$; $f = 0{,}85\text{ s}^{-1} = 0{,}85\text{ Hz}$ · b) $\|\gamma\| = 0{,}267\text{ s}^{-2}$ · c) $\|a_t\| = 2{,}67\text{ cm/s}$ ⚠️; $\|a_n\| = 285{,}15\text{ cm/s}^2$ | Exacto: $\omega_0 = 5{,}341\text{ s}^{-1}$, $\gamma = 0{,}2670\text{ s}^{-2}$, $a_t = 2{,}670\text{ cm/s}^2$, $a_n(0) = 285{,}23\text{ cm/s}^2$ (con $\omega_0 = 5{,}34$: $285{,}156\text{ cm/s}^2$) | **Errata oficial de unidad en c):** imprime `cm/s` en lugar de `cm/s²` para $\|a_t\|$. Además $a_n(0)$ corresponde a $5{,}34^2\cdot 10 = 285{,}156$ truncado a $285{,}15\text{ cm/s}^2$. |
| **5** | a) $\|\omega\| = 573{,}25^\circ/\text{s} = 10\text{ rad/s}$ · b) $\|\gamma\| = 2{,}512\text{ s}^{-2}$ · c) $\|a\| = 1{,}256\text{ m/s}^2$; $\|\omega\| = 25{,}12\text{ s}^{-1}$ | Con $\pi \approx 3{,}14$: $10 \cdot 180 / 3{,}14 = 573{,}248^\circ/\text{s}$; $\gamma = 40\cdot 3{,}14/50 = 2{,}512\text{ s}^{-2}$; $a_t = 1{,}256\text{ m/s}^2$; $\omega_f = 25{,}12\text{ s}^{-1}$. Con $\pi$ exacto: $572{,}96^\circ/\text{s}$; $2{,}513\text{ s}^{-2}$; $1{,}257\text{ m/s}^2$; $25{,}13\text{ s}^{-1}$. | **Usa $\pi \approx 3{,}14$** en todos los incisos. |
| **6** | *(Sin respuesta impresa — construcción gráfica)* | a) y b): intersección de las rectas perpendiculares a $\vec{v}_P$ y $\vec{v}_Q$ trazadas por $P$ y $Q$, consistente con $\vec{\omega}$ saliente ($\odot$, antihorario). | Se audita la coherencia geométrica $\vec{v}_P = \vec{\omega}\times\vec{r}_{P,\text{CIR}}$ y $\vec{v}_Q = \vec{\omega}\times\vec{r}_{Q,\text{CIR}}$. |
| **7** | a) $\|\omega\| = 50\text{ s}^{-1}$ · b) $\|\gamma\| = 5\text{ s}^{-2}$ · c) $\|x\| = 100\text{ m}$ | Exacto: $\omega_0 = 50\text{ s}^{-1}$; $\gamma = 2500 / (160\pi) = 4{,}974\text{ s}^{-2}$ (con $\pi=3{,}14$: $4{,}976\text{ s}^{-2}$); $x = 32\pi = 100{,}53\text{ m}$ (con $\pi=3{,}14$: $100{,}48\text{ m}$). | **Redondeo oficial en b) y c):** la guía redondea $\gamma \approx 4{,}974 \to 5\text{ s}^{-2}$ y luego (o independientemente) $x \approx 100{,}53 \to 100\text{ m}$ (consistente con $a = \gamma R = 2\text{ m/s}^2 \Rightarrow x = v_0^2/(2a) = 100\text{ m}$). |
| **8** | a) Traslación pura · b) $\mathbf{r} = 0$ (rotación pura), $\|\omega\| = 1\text{ s}^{-1}$ · c) $\mathbf{r} = 5\text{ cm}\,\mathbf{j}$, $\|\omega\| = 2\text{ s}^{-1}$ · d) $\mathbf{r} = 15\text{ cm}\,(-\mathbf{j})$, $\|\omega\| = 0{,}4\text{ s}^{-1}$ · e) incompatibles · f) $\mathbf{r} = 6{,}66\text{ cm/s}\,(-\mathbf{j})$ ⚠️, $\|\omega\| = 0{,}6\text{ s}^{-1}$ | a) $\omega=0$, traslación pura $+10\,\check{i}\text{ cm/s}$ · b) $\omega = 1\text{ s}^{-1}$ (hor.), $\vec{r}_{\text{CIR}} = \vec{0}$ · c) $\vec{v}_{\text{sup}}=+10\,\check{i}$, $\vec{v}_{\text{centro}}=-10\,\check{i} \Rightarrow \omega = 2\text{ s}^{-1}$ (hor.), $\vec{r}_{\text{CIR}} = +5\text{ cm}\,\check{j}$ · d) $\vec{v}_{\text{sup}}=+10\,\check{i}$, $\vec{v}_{\text{inf}}=+2\,\check{i} \Rightarrow \omega = 0{,}4\text{ s}^{-1}$ (hor.), $\vec{r}_{\text{CIR}} = -15\text{ cm}\,\check{j}$ · e) $\vec{v}_{\text{sup}}\cdot\hat{u} \neq \vec{v}_{\text{der}}\cdot\hat{u}$ (viola rigidez) · f) $\vec{v}_{\text{sup}}=+10\,\check{i}$, $\vec{v}_{\text{inf}}=-2\,\check{i} \Rightarrow \omega = 0{,}6\text{ s}^{-1}$ (hor.), $\vec{r}_{\text{CIR}} = -20/3\text{ cm}\,\check{j} \approx -6{,}67\text{ cm}\,\check{j}$. | **Detalles críticos en P8:** (1) En **8c**, la flecha inferior $\vec{v}_1$ nace en el **centro** del disco apuntando hacia la **izquierda** ($-10\,\check{i}$). (2) En **8d**, el CIR está **fuera del disco** ($15\text{ cm}$ debajo del centro, $5\text{ cm}$ debajo del borde inferior). (3) En **8f**, hay **errata oficial de unidad** (`cm/s` en lugar de `cm`) y truncado a $6{,}66\text{ cm}$ ($20/3 = 6{,}666\dots \to 6{,}67\text{ cm}$). |
| **9** | a) $\mathbf{v}_B = 25{,}12\text{ cm/s}\,\mathbf{i}$ · b) $\|\mathbf{v}_A\| = 8{,}88\text{ cm/s}$, $\alpha = -45^\circ$ · c) $\mathbf{v}_C = -12{,}56\text{ cm/s}\,\mathbf{i}$ | Con $\pi \approx 3{,}14$: $\omega = 3{,}14\text{ s}^{-1}$ (hor.), CIR en $(0,-2)\text{ cm}$: $\vec{v}_B = 3{,}14\cdot 8\,\check{i} = 25{,}12\,\check{i}\text{ cm/s}$; $\vec{v}_A = (6{,}28\,\check{i} - 6{,}28\,\check{j})\text{ cm/s}$, $\|\vec{v}_A\| = 8{,}88\text{ cm/s}$, $\alpha = -45^\circ$; $\vec{v}_C = -3{,}14\cdot 4\,\check{i} = -12{,}56\,\check{i}\text{ cm/s}$. (Con $\pi$ exacto: $25{,}13$; $8{,}89$; $-12{,}57$). | **Usa $\pi \approx 3{,}14$** en todos los incisos. |
| **10** | a) $\mathbf{v}_B = -3{,}42\text{ cm/s}\,\mathbf{i} + 4{,}56\text{ cm/s}\,\mathbf{j}$ · b) Sobre el segmento $AB$ a $3{,}18\text{ cm}$ de $A$ | Con $\pi \approx 3{,}14$ y triángulo $3\text{-}4\text{-}5$ ($\cos 53^\circ = 0{,}6$, $\sin 53^\circ = 0{,}8$): $\vec{v}_A = 6\,\check{i} - 8\,\check{j}$, $\omega = 3{,}14\text{ s}^{-1}$ ($+\check{k}$): $\vec{v}_B = (6 - 9{,}42)\,\check{i} + (-8 + 12{,}56)\,\check{j} = -3{,}42\,\check{i} + 4{,}56\,\check{j}\text{ cm/s}$. $d_{\text{CIR},A} = 10/3{,}14 = 3{,}185 \approx 3{,}18\text{ cm}$. | **Usa $\pi \approx 3{,}14$ y terna $3\text{-}4\text{-}5$** ($\sin 37^\circ = \cos 53^\circ = 0{,}6$, $\cos 37^\circ = \sin 53^\circ = 0{,}8$). |
| **11** | $\|\mathbf{v}_P\| = 173{,}15\text{ cm/s}$, $\alpha = 30^\circ$; $\mathbf{v}_Q = -50\text{ cm/s}\,\mathbf{i}$ | $\vec{v}_C = 100\,\check{i}\text{ cm/s}$, $\vec{\omega} = -5\,\check{k}\text{ s}^{-1}$: $\vec{v}_P = 150\,\check{i} + 50\sqrt{3}\,\check{j} = 150\,\check{i} + 86{,}60\,\check{j}\text{ cm/s}$, $\|\vec{v}_P\| = 100\sqrt{3} = 173{,}21\text{ cm/s}$, $\theta = 30^\circ$. $\vec{v}_Q = -50\,\check{i}\text{ cm/s}$. CIR en $(0, -20\text{ cm})$ respecto de $C$. | **Redondeo en la guía:** $\sqrt{3} \approx 1{,}73$ ($\cos 30^\circ \approx 0{,}865$) produce $v_{Py} = 86{,}5\text{ cm/s}$ y $\|\vec{v}_P\| = \sqrt{150^2 + 86{,}5^2} = 173{,}15\text{ cm/s}$. |
| **12** | a) $\mathbf{v}_B = 2{,}25\text{ m/s}\,\mathbf{i}$, $\|\mathbf{v}_B\| = 2{,}25\text{ m/s}$ · b) $\mathbf{v}_C = 1{,}125\text{ m/s}\,\mathbf{i} - 1{,}5\text{ m/s}\,\mathbf{j}$, $\|\mathbf{v}_C\| = 1{,}875\text{ m/s}$ | $x_B = 4\text{ m}$, $\omega = 3/4 = 0{,}75\text{ s}^{-1}$ ($+\check{k}$), $\text{CIR} = (4, 3)\text{ m}$: $\vec{v}_B = 2{,}25\,\check{i}\text{ m/s}$; $\vec{v}_C = (1{,}125\,\check{i} - 1{,}5\,\check{j})\text{ m/s}$; $\|\vec{v}_C\| = 1{,}875\text{ m/s}$. | Exacto sin aproximaciones. |

---

## Detalle de erratas y convenciones de cálculo para auditoría

1. **P2 inciso b (`273` vs `43,45`):**
   - El cálculo en revoluciones directas es $n = \omega_0 t + \frac{1}{2}\gamma t^2 = 120\text{ min}^{-1} \cdot 3{,}5\text{ min} - \frac{1}{2}\cdot 24\text{ min}^{-2}\cdot (3{,}5\text{ min})^2 = 420 - 147 = 273\text{ vueltas}$.
   - El texto del ejercicio y el simulador deben publicar **$273\text{ vueltas}$** como resultado correcto y documentar explícitamente en nota didáctica/trampa que la guía imprime $43{,}45\text{ vueltas}$ por un error de conversión ($273 / (2\pi) = 43{,}45$).
2. **Aproximación $\pi \approx 3{,}14$ (P3, P5, P9, P10):**
   - Documentar explícitamente en nota que la guía utiliza $\pi \approx 3{,}14$ (y en P3 f trunca $380/48 = 7{,}9167 \to 7{,}91\text{ s}$; en P4 c redondea $\omega_0 = 5{,}34\text{ s}^{-1}$ y trunca $a_n(0) = 285{,}156 \to 285{,}15\text{ cm/s}^2$).
   - Los textos y simulaciones deben ser coherentes entre sí en los valores mostrados y documentar la diferencia frente a $\pi$ exacto cuando corresponda.
3. **P4 inciso c (`cm/s` vs `cm/s²`):**
   - El ejercicio debe publicar $|a_t| = 2{,}67\text{ cm/s}^2$ (unidad correcta de aceleración) y señalar en nota/trampa la errata tipográfica de la guía (`2,67 cm/s`).
4. **P7 incisos b y c (redondeos `5 s⁻²` y `100 m`):**
   - El valor analítico exacto es $|\gamma| = 4{,}974\text{ s}^{-2}$ (o $4{,}976\text{ s}^{-2}$ con $\pi=3{,}14$) y $|x| = 100{,}53\text{ m}$ (o $100{,}48\text{ m}$ con $\pi=3{,}14$). Debe explicarse claramente el redondeo oficial a $5\text{ s}^{-2}$ y $100\text{ m}$.
5. **P8 incisos d y f (posición del CIR fuera del disco y errata de unidad):**
   - En **8d**, $\vec{r}_{\text{CIR}} = -15\text{ cm}\,\check{j}$ queda **fuera del contorno físico** del disco ($R = 10\text{ cm}$), algo válido en cinemática del cuerpo rígido.
   - En **8f**, $\vec{r}_{\text{CIR}} = -\frac{20}{3}\text{ cm}\,\check{j} \approx -6{,}67\text{ cm}\,\check{j}$ (la guía trunca a $6{,}66$ e imprime erróneamente `cm/s` en lugar de `cm`). Debe quedar documentada la errata de unidad.
6. **P11 (`173,15 cm/s` vs `173,21 cm/s`):**
   - Con $\sqrt{3}$ exacto, $|\vec{v}_P| = 100\sqrt{3} \approx 173{,}21\text{ cm/s}$. La guía imprime $173{,}15\text{ cm/s}$ por usar $\sqrt{3} \approx 1{,}73$ ($\cos 30^\circ \approx 0{,}865$). Debe documentarse la diferencia de redondeo.
