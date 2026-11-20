// Chequeo de superposiciones en las simulaciones (Regla #6 de AGENTS.md). Corre en el navegador.
//
// Con `npm run dev` abierto, en la consola del navegador:
//   const c = await import('/scripts/audit/check_canvas.js');
//   c.selfTest();   // debe dar ok: true
//   await c.check({
//     route: '#/fisica1/dinamica-punto/dinamica-05',
//     groups: [['Fig. a', 'Fig. b', 'Fig. c', 'Fig. d'], ['Diagrama General', 'Cuerpos Aislados']],
//   });
//
// `groups` son los textos de los botones de la simulación; se prueban todas las combinaciones.
// Los controles deslizantes de la simulación se prueban en su valor actual, en el mínimo y en el máximo.
// Para cada ancho hay que achicar la ventana y volver a correrlo. El canvas mide unos 280 px con
// una ventana de 375 px, 570 px con 800 px y 810 px con 1400 px.
//
// Detecta: recuadros que se pisan sin que uno contenga al otro, textos que se pisan, textos que cortan
// un recuadro, y textos o recuadros que se salen del canvas.
// NO detecta: flechas que tapan rótulos, ni nada de lo que esté dibujado rotado (esos elementos se
// cuentan en `skippedRotated`). Tampoco si la física es correcta: hay que mirar las capturas igual.
// Puede dar falsos positivos con recuadros decorativos, como un piso dibujado con fillRect.

const frames = new WeakMap();

function currentFrame(canvas) {
  if (!frames.has(canvas)) frames.set(canvas, { rects: [], texts: [], arrows: [], skippedRotated: 0 });
  return frames.get(canvas);
}

function arrowPointToCss(ctx, x, y) {
  const m = ctx.getTransform();
  const canvas = ctx.canvas;
  const sx = canvas.clientWidth ? canvas.width / canvas.clientWidth : 1;
  const sy = canvas.clientHeight ? canvas.height / canvas.clientHeight : 1;
  return { x: (m.a * x + m.c * y + m.e) / sx, y: (m.b * x + m.d * y + m.f) / sy };
}

function segIntersectsBox(x1, y1, x2, y2, rx, ry, rw, rh) {
  if (rw <= 0 || rh <= 0) return false;
  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const checks = [
    [-dx, x1 - rx],
    [dx, rx + rw - x1],
    [-dy, y1 - ry],
    [dy, ry + rh - y1],
  ];
  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-8) {
      if (q < 0) return false;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return t0 <= t1;
}

// Pasa un rectángulo a píxeles CSS del canvas, según la transformación actual
function toCss(ctx, x, y, w, h) {
  const m = ctx.getTransform();
  if (Math.abs(m.b) > 1e-6 || Math.abs(m.c) > 1e-6) return null; // rotado
  const canvas = ctx.canvas;
  const sx = canvas.clientWidth ? canvas.width / canvas.clientWidth : 1;
  const sy = canvas.clientHeight ? canvas.height / canvas.clientHeight : 1;
  const x1 = (m.a * x + m.e) / sx;
  const y1 = (m.d * y + m.f) / sy;
  const x2 = (m.a * (x + w) + m.e) / sx;
  const y2 = (m.d * (y + h) + m.f) / sy;
  return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
}

function addRect(ctx, x, y, w, h, name) {
  const canvas = ctx.canvas;
  const box = toCss(ctx, x, y, w, h);
  const frame = currentFrame(canvas);
  if (!box) {
    frame.skippedRotated++;
    return;
  }
  // Un rectángulo que cubre todo el canvas es el fondo: empieza un cuadro nuevo
  if (box.w >= canvas.clientWidth - 1 && box.h >= canvas.clientHeight - 1) {
    frames.set(canvas, { rects: [], texts: [], arrows: [], skippedRotated: 0 });
    return;
  }
  // Bandas de fondo de ancho completo (cielo, suelo, ruta) no compiten como cajas
  if ((name === 'fillRect' || name === 'clearRect') && box.w >= canvas.clientWidth - 4 && box.x <= 2) {
    return;
  }
  if (box.w > 25 && box.h > 8) frame.rects.push(box);
}

export function install() {
  const P = CanvasRenderingContext2D.prototype;
  if (P.__checkCanvasInstalled) return;
  P.__checkCanvasInstalled = true;
  if (typeof HTMLCanvasElement !== 'undefined') {
    for (const prop of ['width', 'height']) {
      const desc = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, prop);
      if (desc && desc.set && desc.get) {
        const origSet = desc.set;
        const origGet = desc.get;
        Object.defineProperty(HTMLCanvasElement.prototype, prop, {
          configurable: true,
          enumerable: desc.enumerable ?? true,
          get() {
            return origGet.call(this);
          },
          set(val) {
            origSet.call(this, val);
            frames.set(this, { rects: [], texts: [], arrows: [], skippedRotated: 0 });
          },
        });
      }
    }
  }
  for (const name of ['roundRect', 'rect', 'fillRect', 'strokeRect', 'clearRect']) {
    const original = P[name];
    P[name] = function (x, y, w, h, ...rest) {
      addRect(this, x, y, w, h, name);
      return original.call(this, x, y, w, h, ...rest);
    };
  }
  const fillText = P.fillText;
  P.fillText = function (text, x, y, ...rest) {
    const frame = currentFrame(this.canvas);
    const t = this.measureText(text);
    // actualBoundingBox ya tiene en cuenta textAlign y textBaseline
    const box = toCss(
      this,
      x - t.actualBoundingBoxLeft,
      y - t.actualBoundingBoxAscent,
      t.actualBoundingBoxLeft + t.actualBoundingBoxRight,
      t.actualBoundingBoxAscent + t.actualBoundingBoxDescent
    );
    if (box) frame.texts.push({ ...box, text: String(text) });
    else frame.skippedRotated++;
    return fillText.call(this, text, x, y, ...rest);
  };
  if (typeof window !== 'undefined') {
    window.__checkCanvasAddArrow = function (ctx, x1, y1, x2, y2, ownPillCss = null) {
      if (!ctx || !ctx.canvas) return;
      const frame = currentFrame(ctx.canvas);
      const p1 = arrowPointToCss(ctx, x1, y1);
      const p2 = arrowPointToCss(ctx, x2, y2);
      frame.arrows.push({ x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, ownPillCss });
    };
  }
}

const TOLERANCE = 1;
const hit = (a, b) =>
  a.x < b.x + b.w - TOLERANCE && b.x < a.x + a.w - TOLERANCE && a.y < b.y + b.h - TOLERANCE && b.y < a.y + a.h - TOLERANCE;
const inside = (a, b) =>
  a.x >= b.x - TOLERANCE && a.y >= b.y - TOLERANCE && a.x + a.w <= b.x + b.w + TOLERANCE && a.y + a.h <= b.y + b.h + TOLERANCE;
const label = (r) => `[${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.w)}x${Math.round(r.h)}]`;
const uniqueRects = (rects) => [...new Map(rects.map((r) => [label(r), r])).values()];

export function collectDomOverlays(canvas) {
  const parent = canvas.parentElement;
  if (!parent || !canvas.getBoundingClientRect) return [];
  const cvRect = canvas.getBoundingClientRect();
  const W = canvas.clientWidth || cvRect.width;
  const H = canvas.clientHeight || cvRect.height;
  if (W <= 0 || H <= 0) return [];

  const overlays = [];
  const overlayEls = [];
  for (const el of parent.querySelectorAll('*')) {
    if (el === canvas || el.contains(canvas)) continue;
    if (overlayEls.some((anc) => anc.contains(el))) continue;
    const st = getComputedStyle(el);
    if (st.position !== 'absolute' && st.position !== 'fixed') continue;
    if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) <= 0.05) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 10 || r.height <= 10) continue;
    const x = r.left - cvRect.left;
    const y = r.top - cvRect.top;
    const w = r.width;
    const h = r.height;
    const isTransparentFullWrapper =
      w >= W * 0.85 &&
      h >= H * 0.85 &&
      (st.backgroundColor === 'rgba(0, 0, 0, 0)' || st.backgroundColor === 'transparent') &&
      parseFloat(st.borderTopWidth || '0') === 0;
    if (isTransparentFullWrapper) continue;
    const ov = { x, y, w, h };
    if (ov.x < W && ov.x + ov.w > 0 && ov.y < H && ov.y + ov.h > 0) {
      overlayEls.push(el);
      overlays.push(ov);
    }
  }
  return overlays;
}

export function analyze(canvas) {
  const frame = currentFrame(canvas);
  const rects = uniqueRects(frame.rects);
  const texts = frame.texts;
  const arrows = frame.arrows || [];
  const overlays = collectDomOverlays(canvas);
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;
  const issues = [];
  const outside = (b) => b.x < -TOLERANCE || b.y < -TOLERANCE || b.x + b.w > W + TOLERANCE || b.y + b.h > H + TOLERANCE;
  const samePill = (r, p) =>
    p && Math.abs(r.x - p.x) < 4 && Math.abs(r.y - p.y) < 4 && Math.abs(r.w - p.w) < 4 && Math.abs(r.h - p.h) < 4;
  const textInOwnPill = (t, p) =>
    p && t.x >= p.x - 3 && t.y >= p.y - 3 && t.x + t.w <= p.x + p.w + 3 && t.y + t.h <= p.y + p.h + 3;
  const touchesOrHits = (a, b) =>
    a.x < b.x + b.w + 1 && b.x < a.x + a.w + 1 && a.y < b.y + b.h + 1 && b.y < a.y + a.h + 1;

  if (W >= 200 && H > 0 && H < 240) {
    issues.push(`canvas colapsado verticalmente (${W}x${H})`);
  }

  rects.forEach((a, i) => {
    if (outside(a)) issues.push(`recuadro fuera del canvas ${label(a)}`);
    for (const b of rects.slice(i + 1)) {
      if (hit(a, b) && !inside(a, b) && !inside(b, a)) issues.push(`recuadros que se pisan ${label(a)} y ${label(b)}`);
    }
  });

  const pillRects = rects.filter((r) => r.h <= 34 && r.w <= 280 && texts.some((t) => inside(t, r)));
  pillRects.forEach((a, i) => {
    for (const b of pillRects.slice(i + 1)) {
      if (touchesOrHits(a, b) && !inside(a, b) && !inside(b, a)) {
        issues.push(`etiquetas pegadas/solapadas ${label(a)} y ${label(b)}`);
      }
    }
  });

  texts.forEach((t, i) => {
    if (/[\u20D0-\u20FF\u030C]/.test(t.text)) {
      issues.push(`marca combinante rota en canvas "${t.text}"`);
    }
    if (outside(t)) issues.push(`texto fuera del canvas "${t.text}"`);
    for (const r of rects) {
      if (hit(t, r) && !inside(t, r)) issues.push(`"${t.text}" corta el recuadro ${label(r)}`);
    }
    for (const u of texts.slice(i + 1)) {
      if (hit(t, u)) issues.push(`textos que se pisan "${t.text}" y "${u.text}"`);
    }
  });

  arrows.forEach((a) => {
    for (const t of texts) {
      if (textInOwnPill(t, a.ownPillCss)) continue;
      if (segIntersectsBox(a.x1, a.y1, a.x2, a.y2, t.x - 1, t.y - 1, t.w + 2, t.h + 2)) {
        issues.push(`flecha atraviesa texto "${t.text}"`);
      }
    }
    for (const r of rects) {
      if (r.w > 220 || r.h > 36) continue;
      if (samePill(r, a.ownPillCss)) continue;
      if (segIntersectsBox(a.x1, a.y1, a.x2, a.y2, r.x + 1, r.y + 1, Math.max(1, r.w - 2), Math.max(1, r.h - 2))) {
        issues.push(`flecha atraviesa recuadro ${label(r)}`);
      }
    }
  });

  for (const ov of overlays) {
    for (const t of texts) {
      if (hit(ov, t)) issues.push(`overlay DOM cubre texto "${t.text}"`);
    }
    for (const r of rects) {
      if (r.w >= W * 0.85 && r.h >= H * 0.85) continue;
      if (hit(ov, r)) issues.push(`overlay DOM cubre recuadro ${label(r)}`);
    }
    for (const a of arrows) {
      if (segIntersectsBox(a.x1, a.y1, a.x2, a.y2, ov.x, ov.y, ov.w, ov.h)) {
        issues.push(`overlay DOM cubre flecha`);
      }
    }
  }

  const literalUnderscoreTexts = [
    ...new Set(texts.filter((t) => /[A-Za-zμωΔ]_[A-Za-z0-9]/.test(t.text)).map((t) => t.text)),
  ];

  const gctx = canvas.__guardedCtx;
  const guardTeleports = gctx?.__guardTeleports || [];
  const guardDrops = gctx?.__guardDrops || [];
  for (const t of guardTeleports) {
    if (t.dist > 45) {
      issues.push(`guard desplazó ${t.kind}${t.text ? ` "${t.text}"` : ''} (${t.dist}px)`);
    }
  }

  return {
    rects: rects.length,
    texts: texts.length,
    arrows: arrows.length,
    overlays: overlays.length,
    skippedRotated: frame.skippedRotated,
    guardTeleports: guardTeleports.length,
    guardDrops: guardDrops.length,
    literalUnderscoreTexts,
    issues: [...new Set(issues)],
  };
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findButton(text) {
  return [...document.querySelectorAll('button')].find((b) => b.innerText.trim() === text);
}

// Controles deslizantes de la simulación: los del contenedor más cercano al canvas que tenga alguno
function findSliders(canvas) {
  let el = canvas.parentElement;
  for (let i = 0; el && i < 6; i++, el = el.parentElement) {
    const found = el.querySelectorAll('input[type=range]');
    if (found.length) return [...found];
  }
  return [];
}

function setSlider(input, value) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

function combinations(groups) {
  return groups.reduce((acc, group) => acc.flatMap((combo) => group.map((item) => [...combo, item])), [[]]);
}

export async function check({ route, groups = [], settle = 450, canvasIndex = 0 } = {}) {
  install();
  if (route) {
    // Se pasa por otra ruta para que la simulación se monte y dibuje con el chequeo instalado
    location.hash = '#/';
    await wait(300);
    location.hash = route;
  }
  let canvas;
  for (let i = 0; i < 40 && !canvas; i++) {
    await wait(250);
    canvas = document.querySelectorAll('canvas')[canvasIndex];
  }
  if (!canvas) throw new Error('No se encontró el canvas');
  await wait(settle);

  const missing = groups.flat().filter((text) => !findButton(text));
  if (missing.length) throw new Error(`No se encontraron los botones: ${missing.join(', ')}`);

  const sliders = findSliders(canvas);
  const originals = sliders.map((s) => s.value);
  const sliderStates = sliders.length
    ? [
        { name: 'valor actual', values: originals },
        { name: 'mínimo', values: sliders.map((s) => s.min) },
        { name: 'máximo', values: sliders.map((s) => s.max) },
      ]
    : [{ name: 'sin controles', values: [] }];

  const results = [];
  for (const combo of combinations(groups)) {
    for (const state of sliderStates) {
      sliders.forEach((s, i) => setSlider(s, state.values[i]));
      for (const text of combo) findButton(text).click();
      await wait(settle);
      const result = analyze(canvas);
      results.push({ view: [...combo, state.name].join(' / '), ...result });
    }
  }
  sliders.forEach((s, i) => setSlider(s, originals[i]));

  return {
    canvas: `${canvas.clientWidth}x${canvas.clientHeight}`,
    views: results.length,
    emptyViews: results.filter((r) => r.rects + r.texts === 0).map((r) => r.view),
    skippedRotated: Math.max(0, ...results.map((r) => r.skippedRotated)),
    issues: results.filter((r) => r.issues.length).map((r) => ({ view: r.view, issues: r.issues })),
  };
}

// Control negativo: un dibujo con errores a propósito tiene que marcarlos todos
export function selfTest() {
  install();
  const wrapper = document.createElement('div');
  wrapper.style.cssText = 'position:fixed;left:-9999px;top:0;width:200px;height:250px;opacity:1;visibility:visible';
  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 250;
  canvas.style.cssText = 'width:200px;height:250px;display:block';
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:absolute;left:10px;top:82px;width:60px;height:16px;background:#000';
  overlay.textContent = 'HUD';
  wrapper.appendChild(canvas);
  wrapper.appendChild(overlay);
  document.body.appendChild(wrapper);

  const ctx = canvas.getContext('2d');
  ctx.__bypassLayoutGuard = true;
  ctx.fillRect(0, 0, 200, 250); // fondo: empieza un cuadro nuevo
  ctx.roundRect(10, 10, 50, 30, 4); // se pisa con el siguiente
  ctx.roundRect(40, 20, 50, 30, 4);
  ctx.roundRect(170, 60, 50, 20, 4); // se sale por la derecha
  ctx.roundRect(100, 5, 60, 40, 4); // contiene al texto siguiente: correcto
  ctx.font = '10px monospace';
  ctx.fillText('ok', 110, 25);
  ctx.fillText('corta', 5, 40); // corta el primer recuadro
  ctx.fillText('uno', 120, 80); // se pisa con el siguiente
  ctx.fillText('dos', 125, 82);
  ctx.fillText('flecha', 15, 130);
  ctx.fillText('tapado', 15, 92);
  ctx.fillText('v\u20D7', 175, 20);
  if (typeof window !== 'undefined' && window.__checkCanvasAddArrow) {
    window.__checkCanvasAddArrow(ctx, 5, 126, 80, 126, null);
  }
  const { issues } = analyze(canvas);
  wrapper.remove();
  const expected = [
    'recuadros que se pisan',
    'recuadro fuera del canvas',
    '"corta" corta',
    'textos que se pisan "uno" y "dos"',
    'flecha atraviesa texto "flecha"',
    'overlay DOM cubre texto "tapado"',
    'marca combinante rota en canvas',
  ];
  const missing = expected.filter((e) => !issues.some((i) => i.includes(e)));
  const falseAlarm = issues.some((i) => i.includes('"ok"'));
  return { ok: missing.length === 0 && !falseAlarm, missing, falseAlarm, issues };
}
