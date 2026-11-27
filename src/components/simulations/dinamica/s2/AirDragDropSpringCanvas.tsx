import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { AirDragDropSpringSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid } from '../VectorUtils';

interface Props {
  config?: AirDragDropSpringSimulationConfig;
}

export const AirDragDropSpringCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 1;
  const k = config?.springKNm ?? 30000;
  const dxMax = config?.compressionM ?? 0.1; // 10 cm
  const airLoss = config?.airLossFraction ?? 0.25;
  const g = config?.gravity ?? 10;

  const ePeMax = 0.5 * k * dxMax * dxMax; // 150 J
  const eMi = ePeMax / (1 - airLoss); // 200 J
  const hDrop = eMi / (m * g) - dxMax; // 20 - 0.1 = 19.9 m
  const totalDrop = hDrop + dxMax; // 20 m

  const [progress, setProgress] = useState<number>(0); // 0..1
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.42;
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

  const phaseFall = 0.85;
  const curDropM =
    progress <= phaseFall
      ? (progress / phaseFall) * hDrop
      : hDrop + ((progress - phaseFall) / (1 - phaseFall)) * dxMax;
  const curDx = Math.max(0, curDropM - hDrop);
  const eLost = (curDropM / totalDrop) * (eMi * airLoss);
  const ePe = 0.5 * k * curDx * curDx;
  const ePg = m * g * Math.max(0, totalDrop - curDropM);
  const eC = Math.max(0, eMi - eLost - ePg - ePe);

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
    const springNatH = 68;
    const springNatY = floorY - springNatH;
    const topY = H * 0.12;
    const cx = W * 0.34;
    const compPx = (curDx / dxMax) * 28;
    const springCurY = springNatY + compPx;
    const blockY =
      progress <= phaseFall
        ? topY + (progress / phaseFall) * (springNatY - topY)
        : springCurY;

    ctx.save();
    // Piso
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W * 0.1, floorY);
    ctx.lineTo(W * 0.56, floorY);
    ctx.stroke();

    // Cota h = 19,9 m
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - 50, topY);
    ctx.lineTo(cx + 40, topY);
    ctx.moveTo(cx - 50, springNatY);
    ctx.lineTo(cx + 40, springNatY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`h = ${hDrop.toFixed(1)} m`, cx - 54, (topY + springNatY) / 2);

    // Resorte
    ctx.strokeStyle = curDx > 0 ? '#f59e0b' : '#0284c7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx, floorY);
    const coils = 9;
    for (let i = 0; i < coils * 2; i++) {
      const sy = floorY - ((i + 0.5) / (coils * 2)) * (floorY - springCurY);
      const sx = cx + (i % 2 === 0 ? -14 : 14);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(cx, springCurY);
    ctx.stroke();

    // Cuerpo 1 kg
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - 20, blockY - 28, 40, 28, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m} kg`, cx, blockY - 14);

    // Barras de balance energético
    const barBase = floorY;
    const barMaxH = H * 0.62;
    const barW = W < 440 ? 22 : 28;
    const bx0 = W * 0.6;
    const items = [
      { label: 'Epg', val: ePg, color: '#38bdf8' },
      { label: 'Ec', val: eC, color: '#10b981' },
      { label: 'Epe', val: ePe, color: '#f59e0b' },
      { label: 'Aire', val: eLost, color: '#ef4444' },
    ];
    items.forEach((b, i) => {
      const bx = bx0 + i * (barW + 10);
      const bh = Math.max(2, (b.val / eMi) * barMaxH);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, barBase - bh, barW, bh);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + barW / 2, barBase + 14);
    });
    ctx.restore();
  }, [progress, curDx, ePg, eC, ePe, eLost, isDark, resizeTick, dxMax, hDrop, eMi, m]);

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
              setProgress(1);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Máx compresión (10 cm)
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
            <Activity className="w-3 h-3 text-sky-500" /> Altura inicial h
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{hDrop.toFixed(1)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Em inicial / útil</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{eMi.toFixed(0)} J / {ePeMax.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Pérdida aire (25%)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">-{eLost.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Acortamiento Δx</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(curDx * 100).toFixed(1)} cm</span>
        </div>
      </div>
    </div>
  );
};
