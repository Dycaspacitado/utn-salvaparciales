import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ClimbingDiskWeightRatioSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: ClimbingDiskWeightRatioSimulationConfig;
}

export const ClimbingDiskWeightRatioCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM = config?.massKg ?? 3;
  const R = config?.radiusM ?? 0.2;
  const defaultV0 = config?.initialSpeedMs ?? 4;

  const [massKg, setMassKg] = useState<number>(defaultM);
  const [v0, setV0] = useState<number>(defaultV0);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const aCM = (2 / 3) * g; // 6.67 m/s^2 hacia abajo (frenando ascenso)
  const Q = massKg * g;
  const Fs = Q / 3;
  const tApex = v0 / aCM;
  const hMax = (v0 * v0) / (2 * aCM);
  const tClamped = Math.min(tApex, Math.max(0, timeS));
  const vNow = Math.max(0, v0 - aCM * tClamped);
  const yUp = v0 * tClamped - 0.5 * aCM * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [massKg, v0]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.75;
        if (next >= tApex) {
          setIsPlaying(false);
          return tApex;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tApex]);

  const handleReset = () => {
    setIsPlaying(false);
    setMassKg(defaultM);
    setV0(defaultV0);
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
        ? `Disco asciende enrollando: Q/Fs = 3`
        : `Disco homogéneo ascendiendo al enrollar cuerda vertical (Q / Fs = 3)`,
      isCompact,
      isDark
    );

    const ceilY = 58;
    drawSurfaceWithHatching(ctx, w * 0.2, ceilY, w * 0.8, isDark, '');

    const diskR = isCompact ? 50 : 64;
    const cx = isCompact ? w * 0.45 : w * 0.43;
    const bottomY = h - 78;
    const topY = ceilY + diskR + 48;
    const frac = hMax > 0 ? yUp / hMax : 0;
    const cy = bottomY - frac * (bottomY - topY);

    // Cuerda vertical tangente al borde derecho enrollándose
    const stringX = cx + diskR;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(stringX, ceilY);
    ctx.lineTo(stringX, cy);
    ctx.stroke();
    ctx.restore();

    const theta = -(yUp / R);
    drawWheelBody(ctx, cx, cy, diskR, theta, isDark, '#38bdf8', 6);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -14, 0, isDark, 'right');

    // Fuerzas del DCL: Q (3x Fs) y Fs (1x)
    drawVectorArrow(ctx, cx, cy + 4, cx, cy + 72, '#f43f5e', `Q = ${Q.toFixed(1)} N`, {
      labelPosition: 'below',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, stringX, cy - 4, stringX, cy - 44, '#f59e0b', `F_s = ${Fs.toFixed(1)} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });

    // Cinemática separada a la izquierda
    const kineX = cx - diskR - (isCompact ? 34 : 58);
    if (vNow > 0.05) {
      drawVectorArrow(ctx, kineX, cy + 12, kineX, cy - 36, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'left',
        labelOffset: 8,
      });
    }
    drawRotationArc(ctx, cx, cy, diskR * 0.56, false, -Math.PI * 0.25, Math.PI * 0.65, '#38bdf8');
    drawTextWithSub(ctx, 'I = ½ M R', '', '²', cx, cy + diskR + 36, isDark ? '#94a3b8' : '#475569', 10.5, 'center');
  }, [isDark, resizeTick, massKg, R, Q, Fs, yUp, hMax, vNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Relación Q / Fs</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(Q / Fs).toFixed(2)} (exacto 3)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza Fs = Q/3</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{Fs.toFixed(2)} N (Q={Q.toFixed(1)} N)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración |a_CM|</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{aCM.toFixed(2)} m/s² (2g/3)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura alcanzada y</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{yUp.toFixed(2)} / {hMax.toFixed(2)} m</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tApex - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Subir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(tApex);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Altura máx.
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
            <span>M={massKg} kg</span>
            <input type="range" min={1} max={10} step={1} value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="w-16 accent-rose-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₀={v0} m/s</span>
            <input type="range" min={2} max={6} step={1} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="w-16 accent-emerald-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
