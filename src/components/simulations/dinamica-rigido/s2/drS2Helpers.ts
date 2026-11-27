/**
 * Utilidades gráficas compartidas para Dinámica del Cuerpo Rígido P17–P32.
 * Evita literales '_' y '\u20d7' en Canvas (Regla #6).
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
  ctx.arc(x, y, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 2.2, 0, Math.PI * 2);
  ctx.fill();

  if (label) {
    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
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

export function drawWheelBody(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  theta: number,
  isDark: boolean,
  accent = '#38bdf8',
  spokes = 4,
  innerR = 0
) {
  ctx.save();
  ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(14, 165, 233, 0.12)';
  ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
  ctx.lineWidth = 1.4;
  for (let k = 0; k < spokes; k++) {
    const ang = theta + (k * Math.PI * 2) / spokes;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (r - 2) * Math.cos(ang), cy + (r - 2) * Math.sin(ang));
    ctx.stroke();
  }

  // Marcador periférico para seguir el giro
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(cx + (r - 5) * Math.cos(theta), cy + (r - 5) * Math.sin(theta), 3.4, 0, Math.PI * 2);
  ctx.fill();

  if (innerR > 0) {
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSceneTitle(
  ctx: CanvasRenderingContext2D,
  text: string,
  isCompact: boolean,
  isDark: boolean,
  x = 14,
  y = 24
) {
  ctx.save();
  ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
  ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function drawInclineWedge(
  ctx: CanvasRenderingContext2D,
  baseLeftX: number,
  baseY: number,
  baseLen: number,
  angleRad: number,
  isDark: boolean,
  riseRight = true
) {
  const height = baseLen * Math.tan(angleRad);
  const apexX = riseRight ? baseLeftX + baseLen : baseLeftX;
  const apexY = baseY - height;
  const footX = riseRight ? baseLeftX : baseLeftX + baseLen;

  ctx.save();
  ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.35)' : 'rgba(203, 213, 225, 0.45)';
  ctx.strokeStyle = isDark ? '#64748b' : '#475569';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(footX, baseY);
  ctx.lineTo(apexX, baseY);
  ctx.lineTo(apexX, apexY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Arco de ángulo en el pie
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  if (riseRight) {
    ctx.arc(footX, baseY, 28, -angleRad, 0, false);
  } else {
    ctx.arc(footX, baseY, 28, Math.PI, Math.PI + angleRad, false);
  }
  ctx.stroke();
  ctx.restore();

  return { footX, apexX, apexY, height };
}
