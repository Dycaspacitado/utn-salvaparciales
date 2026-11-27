import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { SpheresWallRaceCollisionSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: SpheresWallRaceCollisionSimulationConfig;
}

export const SpheresWallRaceCollisionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 0.4;
  const m2 = config?.m2Kg ?? 0.2;
  const v10 = config?.v10Ms ?? 5;
  const wallDist = config?.wallDistanceM ?? 20;
  const tWall = config?.tWallS ?? 5;

  const v2f = wallDist / tWall; // 4 m/s
  const v1f = (m1 * v10 - m2 * v2f) / m1; // 3 m/s
  const dist1AtWall = v1f * tWall; // 15 m
  const gapToWall = wallDist - dist1AtWall; // 5 m

  const tPre = 1.0; // Esfera 1 viene desde x = -5 m hasta x = 0 m
  const tMax = tPre + tWall; // 6 s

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
          const next = prev + dt * 1.1;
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
  }, [isPlaying, tMax]);

  const x1 = time < tPre ? -v10 * (tPre - time) : v1f * (time - tPre);
  const x2 = time < tPre ? 0 : v2f * (time - tPre);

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
    const xMin = -6;
    const xMax = 21.5;
    const toPx = (xm: number) => padX + ((xm - xMin) / (xMax - xMin)) * (w - padX * 2);

    // Piso horizontal liso
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(16, floorY);
    ctx.lineTo(toPx(wallDist), floorY);
    ctx.stroke();

    // Pared vertical en x = 20 m
    const wallPx = toPx(wallDist);
    ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
    ctx.fillRect(wallPx, floorY - 125, 16, 125);
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.strokeRect(wallPx, floorY - 125, 16, 125);
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Pared', wallPx + 6, floorY - 136);

    // Marcas de 0 m, 15 m y 20 m
    for (const [mx, lbl, col] of [
      [0, 'Choque (0 m)', isDark ? '#94a3b8' : '#64748b'],
      [15, '15 m (d = 5 m)', isDark ? '#38bdf8' : '#0284c7'],
      [20, '20 m', isDark ? '#f59e0b' : '#b45309'],
    ] as const) {
      const px = toPx(mx);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = col;
      ctx.beginPath();
      ctx.moveTo(px, floorY - 56);
      ctx.lineTo(px, floorY + 20);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = col;
      ctx.font = '10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, px, floorY + 34);
    }

    // Cota distancia restante d = 5 m cuando t >= tMax
    if (time >= tPre) {
      const p1 = toPx(x1);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p1, floorY + 50);
      ctx.lineTo(wallPx, floorY + 50);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(`d a pared = ${(wallDist - x1).toFixed(1)} m`, (p1 + wallPx) / 2, floorY + 66);
    }

    // Esfera 1 (400 g) y Esfera 2 (200 g)
    const p1x = toPx(x1);
    const p2x = toPx(x2);

    // Esfera 1 (azul)
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(p1x, floorY - 14, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px ui-sans-serif, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('400g', p1x, floorY - 14);

    // Esfera 2 (ámbar)
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(p2x + (time < tPre ? 24 : 0), floorY - 11, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.fillText('200g', p2x + (time < tPre ? 24 : 0), floorY - 11);

    // Velocidades sobre esferas
    ctx.textBaseline = 'bottom';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText(time < tPre ? 'v1 = 5 m/s →' : 'v1\' = 3 m/s →', p1x, floorY - 36);
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(
      time < tPre ? 'v2 = 0' : 'v2\' = 4 m/s →',
      p2x + (time < tPre ? 24 : 0),
      floorY - 56
    );

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Choque inelástico parcial y alcance a la pared (t = 5 s)', 14, 12);
  }, [time, x1, x2, isDark, resizeTick, wallDist]);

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
          <span className="text-slate-500 dark:text-slate-400 block">v2 post-choque</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{v2f.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v1 post-choque</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{v1f.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Posición x1 / x2</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {x1.toFixed(1)} m / {x2.toFixed(1)} m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Distancia a pared</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{(wallDist - x1).toFixed(1)} m</span>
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
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = {Math.max(0, time - tPre).toFixed(2)} s</span>
          <input
            type="range"
            min={0}
            max={tMax}
            step={0.05}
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
              setTime(tMax);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            t = 5 s
          </button>
        </div>
      </div>
    </div>
  );
};
