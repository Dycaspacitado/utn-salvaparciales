/**
 * Utilidades compartidas para los simuladores de Dinámica del Cuerpo Rígido (P48-P62).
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
  if (radius <= 2 || sweepAngle <= 0.02) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;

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
  align: CanvasTextAlign = 'center',
  fontPx = 11
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (label) {
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = `bold ${fontPx}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + dx, y + dy);
  }
  ctx.restore();
}

export function drawSpringCoil(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils: number,
  amp: number,
  color: string
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(12, len * 0.18);
  const bodyLen = Math.max(4, len - 2 * lead);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);

  const steps = coils * 2;
  for (let i = 1; i < steps; i++) {
    const t = lead + (i / steps) * bodyLen;
    const side = i % 2 === 1 ? amp : -amp;
    ctx.lineTo(x1 + ux * t + nx * side, y1 + uy * t + ny * side);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function drawOutOfPlaneSymbol(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  kind: 'in' | 'out',
  color: string,
  radius = 8
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();

  if (kind === 'out') {
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const r = radius * 0.6;
    ctx.beginPath();
    ctx.moveTo(x - r, y - r);
    ctx.lineTo(x + r, y + r);
    ctx.moveTo(x + r, y - r);
    ctx.lineTo(x - r, y + r);
    ctx.stroke();
  }
  ctx.restore();
}
