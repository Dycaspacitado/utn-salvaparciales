import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { RampCircularLoopSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: RampCircularLoopSimulationConfig;
}

export const RampCircularLoopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const R = config?.radiusM ?? 1;
  const g = config?.gravity ?? 10;

  const [hRatio, setHRatio] = useState<number>(config?.releaseHeightRatio ?? 2.5);
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const completesLoop = hRatio >= 2.5 - 1e-6;
  const vTopSq = 2 * g * R * (hRatio - 2);
  const normalAtTopOverMg = 2 * (hRatio - 2) - 1; // N/(mg) = v^2/(gR) - 1 = 2h/R - 5

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.34;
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
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (W <= 0 || H <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, W, H, 32, isDark);

    const floorY = H * 0.84;
    const rPx = Math.min(H * 0.23, W * 0.14);
    const cx = W * 0.68;
    const cy = floorY - rPx;
    const rampStartX = W * 0.14;
    const rampEndX = cx;
    const startY = floorY - hRatio * rPx;

    ctx.save();
    // Piso horizontal
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.08, floorY);
    ctx.lineTo(W * 0.92, floorY);
    ctx.stroke();

    // Rampa inclinada hasta B
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rampStartX, startY);
    ctx.lineTo(rampEndX, floorY);
    ctx.stroke();

    // Rulo circular de radio R
    ctx.strokeStyle = completesLoop ? '#10b981' : '#f59e0b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
    ctx.stroke();

    // Cota altura h
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(rampStartX, startY);
    ctx.lineTo(rampStartX, floorY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h = ${hRatio.toFixed(2)} R`, rampStartX + 6, (startY + floorY) / 2);

    // Radio R
    ctx.strokeStyle = '#c084fc';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + rPx * Math.cos(-0.4), cy + rPx * Math.sin(-0.4));
    ctx.stroke();
    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.fillText('R', cx + rPx * 0.45, cy - 6);

    // Marcadores A, B, C
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.textAlign = 'center';
    ctx.fillText('A', rampStartX, startY - 14);
    ctx.fillText('B', cx, floorY + 16);
    ctx.fillText('C', cx, cy - rPx - 12);

    // Posición de la partícula
    let px = rampStartX;
    let py = startY;
    let vVec = { x: 1, y: 0 };

    if (progress <= 0.4) {
      const f = progress / 0.4;
      px = rampStartX + (rampEndX - rampStartX) * f;
      py = startY + (floorY - startY) * f;
      const len = Math.hypot(rampEndX - rampStartX, floorY - startY) || 1;
      vVec = { x: (rampEndX - rampStartX) / len, y: (floorY - startY) / len };
    } else {
      const f = (progress - 0.4) / 0.6;
      const maxAng = completesLoop ? Math.PI * 2 : Math.PI * 0.72;
      const ang = Math.PI / 2 - f * maxAng;
      px = cx + rPx * Math.cos(ang);
      py = cy + rPx * Math.sin(ang);
      vVec = { x: Math.sin(ang), y: -Math.cos(ang) };
    }

    ctx.fillStyle = completesLoop ? '#10b981' : '#ef4444';
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (progress > 0.05) {
      drawVectorArrow(ctx, px, py, px + vVec.x * 42, py + vVec.y * 42, '#38bdf8', 'v', {
        labelPosition: 'end',
        labelOffset: 12,
      });
    }
  }, [hRatio, progress, isDark, resizeTick, completesLoop]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0 w-full sm:w-auto">
          <Sliders className="w-3.5 h-3.5 text-sky-500 shrink-0" />
          <span className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Altura h/R:
          </span>
          <input
            type="range"
            min="1.5"
            max="3.2"
            step="0.05"
            value={hRatio}
            onChange={(e) => {
              setIsPlaying(false);
              setHRatio(parseFloat(e.target.value));
            }}
            className="flex-1 min-w-[72px] accent-sky-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 w-14 text-right shrink-0">
            {hRatio.toFixed(2)} R
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setHRatio(2.5);
              setProgress(0.7);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Cima C (h = 2,5 R)
          </button>
          <button
            type="button"
            onClick={() => {
              if (progress >= 0.99) setProgress(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] font-mono text-xs grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
            <Activity className="w-3 h-3 text-sky-500" /> Altura h
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{hRatio.toFixed(2)} R</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">v² en C / gR</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {vTopSq > 0 ? (vTopSq / (g * R)).toFixed(2) : '0.00'} (mín 1,00)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Normal en C</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {normalAtTopOverMg >= 0 ? `${normalAtTopOverMg.toFixed(2)} m g` : 'Se despega'}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Vuelta completa</span>
          <span className={`font-bold ${completesLoop ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {completesLoop ? 'SÍ (h ≥ 2,5 R)' : 'NO (desprende)'}
          </span>
        </div>
      </div>
    </div>
  );
};
