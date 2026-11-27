import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { ProjectileApexSplitRangeSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: ProjectileApexSplitRangeSimulationConfig;
}

export const ProjectileApexSplitRangeCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const v0 = config?.v0Ms ?? 360;
  const angleDeg = config?.angleDeg ?? 45;
  const g = config?.gravity ?? 10;

  const rad = (angleDeg * Math.PI) / 180;
  const v0x = v0 * Math.cos(rad);
  const v0y = v0 * Math.sin(rad);
  const tApex = v0y / g; // 25.456 s
  const hMax = (v0y * v0y) / (2 * g); // 3240 m
  const xApex = v0x * tApex; // 6480 m
  const rangeNoExp = 2 * xApex; // 12960 m
  const dImpact = 3 * xApex; // 19440 m
  const tTotal = 2 * tApex; // 50.91 s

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
          const next = prev + dt * 9.0;
          if (next >= tTotal) {
            setIsPlaying(false);
            return tTotal;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tTotal]);

  const exploded = time >= tApex;
  const dtPost = Math.max(0, time - tApex);
  const yCur = !exploded ? v0y * time - 0.5 * g * time * time : Math.max(0, hMax - 0.5 * g * dtPost * dtPost);
  const x0 = v0x * time;
  const x1 = !exploded ? x0 : xApex;
  const x2 = !exploded ? x0 : xApex + 2 * v0x * dtPost;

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

    const padX = isCompact ? 24 : 46;
    const padTop = 36;
    const groundY = Math.round(h * 0.84);
    const maxWX = 20500;
    const maxWY = 3800;

    const toPx = (xm: number, ym: number) => ({
      x: padX + (xm / maxWX) * (w - padX * 2),
      y: groundY - (ym / maxWY) * (groundY - padTop),
    });

    // Terreno horizontal
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(16, groundY);
    ctx.lineTo(w - 16, groundY);
    ctx.stroke();

    // Parábola sin explosión (referencia punteada gris)
    ctx.save();
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.4)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let t = 0; t <= tTotal; t += 0.6) {
      const p = toPx(v0x * t, v0y * t - 0.5 * g * t * t);
      if (t === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // Trayectoria fragmento 1 (caída vertical) y fragmento 2 (2*v0x)
    const pTop = toPx(xApex, hMax);
    const pDrop = toPx(xApex, 0);
    ctx.strokeStyle = '#f43f5e';
    ctx.beginPath();
    ctx.moveTo(pTop.x, pTop.y);
    ctx.lineTo(pDrop.x, pDrop.y);
    ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let t = 0; t <= tApex; t += 0.6) {
      const p = toPx(xApex + 2 * v0x * t, hMax - 0.5 * g * t * t);
      if (t === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();

    // Hitos de distancia
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#fb7185' : '#be123c';
    ctx.fillText('R/2 = 6480 m', pDrop.x, groundY + 16);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText('R = 12960 m', toPx(rangeNoExp, 0).x, groundY + 16);
    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.fillText('d = 19440 m', toPx(dImpact, 0).x, groundY + 16);

    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText('Cúspide: hmáx = 3240 m', pTop.x, pTop.y - 12);

    if (!exploded) {
      const p = toPx(x0, yCur);
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      const p1 = toPx(x1, yCur);
      const p2 = toPx(x2, yCur);
      ctx.fillStyle = '#f43f5e';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(p2.x, p2.y, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Disparo a 45° (360 m/s) y explosión en altura máxima (d = 19440 m)', 14, 12);
  }, [time, exploded, x0, x1, x2, yCur, isDark, resizeTick, dImpact, g, hMax, rangeNoExp, tApex, tTotal, v0x, v0y, xApex]);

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
          <span className="text-slate-500 dark:text-slate-400 block">Alcance sin explosión R</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{rangeNoExp.toFixed(0)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v2x post-explosión</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(2 * v0x).toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Alcance frag. 2 (g=10)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{dImpact.toFixed(0)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Posición actual x2</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{x2.toFixed(0)} m</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (time >= tTotal) setTime(0);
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
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = {time.toFixed(1)} s</span>
          <input
            type="range"
            min={0}
            max={tTotal}
            step={0.2}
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
              setTime(tApex);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            Cúspide
          </button>
        </div>
      </div>
    </div>
  );
};
