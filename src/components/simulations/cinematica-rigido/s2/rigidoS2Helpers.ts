/**
 * Utilidades compartidas para los simuladores de Cinemática del Cuerpo Rígido (P7-P12).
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

export function drawCirMarker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  offsetX: number,
  offsetY: number,
  isDark: boolean,
  color = '#f59e0b'
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();

  if (label) {
    ctx.font = 'bold 10.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = offsetX < 0 ? 'right' : offsetX > 0 ? 'left' : 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(label, x + offsetX, y + offsetY);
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

  // Punta de flecha tangente al arco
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
