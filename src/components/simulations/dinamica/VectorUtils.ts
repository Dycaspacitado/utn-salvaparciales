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

  // Rótulo del vector
  // Rótulo del vector
  if (label) {
    ctx.font = 'bold 10.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'middle';

    let textX = toX;
    let textY = toY;
    const offset = labelOffset ?? 14;
    let align: CanvasTextAlign = 'center';

    if (customPos) {
      textX = customPos.x;
      textY = customPos.y;
      align = 'center';
    } else if (labelPosition === 'end') {
      textX = toX + Math.cos(angle) * offset;
      textY = toY + Math.sin(angle) * offset;
      align = 'center';
    } else if (labelPosition === 'above') {
      textX = (fromX + toX) / 2;
      textY = Math.min(fromY, toY) - offset;
      align = 'center';
    } else if (labelPosition === 'below') {
      textX = (fromX + toX) / 2;
      textY = Math.max(fromY, toY) + offset;
      align = 'center';
    } else if (labelPosition === 'right') {
      textX = Math.max(fromX, toX) + (labelOffset ?? 8);
      textY = (fromY + toY) / 2;
      align = 'left';
    } else if (labelPosition === 'left') {
      textX = Math.min(fromX, toX) - (labelOffset ?? 8);
      textY = (fromY + toY) / 2;
      align = 'right';
    }

    ctx.textAlign = align;

    // Fondo pastilla para evitar solapamientos con líneas de fondo
    if (showBgPill) {
      const textMetrics = ctx.measureText(label);
      const subMetrics = subLabel ? ctx.measureText(subLabel) : null;
      const contentW = Math.max(textMetrics.width, subMetrics ? subMetrics.width : 0);
      const pillW = contentW + 10;
      const pillH = subLabel ? 24 : 16;

      let pillLeft = textX - pillW / 2;
      if (align === 'left') {
        pillLeft = textX - 4;
      } else if (align === 'right') {
        pillLeft = textX - pillW + 4;
      }

      ctx.save();
      const isDark = document.documentElement.classList.contains('dark');
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pillLeft, textY - pillH / 2, pillW, pillH, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = color;
    ctx.fillText(label, textX, subLabel ? textY - 5 : textY);

    if (subLabel) {
      ctx.font = '9px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillText(subLabel, textX, textY + 6);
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
  ctx.save();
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
