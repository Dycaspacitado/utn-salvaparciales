import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MaxRangeTorricelliJetSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';

interface Props {
  config?: MaxRangeTorricelliJetSimulationConfig;
}

export const MaxRangeTorricelliJetCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const H = config?.tankHeightM ?? 4.0;
  const defaultRatio = config?.initialDepthRatio ?? 0.5;
  const g = config?.gravity ?? 10;

  const [depthRatio, setDepthRatio] = useState<number>(defaultRatio);
  const [flowOffset, setFlowOffset] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setDepthRatio(defaultRatio);
    setFlowOffset(0);
    setIsPlaying(false);
  }, [defaultRatio]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setFlowOffset((p) => (p + dt * 0.6) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setDepthRatio(defaultRatio);
    setFlowOffset(0);
  };

  const holeH = depthRatio * H;
  const curRange = 2 * Math.sqrt(holeH * (H - holeH));
  const maxRange = H;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w <= 0 || h <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, w, h, 32, isDark);

    const isCompact = w < 620;
    const sceneW = isCompact ? w : w * 0.62;
    const tankX = isCompact ? 34 : 46;
    const tankW = isCompact ? 68 : 84;
    const tankTopY = isCompact ? 92 : 84;
    const floorY = h - 74;
    const tankH = floorY - tankTopY;
    const pxPerM = tankH / H;
    const maxJetPx = sceneW - (tankX + tankW) - 36;
    const xScale = maxJetPx / H;

    ctx.save();

    // Agua del depósito
    const waterGrad = ctx.createLinearGradient(0, tankTopY, 0, floorY);
    waterGrad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.36)' : 'rgba(56, 189, 248, 0.38)');
    waterGrad.addColorStop(1, isDark ? 'rgba(3, 105, 161, 0.75)' : 'rgba(2, 132, 199, 0.72)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(tankX, tankTopY, tankW, tankH);

    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(tankX, tankTopY - 12);
    ctx.lineTo(tankX, floorY);
    ctx.lineTo(sceneW - 18, floorY);
    ctx.moveTo(tankX + tankW, tankTopY - 12);
    ctx.lineTo(tankX + tankW, floorY);
    ctx.stroke();

    const drawRefCurve = (ratio: number, color: string, width: number, dashed: boolean) => {
      const d = ratio * H;
      const holeY = tankTopY + d * pxPerM;
      const startX = tankX + tankW;
      const tFlight = Math.sqrt((2 * (H - d)) / g);
      const vs = Math.sqrt(2 * g * d);

      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const t = (i / 36) * tFlight;
        const px = startX + (vs * t) * xScale;
        const py = holeY + (0.5 * g * t * t) * pxPerM;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    };

    // Curvas de referencia tenues (h=0.25H y h=0.75H) + envolvente óptima h=0.5H
    drawRefCurve(0.25, isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.45)', 1.5, true);
    drawRefCurve(0.75, isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.45)', 1.5, true);
    drawRefCurve(0.5, isDark ? 'rgba(16, 185, 129, 0.48)' : 'rgba(5, 150, 105, 0.45)', 1.8, true);

    // Chorro activo elegido por el slider
    drawRefCurve(depthRatio, '#f59e0b', 2.8, false);
    const startX = tankX + tankW;
    const holeY = tankTopY + holeH * pxPerM;
    const tFlight = Math.sqrt((2 * (H - holeH)) / g);
    const vs = Math.sqrt(2 * g * holeH);
    for (let k = 0; k < 4; k++) {
      const t = (((k / 4) + flowOffset) % 1) * tFlight;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(startX + vs * t * xScale, holeY + 0.5 * g * t * t * pxPerM, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Marcadores de alcance x(h) vs x máx = H
    const xMaxPx = startX + maxRange * xScale;
    const xCurPx = startX + curRange * xScale;
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(xMaxPx, floorY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(xCurPx, floorY, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#10b981';
    ctx.fillText('x máx = H', xMaxPx, floorY + 20);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`x = ${(curRange / H).toFixed(2)} H`, xCurPx, floorY + 36);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.textAlign = 'right';
    ctx.fillText('H', tankX - 10, (tankTopY + floorY) * 0.5);
    ctx.fillStyle = '#f59e0b';
    ctx.textAlign = 'left';
    ctx.fillText(`h = ${depthRatio.toFixed(2)} H`, startX + 10, holeY - 10);

    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 20;
      const panelH = h - 40;
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Alcance Máximo (Torricelli)', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Profundidad óptima (a)', v: 'h = H / 2 = 0,50 H', c: '#10b981' },
        { k: 'Alcance máximo (b)', v: 'x máx = H', c: '#10b981' },
        { k: 'Profundidad actual', v: `${depthRatio.toFixed(2)} H`, c: '#f59e0b' },
        { k: 'Alcance actual x(h)', v: `${(curRange / H).toFixed(3)} H`, c: '#38bdf8' },
      ];
      rows.forEach((row, idx) => {
        const ry = panelY + 68 + idx * 82;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.k, panelX + 14, ry);
        ctx.fillStyle = row.c;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(row.v, panelX + 14, ry + 20);
      });
    }
    ctx.restore();
  }, [isDark, resizeTick, H, depthRatio, holeH, curRange, maxRange, flowOffset, g]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Relación h / H</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{depthRatio.toFixed(2)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Alcance relativo x / H</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(curRange / H).toFixed(3)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Óptimo teórico</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">h = H/2</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Alcance máximo</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">x máx = H</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button type="button" onClick={() => setIsPlaying((p) => !p)} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors">
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Fluir'}
          </button>
          <button type="button" onClick={handleReset} className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>h/H={depthRatio.toFixed(2)}</span>
            <input type="range" min={0.1} max={0.9} step={0.05} value={depthRatio} onChange={(e) => setDepthRatio(Number(e.target.value))} className="w-28 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
