import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { TruckMountainMinPowerSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: TruckMountainMinPowerSimulationConfig;
}

export const TruckMountainMinPowerCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 30000;
  const h = config?.heightM ?? 1000;
  const wattsPerHp = config?.wattsPerHp ?? 745;
  const g = config?.gravity ?? 10;

  const [timeMin, setTimeMin] = useState<number>(config?.timeMin ?? 40);
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const lMinJ = m * g * h; // 3e8 J
  const tSec = timeMin * 60; // 2400 s
  const pMinW = lMinJ / tSec; // 125000 W
  const pMinHp = pMinW / wattsPerHp; // 167.79 HP ~ 168 HP

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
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

  const curHeight = progress * h;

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

    const botX = W * 0.12;
    const botY = H * 0.84;
    const topX = W * 0.78;
    const topY = H * 0.22;
    const dx = topX - botX;
    const dy = topY - botY;
    const ang = Math.atan2(dy, dx);

    ctx.save();
    // Montaña
    ctx.fillStyle = isDark ? 'rgba(51,65,85,0.45)' : 'rgba(203,213,225,0.55)';
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(topX, topY);
    ctx.lineTo(W * 0.9, botY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(topX, topY);
    ctx.moveTo(W * 0.06, botY);
    ctx.lineTo(W * 0.92, botY);
    ctx.stroke();

    // Cota altura h = 1000 m
    ctx.strokeStyle = '#38bdf8';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.lineTo(topX, botY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h = ${h} m`, topX + 8, (topY + botY) / 2);

    // Camión en la ladera
    const tx = botX + dx * (0.08 + progress * 0.82);
    const ty = botY + dy * (0.08 + progress * 0.82);
    ctx.translate(tx, ty);
    ctx.rotate(ang);
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.fillRect(-24, -26, 48, 22);
    ctx.strokeRect(-24, -26, 48, 22);
    // Ruedas
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.beginPath();
    ctx.arc(-14, -4, 4, 0, Math.PI * 2);
    ctx.arc(14, -4, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('30 t', 0, -12);
    ctx.restore();

    drawVectorArrow(ctx, tx, ty - 24, tx + Math.cos(ang) * 44, ty + Math.sin(ang) * 44 - 24, '#10b981', 'v = cte', {
      labelPosition: 'above',
      labelOffset: 10,
    });
  }, [progress, h, isDark, resizeTick]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0 w-full sm:w-auto">
          <Sliders className="w-3.5 h-3.5 text-sky-500 shrink-0" />
          <span className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Tiempo subida:
          </span>
          <input
            type="range"
            min="20"
            max="80"
            step="5"
            value={timeMin}
            onChange={(e) => setTimeMin(parseInt(e.target.value, 10))}
            className="flex-1 min-w-[72px] accent-sky-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 w-14 text-right shrink-0">
            {timeMin} min
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (progress >= 0.99) setProgress(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Ascender'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTimeMin(40);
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
            <Activity className="w-3 h-3 text-sky-500" /> Altura actual
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{curHeight.toFixed(0)} m / {h} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Trabajo mín ΔEpg</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{(lMinJ / 1e6).toFixed(0)} MJ</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Potencia mín (kW)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(pMinW / 1000).toFixed(1)} kW</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Potencia mín (HP)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{Math.round(pMinHp)} HP ({pMinHp.toFixed(1)})</span>
        </div>
      </div>
    </div>
  );
};
