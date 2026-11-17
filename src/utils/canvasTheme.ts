/**
 * Utilidades de viewport y paleta dual (Modo Claro / Modo Oscuro) para simulaciones Canvas 2D.
 */

export function fitLogicalViewport(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  logicalW: number,
  logicalH: number,
  bgFill: string
): void {
  (ctx as unknown as { __isDark?: boolean }).__isDark =
    bgFill === '#0d1117' ||
    bgFill === '#0f172a' ||
    (typeof document !== 'undefined' && document.documentElement.classList.contains('dark'));
  const rect = canvas.getBoundingClientRect();
  const viewW = rect.width > 0 ? rect.width : logicalW;
  const viewH = rect.height > 0 ? rect.height : logicalH;
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const targetW = Math.round(viewW * dpr);
  const targetH = Math.round(viewH * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = bgFill;
  ctx.fillRect(0, 0, viewW, viewH);

  const fitScale = Math.min(viewW / logicalW, viewH / logicalH);
  const offX = (viewW - logicalW * fitScale) / 2;
  const offY = (viewH - logicalH * fitScale) / 2;
  ctx.translate(offX, offY);
  ctx.scale(fitScale, fitScale);
}
