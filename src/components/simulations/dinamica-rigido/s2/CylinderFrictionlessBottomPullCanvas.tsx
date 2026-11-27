import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CylinderFrictionlessBottomPullSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: CylinderFrictionlessBottomPullSimulationConfig;
}

export const CylinderFrictionlessBottomPullCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultF = config?.forceN ?? 4;
  const defaultM = config?.massKg ?? 2;
  const defaultR = config?.radiusM ?? 0.2;

  const [forceN, setForceN] = useState<number>(defaultF);
  const [massKg, setMassKg] = useState<number>(defaultM);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const I0 = 0.5 * massKg * defaultR * defaultR;
  const aCM = forceN / massKg;
  const gamma = (forceN * defaultR) / I0;

  const maxTime = 1.4;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const xNow = 0.5 * aCM * tClamped * tClamped;
  const omegaNow = gamma * tClamped;
  const thetaCCW = 0.5 * gamma * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [forceN, massKg]);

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
    setForceN(defaultF);
    setMassKg(defaultM);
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
        ? `Mesa lisa: x = Ft²/2m | ω = FRt/I₀`
        : `Cilindro sobre mesa lisa tirado del borde inferior (fr = 0)`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.72 : h * 0.74;
    drawSurfaceWithHatching(ctx, 18, groundY, w - 18, isDark, 'Mesa horizontal sin rozamiento (desliza y gira antihorario)');

    const cylR = isCompact ? 62 : 80;
    const maxShift = isCompact ? w * 0.24 : w * 0.30;
    const shiftPx = Math.min(maxShift, xNow * 42);
    const cx = w * 0.28 + shiftPx;
    const cy = groundY - cylR;

    drawWheelBody(ctx, cx, cy, cylR, -thetaCCW * 0.25, isDark, '#38bdf8', 5);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -12, -12, isDark, 'right');

    // Hilo tangente en el borde inferior tirando hacia la derecha
    const botY = groundY - 2;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, botY);
    ctx.lineTo(cx + 88, botY);
    ctx.stroke();
    ctx.restore();

    drawVectorArrow(ctx, cx, botY, cx + 88, botY, '#f59e0b', `F = ${forceN} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, cx, cy + 4, cx, cy + 52, '#f43f5e', 'mg', { labelPosition: 'left', labelOffset: 10 });
    drawVectorArrow(ctx, cx, groundY, cx, groundY - 52, '#a855f7', 'N', { labelPosition: 'left', labelOffset: 10 });

    // Cinemática separada
    drawVectorArrow(ctx, cx, cy - cylR - 22, cx + 68, cy - cylR - 22, '#10b981', `x(t) = ${xNow.toFixed(2)} m`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawRotationArc(ctx, cx, cy, cylR * 0.62, false, Math.PI * 0.2, Math.PI * 0.55, '#38bdf8');
    drawTextWithSub(ctx, 'ω = ', `${omegaNow.toFixed(1)}`, ' s⁻¹ (+k)', cx + cylR + 18, cy - 12, '#38bdf8', 11, 'left');
  }, [isDark, resizeTick, forceN, xNow, omegaNow, thetaCCW]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición x(t) = Ft²/2m</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{xNow.toFixed(2)} m (a={aCM.toFixed(1)} m/s²)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad angular ω(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{omegaNow.toFixed(1)} s⁻¹ (FRt/I₀)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración angular γ</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{gamma.toFixed(1)} s⁻² (antihorario)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo transcurrido t</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{tClamped.toFixed(2)} s</span>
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
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>F={forceN} N</span>
            <input type="range" min={2} max={10} step={2} value={forceN} onChange={(e) => setForceN(Number(e.target.value))} className="w-16 accent-amber-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>m={massKg} kg</span>
            <input type="range" min={1} max={5} step={1} value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="w-16 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
