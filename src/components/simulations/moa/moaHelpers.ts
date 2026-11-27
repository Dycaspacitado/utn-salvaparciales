/**
 * Utilidades compartidas de dibujo para los 17 simuladores de MOA (P1-P17).
 * Cumple Regla #5 (cero superposición) y Regla #6 (sin '_' literales ni '\u20d7' en fillText).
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

  if (base) {
    ctx.font = baseFont;
    ctx.fillText(base, curX, y);
    curX += wBase;
  }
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

export function drawCompactHeaderBar(
  ctx: CanvasRenderingContext2D,
  w: number,
  text: string,
  isDark: boolean,
  y = 10
) {
  ctx.save();
  ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.94)';
  ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(10, y, w - 20, 30, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
  ctx.font = 'bold 9.5px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, y + 15);
  ctx.restore();
}

export function drawAnchoredSupport(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  isDark: boolean,
  orientation: 'top' | 'left' | 'right' = 'top'
) {
  ctx.save();
  ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.lineWidth = 1.2;
  ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.5)';
  if (orientation === 'top') {
    for (let x = x1 + 4; x <= x2 - 4; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x, y1);
      ctx.lineTo(x + 6, y1 - 8);
      ctx.stroke();
    }
  } else if (orientation === 'left') {
    for (let y = y1 + 4; y <= y2 - 4; y += 10) {
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x1 - 8, y + 6);
      ctx.stroke();
    }
  } else {
    for (let y = y1 + 4; y <= y2 - 4; y += 10) {
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x1 + 8, y + 6);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawVerticalSpring(
  ctx: CanvasRenderingContext2D,
  cx: number,
  yTop: number,
  yBot: number,
  coils = 10,
  width = 18,
  color = '#38bdf8'
) {
  const lead = 12;
  const span = Math.max(20, yBot - yTop);
  const bodyStart = yTop + lead;
  const bodyEnd = yTop + span - lead;
  const step = Math.max(2, bodyEnd - bodyStart) / (coils * 2);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, yTop);
  ctx.lineTo(cx, bodyStart);
  for (let i = 0; i < coils * 2; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const ny = bodyStart + (i + 0.5) * step;
    const nx = cx + dir * (width / 2);
    ctx.lineTo(nx, ny);
  }
  ctx.lineTo(cx, bodyEnd);
  ctx.lineTo(cx, yTop + span);
  ctx.stroke();
  ctx.restore();
}

export function drawHorizontalSpring(
  ctx: CanvasRenderingContext2D,
  xLeft: number,
  xRight: number,
  cy: number,
  coils = 9,
  height = 18,
  color = '#38bdf8'
) {
  const lead = 12;
  const span = Math.max(24, xRight - xLeft);
  const bodyStart = xLeft + lead;
  const bodyEnd = xLeft + span - lead;
  const step = Math.max(2, bodyEnd - bodyStart) / (coils * 2);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(xLeft, cy);
  ctx.lineTo(bodyStart, cy);
  for (let i = 0; i < coils * 2; i++) {
    const dir = i % 2 === 0 ? -1 : 1;
    const nx = bodyStart + (i + 0.5) * step;
    const ny = cy + dir * (height / 2);
    ctx.lineTo(nx, ny);
  }
  ctx.lineTo(bodyEnd, cy);
  ctx.lineTo(xLeft + span, cy);
  ctx.stroke();
  ctx.restore();
}

export function drawMassBox(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  label: string,
  isDark: boolean,
  accent = '#38bdf8'
) {
  ctx.save();
  ctx.fillStyle = isDark ? '#1e293b' : '#e0f2fe';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 7);
  ctx.fill();
  ctx.stroke();

  if (label) {
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy);
  }
  ctx.restore();
}

export interface TelemetryRow {
  label: string;
  value: string;
  color: string;
}

export function drawTelemetryCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  rows: TelemetryRow[],
  isDark: boolean
) {
  ctx.save();
  ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.94)';
  ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
  ctx.font = 'bold 11.5px "JetBrains Mono", ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x + 12, y + 20);

  const availH = Math.max(40, h - 42);
  const stepY = availH / Math.max(1, rows.length);
  rows.forEach((row, idx) => {
    const ry = y + 40 + idx * stepY;
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(row.label, x + 12, ry);
    ctx.fillStyle = row.color;
    ctx.font = 'bold 12px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(row.value, x + 12, ry + 16);
  });
  ctx.restore();
}

export interface CurveSpec {
  fn: (t: number) => number;
  maxAbs: number;
  color: string;
  label: string;
  valueText: string;
}

/**
 * Dibuja un panel con gráficas apiladas x(t), v(t), a(t) (hasta 3 pistas)
 * sin colisión de textos ni bordes.
 */
export function drawKinematicsGraphsPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  tNow: number,
  tWindow: number,
  curves: CurveSpec[],
  isDark: boolean
) {
  ctx.save();
  ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.94)';
  ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  const padX = 14;
  const padTop = 12;
  const padBot = 12;
  const n = curves.length;
  const slotH = (h - padTop - padBot) / Math.max(1, n);

  curves.forEach((c, idx) => {
    const sy = y + padTop + idx * slotH;
    const headerY = sy + 10;
    const axisY = sy + slotH * 0.62;
    const ampPx = Math.max(10, slotH * 0.28);
    const gx0 = x + padX;
    const gw = Math.max(40, w - padX * 2);

    // Rótulo izquierdo y valor actual derecho en la cabecera del carril
    ctx.font = 'bold 10.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = c.color;
    ctx.fillText(c.label, gx0, headerY);

    ctx.textAlign = 'right';
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.fillText(c.valueText, gx0 + gw, headerY);

    // Eje horizontal cero
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(100, 116, 139, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx0, axisY);
    ctx.lineTo(gx0 + gw, axisY);
    ctx.stroke();

    // Curva sinusoidal
    ctx.strokeStyle = c.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const samples = 90;
    const denom = c.maxAbs > 1e-9 ? c.maxAbs : 1;
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const tVal = u * tWindow;
      const px = gx0 + u * gw;
      const py = axisY - (c.fn(tVal) / denom) * ampPx;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Marcador de tiempo actual
    const tMod = tWindow > 0 ? tNow % tWindow : 0;
    const curPx = gx0 + (tMod / (tWindow || 1)) * gw;
    const curPy = axisY - (c.fn(tNow) / denom) * ampPx;
    ctx.fillStyle = c.color;
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(curPx, curPy, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  ctx.restore();
}
