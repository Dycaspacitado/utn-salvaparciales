/**
 * Guardia universal de diseño para Canvas 2D.
 * Evita recortes en bordes del lienzo, solapes entre recuadros, textos cortando bordes
 * y colisiones entre rótulos en todas las simulaciones (Claro/Oscuro, 280–810+ px).
 */

interface CssBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PlacedTextCss extends CssBox {
  text: string;
}

interface RectShiftEntry {
  orig: CssBox;
  dx: number;
  dy: number;
  wRatio: number;
  hRatio: number;
}

interface GuardedContext extends CanvasRenderingContext2D {
  __layoutGuardInstalled?: boolean;
  __placedRects?: CssBox[];
  __placedTextsCss?: PlacedTextCss[];
  __rectShifts?: RectShiftEntry[];
  __placedBoxes?: Array<{ x: number; y: number; w: number; h: number; kind: 'pill' | 'text' }>;
  __placedSegments?: Array<{ x1: number; y1: number; x2: number; y2: number }>;
  __placedSegmentsCss?: Array<{ x1: number; y1: number; x2: number; y2: number; pad?: number }>;
  __guardTeleports?: Array<{ kind: 'text' | 'rect'; text?: string; dx: number; dy: number; dist: number }>;
  __guardDrops?: Array<{ text: string; x: number; y: number }>;
  __inVectorArrow?: boolean;
  __bypassLayoutGuard?: boolean;
  __pendingArrows?: unknown[];
  __flushArrowsScheduled?: boolean;
}

const protoMethods = {
  installed: false,
  getContext: null as HTMLCanvasElement['getContext'] | null,
};

function segIntersectsBoxCss(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  rx: number,
  ry: number,
  rw: number,
  rh: number
): boolean {
  if (rw <= 0 || rh <= 0) return false;
  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const checks: Array<[number, number]> = [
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

function resetFrameState(ctx: GuardedContext) {
  ctx.__placedRects = [];
  ctx.__placedTextsCss = [];
  ctx.__rectShifts = [];
  ctx.__placedBoxes = [];
  ctx.__placedSegments = [];
  ctx.__placedSegmentsCss = [];
  ctx.__guardTeleports = [];
  ctx.__guardDrops = [];
  ctx.__pendingArrows = [];
  ctx.__flushArrowsScheduled = false;
  if (ctx.canvas) {
    (ctx.canvas as unknown as { __activeVectorLabels?: string[] }).__activeVectorLabels = [];
  }
}

function getScaleInfo(ctx: CanvasRenderingContext2D) {
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : new DOMMatrix([1, 0, 0, 1, 0, 0]);
  const canvas = ctx.canvas;
  const W = canvas?.clientWidth || 0;
  const H = canvas?.clientHeight || 0;
  const sx = canvas && W ? canvas.width / W : 1;
  const sy = canvas && H ? canvas.height / H : 1;
  const rotated = Math.abs(m.b) > 1e-6 || Math.abs(m.c) > 1e-6;
  return { m, canvas, W, H, sx, sy, rotated };
}

function toCssRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): { box: CssBox; x1: number; y1: number; x2: number; y2: number } | null {
  const { m, rotated, sx, sy } = getScaleInfo(ctx);
  if (rotated || Math.abs(m.a) < 1e-6 || Math.abs(m.d) < 1e-6) return null;
  const x1 = (m.a * x + m.e) / sx;
  const y1 = (m.d * y + m.f) / sy;
  const x2 = (m.a * (x + w) + m.e) / sx;
  const y2 = (m.d * (y + h) + m.f) / sy;
  return {
    box: { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) },
    x1,
    y1,
    x2,
    y2,
  };
}

// Coincide con check_canvas.js (TOLERANCE = 1) usando un margen de seguridad levemente más estricto (pad = 0)
const boxesHit = (a: CssBox, b: CssBox, pad = 0): boolean =>
  a.x < b.x + b.w + pad &&
  b.x < a.x + a.w + pad &&
  a.y < b.y + b.h + pad &&
  b.y < a.y + a.h + pad;

const boxInside = (inner: CssBox, outer: CssBox, margin = 0.5): boolean =>
  inner.x >= outer.x + margin &&
  inner.y >= outer.y + margin &&
  inner.x + inner.w <= outer.x + outer.w - margin &&
  inner.y + inner.h <= outer.y + outer.h - margin;

const boxOutsideCanvas = (b: CssBox, W: number, H: number, pad = 1): boolean =>
  b.x < pad || b.y < pad || b.x + b.w > W - pad || b.y + b.h > H - pad;

const sameBoxApprox = (a: CssBox, b: CssBox): boolean =>
  Math.abs(a.x - b.x) < 1.5 &&
  Math.abs(a.y - b.y) < 1.5 &&
  Math.abs(a.w - b.w) < 1.5 &&
  Math.abs(a.h - b.h) < 1.5;

function measureTextCss(ctx: CanvasRenderingContext2D, text: string, x: number, y: number): CssBox | null {
  const t = ctx.measureText(text);
  const left = Number.isFinite(t.actualBoundingBoxLeft) ? t.actualBoundingBoxLeft : (ctx.textAlign === 'center' ? t.width / 2 : ctx.textAlign === 'right' || ctx.textAlign === 'end' ? t.width : 0);
  const right = Number.isFinite(t.actualBoundingBoxRight) ? t.actualBoundingBoxRight : (ctx.textAlign === 'center' ? t.width / 2 : ctx.textAlign === 'right' || ctx.textAlign === 'end' ? 0 : t.width);
  const fontMatch = /(\d+(?:\.\d+)?)px/.exec(ctx.font || '');
  const fallbackH = fontMatch ? parseFloat(fontMatch[1]) * 0.9 : 10;
  const ascent = Number.isFinite(t.actualBoundingBoxAscent) && t.actualBoundingBoxAscent + (t.actualBoundingBoxDescent || 0) > 0.5 ? t.actualBoundingBoxAscent : fallbackH * 0.8;
  const descent = Number.isFinite(t.actualBoundingBoxDescent) && t.actualBoundingBoxAscent + t.actualBoundingBoxDescent > 0.5 ? t.actualBoundingBoxDescent : fallbackH * 0.2;

  const res = toCssRect(ctx, x - left, y - ascent, left + right, ascent + descent);
  return res ? res.box : null;
}

function clampCssPointToBounds(b: CssBox, W: number, H: number, pad = 1.5): { dx: number; dy: number } {
  let dx = 0;
  let dy = 0;
  if (b.w <= W - 2 * pad) {
    if (b.x < pad) dx = pad - b.x;
    else if (b.x + b.w > W - pad) dx = W - pad - (b.x + b.w);
  } else {
    dx = (W - b.w) / 2 - b.x;
  }
  if (b.h <= H - 2 * pad) {
    if (b.y < pad) dy = pad - b.y;
    else if (b.y + b.h > H - pad) dy = H - pad - (b.y + b.h);
  } else {
    dy = (H - b.h) / 2 - b.y;
  }
  return { dx, dy };
}

const RECT_CANDIDATE_OFFSETS: Array<[number, number]> = (() => {
  const out: Array<[number, number]> = [[0, 0]];
  const steps = [2, 4, 8, 14, 20, 28, 38, 50, 64];
  for (const s of steps) {
    out.push([0, -s], [0, s], [-s, 0], [s, 0]);
  }
  for (const dx of [12, 24, 40, 56]) {
    for (const dy of [12, 24, 40, 56]) {
      out.push([-dx, -dy], [dx, -dy], [-dx, dy], [dx, dy]);
    }
  }
  return out;
})();

const TEXT_CANDIDATE_OFFSETS: Array<[number, number]> = (() => {
  const out: Array<[number, number]> = [[0, 0]];
  const vSteps = [2, 4, 7, 11, 16, 22, 30, 40];
  for (const d of vSteps) {
    out.push([0, -d], [0, d]);
  }
  const hSteps = [6, 12, 20, 30, 42];
  for (const d of hSteps) {
    out.push([d, 0], [-d, 0]);
  }
  for (const dx of [8, 16, 26, 38]) {
    for (const dy of [6, 14, 24, 34]) {
      out.push([dx, -dy], [-dx, -dy], [dx, dy], [-dx, dy]);
    }
  }
  return out;
})();

export function installGuardOnContext(rawCtx: CanvasRenderingContext2D | null) {
  if (!rawCtx) return;
  const ctx = rawCtx as GuardedContext;
  if (rawCtx.canvas) {
    (rawCtx.canvas as unknown as { __guardedCtx?: GuardedContext }).__guardedCtx = ctx;
  }
  if (ctx.__layoutGuardInstalled) return;
  ctx.__layoutGuardInstalled = true;
  resetFrameState(ctx);

  const P = CanvasRenderingContext2D.prototype;

  // Envolver clearRect/rect/fillRect/strokeRect/roundRect sobre la instancia (encima de CanvasRenderingContext2D.prototype)
  for (const name of ['clearRect', 'fillRect', 'strokeRect', 'rect', 'roundRect'] as const) {
    const orig = P[name] as (...args: unknown[]) => unknown;
    (ctx as unknown as Record<string, unknown>)[name] = function (x: number, y: number, w: number, h: number, ...rest: unknown[]) {
      if (ctx.__bypassLayoutGuard) {
        return orig.call(ctx, x, y, w, h, ...rest);
      }

      const info = getScaleInfo(ctx);
      const css = toCssRect(ctx, x, y, w, h);
      if (!css || info.W < 40 || info.H < 40) {
        return orig.call(ctx, x, y, w, h, ...rest);
      }

      const { box } = css;
      // Limpieza de fotograma completo: igual que check_canvas.js
      if (box.w >= info.W - 1 && box.h >= info.H - 1) {
        resetFrameState(ctx);
        return orig.call(ctx, x, y, w, h, ...rest);
      }

      if (name === 'clearRect') {
        return orig.call(ctx, x, y, w, h, ...rest);
      }

      // Ignorar bandas de fondo de ancho completo (cielo, suelo, ruta, agua)
      if (name === 'fillRect' && box.w >= info.W - 4 && box.x <= 2) {
        return orig.call(ctx, x, y, w, h, ...rest);
      }

      if (!ctx.__placedRects) resetFrameState(ctx);

      // Sólo vigilar rectángulos dentro del umbral de check_canvas.js (w > 25 && h > 8)
      if (box.w <= 25 || box.h <= 8) {
        return orig.call(ctx, x, y, w, h, ...rest);
      }

      const rects = ctx.__placedRects!;
      const texts = ctx.__placedTextsCss!;
      const shifts = ctx.__rectShifts!;
      const dprToLocalX = info.sx / info.m.a;
      const dprToLocalY = info.sy / info.m.d;

      // Si es el borde strokeRect/rect/fillRect del mismo recuadro recién reubicado, aplicar exactamente el mismo ajuste
      const matchedShift = shifts.find((s) => sameBoxApprox(s.orig, box));
      if (matchedShift) {
        const adjX = x + matchedShift.dx * dprToLocalX;
        const adjY = y + matchedShift.dy * dprToLocalY;
        const adjW = w * matchedShift.wRatio;
        const adjH = h * matchedShift.hRatio;
        return orig.call(ctx, adjX, adjY, adjW, adjH, ...rest);
      }

      // Redibujo idéntico en la misma posición (p.ej. fillRect + strokeRect sin desplazamiento)
      if (rects.some((r) => sameBoxApprox(r, box))) {
        return orig.call(ctx, x, y, w, h, ...rest);
      }

      const origBox = { ...box };
      let targetW = w;
      let targetH = h;
      let curBox = { ...box };

      // Ajustar dimensiones máximas solo si realmente superan el ancho/alto utilizable del lienzo
      if (curBox.w > info.W - 1) {
        const ratio = (info.W - 2) / curBox.w;
        targetW *= ratio;
        curBox.w = info.W - 2;
      }
      if (curBox.h > info.H - 1) {
        const ratio = (info.H - 2) / curBox.h;
        targetH *= ratio;
        curBox.h = info.H - 2;
      }

      // Clamp base dentro de los bordes del canvas (margen 0.5px para cubrir ancho completo sin desbordar)
      const clamp0 = clampCssPointToBounds(curBox, info.W, info.H, 0.5);
      curBox = { x: curBox.x + clamp0.dx, y: curBox.y + clamp0.dy, w: curBox.w, h: curBox.h };

      const overlapsAnyInvalid = (cand: CssBox) =>
        boxOutsideCanvas(cand, info.W, info.H, 0.25) ||
        rects.some((r) => boxesHit(cand, r, 0) && !boxInside(cand, r, 0.5) && !boxInside(r, cand, 0.5)) ||
        texts.some((t) => boxesHit(t, cand, 0) && !boxInside(t, cand, 0.5)) ||
        (cand.w <= 220 &&
          cand.h <= 36 &&
          (ctx.__placedSegmentsCss || []).some((seg) => {
            const p = seg.pad ?? 2;
            return segIntersectsBoxCss(seg.x1, seg.y1, seg.x2, seg.y2, cand.x - p, cand.y - p, cand.w + 2 * p, cand.h + 2 * p);
          }));

      let finalBox = curBox;
      if (overlapsAnyInvalid(curBox)) {
        let found: CssBox | null = null;
        let foundW = targetW;
        let foundH = targetH;

        // Estrategia A: recorte o leve expansión de bordes ante textos/recuadros que rozan (<= 20px)
        const hittingTexts = texts.filter((t) => boxesHit(t, curBox, 0) && !boxInside(t, curBox, 0.5));
        if (hittingTexts.length > 0) {
          const tryAdjust = (cand: CssBox) => {
            if (cand.w > 26 && cand.h > 9 && !overlapsAnyInvalid(cand)) {
              found = cand;
              foundW = targetW * (cand.w / curBox.w);
              foundH = targetH * (cand.h / curBox.h);
              return true;
            }
            return false;
          };
          for (const ht of hittingTexts) {
            const cutLeft = ht.x + ht.w + 1.5 - curBox.x;
            const cutRight = curBox.x + curBox.w - (ht.x - 1.5);
            const cutTop = ht.y + ht.h + 1.5 - curBox.y;
            const cutBot = curBox.y + curBox.h - (ht.y - 1.5);
            if (cutLeft > 0 && cutLeft <= 20 && tryAdjust({ x: curBox.x + cutLeft, y: curBox.y, w: curBox.w - cutLeft, h: curBox.h })) break;
            if (cutRight > 0 && cutRight <= 20 && tryAdjust({ x: curBox.x, y: curBox.y, w: curBox.w - cutRight, h: curBox.h })) break;
            if (cutTop > 0 && cutTop <= 20 && tryAdjust({ x: curBox.x, y: curBox.y + cutTop, w: curBox.w, h: curBox.h - cutTop })) break;
            if (cutBot > 0 && cutBot <= 20 && tryAdjust({ x: curBox.x, y: curBox.y, w: curBox.w, h: curBox.h - cutBot })) break;

            // También probar envolver el texto si roza por <= 20px
            const exLeft = Math.max(0, curBox.x - (ht.x - 1.5));
            const exRight = Math.max(0, ht.x + ht.w + 1.5 - (curBox.x + curBox.w));
            const exTop = Math.max(0, curBox.y - (ht.y - 1.5));
            const exBot = Math.max(0, ht.y + ht.h + 1.5 - (curBox.y + curBox.h));
            if (exLeft <= 20 && exRight <= 20 && exTop <= 20 && exBot <= 20) {
              if (tryAdjust({ x: curBox.x - exLeft, y: curBox.y - exTop, w: curBox.w + exLeft + exRight, h: curBox.h + exTop + exBot })) break;
            }
          }
        }

        // Estrategia B: encajar dentro de un panel contenedor/marco exterior (eligiendo el menor válido)
        if (!found) {
          const enclosingList = rects
            .filter((r) => {
              if (!boxesHit(curBox, r, 0)) return false;
              const bigOuter = r.w >= info.W * 0.85 && r.h >= info.H * 0.85;
              const containsSize = curBox.w <= r.w - 3 && curBox.h <= r.h - 3;
              if (!bigOuter && !containsSize) return false;
              const ix = Math.max(0, Math.min(curBox.x + curBox.w, r.x + r.w) - Math.max(curBox.x, r.x));
              const iy = Math.max(0, Math.min(curBox.y + curBox.h, r.y + r.h) - Math.max(curBox.y, r.y));
              return ix * iy >= Math.min(curBox.w * curBox.h, r.w * r.h) * 0.3;
            })
            .sort((a, b) => a.w * a.h - b.w * b.h);

          for (const enc of enclosingList) {
            const fitW = Math.min(curBox.w, enc.w - 3);
            const fitH = Math.min(curBox.h, enc.h - 3);
            if (fitW <= 25 || fitH <= 8) continue;
            const baseX = Math.max(enc.x + 1.5, Math.min(curBox.x, enc.x + enc.w - 1.5 - fitW));
            for (const dyShift of [0, -14, 14, -28, 28, -44, 44, -64, 64]) {
              const candY = Math.max(enc.y + 1.5, Math.min(curBox.y + dyShift, enc.y + enc.h - 1.5 - fitH));
              const inClamp: CssBox = { x: baseX, y: candY, w: fitW, h: fitH };
              if (!overlapsAnyInvalid(inClamp)) {
                found = inClamp;
                foundW = targetW * (fitW / curBox.w);
                foundH = targetH * (fitH / curBox.h);
                break;
              }
            }
            if (found) break;
          }
        }

        // Estrategia C: desplazamiento libre expandido (solo tarjetas/HUDs compactas; nunca bloques físicos grandes)
        if (!found && (name !== 'fillRect' || (curBox.w <= 220 && curBox.h <= 44))) {
          for (const [odx, ody] of RECT_CANDIDATE_OFFSETS) {
            const cand = { x: curBox.x + odx, y: curBox.y + ody, w: curBox.w, h: curBox.h };
            if (!overlapsAnyInvalid(cand)) {
              found = cand;
              break;
            }
          }
        }

        if (found) {
          finalBox = found;
          targetW = foundW;
          targetH = foundH;
        }
      }

      const dxCss = finalBox.x - origBox.x;
      const dyCss = finalBox.y - origBox.y;
      const wRatio = targetW / (w || 1);
      const hRatio = targetH / (h || 1);

      if (Math.abs(dxCss) > 0.3 || Math.abs(dyCss) > 0.3 || Math.abs(wRatio - 1) > 0.01 || Math.abs(hRatio - 1) > 0.01) {
        shifts.push({ orig: origBox, dx: dxCss, dy: dyCss, wRatio, hRatio });
        const dist = Math.hypot(dxCss, dyCss);
        if (dist > 28) {
          ctx.__guardTeleports = ctx.__guardTeleports || [];
          ctx.__guardTeleports.push({
            kind: 'rect',
            dx: Math.round(dxCss),
            dy: Math.round(dyCss),
            dist: Math.round(dist),
          });
        }
      }

      rects.push(finalBox);
      const drawX = x + dxCss * dprToLocalX;
      const drawY = y + dyCss * dprToLocalY;
      return orig.call(ctx, drawX, drawY, targetW, targetH, ...rest);
    };
  }

  // Envolver fillText sobre la instancia
  const origFillText = P.fillText;
  (ctx as unknown as Record<string, unknown>).fillText = function (
    text: string,
    x: number,
    y: number,
    maxWidth?: number
  ) {
    const str = String(text ?? '');
    if (ctx.__bypassLayoutGuard || !str.trim()) {
      return maxWidth !== undefined ? origFillText.call(ctx, text, x, y, maxWidth) : origFillText.call(ctx, text, x, y);
    }

    const info = getScaleInfo(ctx);
    const origBox = measureTextCss(ctx, str, x, y);
    if (!origBox || info.W < 40 || info.H < 40) {
      return maxWidth !== undefined ? origFillText.call(ctx, text, x, y, maxWidth) : origFillText.call(ctx, text, x, y);
    }

    // No arrastrar al lienzo textos completamente fuera del viewport (p. ej. marcas de regla fuera de cámara)
    if (
      origBox.x + origBox.w < -40 ||
      origBox.x > info.W + 40 ||
      origBox.y + origBox.h < -40 ||
      origBox.y > info.H + 40
    ) {
      return maxWidth !== undefined ? origFillText.call(ctx, text, x, y, maxWidth) : origFillText.call(ctx, text, x, y);
    }

    if (!ctx.__placedRects) resetFrameState(ctx);
    const rects = ctx.__placedRects!;
    const texts = ctx.__placedTextsCss!;
    const shifts = ctx.__rectShifts!;
    const dprToLocalX = info.sx / info.m.a;
    const dprToLocalY = info.sy / info.m.d;

    // 1. Evitar textos duplicados idénticos superpuestos (< 2px)
    if (texts.some((u) => u.text === str && Math.hypot(u.x - origBox.x, u.y - origBox.y) < 2 && Math.abs(u.w - origBox.w) < 2)) {
      ctx.__guardDrops = ctx.__guardDrops || [];
      ctx.__guardDrops.push({ text: str, x: Math.round(origBox.x), y: Math.round(origBox.y) });
      return;
    }

    let drawX = x;
    let drawY = y;
    let curBox = { ...origBox };
    const savedFont = ctx.font;
    let fontChanged = false;

    const applyFontScale = (scale: number) => {
      const m = /(\d+(?:\.\d+)?)px/.exec(ctx.font || '');
      if (!m) return;
      const curPx = parseFloat(m[1]);
      const nextPx = Math.max(7, Math.floor(curPx * scale * 10) / 10);
      if (nextPx < curPx) {
        ctx.font = ctx.font.replace(m[0], `${nextPx}px`);
        fontChanged = true;
      }
    };

    try {
      // 2. Si el texto pertenecía a un recuadro que fue desplazado, acompañarlo
      const origCx = origBox.x + origBox.w / 2;
      const origCy = origBox.y + origBox.h / 2;
      for (let i = shifts.length - 1; i >= 0; i--) {
        const s = shifts[i];
        if (origCx >= s.orig.x && origCx <= s.orig.x + s.orig.w && origCy >= s.orig.y && origCy <= s.orig.y + s.orig.h) {
          drawX += s.dx * dprToLocalX;
          drawY += s.dy * dprToLocalY;
          curBox = measureTextCss(ctx, str, drawX, drawY) || curBox;
          break;
        }
      }

      // 3. Si cae dentro de un recuadro pequeño/mediano (bloque, carrito, tarjeta), encoger si desborda el ancho
      const cx = curBox.x + curBox.w / 2;
      const cy = curBox.y + curBox.h / 2;
      let smallestHost: CssBox | null = null;
      for (const r of rects) {
        if (r.w < info.W * 0.85 && r.h < info.H * 0.85 && cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h) {
          if (!smallestHost || r.w * r.h < smallestHost.w * smallestHost.h) {
            smallestHost = r;
          }
        }
      }
      if (smallestHost && curBox.w > smallestHost.w - 3) {
        applyFontScale((smallestHost.w - 4) / curBox.w);
        curBox = measureTextCss(ctx, str, drawX, drawY) || curBox;
      }

      // 4. Si excede el ancho total del canvas, ajustar fuente y hacer clamp a bordes
      if (curBox.w > info.W - 4) {
        applyFontScale((info.W - 5) / curBox.w);
        curBox = measureTextCss(ctx, str, drawX, drawY) || curBox;
      }

      const clampCanvas = clampCssPointToBounds(curBox, info.W, info.H, 1.5);
      if (Math.abs(clampCanvas.dx) > 0.1 || Math.abs(clampCanvas.dy) > 0.1) {
        drawX += clampCanvas.dx * dprToLocalX;
        drawY += clampCanvas.dy * dprToLocalY;
        curBox = measureTextCss(ctx, str, drawX, drawY) || curBox;
      }

      // Si tenía un contenedor anfitrión, primero intentar centrarlo/encajarlo estrictamente dentro de él
      if (smallestHost && boxInside(curBox, smallestHost, 0.5) === false && curBox.w <= smallestHost.w - 1) {
        const inDx =
          curBox.x < smallestHost.x + 1
            ? smallestHost.x + 1 - curBox.x
            : curBox.x + curBox.w > smallestHost.x + smallestHost.w - 1
            ? smallestHost.x + smallestHost.w - 1 - (curBox.x + curBox.w)
            : 0;
        const inDy =
          curBox.y < smallestHost.y + 1
            ? smallestHost.y + 1 - curBox.y
            : curBox.y + curBox.h > smallestHost.y + smallestHost.h - 1
            ? smallestHost.y + smallestHost.h - 1 - (curBox.y + curBox.h)
            : 0;
        if (Math.abs(inDx) > 0.1 || Math.abs(inDy) > 0.1) {
          drawX += inDx * dprToLocalX;
          drawY += inDy * dprToLocalY;
          curBox = measureTextCss(ctx, str, drawX, drawY) || curBox;
        }
      }

      const scoreBox = (cand: CssBox): number => {
        if (boxOutsideCanvas(cand, info.W, info.H, 1)) return 1000;
        let hits = 0;
        for (const u of texts) {
          if (boxesHit(cand, u, 0)) hits += 10;
        }
        for (const r of rects) {
          if (boxesHit(cand, r, 0) && !boxInside(cand, r, 0.5)) hits += 5;
        }
        if (ctx.__placedSegmentsCss) {
          for (const seg of ctx.__placedSegmentsCss) {
            const p = seg.pad ?? 3;
            if (segIntersectsBoxCss(seg.x1, seg.y1, seg.x2, seg.y2, cand.x - p, cand.y - p, cand.w + 2 * p, cand.h + 2 * p)) {
              hits += 25;
            }
          }
        }
        return hits;
      };

      // 5. Resolver colisiones contra textos y cortes con bordes de recuadros
      let finalBox = curBox;
      const baseScore = scoreBox(curBox);
      const hasTextHit = texts.some((u) => boxesHit(curBox, u, 0));
      if (baseScore > 0 && (!ctx.__inVectorArrow || hasTextHit)) {
        let bestScore = baseScore;
        let bestDx = 0;
        let bestDy = 0;
        let bestBox = curBox;

        // Primero probar encajar estrictamente dentro de algún recuadro rozado si el texto cabe en su interior
        for (const r of rects) {
          if (curBox.w <= r.w - 3 && curBox.h <= r.h - 3 && boxesHit(curBox, r, 0) && !boxInside(curBox, r, 0.5)) {
            const nx = Math.max(r.x + 1.5, Math.min(curBox.x, r.x + r.w - 1.5 - curBox.w));
            const ny = Math.max(r.y + 1.5, Math.min(curBox.y, r.y + r.h - 1.5 - curBox.h));
            const candIn: CssBox = { x: nx, y: ny, w: curBox.w, h: curBox.h };
            const sc = scoreBox(candIn);
            if (sc < bestScore) {
              bestScore = sc;
              bestDx = nx - curBox.x;
              bestDy = ny - curBox.y;
              bestBox = candIn;
              if (sc === 0) break;
            }
          }
        }

        if (bestScore > 0) {
          for (const [cdx, cdy] of TEXT_CANDIDATE_OFFSETS) {
            if (cdx === 0 && cdy === 0) continue;
            const cand: CssBox = { x: curBox.x + cdx, y: curBox.y + cdy, w: curBox.w, h: curBox.h };
            const sc = scoreBox(cand);
            if (sc < bestScore) {
              bestScore = sc;
              bestDx = cdx;
              bestDy = cdy;
              bestBox = cand;
              if (sc === 0) break;
            }
          }
        }
        if (bestScore < baseScore) {
          drawX += bestDx * dprToLocalX;
          drawY += bestDy * dprToLocalY;
          finalBox = bestBox;
        }
      }

      const exactFinalBox = measureTextCss(ctx, str, drawX, drawY) || finalBox;
      const tdx = exactFinalBox.x - origBox.x;
      const tdy = exactFinalBox.y - origBox.y;
      const tdist = Math.hypot(tdx, tdy);
      if (tdist > 28) {
        ctx.__guardTeleports = ctx.__guardTeleports || [];
        ctx.__guardTeleports.push({
          kind: 'text',
          text: str,
          dx: Math.round(tdx),
          dy: Math.round(tdy),
          dist: Math.round(tdist),
        });
      }
      texts.push({ ...exactFinalBox, text: str });
      if (!ctx.__inVectorArrow && ctx.__placedBoxes) {
        ctx.__placedBoxes.push({
          x: exactFinalBox.x * info.sx,
          y: exactFinalBox.y * info.sy,
          w: exactFinalBox.w * info.sx,
          h: exactFinalBox.h * info.sy,
          kind: 'text',
        });
      }

      return maxWidth !== undefined ? origFillText.call(ctx, text, drawX, drawY, maxWidth) : origFillText.call(ctx, text, drawX, drawY);
    } finally {
      if (fontChanged) ctx.font = savedFont;
    }
  };
}

export function installCanvasLayoutGuard() {
  if (typeof HTMLCanvasElement === 'undefined' || protoMethods.installed) return;
  protoMethods.installed = true;
  const origGetContext = HTMLCanvasElement.prototype.getContext;
  protoMethods.getContext = origGetContext;

  for (const prop of ['width', 'height'] as const) {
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
        set(val: number) {
          origSet.call(this, val);
          const gctx = (this as unknown as { __guardedCtx?: GuardedContext }).__guardedCtx;
          if (gctx) resetFrameState(gctx);
        },
      });
    }
  }

  HTMLCanvasElement.prototype.getContext = function (
    this: HTMLCanvasElement,
    contextId: string,
    options?: unknown
  ) {
    const res = origGetContext.call(this, contextId as '2d', options as CanvasRenderingContext2DSettings);
    if (contextId === '2d' && res) {
      installGuardOnContext(res as CanvasRenderingContext2D);
    }
    return res;
  } as typeof origGetContext;
}
