import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DoubleStringClimbingCylinderSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: DoubleStringClimbingCylinderSimulationConfig;
}

export const DoubleStringClimbingCylinderCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM = config?.massKg ?? 3;
  const defaultV0 = config?.initialSpeedMs ?? 4;

  const [massKg, setMassKg] = useState<number>(defaultM);
  const [v0, setV0] = useState<number>(defaultV0);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const aCM = (2 / 3) * g; // 6.67 m/s^2 descendente
  const totalT = (massKg * g) / 3; // 10 N
  const eachT = totalT / 2; // 5 N
  const tApex = v0 / aCM; // 0.6 s
  const hMax = (v0 * v0) / (2 * aCM); // 1.2 m
  const tClamped = Math.min(tApex, Math.max(0, timeS));
  const vNow = Math.max(0, v0 - aCM * tClamped);
  const yNow = v0 * tClamped - 0.5 * aCM * tClamped * tClamped;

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
        const next = prev + dt * 0.6;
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
        ? `hmáx = ${hMax.toFixed(2)} m | T = ${eachT.toFixed(1)} N c/u`
        : `Cilindro suspendido por dos cuerdas simétricas (v₀ = ${v0} m/s)`,
      isCompact,
      isDark
    );

    const ceilY = 58;
    drawSurfaceWithHatching(ctx, w * 0.16, ceilY, w * 0.84, isDark, '');

    const sceneW = isCompact ? w : w * 0.64;
    const cx = sceneW * 0.50;
    const cylR = isCompact ? 42 : 52;
    const cylW = isCompact ? 116 : 150;
    const bottomY = h - 78;
    const topY = ceilY + cylR + 48;
    const frac = hMax > 0 ? yNow / hMax : 0;
    const cy = bottomY - frac * (bottomY - topY);

    // Dos cuerdas simétricas en los extremos del cilindro
    const leftStrX = cx - cylW * 0.36;
    const rightStrX = cx + cylW * 0.36;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(leftStrX, ceilY);
    ctx.lineTo(leftStrX, cy);
    ctx.moveTo(rightStrX, ceilY);
    ctx.lineTo(rightStrX, cy);
    ctx.stroke();

    // Cuerpo cilíndrico en perspectiva frontal + disco lateral
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.16)';
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(cx - cylW / 2, cy - cylR * 0.72, cylW, cylR * 1.44, 14);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', 0, -14, isDark, 'center');
    drawVectorArrow(ctx, leftStrX, cy - 4, leftStrX, cy - 48, '#f59e0b', `T = ${eachT.toFixed(1)} N`, {
      labelPosition: 'left',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, rightStrX, cy - 4, rightStrX, cy - 48, '#f59e0b', `T = ${eachT.toFixed(1)} N`, {
      labelPosition: 'right',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, cx, cy + 6, cx, cy + 66, '#f43f5e', `P = ${(massKg * g).toFixed(0)} N`, {
      labelPosition: 'below',
      labelOffset: 8,
    });

    // Regla de altura a la izquierda
    const rulerX = cx - cylW / 2 - 28;
    ctx.save();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(rulerX, bottomY);
    ctx.lineTo(rulerX, cy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    drawTextWithSub(ctx, 'h', '', ` = ${yNow.toFixed(2)} m`, rulerX - 6, (bottomY + cy) / 2, '#10b981', 10.5, 'right');

    // Vista lateral de sección circular en escritorio
    if (!isCompact) {
      const sideX = w * 0.81;
      const sideY = h * 0.50;
      const sideR = 58;
      drawWheelBody(ctx, sideX, sideY, sideR, -(yNow * 5), isDark, '#38bdf8', 4);
      drawRotationArc(ctx, sideX, sideY, sideR + 14, false, -Math.PI * 0.2, Math.PI * 0.65, '#38bdf8');
      drawVectorArrow(ctx, sideX - sideR, sideY, sideX - sideR, sideY - 52, '#f59e0b', '2T', {
        labelPosition: 'left',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, sideX, sideY + 4, sideX, sideY + 64, '#f43f5e', 'mg', {
        labelPosition: 'below',
        labelOffset: 8,
      });
      drawTextWithSub(ctx, 'Perfil lateral', '', '', sideX, sideY - sideR - 36, isDark ? '#e2e8f0' : '#0f172a', 11.5, 'center');
    }
  }, [isDark, resizeTick, massKg, v0, eachT, hMax, yNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura máxima h</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{hMax.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión cada cuerda</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{eachT.toFixed(2)} N (2T={totalT.toFixed(1)} N)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración |a_CM|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aCM.toFixed(2)} m/s²</span>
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
            {isPlaying ? 'Pausar' : 'Lanzar'}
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
            <span>m={massKg} kg</span>
            <input type="range" min={1} max={9} step={1} value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="w-16 accent-rose-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₀={v0} m/s</span>
            <input type="range" min={2} max={8} step={1} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="w-16 accent-emerald-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
