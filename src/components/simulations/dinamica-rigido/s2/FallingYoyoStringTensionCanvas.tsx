import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { FallingYoyoStringTensionSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: FallingYoyoStringTensionSimulationConfig;
}

export const FallingYoyoStringTensionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultMass = config?.massKg ?? 0.1;
  const defaultRatio = config?.innerRatio ?? 0.5;

  const [massKg, setMassKg] = useState<number>(defaultMass);
  const [ratioBA, setRatioBA] = useState<number>(defaultRatio);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showDcl, setShowDcl] = useState<boolean>(true);

  const g = 10;
  // I_CM = 1/2 m a^2 ; T_s * b = I_CM * (a_CM / b) -> T_s = 1/2 m (a/b)^2 a_CM
  const ratioAB = 1 / ratioBA; // 2
  const kFactor = 0.5 * ratioAB * ratioAB; // 2
  const aCM = g / (1 + kFactor); // 10/3 = 3.333 m/s^2
  const Ts = (kFactor / (1 + kFactor)) * massKg * g; // 2/3 mg = 0.667 N
  const maxTime = 1.2;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const vNow = aCM * tClamped;
  const yDrop = 0.5 * aCM * tClamped * tClamped; // m

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [massKg, ratioBA]);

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
    setMassKg(defaultMass);
    setRatioBA(defaultRatio);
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
        ? `Yo-yo cae: a = ${aCM.toFixed(2)} m/s²`
        : `Yo-yo en caída desenrollando cuerda vertical (b = ${ratioBA.toFixed(2)}·a)`,
      isCompact,
      isDark
    );

    const ceilY = 58;
    drawSurfaceWithHatching(ctx, w * 0.18, ceilY, w * 0.82, isDark, '');

    const outerR = isCompact ? 56 : 70;
    const innerR = outerR * ratioBA;
    const cx = isCompact ? w * 0.44 : w * 0.42;
    const topY = ceilY + 75;
    const maxDropPx = h - topY - outerR - 46;
    const dropFrac = yDrop / (0.5 * aCM * maxTime * maxTime);
    const cy = topY + dropFrac * maxDropPx;

    // Cuerda tangente al borde izquierdo del cilindro interior b
    const stringX = cx - innerR;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(stringX, ceilY);
    ctx.lineTo(stringX, cy);
    ctx.stroke();

    // Regla vertical de descenso
    const rulerX = cx - outerR - (isCompact ? 34 : 52);
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(rulerX, topY);
    ctx.lineTo(rulerX, cy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const theta = (yDrop / (0.05 * ratioBA)) * 1.4;
    drawWheelBody(ctx, cx, cy, outerR, theta, isDark, '#38bdf8', 4, innerR);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', 12, -10, isDark, 'left');

    // Arco de giro horario
    drawRotationArc(ctx, cx, cy, outerR + 14, true, -Math.PI * 0.3, Math.PI * 0.55, '#f59e0b');
    drawTextWithSub(ctx, 'γ', '', ' (horario)', cx + outerR + 22, cy - 16, '#f59e0b', 10.5, 'left');

    if (showDcl) {
      drawVectorArrow(ctx, stringX, cy - 6, stringX, cy - 72, '#f59e0b', `T_s = ${Ts.toFixed(3)} N`, {
        labelPosition: 'left',
        labelOffset: 10,
      });
      drawVectorArrow(ctx, cx, cy + 4, cx, cy + 68, '#f43f5e', `P = ${(massKg * g).toFixed(2)} N`, {
        labelPosition: 'below',
        labelOffset: 10,
      });
    }

    // Vector cinemático en carril separado a la derecha
    const kineX = cx + outerR + (isCompact ? 42 : 76);
    drawVectorArrow(ctx, kineX, cy - 10, kineX, cy + 42, '#10b981', `a_{CM} = ${aCM.toFixed(2)} m/s²`, {
      labelPosition: 'right',
      labelOffset: 8,
    });

    // Etiquetas de radios a y b
    drawTextWithSub(ctx, 'a', '', ` (disco)`, cx + outerR * 0.55, cy + outerR * 0.78, isDark ? '#94a3b8' : '#475569', 10, 'left');
    drawTextWithSub(ctx, 'b = ', `${ratioBA.toFixed(2)}a`, '', cx, cy + innerR + 14, '#38bdf8', 10, 'center');
  }, [isDark, resizeTick, massKg, ratioBA, aCM, Ts, yDrop, showDcl]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a_CM</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{aCM.toFixed(2)} m/s² (g/3)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión cuerda Ts</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{Ts.toFixed(3)} N (guía 0,66)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso Δy</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{yDrop.toFixed(2)} m (t={tClamped.toFixed(2)}s)</span>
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
            onClick={() => setShowDcl((v) => !v)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {showDcl ? 'Ocultar DCL' : 'Mostrar DCL'}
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
            <span>m={(massKg * 1000).toFixed(0)}g</span>
            <input type="range" min={0.1} max={0.5} step={0.1} value={massKg} onChange={(e) => setMassKg(Number(e.target.value))} className="w-16 accent-rose-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>b/a={ratioBA.toFixed(2)}</span>
            <input type="range" min={0.25} max={0.75} step={0.25} value={ratioBA} onChange={(e) => setRatioBA(Number(e.target.value))} className="w-16 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
