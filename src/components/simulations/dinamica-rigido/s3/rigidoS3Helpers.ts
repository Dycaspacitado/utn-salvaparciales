/**
 * Utilidades compartidas para los simuladores de Dinámica del Cuerpo Rígido (P33-P47).
 * Evita literales '_' y marcas combinantes '\u20d7' en ctx.fillText para cumplir Regla #6.
 */

export function drawTextWithSub(
  ctx: CanvasRenderingContext2D,
  base: string,
  sub: string,
  suffix: string,
  x: number,
  y: number,
  color: string,
  fontPx = 11,
  align: CanvasTextAlign = 'left'
) {
  const subPx = Math.round(fontPx * 0.76 * 10) / 10;
  const baseFont = `bold ${fontPx}px "JetBrains Mono", ui-monospace, monospace`;
  const subFont = `bold ${subPx}px "JetBrains Mono", ui-monospace, monospace`;

  ctx.save();
  ctx.font = baseFont;
  const wBase = ctx.measureText(base).width;
  const wSuf = suffix ? ctx.measureText(suffix).width : 0;
  ctx.font = subFont;
  const wSub = sub ? ctx.measureText(sub).width : 0;
  const totalW = wBase + wSub + wSuf;

  let curX = x;
  if (align === 'center') curX = x - totalW / 2;
  else if (align === 'right' || align === 'end') curX = x - totalW;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;

  ctx.font = baseFont;
  ctx.fillText(base, curX, y);
  curX += wBase;

  if (sub) {
    ctx.font = subFont;
    ctx.fillText(sub, curX, y + 3);
    curX += wSub;
  }

  if (suffix) {
    ctx.font = baseFont;
    ctx.fillText(suffix, curX, y);
  }
  ctx.restore();
}

export function drawRotationArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  clockwise: boolean,
  startAngle: number,
  sweepAngle: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;

  const endAngle = clockwise ? startAngle + sweepAngle : startAngle - sweepAngle;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, endAngle, !clockwise);
  ctx.stroke();

  const tipX = cx + radius * Math.cos(endAngle);
  const tipY = cy + radius * Math.sin(endAngle);
  const tang = clockwise ? endAngle + Math.PI / 2 : endAngle - Math.PI / 2;
  const head = 7;

  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX - head * Math.cos(tang - Math.PI / 6), tipY - head * Math.sin(tang - Math.PI / 6));
  ctx.lineTo(tipX - head * Math.cos(tang + Math.PI / 6), tipY - head * Math.sin(tang + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawPointDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  label: string,
  dx: number,
  dy: number,
  isDark: boolean,
  align: CanvasTextAlign = 'center'
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (label) {
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + dx, y + dy);
  }
  ctx.restore();
}

export function drawSpring(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils: number,
  amplitude: number,
  color: string
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 10) return;

  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(12, len * 0.16);
  const bodyLen = len - 2 * lead;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);

  const pts = coils * 2;
  for (let i = 1; i < pts; i++) {
    const s = lead + (i / pts) * bodyLen;
    const side = i % 2 === 1 ? 1 : -1;
    ctx.lineTo(x1 + ux * s + nx * amplitude * side, y1 + uy * s + ny * amplitude * side);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function drawPolygonBlock(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
  label: string,
  textColor: string
) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (label) {
    ctx.fillStyle = textColor;
    ctx.font = 'bold 11px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2);
  }
  ctx.restore();
}

export interface EnergyBarItem {
  base: string;
  sub: string;
  val: number;
  color: string;
}

export function drawEnergyBarsPanel(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  width: number,
  height: number,
  title: string,
  items: EnergyBarItem[],
  maxVal: number,
  unit: string,
  isDark: boolean
) {
  ctx.save();
  ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
  ctx.font = 'bold 11px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x0, y0);

  const safeMax = Math.max(1e-6, maxVal);
  const rowGap = Math.min(52, Math.max(34, (height - 28) / Math.max(1, items.length)));

  items.forEach((item, idx) => {
    const ry = y0 + 24 + idx * rowGap;
    drawTextWithSub(ctx, item.base, item.sub, '', x0, ry, isDark ? '#cbd5e1' : '#334155', 10.5, 'left');

    const valStr = `${item.val.toFixed(1)} ${unit}`;
    ctx.fillStyle = item.color;
    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(valStr, x0 + width, ry);

    const barY = ry + 15;
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, barY);
    ctx.lineTo(x0 + width, barY);
    ctx.stroke();

    const frac = Math.min(1, Math.max(0, Math.abs(item.val) / safeMax));
    if (frac > 0.005) {
      ctx.strokeStyle = item.color;
      ctx.beginPath();
      ctx.moveTo(x0, barY);
      ctx.lineTo(x0 + width * frac, barY);
      ctx.stroke();
    }
  });
  ctx.restore();
}
