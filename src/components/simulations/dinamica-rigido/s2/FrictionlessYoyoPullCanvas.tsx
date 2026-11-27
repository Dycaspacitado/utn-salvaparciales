import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { FrictionlessYoyoPullSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: FrictionlessYoyoPullSimulationConfig;
}

export const FrictionlessYoyoPullCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultF = config?.forceN ?? 2;
  const defaultM = config?.massKg ?? 0.5;
  const defaultAlpha = config?.alphaDeg ?? 37;
  const r = config?.innerRadiusM ?? 0.1;
  const R = config?.outerRadiusM ?? 0.2;

  const [forceN, setForceN] = useState<number>(defaultF);
  const [alphaDeg, setAlphaDeg] = useState<number>(defaultAlpha);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const cosA = Math.abs(alphaDeg - 37) < 0.1 ? 0.8 : Math.cos((alphaDeg * Math.PI) / 180);
  const alphaRad = (alphaDeg * Math.PI) / 180;
  const icm = 0.5 * defaultM * R * R; // 0.01 kg m^2
  const aCM = (forceN * cosA) / defaultM; // 3.2 m/s^2 derecha
  const gamma = (forceN * r) / icm; // 20 s^-2 antihorario

  const maxTime = 1.1;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const xDisp = 0.5 * aCM * tClamped * tClamped;
  const thetaCCW = 0.5 * gamma * tClamped * tClamped;
  const vCM = aCM * tClamped;
  const omega = gamma * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [forceN, alphaDeg]);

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
        ? `Piso liso: a=${aCM.toFixed(1)} m/s² | γ=${gamma.toFixed(0)} s⁻²`
        : `Yo-yo sobre piso sin rozamiento (desliza a la derecha y gira antihorario)`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.72 : h * 0.75;
    drawSurfaceWithHatching(ctx, 18, groundY, w - 18, isDark, 'Piso horizontal liso (μ = 0, fr = 0)');

    const outerR = isCompact ? 66 : 84;
    const innerR = outerR * (r / R);
    const maxShift = isCompact ? w * 0.22 : w * 0.28;
    const cx = w * 0.28 + Math.min(maxShift, xDisp * 45);
    const cy = groundY - outerR;

    drawWheelBody(ctx, cx, cy, outerR, -thetaCCW * 0.4, isDark, '#38bdf8', 5, innerR);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -12, -12, isDark, 'right');

    const tanX = cx + innerR * Math.sin(alphaRad);
    const tanY = cy + innerR * Math.cos(alphaRad);
    const dirX = Math.cos(alphaRad);
    const dirY = -Math.sin(alphaRad);

    drawVectorArrow(ctx, tanX, tanY, tanX + dirX * 78, tanY + dirY * 78, '#f59e0b', `F = ${forceN.toFixed(1)} N (${alphaDeg}°)`, {
      labelPosition: 'above',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, cx, cy + 4, cx, cy + 52, '#f43f5e', 'P = 5 N', { labelPosition: 'left', labelOffset: 10 });
    drawVectorArrow(ctx, cx, groundY, cx, groundY - 52, '#a855f7', 'N = 3,8 N', { labelPosition: 'left', labelOffset: 10 });

    // Aceleración lineal y rotación antihoraria
    drawVectorArrow(ctx, cx, cy - outerR - 22, cx + 66, cy - outerR - 22, '#10b981', `a_{CM} = ${aCM.toFixed(1)} m/s²`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawRotationArc(ctx, cx, cy, outerR * 0.64, false, Math.PI * 0.2, Math.PI * 0.55, '#38bdf8');
  }, [isDark, resizeTick, forceN, alphaDeg, alphaRad, aCM, gamma, xDisp, thetaCCW, r, R]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a_CM</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{aCM.toFixed(2)} m/s² (+i)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración angular γ</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{gamma.toFixed(1)} s⁻² (+k)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">v_CM(t) / ω(t)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{vCM.toFixed(2)} m/s | {omega.toFixed(1)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Desplazamiento x(t)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{xDisp.toFixed(2)} m</span>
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
            <span>F={forceN.toFixed(1)} N</span>
            <input type="range" min={1} max={4} step={0.5} value={forceN} onChange={(e) => setForceN(Number(e.target.value))} className="w-16 accent-amber-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>α={alphaDeg}°</span>
            <input type="range" min={0} max={75} step={1} value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value))} className="w-16 accent-purple-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
