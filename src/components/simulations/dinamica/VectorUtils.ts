/**
 * Utilidades vectoriales para el motor de Diagramas de Cuerpo Libre (DCL)
 * y simulaciones interactivas de Dinámica (Física I UTN FRBA).
 */

export interface DrawArrowOptions {
  lineWidth?: number;
  arrowHeadSize?: number;
  labelPosition?: 'above' | 'below' | 'left' | 'right' | 'end';
  labelOffset?: number;
  customPos?: { x: number; y: number };
  subLabel?: string;
  dashed?: boolean;
  showBgPill?: boolean;
}

interface CssBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PlacedTextCss extends CssBox {
  text: string;
}

interface PendingArrow {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  label?: string;
  subLabel?: string;
  lineWidth: number;
  arrowHeadSize: number;
  labelPosition: 'above' | 'below' | 'left' | 'right' | 'end';
  labelOffset: number;
  customPos?: { x: number; y: number };
  dashed: boolean;
  showBgPill: boolean;
  isDark: boolean;
}

type InstrumentedContext = CanvasRenderingContext2D & {
  __isDark?: boolean;
  __placedRects?: CssBox[];
  __placedTextsCss?: PlacedTextCss[];
  __placedBoxes?: Array<{ x: number; y: number; w: number; h: number; kind: 'pill' | 'text' }>;
  __placedSegments?: Array<{ x1: number; y1: number; x2: number; y2: number }>;
  __placedSegmentsCss?: Array<{ x1: number; y1: number; x2: number; y2: number; pad?: number }>;
  __pendingArrows?: PendingArrow[];
  __flushArrowsScheduled?: boolean;
  __bypassLayoutGuard?: boolean;
};

function boxesOverlapCss(a: CssBox, b: CssBox, pad = 0): boolean {
  return (
    a.x < b.x + b.w + pad &&
    b.x < a.x + a.w + pad &&
    a.y < b.y + b.h + pad &&
    b.y < a.y + a.h + pad
  );
}

function boxStrictlyInsideCss(inner: CssBox, outer: CssBox, margin = 2): boolean {
  return (
    inner.x >= outer.x + margin &&
    inner.y >= outer.y + margin &&
    inner.x + inner.w <= outer.x + outer.w - margin &&
    inner.y + inner.h <= outer.y + outer.h - margin
  );
}

function segmentIntersectsRect(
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

function segmentsIntersectCss(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number
): boolean {
  const ccw = (p1x: number, p1y: number, p2x: number, p2y: number, p3x: number, p3y: number) =>
    (p3y - p1y) * (p2x - p1x) - (p2y - p1y) * (p3x - p1x);
  const d1 = ccw(cx, cy, dx, dy, ax, ay);
  const d2 = ccw(cx, cy, dx, dy, bx, by);
  const d3 = ccw(ax, ay, bx, by, cx, cy);
  const d4 = ccw(ax, ay, bx, by, dx, dy);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
    return true;
  }
  const onSeg = (px: number, py: number, qx: number, qy: number, rx: number, ry: number) =>
    rx <= Math.max(px, qx) + 1 &&
    rx >= Math.min(px, qx) - 1 &&
    ry <= Math.max(py, qy) + 1 &&
    ry >= Math.min(py, qy) - 1;
  if (Math.abs(d1) < 1e-6 && onSeg(cx, cy, dx, dy, ax, ay)) return true;
  if (Math.abs(d2) < 1e-6 && onSeg(cx, cy, dx, dy, bx, by)) return true;
  if (Math.abs(d3) < 1e-6 && onSeg(ax, ay, bx, by, cx, cy)) return true;
  if (Math.abs(d4) < 1e-6 && onSeg(ax, ay, bx, by, dx, dy)) return true;
  return false;
}

function clipLineToBox(
  px: number,
  py: number,
  ux: number,
  uy: number,
  rx: number,
  ry: number,
  rw: number,
  rh: number
): [number, number] | null {
  let tMin = -Infinity;
  let tMax = Infinity;
  if (Math.abs(ux) < 1e-8) {
    if (px < rx || px > rx + rw) return null;
  } else {
    const t1 = (rx - px) / ux;
    const t2 = (rx + rw - px) / ux;
    tMin = Math.max(tMin, Math.min(t1, t2));
    tMax = Math.min(tMax, Math.max(t1, t2));
  }
  if (Math.abs(uy) < 1e-8) {
    if (py < ry || py > ry + rh) return null;
  } else {
    const t1 = (ry - py) / uy;
    const t2 = (ry + rh - py) / uy;
    tMin = Math.max(tMin, Math.min(t1, t2));
    tMax = Math.min(tMax, Math.max(t1, t2));
  }
  return tMin <= tMax ? [tMin, tMax] : null;
}

function subtractInterval(
  intervals: Array<[number, number]>,
  cutA: number,
  cutB: number
): Array<[number, number]> {
  if (cutB <= cutA) return intervals;
  const out: Array<[number, number]> = [];
  for (const [a, b] of intervals) {
    if (cutB <= a || cutA >= b) {
      out.push([a, b]);
    } else {
      if (cutA > a) out.push([a, cutA]);
      if (cutB < b) out.push([cutB, b]);
    }
  }
  return out;
}

const PERP_OFFSETS = [0, -4, 4, -8, 8, -12, 12, -16, 16, -20, 20, -26, 26, -32, 32, -40, 40, -50, 50, -62, 62, -76, 76, -92, 92];
const AXIAL_STAGGERS = [0, 16, 32, 48, 66, 86];
const RADIAL_BACKUPS = [20, 34, 50, 68, 88, 112, 140];

interface TextRun {
  text: string;
  isSub: boolean;
}

interface PositionedRun {
  text: string;
  font: string;
  drawX: number;
  drawYOffset: number;
  inkLeft: number;
  inkTopRel: number;
  inkW: number;
  inkH: number;
}

function splitSubscriptRuns(text: string): TextRun[] {
  const regex = /_(?:\{([^{}]+)\}|([A-Za-z0-9áéíóúÁÉÍÓÚ'′]+(?:(?:→|->)[A-Za-z0-9áéíóúÁÉÍÓÚ]+)?))/g;
  const runs: TextRun[] = [];
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > lastIndex) {
      runs.push({ text: text.slice(lastIndex, m.index), isSub: false });
    }
    const sub = m[1] || m[2] || '';
    if (sub) {
      runs.push({ text: sub, isSub: true });
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    runs.push({ text: text.slice(lastIndex), isSub: false });
  }
  return runs.length ? runs : [{ text, isSub: false }];
}

function measureAndLayoutRuns(
  ctx: CanvasRenderingContext2D,
  runs: TextRun[],
  baseFontPx: number,
  isBold = true
): { totalW: number; centerOffset: number; items: PositionedRun[] } {
  const subFontPx = Math.round(baseFontPx * 0.76 * 10) / 10;
  const weight = isBold ? 'bold ' : '';
  const baseFont = `${weight}${baseFontPx}px "JetBrains Mono", ui-monospace, monospace`;
  const subFont = `${weight}${subFontPx}px "JetBrains Mono", ui-monospace, monospace`;
  const gap = 1.2;

  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const items: PositionedRun[] = [];
  let prevAdvanceX = 0;
  let prevInkRight = -Infinity;
  let minInkLeft = Infinity;
  let maxInkRight = -Infinity;

  for (const run of runs) {
    const font = run.isSub ? subFont : baseFont;
    ctx.font = font;
    const m = ctx.measureText(run.text);
    const leftRel = m.actualBoundingBoxLeft;
    const rightRel = m.actualBoundingBoxRight;
    const asc = m.actualBoundingBoxAscent || baseFontPx * 0.65;
    const desc = m.actualBoundingBoxDescent || baseFontPx * 0.25;
    const drawX =
      prevInkRight === -Infinity
        ? Math.max(0, leftRel)
        : Math.max(prevAdvanceX, prevInkRight + gap + Math.max(0, leftRel));
    const inkLeft = drawX - leftRel;
    const inkRight = drawX + rightRel;
    const drawYOffset = run.isSub ? 2.2 : 0;

    items.push({
      text: run.text,
      font,
      drawX,
      drawYOffset,
      inkLeft,
      inkTopRel: drawYOffset - asc,
      inkW: Math.max(1, inkRight - inkLeft),
      inkH: Math.max(1, asc + desc),
    });

    minInkLeft = Math.min(minInkLeft, inkLeft);
    maxInkRight = Math.max(maxInkRight, inkRight);
    prevInkRight = inkRight;
    prevAdvanceX = drawX + Math.max(m.width, rightRel + 0.4);
  }

  ctx.restore();
  if (!Number.isFinite(minInkLeft) || !Number.isFinite(maxInkRight)) {
    return { totalW: 0, centerOffset: 0, items: [] };
  }
  const totalW = Math.max(0, maxInkRight - minInkLeft);
  const centerOffset = (minInkLeft + maxInkRight) / 2;
  return { totalW, centerOffset, items };
}

function resolveArrowShaftCss(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  W: number,
  H: number,
  obstacles: CssBox[]
): { ax1: number; ay1: number; ax2: number; ay2: number } {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return { ax1: x1, ay1: y1, ax2: x2, ay2: y2 };

  const inBoundsOrig =
    x1 >= 3 &&
    x1 <= W - 3 &&
    y1 >= 3 &&
    y1 <= H - 3 &&
    x2 >= 3 &&
    x2 <= W - 3 &&
    y2 >= 3 &&
    y2 <= H - 3;

  const hitsOrig =
    !inBoundsOrig || obstacles.some((o) => segmentIntersectsRect(x1, y1, x2, y2, o.x, o.y, o.w, o.h));

  if (!hitsOrig) {
    return { ax1: x1, ay1: y1, ax2: x2, ay2: y2 };
  }

  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const minLen = Math.max(2, Math.min(len * 0.95, 16, Math.max(8, len * 0.5)));
  const boxW = Math.max(20, W - 8);
  const boxH = Math.max(20, H - 8);

  let best: { ax1: number; ay1: number; ax2: number; ay2: number; cost: number } | null = null;

  for (const dPerp of PERP_OFFSETS) {
    const px = x1 + dPerp * nx;
    const py = y1 + dPerp * ny;
    const bounds = clipLineToBox(px, py, ux, uy, 4, 4, boxW, boxH);
    if (!bounds) continue;

    const sMin = Math.max(bounds[0], -len * 0.45);
    const sMax = Math.min(bounds[1], len * 1.9);
    if (sMax - sMin < minLen) continue;

    let free: Array<[number, number]> = [[sMin, sMax]];
    for (const o of obstacles) {
      const hit = clipLineToBox(px, py, ux, uy, o.x, o.y, o.w, o.h);
      if (hit) {
        free = subtractInterval(free, hit[0] - 2, hit[1] + 2);
        if (free.length === 0) break;
      }
    }

    for (const [freeA, freeB] of free) {
      if (freeB - freeA < minLen) continue;

      const pairs: Array<[number, number]> = [];
      // 1. Recorte directo de [0, len]
      const c1s0 = Math.max(freeA, 0);
      let c1s1 = Math.min(freeB, len);
      if (c1s1 - c1s0 < Math.min(26, len) && freeB > c1s1) {
        c1s1 = Math.min(freeB, c1s0 + Math.min(len, 34));
      }
      if (c1s1 - c1s0 >= minLen) {
        pairs.push([c1s0, c1s1]);
      }

      // 2. Desplazamiento axial dentro del intervalo libre
      const targetL = Math.min(len, Math.max(minLen, Math.min(freeB - freeA, 34)));
      const c2s0 = Math.max(freeA, Math.min(0, freeB - targetL));
      const c2s1 = c2s0 + targetL;
      if (c2s1 <= freeB + 1e-5 && c2s1 - c2s0 >= minLen) {
        pairs.push([c2s0, c2s1]);
      }

      for (const [s0, s1] of pairs) {
        const candAx1 = px + s0 * ux;
        const candAy1 = py + s0 * uy;
        const candAx2 = px + s1 * ux;
        const candAy2 = py + s1 * uy;
        const cost = Math.abs(dPerp) * 3.5 + Math.abs(s0) * 0.5 + Math.abs(s1 - s0 - len) * 0.7;
        if (!best || cost < best.cost) {
          best = { ax1: candAx1, ay1: candAy1, ax2: candAx2, ay2: candAy2, cost };
        }
      }
    }
  }

  return best ? { ax1: best.ax1, ay1: best.ay1, ax2: best.ax2, ay2: best.ay2 } : { ax1: x1, ay1: y1, ax2: x2, ay2: y2 };
}

function drawShaftAndHeadCss(
  ctx: CanvasRenderingContext2D,
  ax1: number,
  ay1: number,
  ax2: number,
  ay2: number,
  color: string,
  lineWidth: number,
  arrowHeadSize: number,
  dashed: boolean
) {
  const angle = Math.atan2(ay2 - ay1, ax2 - ax1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;

  ctx.setLineDash(dashed ? [4, 4] : []);
  ctx.beginPath();
  ctx.moveTo(ax1, ay1);
  ctx.lineTo(ax2, ay2);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(ax2, ay2);
  ctx.lineTo(ax2 - arrowHeadSize * Math.cos(angle - Math.PI / 6), ay2 - arrowHeadSize * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(ax2 - arrowHeadSize * Math.cos(angle + Math.PI / 6), ay2 - arrowHeadSize * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.arc(ax1, ay1, Math.max(2, lineWidth + 0.8), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function flushPendingArrows(ictx: InstrumentedContext) {
  ictx.__flushArrowsScheduled = false;
  const queue = ictx.__pendingArrows;
  if (!queue || queue.length === 0) return;
  ictx.__pendingArrows = [];

  const canvas = ictx.canvas;
  if (!canvas) return;
  const W = canvas.clientWidth || canvas.width || 800;
  const H = canvas.clientHeight || canvas.height || 520;
  const sx = canvas.clientWidth ? canvas.width / canvas.clientWidth : 1;
  const sy = canvas.clientHeight ? canvas.height / canvas.clientHeight : 1;

  if (!ictx.__placedRects) ictx.__placedRects = [];
  if (!ictx.__placedTextsCss) ictx.__placedTextsCss = [];
  if (!ictx.__placedSegmentsCss) ictx.__placedSegmentsCss = [];

  const placedRects = ictx.__placedRects;
  const placedTexts = ictx.__placedTextsCss;
  const placedSegs = ictx.__placedSegmentsCss;

  const addArrowCheck =
    typeof window !== 'undefined'
      ? (
          window as unknown as {
            __checkCanvasAddArrow?: (
              c: CanvasRenderingContext2D,
              x1: number,
              y1: number,
              x2: number,
              y2: number,
              ownPillCss: CssBox | null
            ) => void;
          }
        ).__checkCanvasAddArrow
      : undefined;

  ictx.save();
  ictx.__bypassLayoutGuard = true;
  try {
    ictx.setTransform(sx, 0, 0, sy, 0, 0);

    // =========================================================================
    // PASADA 1: Ajustar todos los vástagos con Liang-Barsky y trazarlos en CSS
    // =========================================================================
    const shaftObstacles: CssBox[] = [
      ...placedTexts.map((t) => ({ x: t.x - 2, y: t.y - 2, w: t.w + 4, h: t.h + 4 })),
      ...placedRects
        .filter((r) => r.w <= 220 && r.h <= 36)
        .map((r) => ({ x: r.x - 0.5, y: r.y - 0.5, w: r.w + 1, h: r.h + 1 })),
    ];

    const resolvedArrows: Array<{
      item: PendingArrow;
      ax1: number;
      ay1: number;
      ax2: number;
      ay2: number;
    }> = [];

    for (const item of queue) {
      const { ax1, ay1, ax2, ay2 } = resolveArrowShaftCss(item.x1, item.y1, item.x2, item.y2, W, H, shaftObstacles);
      drawShaftAndHeadCss(ictx, ax1, ay1, ax2, ay2, item.color, item.lineWidth, item.arrowHeadSize, item.dashed);
      placedSegs.push({ x1: ax1, y1: ay1, x2: ax2, y2: ay2, pad: 3 });
      resolvedArrows.push({ item, ax1, ay1, ax2, ay2 });
    }

    // =========================================================================
    // PASADA 2: Ubicar y dibujar pastillas con visibilidad total del frame
    // =========================================================================
    const fontPx = W < 360 ? 9 : 10.5;
    const subFontPx = W < 360 ? 7.5 : 8.5;

    for (const { item, ax1, ay1, ax2, ay2 } of resolvedArrows) {
      if (!item.label) {
        if (addArrowCheck) addArrowCheck(ictx, ax1, ay1, ax2, ay2, null);
        continue;
      }

      const adx = ax2 - ax1;
      const ady = ay2 - ay1;
      const alen = Math.hypot(adx, ady) || 1;
      const aAngle = Math.atan2(ady, adx);
      const midX = (ax1 + ax2) / 2;
      const midY = (ay1 + ay2) / 2;

      const mainLayout = measureAndLayoutRuns(ictx, splitSubscriptRuns(item.label), fontPx, true);
      const subLayout = item.subLabel
        ? measureAndLayoutRuns(ictx, splitSubscriptRuns(item.subLabel), subFontPx, false)
        : null;

      const pillW = Math.min(
        Math.max(28, W - 4),
        Math.ceil(Math.max(mainLayout.totalW, subLayout?.totalW ?? 0) + 12)
      );
      const pillH = item.subLabel ? (W < 360 ? 24 : 28) : W < 360 ? 16 : 18;
      const offset = item.labelOffset;

      const placeForCss = (
        pos: 'above' | 'below' | 'left' | 'right' | 'end',
        extraDist = 0
      ): { tx: number; ty: number; align: CanvasTextAlign } => {
        if (pos === 'end') {
          const minEndDist =
            (pillW / 2) * Math.abs(Math.cos(aAngle)) +
            (pillH / 2) * Math.abs(Math.sin(aAngle)) +
            8;
          const endDist = Math.max(offset, minEndDist) + extraDist;
          return {
            tx: ax2 + Math.cos(aAngle) * endDist,
            ty: ay2 + Math.sin(aAngle) * endDist,
            align: 'center',
          };
        }
        if (pos === 'above') {
          return { tx: midX, ty: Math.min(ay1, ay2) - (offset + extraDist), align: 'center' };
        }
        if (pos === 'below') {
          return { tx: midX, ty: Math.max(ay1, ay2) + (offset + extraDist), align: 'center' };
        }
        if (pos === 'right') {
          return { tx: Math.max(ax1, ax2) + (Math.max(8, offset) + extraDist), ty: midY, align: 'left' };
        }
        return { tx: Math.min(ax1, ax2) - (Math.max(8, offset) + extraDist), ty: midY, align: 'right' };
      };

      const primaryCandidates: Array<{ tx: number; ty: number; align: CanvasTextAlign }> = [];
      if (item.customPos) {
        primaryCandidates.push({ tx: item.customPos.x, ty: item.customPos.y, align: 'center' });
      } else {
        primaryCandidates.push(placeForCss(item.labelPosition, 0));
      }

      if (item.labelPosition === 'end') {
        for (const stag of AXIAL_STAGGERS) {
          if (stag > 0) primaryCandidates.push(placeForCss('end', stag));
        }
      }

      const ux = adx / alen;
      const uy = ady / alen;
      const nx = -uy;
      const ny = ux;
      for (const gap of [10, 22, 36]) {
        const dxGap = pillW / 2 + gap;
        const dyGap = pillH / 2 + gap;
        if (Math.abs(adx) >= Math.abs(ady)) {
          primaryCandidates.push(
            placeForCss('above', gap - 10),
            placeForCss('below', gap - 10),
            { tx: ax2 + nx * dyGap, ty: ay2 + ny * dyGap, align: 'center' },
            { tx: ax2 - nx * dyGap, ty: ay2 - ny * dyGap, align: 'center' }
          );
        } else {
          primaryCandidates.push(
            { tx: ax2 + dxGap, ty: ay2, align: 'center' },
            { tx: ax2 - dxGap, ty: ay2, align: 'center' },
            { tx: midX + dxGap, ty: midY, align: 'center' },
            { tx: midX - dxGap, ty: midY, align: 'center' }
          );
        }
      }
      primaryCandidates.push(
        placeForCss('above', 0),
        placeForCss('below', 0),
        placeForCss('right', 0),
        placeForCss('left', 0),
        { tx: ax1, ty: ay1 - pillH / 2 - 12, align: 'center' },
        { tx: ax1, ty: ay1 + pillH / 2 + 12, align: 'center' },
        { tx: ax1 + pillW / 2 + 14, ty: ay1, align: 'center' },
        { tx: ax1 - pillW / 2 - 14, ty: ay1, align: 'center' }
      );

      const clampPillCandidate = (cand: { tx: number; ty: number; align: CanvasTextAlign }): CssBox => {
        let left = cand.tx - pillW / 2;
        if (cand.align === 'left') left = cand.tx - 4;
        else if (cand.align === 'right') left = cand.tx - pillW + 4;
        const top = cand.ty - pillH / 2;
        const clampedX = Math.max(2, Math.min(Math.max(2, W - pillW - 2), left));
        const clampedY = Math.max(2, Math.min(Math.max(2, H - pillH - 2), top));
        return { x: clampedX, y: clampedY, w: pillW, h: pillH };
      };

      const evaluateCandidate = (box: CssBox): { hits: number; penalty: number } => {
        let hits = 0;
        for (const t of placedTexts) {
          if (boxesOverlapCss(box, t, 1.5)) hits++;
        }
        for (const r of placedRects) {
          if (boxesOverlapCss(box, r, 1.5)) {
            const isLargeContainer = r.w > 220 || r.h > 36;
            if (!(isLargeContainer && boxStrictlyInsideCss(box, r, 2))) {
              hits++;
            }
          }
        }
        for (const seg of placedSegs) {
          if (segmentIntersectsRect(seg.x1, seg.y1, seg.x2, seg.y2, box.x - 1.5, box.y - 1.5, box.w + 3, box.h + 3)) {
            hits++;
          }
        }
        const cx = box.x + box.w / 2;
        const cy = box.y + box.h / 2;
        const distPenalty = Math.hypot(cx - ax2, cy - ay2) * 0.02;
        return { hits, penalty: hits * 100 + distPenalty };
      };

      let bestBox: CssBox | null = null;
      let bestScore = Infinity;
      let bestHits = Infinity;

      for (const cand of primaryCandidates) {
        const box = clampPillCandidate(cand);
        const ev = evaluateCandidate(box);
        if (ev.hits === 0 && bestHits > 0) {
          bestBox = box;
          bestScore = ev.penalty;
          bestHits = 0;
          break;
        }
        if (ev.penalty < bestScore) {
          bestScore = ev.penalty;
          bestBox = box;
          bestHits = ev.hits;
        }
      }

      // Grilla radial de respaldo si todos los candidatos primarios chocan
      if (bestHits > 0) {
        for (const radius of RADIAL_BACKUPS) {
          for (const anchorPt of [
            { x: ax2, y: ay2 },
            { x: midX, y: midY },
          ]) {
            for (let k = 0; k < 12; k++) {
              const theta = (k * Math.PI) / 6;
              const box = clampPillCandidate({
                tx: anchorPt.x + Math.cos(theta) * (radius + pillW * 0.25),
                ty: anchorPt.y + Math.sin(theta) * (radius + pillH * 0.25),
                align: 'center',
              });
              const ev = evaluateCandidate(box);
              if (ev.penalty < bestScore) {
                bestScore = ev.penalty;
                bestBox = box;
                bestHits = ev.hits;
              }
            }
          }
          if (bestHits === 0) break;
        }
      }

      const chosenPill = bestBox || clampPillCandidate(primaryCandidates[0]);

      // Guía punteada solo si queda lejos (> 22 px) y su segmento tiene 0 intersecciones
      const pillCx = chosenPill.x + pillW / 2;
      const pillCy = chosenPill.y + pillH / 2;
      let anchorX = ax2;
      let anchorY = ay2;
      if (item.labelPosition !== 'end') {
        const segLenSq = adx * adx + ady * ady;
        const tProj = segLenSq > 0 ? Math.max(0, Math.min(1, ((pillCx - ax1) * adx + (pillCy - ay1) * ady) / segLenSq)) : 0.5;
        anchorX = ax1 + tProj * adx;
        anchorY = ay1 + tProj * ady;
      }
      const nearX = Math.max(chosenPill.x, Math.min(anchorX, chosenPill.x + pillW));
      const nearY = Math.max(chosenPill.y, Math.min(anchorY, chosenPill.y + pillH));
      const leaderDist = Math.hypot(nearX - anchorX, nearY - anchorY);

      let drawnLeader: { lx1: number; ly1: number; lx2: number; ly2: number } | null = null;
      if (leaderDist > 22) {
        const ldx = (nearX - anchorX) / leaderDist;
        const ldy = (nearY - anchorY) / leaderDist;
        const lx1 = anchorX + ldx * 4.5;
        const ly1 = anchorY + ldy * 4.5;
        const lx2 = nearX - ldx * 1;
        const ly2 = nearY - ldy * 1;

        const leaderHitsText = placedTexts.some((t) =>
          segmentIntersectsRect(lx1, ly1, lx2, ly2, t.x - 1, t.y - 1, t.w + 2, t.h + 2)
        );
        const leaderHitsRect = placedRects.some(
          (r) => r.w <= 220 && r.h <= 36 && segmentIntersectsRect(lx1, ly1, lx2, ly2, r.x, r.y, r.w, r.h)
        );
        const leaderHitsSeg = placedSegs.some((seg) =>
          segmentsIntersectCss(lx1, ly1, lx2, ly2, seg.x1, seg.y1, seg.x2, seg.y2)
        );

        if (!leaderHitsText && !leaderHitsRect && !leaderHitsSeg) {
          ictx.save();
          ictx.strokeStyle = item.color;
          ictx.lineWidth = 1;
          ictx.globalAlpha = 0.65;
          ictx.setLineDash([2, 2]);
          ictx.beginPath();
          ictx.moveTo(lx1, ly1);
          ictx.lineTo(lx2, ly2);
          ictx.stroke();
          ictx.restore();
          placedSegs.push({ x1: lx1, y1: ly1, x2: lx2, y2: ly2, pad: 2 });
          drawnLeader = { lx1, ly1, lx2, ly2 };
        }
      }

      if (item.showBgPill) {
        ictx.save();
        ictx.fillStyle = item.isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
        ictx.strokeStyle = item.color;
        ictx.lineWidth = 1;
        ictx.beginPath();
        ictx.roundRect(chosenPill.x, chosenPill.y, pillW, pillH, 4);
        ictx.fill();
        ictx.stroke();
        ictx.restore();
        placedRects.push(chosenPill);
      }

      const textCx = chosenPill.x + pillW / 2;
      const labelY = item.subLabel ? chosenPill.y + pillH * 0.29 : chosenPill.y + pillH * 0.44;
      ictx.save();
      ictx.textAlign = 'left';
      ictx.textBaseline = 'middle';
      ictx.fillStyle = item.color;

      const mainStartX = textCx - mainLayout.centerOffset;
      for (const run of mainLayout.items) {
        const rx = mainStartX + run.drawX;
        const ry = labelY + run.drawYOffset;
        ictx.font = run.font;
        ictx.fillText(run.text, rx, ry);
        placedTexts.push({
          x: mainStartX + run.inkLeft,
          y: labelY + run.inkTopRel,
          w: run.inkW,
          h: run.inkH,
          text: run.text,
        });
      }

      if (subLayout) {
        const subY = chosenPill.y + pillH * 0.72;
        const subStartX = textCx - subLayout.centerOffset;
        for (const run of subLayout.items) {
          const rx = subStartX + run.drawX;
          const ry = subY + run.drawYOffset;
          ictx.font = run.font;
          ictx.fillText(run.text, rx, ry);
          placedTexts.push({
            x: subStartX + run.inkLeft,
            y: subY + run.inkTopRel,
            w: run.inkW,
            h: run.inkH,
            text: run.text,
          });
        }
      }
      ictx.restore();

      if (addArrowCheck) {
        addArrowCheck(ictx, ax1, ay1, ax2, ay2, chosenPill);
        if (drawnLeader) {
          addArrowCheck(ictx, drawnLeader.lx1, drawnLeader.ly1, drawnLeader.lx2, drawnLeader.ly2, chosenPill);
        }
      }
    }
  } finally {
    ictx.__bypassLayoutGuard = false;
    ictx.restore();
  }
}

export const drawVectorArrow = (
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
  label?: string,
  options: DrawArrowOptions = {}
) => {
  const ictx = ctx as InstrumentedContext;
  if (!ictx.__placedRects) ictx.__placedRects = [];
  if (!ictx.__placedTextsCss) ictx.__placedTextsCss = [];
  if (!ictx.__placedSegmentsCss) ictx.__placedSegmentsCss = [];
  if (!ictx.__pendingArrows) ictx.__pendingArrows = [];

  const dx = toX - fromX;
  const dy = toY - fromY;
  if (Math.hypot(dx, dy) < 2) return;

  const {
    lineWidth = 2.5,
    arrowHeadSize = 10,
    labelPosition = 'end',
    labelOffset = 14,
    customPos,
    subLabel,
    dashed = false,
    showBgPill = true,
  } = options;

  const canvas = ctx.canvas;
  if (label && canvas) {
    const store = canvas as unknown as { __activeVectorLabels?: string[] };
    if (!store.__activeVectorLabels) store.__activeVectorLabels = [];
    if (!store.__activeVectorLabels.includes(label)) store.__activeVectorLabels.push(label);
  }

  const m =
    typeof ctx.getTransform === 'function'
      ? ctx.getTransform()
      : new DOMMatrix([1, 0, 0, 1, 0, 0]);
  const sx = canvas && canvas.clientWidth ? canvas.width / canvas.clientWidth : 1;
  const sy = canvas && canvas.clientHeight ? canvas.height / canvas.clientHeight : 1;
  const toCssPt = (lx: number, ly: number) => ({
    x: (m.a * lx + m.c * ly + m.e) / sx,
    y: (m.b * lx + m.d * ly + m.f) / sy,
  });

  const p1 = toCssPt(fromX, fromY);
  const p2 = toCssPt(toX, toY);
  if (Math.hypot(p2.x - p1.x, p2.y - p1.y) < 2) return;

  const visScale = Math.max(0.35, Math.min(1.5, Math.hypot(m.a, m.b) / (sx || 1)));
  const isDarkNow =
    typeof ictx.__isDark === 'boolean'
      ? ictx.__isDark
      : typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  ictx.__pendingArrows.push({
    x1: p1.x,
    y1: p1.y,
    x2: p2.x,
    y2: p2.y,
    color,
    label,
    subLabel,
    lineWidth: Math.max(1.5, lineWidth * visScale),
    arrowHeadSize: Math.max(6, Math.min(12, arrowHeadSize * visScale)),
    labelPosition,
    labelOffset: Math.max(8, labelOffset * visScale),
    customPos: customPos ? toCssPt(customPos.x, customPos.y) : undefined,
    dashed,
    showBgPill,
    isDark: isDarkNow,
  });

  if (!ictx.__flushArrowsScheduled) {
    ictx.__flushArrowsScheduled = true;
    queueMicrotask(() => flushPendingArrows(ictx));
  }
};

export const drawTechnicalGrid = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  step = 30,
  isDark = false
) => {
  const ictx = ctx as InstrumentedContext;
  ictx.__isDark = isDark;
  ictx.__placedBoxes = [];
  ictx.__placedSegments = [];
  ictx.__placedSegmentsCss = [];
  ictx.__pendingArrows = [];
  ictx.__flushArrowsScheduled = false;

  ctx.save();
  ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = isDark ? '#262626' : '#e2e8f0';
  ctx.lineWidth = 0.6;
  ctx.setLineDash([2, 4]);

  for (let x = step; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  for (let y = step; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  ctx.restore();
};

export const drawSurfaceWithHatching = (
  ctx: CanvasRenderingContext2D,
  x1: number,
  y: number,
  x2: number,
  isDark = false,
  label = ''
) => {
  ctx.save();
  ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
  ctx.lineWidth = 2;

  // Línea de la superficie
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();

  // Rayado inferior técnico (tierra / apoyo)
  ctx.lineWidth = 1;
  const hatchStep = 12;
  const hatchLen = 8;
  for (let x = x1; x <= x2; x += hatchStep) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - hatchLen, y + hatchLen);
    ctx.stroke();
  }

  // Si hay etiqueta, dibujarla más abajo para no colisionar con las marcas métricas
  if (label) {
    ctx.fillStyle = isDark ? '#a1a1aa' : '#64748b';
    ctx.font = '9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, (x1 + x2) / 2, y + 36);
  }

  ctx.restore();
};
