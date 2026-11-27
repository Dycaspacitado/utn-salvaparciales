import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { HorizontalFrictionSpringImpactSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawSurfaceWithHatching, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: HorizontalFrictionSpringImpactSimulationConfig;
}

export const HorizontalFrictionSpringImpactCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 2;
  const k = config?.springKNm ?? 2;
  const dxMax = config?.compressionM ?? 2;
  const muC = config?.muC ?? 0.3;
  const g = config?.gravity ?? 10;

  const fr = muC * m * g; // 6 N
  const ePeMax = 0.5 * k * dxMax * dxMax; // 4 J
  const absLfr = fr * dxMax; // 12 J
  const eC0 = ePeMax + absLfr; // 16 J
  const v0 = Math.sqrt((2 * eC0) / m); // 4 m/s

  const [dx, setDx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setDx((prev) => {
        const next = prev + dt * 1.1;
        if (next >= dxMax) {
          setIsPlaying(false);
          return dxMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, dxMax]);

  const ePe = 0.5 * k * dx * dx;
  const lFr = -fr * dx;
  const eC = Math.max(0, eC0 + lFr - ePe);
  const vNow = Math.sqrt((2 * eC) / m);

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

    const floorY = H * 0.68;
    const wallX = W * 0.12;
    const springNatX = W * 0.56;
    const springNatLen = springNatX - wallX;
    const compressPx = (dx / dxMax) * (springNatLen * 0.52);
    const curRightX = springNatX - compressPx;

    drawSurfaceWithHatching(ctx, wallX, floorY, W * 0.88, isDark, 'Superficie horizontal (μc = 0,3)');

    ctx.save();
    // Pared izquierda
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(wallX, floorY - 88);
    ctx.lineTo(wallX, floorY);
    ctx.stroke();

    // Resorte horizontal
    const springY = floorY - 22;
    ctx.strokeStyle = dx > 0 ? '#f59e0b' : '#0284c7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(wallX, springY);
    const coils = 10;
    for (let i = 0; i < coils * 2; i++) {
      const sx = wallX + ((i + 0.5) / (coils * 2)) * (curRightX - wallX);
      const sy = springY + (i % 2 === 0 ? -10 : 10);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(curRightX, springY);
    ctx.stroke();

    // Bloque 2 kg
    const bw = 52;
    const bh = 42;
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(curRightX, floorY - bh, bw, bh, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m} kg`, curRightX + bw / 2, floorY - bh / 2);

    // Cota de compresión Δx
    if (dx > 0.05) {
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(curRightX, floorY - bh - 14);
      ctx.lineTo(springNatX, floorY - bh - 14);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText(`Δx = ${dx.toFixed(2)} m`, (curRightX + springNatX) / 2, floorY - bh - 26);
    }
    ctx.restore();

    if (vNow > 0.1) {
      drawVectorArrow(ctx, curRightX + bw / 2, floorY - bh - 44, curRightX + bw / 2 - 48, floorY - bh - 44, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
    drawVectorArrow(ctx, curRightX + bw, floorY - 8, curRightX + bw + 44, floorY - 8, '#f97316', `fr = ${fr.toFixed(0)} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });
  }, [dx, dxMax, vNow, fr, m, isDark, resizeTick]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setDx(0);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Impacto (v = 4 m/s)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setDx(dxMax);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Detención (Δx = 2 m)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (dx >= dxMax - 0.02) setDx(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Impactar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setDx(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Compresión Δx
          </span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{dx.toFixed(2)} m / {dxMax} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Velocidad v</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Epe resorte</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{ePe.toFixed(2)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Trabajo roce Lfr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{lFr.toFixed(2)} J</span>
        </div>
      </div>
    </div>
  );
};
