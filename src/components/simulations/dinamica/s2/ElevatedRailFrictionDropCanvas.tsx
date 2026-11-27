import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { ElevatedRailFrictionDropSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: ElevatedRailFrictionDropSimulationConfig;
}

export const ElevatedRailFrictionDropCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 20;
  const hA = config?.startHeightM ?? 35;
  const hB = config?.exitHeightM ?? 20;
  const vB = config?.exitSpeedMs ?? 15;
  const g = config?.gravity ?? 10;

  const lFr = m * g * hB + 0.5 * m * vB * vB - m * g * hA; // -750 J
  const lP = m * g * hA; // 7000 J
  const vC = Math.sqrt(vB * vB + 2 * g * hB); // 25 m/s
  const tFlight = Math.sqrt((2 * hB) / g); // 2 s

  const [progress, setProgress] = useState<number>(0); // 0..0.5 riel, 0.5..1 caída parabólica
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.36;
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

  let mx = 0;
  let my = hA;
  let vNow = 0;
  if (progress <= 0.5) {
    const u = progress / 0.5;
    mx = u * 18;
    // Curva suave del riel de (0, 35) a (18, 20) con tangente horizontal al final
    my = hB + (hA - hB) * (1 - u) * (1 - u);
    vNow = u * vB;
  } else {
    const f = (progress - 0.5) / 0.5;
    const tf = f * tFlight;
    mx = 18 + vB * tf;
    my = Math.max(0, hB - 0.5 * g * tf * tf);
    vNow = Math.hypot(vB, g * tf);
  }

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

    const floorY = H * 0.86;
    const leftX = W * 0.12;
    const maxX = 18 + vB * tFlight + 4; // 52 m
    const pxPerX = (W * 0.8) / maxX;
    const pxPerY = (H * 0.7) / hA;

    const toPx = (x: number, y: number) => ({
      x: leftX + x * pxPerX,
      y: floorY - y * pxPerY,
    });

    ctx.save();
    // Piso
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(leftX - 15, floorY);
    ctx.lineTo(W * 0.94, floorY);
    ctx.stroke();

    // Riel A -> B
    ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const p = toPx(u * 18, hB + (hA - hB) * (1 - u) * (1 - u));
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // Parábola B -> C punteada
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const tf = (i / 24) * tFlight;
      const p = toPx(18 + vB * tf, Math.max(0, hB - 0.5 * g * tf * tf));
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Marcadores A, B, C
    const pA = toPx(0, hA);
    const pB = toPx(18, hB);
    const pC = toPx(18 + vB * tFlight, 0);
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A (35 m)', pA.x + 12, pA.y - 12);
    ctx.fillText('B (20 m)', pB.x, pB.y - 14);
    ctx.fillText('C (piso)', pC.x, pC.y + 15);

    // Cuerpo 20 kg
    const mp = toPx(mx, my);
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mp.x, mp.y - 6, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (vNow > 0.5) {
      drawVectorArrow(ctx, mp.x, mp.y - 6, mp.x + 34, mp.y + (progress > 0.5 ? 16 : 6), '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
  }, [progress, mx, my, vNow, isDark, resizeTick, hA, hB, vB, tFlight, g]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(0.5);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Salida B (15 m/s)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(1);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Llegada C (25 m/s)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (progress >= 0.99) setProgress(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Deslizar'}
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
            <Activity className="w-3 h-3 text-sky-500" /> a) Trabajo roce
          </span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{lFr} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">b) v piso</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vC} m/s (actual {vNow.toFixed(1)})</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">c) Trabajo peso LP</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{lP} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Altura actual</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{my.toFixed(1)} m</span>
        </div>
      </div>
    </div>
  );
};
