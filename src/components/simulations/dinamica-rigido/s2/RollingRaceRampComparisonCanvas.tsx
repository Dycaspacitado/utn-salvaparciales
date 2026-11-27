import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RollingRaceRampComparisonSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';
import { drawSceneTitle, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: RollingRaceRampComparisonSimulationConfig;
}

interface RacerSpec {
  id: string;
  label: string;
  kFactor: number; // I / (M R^2)
  color: string;
}

const RACERS: RacerSpec[] = [
  { id: 'particle', label: 'Partícula lisa (k=0)', kFactor: 0, color: '#10b981' },
  { id: 'sphere', label: 'Esfera maciza (k=2/5)', kFactor: 0.4, color: '#38bdf8' },
  { id: 'cylinder', label: 'Cilindro macizo (k=1/2)', kFactor: 0.5, color: '#f59e0b' },
  { id: 'tube', label: 'Tubo delgado (k=1)', kFactor: 1.0, color: '#f43f5e' },
];

export const RollingRaceRampComparisonCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultL = config?.rampLengthM ?? 2;
  const defaultAlpha = config?.angleDeg ?? 5;

  const [rampL, setRampL] = useState<number>(defaultL);
  const [alphaDeg, setAlphaDeg] = useState<number>(defaultAlpha);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const sinA = Math.sin((alphaDeg * Math.PI) / 180);

  const stats = RACERS.map((r) => {
    const a = (g * sinA) / (1 + r.kFactor);
    const tTotal = Math.sqrt((2 * rampL) / Math.max(0.01, a));
    return { ...r, a, tTotal };
  });

  const maxTime = Math.max(...stats.map((s) => s.tTotal));
  const tClamped = Math.min(maxTime, Math.max(0, timeS));

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [rampL, alphaDeg]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt;
        if (next >= maxTime) {
          setIsPlaying(false);
          return maxTime;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, maxTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setRampL(defaultL);
    setAlphaDeg(defaultAlpha);
    setTimeS(0);
  };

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

    drawSceneTitle(
      ctx,
      isCompact
        ? `Carrera rampa L=${rampL} m, α=${alphaDeg}°`
        : `Carrera comparativa en plano inclinado (L = ${rampL} m, α = ${alphaDeg}° — pendiente ampliada)`,
      isCompact,
      isDark
    );

    const startX = isCompact ? 26 : 44;
    const endX = isCompact ? w - 26 : w - 44;
    const laneTop = 64;
    const laneStep = (h - 90) / 4;
    const dropY = isCompact ? 34 : 44;
    const ux = (endX - startX) / Math.hypot(endX - startX, dropY);
    const uy = dropY / Math.hypot(endX - startX, dropY);
    const nx = uy;
    const ny = -ux;
    const laneLenPx = Math.hypot(endX - startX, dropY);
    const rad = isCompact ? 13 : 16;

    stats.forEach((r, idx) => {
      const y0 = laneTop + idx * laneStep + 26;
      const y1 = y0 + dropY;

      // Riel de la rampa
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(startX, y0);
      ctx.lineTo(endX, y1);
      ctx.stroke();

      // Etiqueta de carril arriba a la izquierda, despejada
      ctx.fillStyle = r.color;
      ctx.font = `bold ${isCompact ? 10 : 11}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'left';
      ctx.fillText(`${r.label}  ·  a=${r.a.toFixed(3)} m/s²  ·  t=${r.tTotal.toFixed(2)} s`, startX, y0 - 16);
      ctx.restore();

      const tEff = Math.min(tClamped, r.tTotal);
      const sM = 0.5 * r.a * tEff * tEff;
      const frac = Math.min(1, sM / rampL);
      const distPx = rad + frac * (laneLenPx - rad * 2.5);
      const contactX = startX + ux * distPx;
      const contactY = y0 + uy * distPx;
      const cx = contactX + nx * rad;
      const cy = contactY + ny * rad;

      if (r.id === 'particle') {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.atan2(uy, ux));
        ctx.fillStyle = 'rgba(16, 185, 129, 0.28)';
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2;
        ctx.fillRect(-rad, -rad * 0.75, rad * 2, rad * 1.5);
        ctx.strokeRect(-rad, -rad * 0.75, rad * 2, rad * 1.5);
        ctx.restore();
      } else {
        const innerR = r.id === 'tube' ? rad * 0.72 : 0;
        const spokes = r.id === 'sphere' ? 3 : 5;
        drawWheelBody(ctx, cx, cy, rad, distPx / rad, isDark, r.color, spokes, innerR);
      }
    });
  }, [isDark, resizeTick, rampL, alphaDeg, tClamped, stats]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">1° Partícula lisa</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{stats[0].a.toFixed(2)} m/s² | {stats[0].tTotal.toFixed(2)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">2° Esfera maciza</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{stats[1].a.toFixed(3)} m/s² | {stats[1].tTotal.toFixed(2)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">3° Cilindro macizo</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{stats[2].a.toFixed(3)} m/s² | {stats[2].tTotal.toFixed(2)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">4° Tubo delgado</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{stats[3].a.toFixed(3)} m/s² | {stats[3].tTotal.toFixed(2)} s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= maxTime - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Largar carrera'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(maxTime);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
          >
            Final (meta)
          </button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>α={alphaDeg}°</span>
            <input type="range" min={3} max={15} step={1} value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value))} className="w-16 accent-purple-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>L={rampL} m</span>
            <input type="range" min={1} max={4} step={0.5} value={rampL} onChange={(e) => setRampL(Number(e.target.value))} className="w-16 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
