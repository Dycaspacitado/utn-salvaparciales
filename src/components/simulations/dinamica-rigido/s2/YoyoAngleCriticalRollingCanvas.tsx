import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { YoyoAngleCriticalRollingSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: YoyoAngleCriticalRollingSimulationConfig;
}

export const YoyoAngleCriticalRollingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultR = config?.outerRadiusCm ?? 20;
  const defaultInner = config?.innerRadiusCm ?? 10;
  const F = config?.forceN ?? 6;
  const m = config?.massKg ?? 1;

  const [ratioRR, setRatioRR] = useState<number>(defaultInner / defaultR); // r/R = 0.5
  const [alphaDeg, setAlphaDeg] = useState<number>(config?.alphaDeg ?? 0);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const alphaRad = (alphaDeg * Math.PI) / 180;
  const alphaCritDeg = (Math.acos(ratioRR) * 180) / Math.PI; // 60° para r/R = 0.5
  const aCM = ((2 * F) / (3 * m)) * (Math.cos(alphaRad) - ratioRR); // + derecha, - izquierda
  const frLeft = (F / 3) * (Math.cos(alphaRad) + 2 * ratioRR); // siempre hacia la izquierda

  const maxTime = 1.6;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const xDisp = 0.5 * aCM * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [alphaDeg, ratioRR]);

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
    setRatioRR(defaultInner / defaultR);
    setAlphaDeg(0);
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

    const regimeText =
      Math.abs(aCM) < 0.05
        ? 'Equilibrio crítico (a = 0)'
        : aCM > 0
        ? 'Rueda hacia la DERECHA'
        : 'Rueda hacia la IZQUIERDA';

    drawSceneTitle(
      ctx,
      isCompact ? `Yo-yo α=${alphaDeg.toFixed(0)}° · ${regimeText}` : `Yo-yo con cuerda inferior a ángulo α (${regimeText})`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.72 : h * 0.75;
    drawSurfaceWithHatching(ctx, 18, groundY, w - 18, isDark, 'Superficie rugosa (rodadura sin deslizar)');

    const outerR = isCompact ? 68 : 88;
    const innerR = outerR * ratioRR;
    const maxShiftPx = isCompact ? w * 0.16 : w * 0.20;
    const shiftPx = Math.max(-maxShiftPx, Math.min(maxShiftPx, xDisp * 22));
    const cx = w * 0.44 + shiftPx;
    const cy = groundY - outerR;
    const theta = shiftPx / outerR;

    drawWheelBody(ctx, cx, cy, outerR, theta, isDark, '#38bdf8', 6, innerR);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -12, -12, isDark, 'right');
    drawCirMarker(ctx, cx, groundY, 'CIR', 12, 16, isDark);

    // Punto tangente en radio interior r: (r sin α, +r cos α en coords canvas hacia abajo)
    const tanX = cx + innerR * Math.sin(alphaRad);
    const tanY = cy + innerR * Math.cos(alphaRad);

    // Línea de acción prolongada hacia atrás hasta pasar cerca del CIR (didáctico)
    const dirX = Math.cos(alphaRad);
    const dirY = -Math.sin(alphaRad);
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(245, 158, 11, 0.45)' : 'rgba(217, 119, 6, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(tanX - dirX * 120, tanY - dirY * 120);
    ctx.lineTo(tanX + dirX * 105, tanY + dirY * 105);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arco del ángulo α
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tanX, tanY);
    ctx.lineTo(tanX + 44, tanY);
    ctx.stroke();
    if (alphaDeg > 2) {
      ctx.beginPath();
      ctx.arc(tanX, tanY, 26, -alphaRad, 0, false);
      ctx.stroke();
    }
    ctx.restore();

    // Vector Fuerza F
    const fLen = isCompact ? 64 : 84;
    drawVectorArrow(ctx, tanX, tanY, tanX + dirX * fLen, tanY + dirY * fLen, '#f59e0b', `F (α=${alphaDeg.toFixed(0)}°)`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    // Vector rozamiento fr siempre hacia la izquierda
    drawVectorArrow(ctx, cx, groundY, cx - 56, groundY, '#f43f5e', `f_r = ${(frLeft / F).toFixed(2)}·F`, {
      labelPosition: 'left',
      labelOffset: 10,
    });

    // Indicador de aceleración separado arriba del cuerpo
    if (Math.abs(aCM) > 0.05) {
      const sign = aCM > 0 ? 1 : -1;
      drawVectorArrow(ctx, cx, cy - outerR - 22, cx + sign * 58, cy - outerR - 22, '#10b981', sign > 0 ? 'a_{CM} (der.)' : 'a_{CM} (izq.)', {
        labelPosition: 'above',
        labelOffset: 8,
      });
      drawRotationArc(ctx, cx, cy, outerR * 0.65, sign > 0, -Math.PI * 0.65, Math.PI * 0.45, '#10b981');
    }

    drawTextWithSub(ctx, 'cos α', 'c', ` = r/R = ${ratioRR.toFixed(2)}  (αc = ${alphaCritDeg.toFixed(1)}°)`, 16, 48, '#c084fc', 10.5, 'left');
  }, [isDark, resizeTick, alphaDeg, alphaRad, ratioRR, alphaCritDeg, aCM, frLeft, F, xDisp]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ángulo crítico αc</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{alphaCritDeg.toFixed(1)}° (cos={ratioRR.toFixed(2)})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a_CM</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{Math.abs(aCM).toFixed(2)} m/s² ({aCM > 0.05 ? 'der' : aCM < -0.05 ? 'izq' : 'nula'})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rozamiento fr (izq.)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{frLeft.toFixed(2)} N ({(frLeft / F).toFixed(2)}·F)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">¿Se anula fr?</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">Nunca (fr &gt; 0 siempre)</span>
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
            {isPlaying ? 'Pausar' : 'Tirar'}
          </button>
          <button onClick={() => setAlphaDeg(0)} className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">α=0°</button>
          <button onClick={() => setAlphaDeg(Number(alphaCritDeg.toFixed(1)))} className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30">α=αc</button>
          <button onClick={() => setAlphaDeg(90)} className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">α=90°</button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>α={alphaDeg.toFixed(0)}°</span>
            <input type="range" min={0} max={90} step={1} value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value))} className="w-20 accent-amber-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>r/R={ratioRR.toFixed(2)}</span>
            <input type="range" min={0.25} max={0.75} step={0.05} value={ratioRR} onChange={(e) => setRatioRR(Number(e.target.value))} className="w-16 accent-purple-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
