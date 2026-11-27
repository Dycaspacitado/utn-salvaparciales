import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PulleyWithHangingMassDescentSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: PulleyWithHangingMassDescentSimulationConfig;
}

export const PulleyWithHangingMassDescentCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultMp = config?.pulleyMassKg ?? 6;
  const defaultA = config?.accelerationMs2 ?? 8;

  const [mp, setMp] = useState<number>(defaultMp);
  const [aTarget, setATarget] = useState<number>(defaultA);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  // T * R = 1/2 mp R^2 (a / R) -> T = 0.5 * mp * a
  // (mp + m) * (g - a) = T -> m = T / (g - a) - mp
  const tensionN = 0.5 * mp * aTarget;
  const massNeeded = g > aTarget ? tensionN / (g - aTarget) - mp : 0;
  const isValid = massNeeded > 0;

  const maxTime = 0.9;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const vNow = aTarget * tClamped;
  const yDrop = 0.5 * aTarget * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [mp, aTarget]);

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
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setMp(defaultMp);
    setATarget(defaultA);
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
        ? `Polea ${mp} kg + pesa m = ${massNeeded.toFixed(1)} kg`
        : `Polea con hilo al techo y pesa colgante del eje (a = ${aTarget.toFixed(1)} m/s²)`,
      isCompact,
      isDark
    );

    const ceilY = 58;
    drawSurfaceWithHatching(ctx, w * 0.16, ceilY, w * 0.84, isDark, '');

    const pulleyR = isCompact ? 46 : 58;
    const cx = w * 0.44;
    const startY = ceilY + pulleyR + 34;
    const maxDropPx = h - startY - pulleyR - 110;
    const frac = yDrop / (0.5 * aTarget * maxTime * maxTime);
    const cy = startY + frac * Math.max(40, maxDropPx);

    // Hilo fijo al techo tangente por la izquierda
    const strX = cx - pulleyR;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(strX, ceilY);
    ctx.lineTo(strX, cy);
    ctx.stroke();
    ctx.restore();

    const theta = (yDrop / 0.12) * 1.1;
    drawWheelBody(ctx, cx, cy, pulleyR, theta, isDark, '#38bdf8', 5);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -14, -10, isDark, 'right');

    // Eje vertical y pesa colgante m
    const boxW = isCompact ? 38 : 46;
    const boxH = isCompact ? 30 : 34;
    const boxY = cy + pulleyR + 28;
    ctx.save();
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, boxY);
    ctx.stroke();

    ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.22)' : 'rgba(16, 185, 129, 0.18)';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.2;
    ctx.fillRect(cx - boxW / 2, boxY, boxW, boxH);
    ctx.strokeRect(cx - boxW / 2, boxY, boxW, boxH);

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`m=${massNeeded.toFixed(1)}kg`, cx, boxY + boxH / 2);
    ctx.restore();

    // DCL: T arriba en borde izq, peso total (mp+m)g abajo desde pesa
    drawVectorArrow(ctx, strX, cy - 6, strX, cy - 60, '#f59e0b', `T = ${tensionN.toFixed(1)} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, cx, boxY + boxH + 2, cx, boxY + boxH + 48, '#f43f5e', `P_{tot} = ${((mp + massNeeded) * g).toFixed(0)} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });

    // Cinemática en carril derecho
    const kineX = cx + pulleyR + (isCompact ? 36 : 70);
    drawVectorArrow(ctx, kineX, cy - 10, kineX, cy + 44, '#10b981', `a = ${aTarget.toFixed(1)} m/s²`, {
      labelPosition: 'right',
      labelOffset: 8,
    });
    drawRotationArc(ctx, cx, cy, pulleyR + 13, true, -Math.PI * 0.35, Math.PI * 0.55, '#38bdf8');
    drawTextWithSub(ctx, 'm', 'p', ` = ${mp} kg`, cx + pulleyR + 16, cy - pulleyR - 6, '#38bdf8', 10.5, 'left');
  }, [isDark, resizeTick, mp, aTarget, tensionN, massNeeded, yDrop]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Masa colgante m</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{isValid ? `${massNeeded.toFixed(2)} kg` : 'Inválido'}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión del hilo T</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{tensionN.toFixed(2)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso Δy</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{yDrop.toFixed(2)} m (t={tClamped.toFixed(2)}s)</span>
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
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>mp={mp} kg</span>
            <input type="range" min={2} max={12} step={2} value={mp} onChange={(e) => setMp(Number(e.target.value))} className="w-16 accent-sky-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>a={aTarget} m/s²</span>
            <input type="range" min={7} max={9} step={0.5} value={aTarget} onChange={(e) => setATarget(Number(e.target.value))} className="w-16 accent-emerald-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
