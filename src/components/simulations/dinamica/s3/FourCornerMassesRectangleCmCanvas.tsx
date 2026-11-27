import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { FourCornerMassesRectangleCmSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: FourCornerMassesRectangleCmSimulationConfig;
}

export const FourCornerMassesRectangleCmCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 1;
  const m2 = config?.m2Kg ?? 2;
  const m3 = config?.m3Kg ?? 3;
  const m4 = config?.m4Kg ?? 4;
  const a = config?.heightAM ?? 4;
  const b = config?.widthBM ?? 5;

  const totalM = m1 + m2 + m3 + m4;
  const xCm = (m1 * b + m2 * b) / totalM; // 1.5 m
  const yCm = (m3 * a + m2 * a) / totalM; // 2.0 m

  const [showSubCm, setShowSubCm] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [stepProgress, setStepProgress] = useState<number>(1);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setStepProgress((p) => {
        const next = p + dt * 0.45;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 360;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, width, height, width < 500 ? 24 : 32, isDark);

    const isCompact = width < 520;
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Marco Rectangular de 4 Masas (Referencia en m₄)', width / 2, 22);

    const marginX = isCompact ? 54 : 110;
    const marginTop = 52;
    const marginBot = 46;
    const scale = Math.min((width - 2 * marginX) / b, (height - marginTop - marginBot) / a);
    const rectW = b * scale;
    const rectH = a * scale;
    const ox = (width - rectW) / 2;
    const oy = marginTop + rectH; // origin m4 at bottom-left

    const toPx = (xm: number, ym: number) => ({
      x: ox + xm * scale,
      y: oy - ym * scale,
    });

    // Coordinate axes from m4
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ox - 16, oy);
    ctx.lineTo(ox + rectW + 26, oy);
    ctx.moveTo(ox, oy + 16);
    ctx.lineTo(ox, oy - rectH - 22);
    ctx.stroke();

    // Rectangle frame
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(ox, oy - rectH, rectW, rectH);

    // Side labels a and b
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`b = ${b} m`, ox + rectW / 2, oy - rectH - 10);
    ctx.textAlign = 'right';
    ctx.fillText(`a = ${a} m`, ox - 12, oy - rectH / 2);
    ctx.restore();

    // Sub-CM projections if toggled
    if (showSubCm) {
      const pCm = toPx(xCm, yCm);
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.55)' : 'rgba(2, 132, 199, 0.55)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pCm.x, oy);
      ctx.lineTo(pCm.x, pCm.y);
      ctx.lineTo(ox, pCm.y);
      ctx.stroke();
      ctx.restore();
    }

    // Draw corner masses (matching PDF corners: m4 BL, m1 BR, m3 TL, m2 TR)
    const corners = [
      { xm: 0, ym: 0, m: m4, label: `m₄=${m4}kg`, color: '#f43f5e', dx: -10, dy: 24, align: 'right' as const },
      { xm: b, ym: 0, m: m1, label: `m₁=${m1}kg`, color: '#38bdf8', dx: 12, dy: 24, align: 'left' as const },
      { xm: 0, ym: a, m: m3, label: `m₃=${m3}kg`, color: '#34d399', dx: -12, dy: -16, align: 'right' as const },
      { xm: b, ym: a, m: m2, label: `m₂=${m2}kg`, color: '#a855f7', dx: 12, dy: -16, align: 'left' as const },
    ];

    corners.forEach((c) => {
      const p = toPx(c.xm, c.ym);
      const r = 7 + c.m * 2.2;
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = c.align;
      ctx.fillText(c.label, p.x + c.dx, p.y + c.dy);
    });

    // Position vector r_CM animated by stepProgress
    const pOrigin = toPx(0, 0);
    const pCm = toPx(xCm * stepProgress, yCm * stepProgress);
    drawVectorArrow(ctx, pOrigin.x, pOrigin.y, pCm.x, pCm.y, '#fbbf24', 'rCM', {
      labelPosition: 'above',
      labelOffset: 10,
    });

    const pFinalCm = toPx(xCm, yCm);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(pFinalCm.x, pFinalCm.y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`CM (${xCm.toFixed(1)} m; ${yCm.toFixed(1)} m)`, pFinalCm.x + 12, pFinalCm.y + 4);
  }, [isDark, resizeTick, a, b, m1, m2, m3, m4, xCm, yCm, showSubCm, stepProgress]);

  return (
    <div data-sim-container="true" className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Coordenada xCM</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {xCm.toFixed(2)} m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Coordenada yCM</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {yCm.toFixed(2)} m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Masa Total M</span>
          <span className="font-mono font-bold text-slate-800 dark:text-neutral-100">
            {totalM} kg
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Módulo |rCM|</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {Math.hypot(xCm, yCm).toFixed(2)} m
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepProgress >= 1) setStepProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Trazar Vector rCM'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepProgress(1);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-neutral-300">
          <input
            type="checkbox"
            checked={showSubCm}
            onChange={(e) => setShowSubCm(e.target.checked)}
            className="accent-amber-500"
          />
          <span>Mostrar proyecciones xCM e yCM</span>
        </label>
      </div>
    </div>
  );
};
