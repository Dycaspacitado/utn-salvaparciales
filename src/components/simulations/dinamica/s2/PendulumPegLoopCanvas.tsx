import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { PendulumPegLoopSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: PendulumPegLoopSimulationConfig;
}

export const PendulumPegLoopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const l = config?.lengthM ?? 1;
  const g = config?.gravity ?? 10;

  const [dRatio, setDRatio] = useState<number>(config?.pegRatioD ?? 0.6);
  const [simProgress, setSimProgress] = useState<number>(0); // 0..1 fase de trayectoria
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const d = dRatio * l;
  const R = l - d;
  const canLoop = dRatio >= 0.6 - 1e-6;
  const vTopSq = 2 * g * (2 * d - l);
  const vMinSq = g * R;
  const vTop = vTopSq > 0 ? Math.sqrt(vTopSq) : 0;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setSimProgress((prev) => {
        const next = prev + dt * 0.35;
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

    const ox = W * 0.54;
    const oy = H * 0.24;
    const lPx = Math.min(H * 0.62, W * 0.36);
    const dPx = dRatio * lPx;
    const rPx = lPx - dPx;
    const px = ox;
    const py = oy + dPx;

    ctx.save();
    // Línea de referencia horizontal inicial
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.35)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(ox - lPx, oy);
    ctx.lineTo(ox + 20, oy);
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox, oy + lPx);
    ctx.stroke();

    // Arco grande de descenso (cuadrante inferior izquierdo respecto a O)
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.45)' : 'rgba(2,132,199,0.45)';
    ctx.beginPath();
    ctx.arc(ox, oy, lPx, Math.PI / 2, Math.PI);
    ctx.stroke();

    // Círculo alrededor del clavo P de radio R = l - d
    ctx.strokeStyle = canLoop ? 'rgba(16,185,129,0.55)' : 'rgba(239,68,68,0.55)';
    ctx.beginPath();
    ctx.arc(px, py, rPx, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cota d entre O y P
    ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ox + 26, oy);
    ctx.lineTo(ox + 26, py);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`d = ${dRatio.toFixed(2)} l`, ox + 32, (oy + py) / 2 + 4);

    // Pivote O y Clavo P
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.beginPath();
    ctx.arc(ox, oy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('O', ox, oy - 12);

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText('P (clavo)', px + 36, py + 4);

    // Posición de la masa según simProgress (0..0.35 baja por arco grande, 0.35..1 gira en torno a P)
    let bx = ox - lPx;
    let by = oy;
    if (simProgress <= 0.35) {
      const frac = simProgress / 0.35;
      const ang = Math.PI - frac * (Math.PI / 2); // pi -> pi/2
      bx = ox + lPx * Math.cos(ang);
      by = oy + lPx * Math.sin(ang);
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(bx, by);
      ctx.stroke();
    } else {
      const frac = (simProgress - 0.35) / 0.65;
      // Si no completa la vuelta, llega a ángulo máximo alcanzable o cae; mostramos hasta arriba si canLoop, o arco truncado si !canLoop
      const maxSweep = canLoop ? Math.PI * 2 : Math.PI * 0.72;
      const ang = Math.PI / 2 - frac * maxSweep;
      bx = px + rPx * Math.cos(ang);
      by = py + rPx * Math.sin(ang);

      ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(px, py);
      ctx.lineTo(bx, by);
      ctx.stroke();
    }

    // Masa m
    ctx.fillStyle = canLoop ? '#10b981' : '#ef4444';
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m', bx, by);
    ctx.restore();

    if (simProgress > 0.35 && canLoop) {
      drawVectorArrow(ctx, bx, by, px, py, '#f59e0b', 'T ≥ 0', { labelPosition: 'right', labelOffset: 10 });
    }
  }, [dRatio, simProgress, isDark, resizeTick, canLoop]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0 w-full sm:w-auto">
          <Sliders className="w-3.5 h-3.5 text-sky-500 shrink-0" />
          <span className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Posición clavo d/l:
          </span>
          <input
            type="range"
            min="0.35"
            max="0.85"
            step="0.01"
            value={dRatio}
            onChange={(e) => {
              setIsPlaying(false);
              setDRatio(parseFloat(e.target.value));
            }}
            className="flex-1 min-w-[72px] accent-sky-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 w-12 text-right shrink-0">
            {dRatio.toFixed(2)} l
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setDRatio(0.6);
              setSimProgress(0.675);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Crítico d = 0,6 l
          </button>
          <button
            type="button"
            onClick={() => {
              if (simProgress >= 0.99) setSimProgress(0);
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
              setSimProgress(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Radio giro R = l - d
          </span>
          <span className="font-bold text-slate-800 dark:text-slate-100">{R.toFixed(2)} l</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">v² en cima / gR</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {vTopSq.toFixed(2)} / {vMinSq.toFixed(2)}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">v cima (l=1m)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vTop.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">¿Completa vuelta?</span>
          <span className={`font-bold ${canLoop ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {canLoop ? 'SÍ (d ≥ 0,6 l)' : 'NO (se destensa)'}
          </span>
        </div>
      </div>
    </div>
  );
};
