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

interface ScreenBox {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'pill' | 'text';
}

interface ScreenSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

type InstrumentedContext = CanvasRenderingContext2D & {
  __isDark?: boolean;
  __placedBoxes?: ScreenBox[];
  __placedRects?: Array<{ x: number; y: number; w: number; h: number }>;
  __placedSegments?: ScreenSegment[];
  __placedSegmentsCss?: Array<{ x1: number; y1: number; x2: number; y2: number; pad?: number }>;
  __origFillText?: CanvasRenderingContext2D['fillText'];
  __inVectorArrow?: boolean;
};

function toScreenBox(
  ctx: CanvasRenderingContext2D,
  left: number,
  top: number,
  w: number,
  h: number
): { box: Omit<ScreenBox, 'kind'>; m: DOMMatrix; dprScale: number } {
  const m =
    typeof ctx.getTransform === 'function'
      ? ctx.getTransform()
      : new DOMMatrix([1, 0, 0, 1, 0, 0]);
  const dprScale = Math.hypot(m.a, m.b) || 1;
  const x1 = m.a * left + m.c * top + m.e;
  const y1 = m.b * left + m.d * top + m.f;
  const x2 = m.a * (left + w) + m.c * top + m.e;
  const y2 = m.b * (left + w) + m.d * top + m.f;
  const x3 = m.a * left + m.c * (top + h) + m.e;
  const y3 = m.b * left + m.d * (top + h) + m.f;
  const x4 = m.a * (left + w) + m.c * (top + h) + m.e;
  const y4 = m.b * (left + w) + m.d * (top + h) + m.f;
  const minX = Math.min(x1, x2, x3, x4);
  const maxX = Math.max(x1, x2, x3, x4);
  const minY = Math.min(y1, y2, y3, y4);
  const maxY = Math.max(y1, y2, y3, y4);
  return {
    box: { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
    m,
    dprScale,
  };
}

function clampLocalBoxToCanvas(
  ctx: CanvasRenderingContext2D,
  pillLeft: number,
  pillTop: number,
  pillW: number,
  pillH: number,
  textX: number,
  textY: number
): { pillLeft: number; pillTop: number; textX: number; textY: number; screenBox: Omit<ScreenBox, 'kind'>; dprScale: number } {
  const { box, m, dprScale } = toScreenBox(ctx, pillLeft, pillTop, pillW, pillH);
  let outLeft = pillLeft;
  let outTop = pillTop;
  let outTextX = textX;
  let outTextY = textY;

  if (ctx.canvas && ctx.canvas.width > 0 && ctx.canvas.height > 0) {
    const pad = 4 * dprScale;
    let shiftPx = 0;
    let shiftPy = 0;
    if (ctx.canvas.width > box.w + 2 * pad) {
      if (box.x < pad) shiftPx = pad - box.x;
      else if (box.x + box.w > ctx.canvas.width - pad) shiftPx = ctx.canvas.width - pad - (box.x + box.w);
    }
    if (ctx.canvas.height > box.h + 2 * pad) {
      if (box.y < pad) shiftPy = pad - box.y;
      else if (box.y + box.h > ctx.canvas.height - pad) shiftPy = ctx.canvas.height - pad - (box.y + box.h);
    }
    const det = m.a * m.d - m.b * m.c;
    if ((shiftPx !== 0 || shiftPy !== 0) && Math.abs(det) > 1e-6) {
      const dxClamp = (m.d * shiftPx - m.c * shiftPy) / det;
      const dyClamp = (-m.b * shiftPx + m.a * shiftPy) / det;
      outLeft += dxClamp;
      outTop += dyClamp;
      outTextX += dxClamp;
      outTextY += dyClamp;
      const shifted = toScreenBox(ctx, outLeft, outTop, pillW, pillH);
      return { pillLeft: outLeft, pillTop: outTop, textX: outTextX, textY: outTextY, screenBox: shifted.box, dprScale };
    }
  }
  return { pillLeft: outLeft, pillTop: outTop, textX: outTextX, textY: outTextY, screenBox: box, dprScale };
}

function boxesOverlap(a: Omit<ScreenBox, 'kind'>, b: Omit<ScreenBox, 'kind'>, pad: number): boolean {
  return !(
    a.x + a.w + pad <= b.x ||
    b.x + b.w + pad <= a.x ||
    a.y + a.h + pad <= b.y ||
    b.y + b.h + pad <= a.y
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

function computeLocalTextBox(ctx: CanvasRenderingContext2D, text: string, x: number, y: number) {
  const m = ctx.measureText(text);
  const w = Math.max(2, m.width);
  const fontMatch = /(\d+(?:\.\d+)?)px/.exec(ctx.font || '');
  const fontPx = fontMatch ? parseFloat(fontMatch[1]) : 11;
  const h = Math.max(7, fontPx * 0.9);

  let left = x;
  if (ctx.textAlign === 'center') left = x - w / 2;
  else if (ctx.textAlign === 'right' || ctx.textAlign === 'end') left = x - w;

  let top = y - h * 0.82;
  if (ctx.textBaseline === 'top' || ctx.textBaseline === 'hanging') top = y;
  else if (ctx.textBaseline === 'middle') top = y - h / 2;
  else if (ctx.textBaseline === 'bottom' || ctx.textBaseline === 'ideographic') top = y - h;

  return { left, top, w, h };
}

function ensureTextCollisionWrapper(ctx: InstrumentedContext) {
  if ((ctx as unknown as { __layoutGuardInstalled?: boolean }).__layoutGuardInstalled) return;
  if (ctx.__origFillText) return;
  const orig = ctx.fillText.bind(ctx);
  ctx.__origFillText = orig;
  ctx.fillText = (text: string, x: number, y: number, maxWidth?: number) => {
    if (ctx.__inVectorArrow || !ctx.__placedBoxes) {
      if (maxWidth !== undefined) orig(text, x, y, maxWidth);
      else orig(text, x, y);
      return;
    }

    const str = String(text ?? '');
    if (!str.trim()) {
      if (maxWidth !== undefined) orig(text, x, y, maxWidth);
      else orig(text, x, y);
      return;
    }

    const { left, top, w, h } = computeLocalTextBox(ctx, str, x, y);
    const { box, m, dprScale } = toScreenBox(ctx, left, top, w, h);
    const det = m.a * m.d - m.b * m.c;
    let drawX = x;
    let drawY = y;
    let finalScreenBox = box;

    const hasCollision = (sb: Omit<ScreenBox, 'kind'>) =>
      ctx.__placedBoxes!.some((existing) =>
        boxesOverlap(sb, existing, (existing.kind === 'pill' ? 3 : 0.5) * dprScale)
      );

    if (hasCollision(box) && Math.abs(det) > 1e-6 && ctx.canvas && ctx.canvas.height > 0) {
      const step = Math.max(box.h + 6 * dprScale, 14 * dprScale);
      const deltas = [-step, step, -2 * step, 2 * step];
      for (const shiftPy of deltas) {
        const dxLocal = (-m.c * shiftPy) / det;
        const dyLocal = (m.a * shiftPy) / det;
        const cand = toScreenBox(ctx, left + dxLocal, top + dyLocal, w, h).box;
        if (cand.y >= 4 * dprScale && cand.y + cand.h <= ctx.canvas.height - 4 * dprScale && !hasCollision(cand)) {
          drawX = x + dxLocal;
          drawY = y + dyLocal;
          finalScreenBox = cand;
          break;
        }
      }
    }

    ctx.__placedBoxes.push({ ...finalScreenBox, kind: 'text' });
    if (maxWidth !== undefined) orig(text, drawX, drawY, maxWidth);
    else orig(text, drawX, drawY);
  };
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
  if (!ictx.__placedBoxes) ictx.__placedBoxes = [];
  if (!ictx.__placedSegments) ictx.__placedSegments = [];
  if (!ictx.__placedSegmentsCss) ictx.__placedSegmentsCss = [];

  const {
    lineWidth = 2.5,
    arrowHeadSize = 10,
    labelPosition = 'end',
    labelOffset,
    customPos,
    subLabel,
    dashed = false,
    showBgPill = true,
  } = options;

  const dx = toX - fromX;
  const dy = toY - fromY;
  const len = Math.sqrt(dx * dx + dy * dy);

  if (len < 2) return;

  const angle = Math.atan2(dy, dx);

  // Coordenadas en pantalla del segmento de flecha para registro anti-colisión
  const mSeg =
    typeof ctx.getTransform === 'function'
      ? ctx.getTransform()
      : new DOMMatrix([1, 0, 0, 1, 0, 0]);
  const currentSeg: ScreenSegment = {
    x1: mSeg.a * fromX + mSeg.c * fromY + mSeg.e,
    y1: mSeg.b * fromX + mSeg.d * fromY + mSeg.f,
    x2: mSeg.a * toX + mSeg.c * toY + mSeg.e,
    y2: mSeg.b * toX + mSeg.d * toY + mSeg.f,
  };

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;

  if (dashed) {
    ctx.setLineDash([4, 4]);
  } else {
    ctx.setLineDash([]);
  }

  // Línea del vector
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();

  // Cabeza de la flecha
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(
    toX - arrowHeadSize * Math.cos(angle - Math.PI / 6),
    toY - arrowHeadSize * Math.sin(angle - Math.PI / 6)
  );
  ctx.lineTo(
    toX - arrowHeadSize * Math.cos(angle + Math.PI / 6),
    toY - arrowHeadSize * Math.sin(angle + Math.PI / 6)
  );
  ctx.closePath();
  ctx.fill();

  // Punto de origen (anclaje de fuerza)
  ctx.beginPath();
  ctx.arc(fromX, fromY, lineWidth + 1, 0, Math.PI * 2);
  ctx.fill();

  const cvCanvas = ctx.canvas;
  const sxCss = cvCanvas && cvCanvas.clientWidth ? cvCanvas.width / cvCanvas.clientWidth : 1;
  const syCss = cvCanvas && cvCanvas.clientHeight ? cvCanvas.height / cvCanvas.clientHeight : 1;
  let chosenPillCss: { x: number; y: number; w: number; h: number } | null = null;
  let leaderLocalSeg: { lx1: number; ly1: number; nearX: number; nearY: number } | null = null;

  // Rótulo del vector con resolución automática de colisiones
  if (label) {
    if (cvCanvas) {
      const store = cvCanvas as unknown as { __activeVectorLabels?: string[] };
      if (!store.__activeVectorLabels) store.__activeVectorLabels = [];
      if (!store.__activeVectorLabels.includes(label)) store.__activeVectorLabels.push(label);
    }
    ctx.font = 'bold 10.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    const textMetrics = ctx.measureText(label);
    let subWidth = 0;
    if (subLabel) {
      ctx.font = '9px "JetBrains Mono", ui-monospace, monospace';
      subWidth = ctx.measureText(subLabel).width;
      ctx.font = 'bold 10.5px "JetBrains Mono", ui-monospace, monospace';
    }
    const contentW = Math.max(textMetrics.width, subWidth);
    const pillW = contentW + 10;
    const pillH = subLabel ? 24 : 16;
    const offset = labelOffset ?? 14;

    const placeFor = (pos: 'above' | 'below' | 'left' | 'right' | 'end', extraDist = 0): { tx: number; ty: number; al: CanvasTextAlign } => {
      if (pos === 'end') {
        const minEndDist =
          (pillW / 2) * Math.abs(Math.cos(angle)) +
          (pillH / 2) * Math.abs(Math.sin(angle)) +
          8;
        const endDist = Math.max(offset, minEndDist) + extraDist;
        return {
          tx: toX + Math.cos(angle) * endDist,
          ty: toY + Math.sin(angle) * endDist,
          al: 'center',
        };
      }
      if (pos === 'above') {
        return { tx: (fromX + toX) / 2, ty: Math.min(fromY, toY) - (offset + extraDist), al: 'center' };
      }
      if (pos === 'below') {
        return { tx: (fromX + toX) / 2, ty: Math.max(fromY, toY) + (offset + extraDist), al: 'center' };
      }
      if (pos === 'right') {
        return { tx: Math.max(fromX, toX) + ((labelOffset ?? 8) + extraDist), ty: (fromY + toY) / 2, al: 'left' };
      }
      return { tx: Math.min(fromX, toX) - ((labelOffset ?? 8) + extraDist), ty: (fromY + toY) / 2, al: 'right' };
    };

    const candidates: Array<{ tx: number; ty: number; al: CanvasTextAlign }> = [];
    if (customPos) {
      candidates.push({ tx: customPos.x, ty: customPos.y, al: 'center' });
    } else {
      candidates.push(placeFor(labelPosition, 0));
    }

    if (labelPosition === 'end' && !customPos) {
      // Escalonamiento axial hacia afuera antes que desplazamientos laterales (evita invadir flechas vecinas)
      const axialStep = Math.abs(dy) >= Math.abs(dx) * 0.6 ? pillH + 6 : pillW * 0.65 + 12;
      candidates.push(
        placeFor('end', axialStep),
        placeFor('end', axialStep * 2),
        placeFor('end', axialStep * 3)
      );
    }

    if (Math.abs(dx) >= Math.abs(dy)) {
      candidates.push(
        placeFor('below', 0),
        placeFor('above', 0),
        placeFor('end', 0),
        placeFor('above', pillH + 16),
        placeFor('below', pillH + 16)
      );
    } else if (Math.abs(dy) > Math.abs(dx) * 1.35) {
      const midY = (fromY + toY) / 2;
      const tipSideY = toY + (dy >= 0 ? pillH / 2 + 2 : -pillH / 2 - 2);
      candidates.push(
        placeFor('end', pillH + 6),
        placeFor('end', (pillH + 6) * 2),
        { tx: toX + pillW / 2 + 12, ty: tipSideY, al: 'center' },
        { tx: toX - pillW / 2 - 12, ty: tipSideY, al: 'center' },
        { tx: Math.max(fromX, toX) + 12, ty: midY, al: 'left' },
        { tx: Math.min(fromX, toX) - 12, ty: midY, al: 'right' }
      );
    } else {
      const ux = dx / len;
      const uy = dy / len;
      const nx = -uy;
      const ny = ux;
      const midX = (fromX + toX) / 2;
      const midY = (fromY + toY) / 2;
      candidates.push(
        placeFor('end', pillH + 10),
        placeFor('end', (pillH + 10) * 2),
        { tx: midX + nx * (offset + 14), ty: midY + ny * (offset + 14), al: 'center' },
        { tx: midX - nx * (offset + 14), ty: midY - ny * (offset + 14), al: 'center' },
        { tx: toX + (dx >= 0 ? pillW / 2 + 12 : -pillW / 2 - 12), ty: toY, al: 'center' }
      );
    }

    let bestChoice: {
      pillLeft: number;
      pillTop: number;
      textX: number;
      textY: number;
      align: CanvasTextAlign;
      screenBox: Omit<ScreenBox, 'kind'>;
      penalty: number;
    } | null = null;

    for (const cand of candidates) {
      let cLeft = cand.tx - pillW / 2;
      if (cand.al === 'left') cLeft = cand.tx - 4;
      else if (cand.al === 'right') cLeft = cand.tx - pillW + 4;
      const cTop = cand.ty - pillH / 2;

      const clamped = clampLocalBoxToCanvas(ctx, cLeft, cTop, pillW, pillH, cand.tx, cand.ty);
      const padBox = 4 * clamped.dprScale;
      const padSeg = 2 * clamped.dprScale;

      let boxHits = 0;
      for (const existing of ictx.__placedBoxes) {
        if (boxesOverlap(clamped.screenBox, existing, padBox)) boxHits++;
      }

      let rectHits = 0;
      if (ictx.__placedRects && ictx.__placedRects.length > 0 && ctx.canvas) {
        const sx = ctx.canvas.clientWidth ? ctx.canvas.width / ctx.canvas.clientWidth : 1;
        const sy = ctx.canvas.clientHeight ? ctx.canvas.height / ctx.canvas.clientHeight : 1;
        const cssPill = {
          x: clamped.screenBox.x / sx,
          y: clamped.screenBox.y / sy,
          w: clamped.screenBox.w / sx,
          h: clamped.screenBox.h / sy,
        };
        for (const r of ictx.__placedRects) {
          const hitsR =
            cssPill.x < r.x + r.w - 1 &&
            r.x < cssPill.x + cssPill.w - 1 &&
            cssPill.y < r.y + r.h - 1 &&
            r.y < cssPill.y + cssPill.h - 1;
          const insideR =
            cssPill.x >= r.x + 1 &&
            cssPill.y >= r.y + 1 &&
            cssPill.x + cssPill.w <= r.x + r.w - 1 &&
            cssPill.y + cssPill.h <= r.y + r.h - 1;
          if (hitsR && !insideR) rectHits++;
        }
      }

      let segHits = 0;
      for (const seg of ictx.__placedSegments) {
        if (
          segmentIntersectsRect(
            seg.x1,
            seg.y1,
            seg.x2,
            seg.y2,
            clamped.screenBox.x - padSeg,
            clamped.screenBox.y - padSeg,
            clamped.screenBox.w + 2 * padSeg,
            clamped.screenBox.h + 2 * padSeg
          )
        ) {
          segHits++;
        }
      }
      // Evitar también invadir el propio vástago al hacer clamp en bordes del lienzo
      if (
        segmentIntersectsRect(
          currentSeg.x1,
          currentSeg.y1,
          currentSeg.x2,
          currentSeg.y2,
          clamped.screenBox.x,
          clamped.screenBox.y,
          clamped.screenBox.w,
          clamped.screenBox.h
        )
      ) {
        segHits++;
      }

      let leaderHits = 0;
      const candCenterX = clamped.pillLeft + pillW / 2;
      const candCenterY = clamped.pillTop + pillH / 2;
      let cAx = toX;
      let cAy = toY;
      if (labelPosition !== 'end') {
        const segLenSq = dx * dx + dy * dy;
        const tP = segLenSq > 0 ? Math.max(0, Math.min(1, ((candCenterX - fromX) * dx + (candCenterY - fromY) * dy) / segLenSq)) : 0.5;
        cAx = fromX + tP * dx;
        cAy = fromY + tP * dy;
      }
      const cNx = Math.max(clamped.pillLeft, Math.min(cAx, clamped.pillLeft + pillW));
      const cNy = Math.max(clamped.pillTop, Math.min(cAy, clamped.pillTop + pillH));
      const cLDist = Math.hypot(cNx - cAx, cNy - cAy);
      if (cLDist > 18) {
        const ldx = (cNx - cAx) / cLDist;
        const ldy = (cNy - cAy) / cLDist;
        const lsxLocal = cAx + ldx * 3;
        const lsyLocal = cAy + ldy * 3;
        const lexLocal = cNx - ldx * 1;
        const leyLocal = cNy - ldy * 1;
        const lsx = mSeg.a * lsxLocal + mSeg.c * lsyLocal + mSeg.e;
        const lsy = mSeg.b * lsxLocal + mSeg.d * lsyLocal + mSeg.f;
        const lex = mSeg.a * lexLocal + mSeg.c * leyLocal + mSeg.e;
        const ley = mSeg.b * lexLocal + mSeg.d * leyLocal + mSeg.f;
        for (const existing of ictx.__placedBoxes) {
          if (segmentIntersectsRect(lsx, lsy, lex, ley, existing.x - 1, existing.y - 1, existing.w + 2, existing.h + 2)) {
            leaderHits++;
          }
        }
        if (ictx.__placedRects && ictx.__placedRects.length > 0 && ctx.canvas) {
          const sxL = ctx.canvas.clientWidth ? ctx.canvas.width / ctx.canvas.clientWidth : 1;
          const syL = ctx.canvas.clientHeight ? ctx.canvas.height / ctx.canvas.clientHeight : 1;
          for (const r of ictx.__placedRects) {
            if (segmentIntersectsRect(lsx / sxL, lsy / syL, lex / sxL, ley / syL, r.x, r.y, r.w, r.h)) {
              leaderHits++;
            }
          }
        }
      }

      const penalty = boxHits * 50 + rectHits * 15 + leaderHits * 60 + segHits;
      if (!bestChoice || penalty < bestChoice.penalty) {
        bestChoice = {
          pillLeft: clamped.pillLeft,
          pillTop: clamped.pillTop,
          textX: clamped.textX,
          textY: clamped.textY,
          align: cand.al,
          screenBox: clamped.screenBox,
          penalty,
        };
      }
      if (penalty === 0) break;
    }

    const chosen = bestChoice!;

    // Guía punteada si la pastilla quedó escalonada lejos de su anclaje (> 22 px)
    const pillCenterX = chosen.pillLeft + pillW / 2;
    const pillCenterY = chosen.pillTop + pillH / 2;
    let anchorX = toX;
    let anchorY = toY;
    if (labelPosition !== 'end') {
      const segLenSq = dx * dx + dy * dy;
      const tProj = segLenSq > 0 ? Math.max(0, Math.min(1, ((pillCenterX - fromX) * dx + (pillCenterY - fromY) * dy) / segLenSq)) : 0.5;
      anchorX = fromX + tProj * dx;
      anchorY = fromY + tProj * dy;
    }
    const nearX = Math.max(chosen.pillLeft, Math.min(anchorX, chosen.pillLeft + pillW));
    const nearY = Math.max(chosen.pillTop, Math.min(anchorY, chosen.pillTop + pillH));
    const leaderDist = Math.hypot(nearX - anchorX, nearY - anchorY);
    if (leaderDist > 22) {
      const ldx = (nearX - anchorX) / leaderDist;
      const ldy = (nearY - anchorY) / leaderDist;
      const lx1 = anchorX + ldx * 3;
      const ly1 = anchorY + ldy * 3;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.65;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(lx1, ly1);
      ctx.lineTo(nearX, nearY);
      ctx.stroke();
      ctx.restore();

      const slx1 = (mSeg.a * lx1 + mSeg.c * ly1 + mSeg.e) / sxCss;
      const sly1 = (mSeg.b * lx1 + mSeg.d * ly1 + mSeg.f) / syCss;
      const slx2 = (mSeg.a * nearX + mSeg.c * nearY + mSeg.e) / sxCss;
      const sly2 = (mSeg.b * nearX + mSeg.d * nearY + mSeg.f) / syCss;
      ictx.__placedSegmentsCss!.push({ x1: slx1, y1: sly1, x2: slx2, y2: sly2, pad: 2 });
      leaderLocalSeg = { lx1, ly1, nearX, nearY };
    }

    ctx.textAlign = chosen.align;

    // Fondo pastilla adaptativo según el tema activo del canvas (nunca DOM stale)
    if (showBgPill) {
      ctx.save();
      const darkNow =
        typeof ictx.__isDark === 'boolean'
          ? ictx.__isDark
          : typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
      ctx.fillStyle = darkNow ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(chosen.pillLeft, chosen.pillTop, pillW, pillH, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = color;
    ictx.__inVectorArrow = true;
    try {
      ctx.fillText(label, chosen.textX, subLabel ? chosen.textY - 5 : chosen.textY);

      if (subLabel) {
        ctx.font = '9px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillText(subLabel, chosen.textX, chosen.textY + 6);
      }
    } finally {
      ictx.__inVectorArrow = false;
    }

    ictx.__placedBoxes.push({ ...chosen.screenBox, kind: 'pill' });
    chosenPillCss = {
      x: chosen.screenBox.x / sxCss,
      y: chosen.screenBox.y / syCss,
      w: chosen.screenBox.w / sxCss,
      h: chosen.screenBox.h / syCss,
    };
  }

  ictx.__placedSegments.push(currentSeg);
  const segCss = {
    x1: currentSeg.x1 / sxCss,
    y1: currentSeg.y1 / syCss,
    x2: currentSeg.x2 / sxCss,
    y2: currentSeg.y2 / syCss,
    pad: 3,
  };
  ictx.__placedSegmentsCss!.push(segCss);

  if (typeof window !== 'undefined') {
    const addArrow = (window as unknown as {
      __checkCanvasAddArrow?: (
        c: CanvasRenderingContext2D,
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        ownPillCss: { x: number; y: number; w: number; h: number } | null
      ) => void;
    }).__checkCanvasAddArrow;
    if (addArrow) {
      addArrow(ctx, fromX, fromY, toX, toY, chosenPillCss);
      if (leaderLocalSeg) {
        addArrow(ctx, leaderLocalSeg.lx1, leaderLocalSeg.ly1, leaderLocalSeg.nearX, leaderLocalSeg.nearY, chosenPillCss);
      }
    }
  }
  ctx.restore();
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
  ensureTextCollisionWrapper(ictx);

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
