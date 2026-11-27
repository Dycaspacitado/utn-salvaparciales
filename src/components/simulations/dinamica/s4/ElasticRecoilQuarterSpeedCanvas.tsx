import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { ElasticRecoilQuarterSpeedSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: ElasticRecoilQuarterSpeedSimulationConfig;
}

export const ElasticRecoilQuarterSpeedCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1G ?? 5;
  const ratio = config?.recoilRatio ?? 0.25; // v1' = 1/4 v1^0
  // (m1 - m2)/(m1 + m2) = ratio => m2 = m1*(1 - ratio)/(1 + ratio) = 5 * 0.75 / 1.25 = 3 g
  const m2 = (m1 * (1 - ratio)) / (1 + ratio); // 3 g
  const v2Factor = (2 * m1) / (m1 + m2); // 1.25

  const tCol = 1.0;
  const tMax = 2.4;

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 0.8;
          if (next >= tMax) {
            setIsPlaying(false);
            return tMax;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const post = time >= tCol;
  const x1 = !post ? -(tCol - time) * 1.0 : (time - tCol) * ratio;
  const x2 = !post ? 0 : (time - tCol) * v2Factor;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth || 800;
    const h = canvas.clientHeight || 360;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isCompact = w < 480;
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const floorY = Math.round(h * 0.62);
    const padX = isCompact ? 28 : 54;
    const xMin = -1.2;
    const xMax = 2.0;
    const toPx = (xm: number) => padX + ((xm - xMin) / (xMax - xMin)) * (w - padX * 2);

    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(16, floorY);
    ctx.lineTo(w - 16, floorY);
    ctx.stroke();

    const colPx = toPx(0);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(colPx, floorY - 75);
    ctx.lineTo(colPx, floorY + 24);
    ctx.stroke();
    ctx.restore();

    const p1 = toPx(x1) - (!post ? 12 : 10);
    const p2 = toPx(x2) + 14;

    // Esfera 1 (m1 = 5 g)
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(p1, floorY - 16, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px ui-sans-serif, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('5 g', p1, floorY - 16);

    // Esfera 2 (m2 = 3 g)
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(p2, floorY - 12, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillText('3 g', p2, floorY - 12);

    ctx.textBaseline = 'bottom';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText(!post ? 'v1⁰ →' : '0,25 v1⁰ →', p1, floorY - 40);

    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(!post ? 'En reposo (0)' : '1,25 v1⁰ →', p2, floorY - 62);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Choque elástico 1D: m1 = 5 g avanza con ¼ de su rapidez inicial', 14, 12);
  }, [time, post, x1, x2, isDark, resizeTick]);

  return (
    <div data-sim-container="true" className="w-full flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Masa golpeada m2</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{m2.toFixed(0)} g</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Velocidad final m2</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{v2Factor.toFixed(2)} v1⁰</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Velocidad final m1</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{ratio.toFixed(2)} v1⁰</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Coef. restitución e</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">1,00 (Elástico)</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (time >= tMax) setTime(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <input
            type="range"
            min={0}
            max={tMax}
            step={0.02}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer"
          />
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(tCol);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            Choque
          </button>
        </div>
      </div>
    </div>
  );
};
