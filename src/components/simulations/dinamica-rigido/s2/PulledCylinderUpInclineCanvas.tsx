import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PulledCylinderUpInclineSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawInclineWedge, drawPointDot, drawRotationArc, drawSceneTitle, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: PulledCylinderUpInclineSimulationConfig;
}

export const PulledCylinderUpInclineCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 2;
  const alphaDeg = config?.angleDeg ?? 37;
  const defaultA = config?.accelerationMs2 ?? 2;

  const [aCM, setACM] = useState<number>(defaultA);
  const [modelMode, setModelMode] = useState<'cm' | 'top'>('cm');
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const sinA = Math.abs(alphaDeg - 37) < 0.1 ? 0.6 : Math.sin((alphaDeg * Math.PI) / 180);
  const alphaRad = (alphaDeg * Math.PI) / 180;
  const pPar = m * g * sinA; // 12 N

  // Modelo CM (clave oficial): fr = 1/2 m a (abajo del plano), F = m a + m g sen + fr = 18 N
  // Modelo Borde superior (dibujo): F - fr = 1/2 m a, F + fr = m a + m g sen -> F = 9 N, fr = 7 N (arriba)
  const Fval = modelMode === 'cm' ? 1.5 * m * aCM + pPar : 0.75 * m * aCM + 0.5 * pPar;
  const frVal = modelMode === 'cm' ? 0.5 * m * aCM : 0.25 * m * aCM + 0.5 * pPar;
  const frDirUp = modelMode === 'top'; // en 'cm' apunta hacia abajo del plano; en 'top' hacia arriba

  const maxTime = 1.0;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const sNow = 0.5 * aCM * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [aCM, modelMode]);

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
    setACM(defaultA);
    setModelMode('cm');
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
        ? `${modelMode === 'cm' ? 'F en CM' : 'F borde sup.'}: F=${Fval.toFixed(0)}N, fr=${frVal.toFixed(0)}N`
        : `Cilindro traccionado subiendo plano ${alphaDeg}° (${modelMode === 'cm' ? 'Clave oficial: F en CM' : 'Variante figura: F tangente superior'})`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.78 : h * 0.80;
    drawSurfaceWithHatching(ctx, 16, groundY, w - 16, isDark, '');

    const maxW = isCompact ? w * 0.74 : w * 0.64;
    const maxH = isCompact ? h * 0.44 : h * 0.48;
    const baseLen = Math.min(maxW, maxH / Math.max(0.25, Math.tan(alphaRad)));
    const leftX = isCompact ? w * 0.12 : w * 0.16;
    const { apexX, apexY } = drawInclineWedge(ctx, leftX, groundY, baseLen, alphaRad, isDark, true);

    ctx.save();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${alphaDeg}°`, leftX + 34, groundY - 12);
    ctx.restore();

    const rampLenPx = Math.hypot(baseLen, groundY - apexY);
    const ux = (apexX - leftX) / rampLenPx;
    const uy = (apexY - groundY) / rampLenPx;
    const nx = uy;
    const ny = -ux;

    const cylR = isCompact ? 30 : 38;
    const distPx = rampLenPx * 0.28 + Math.min(rampLenPx * 0.42, sNow * 70);
    const contactX = leftX + ux * distPx;
    const contactY = groundY + uy * distPx;
    const cx = contactX + nx * cylR;
    const cy = contactY + ny * cylR;

    drawWheelBody(ctx, cx, cy, cylR, distPx / cylR, isDark, '#38bdf8', 5);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -12, -10, isDark, 'right');
    drawCirMarker(ctx, contactX, contactY, 'CIR', 12, 14, isDark);

    // Punto de aplicación de F
    const fx0 = modelMode === 'cm' ? cx : cx + nx * cylR;
    const fy0 = modelMode === 'cm' ? cy : cy + ny * cylR;
    drawVectorArrow(ctx, fx0, fy0, fx0 + ux * 78, fy0 + uy * 78, '#f59e0b', `F = ${Fval.toFixed(1)} N`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    // Rozamiento fr
    const frSign = frDirUp ? 1 : -1;
    drawVectorArrow(
      ctx,
      contactX,
      contactY,
      contactX + frSign * ux * 46,
      contactY + frSign * uy * 46,
      '#10b981',
      `f_r = ${frVal.toFixed(1)} N`,
      { labelPosition: frDirUp ? 'right' : 'left', labelOffset: 10 }
    );

    drawVectorArrow(ctx, cx, cy + 2, cx, cy + 54, '#f43f5e', 'mg = 20 N', { labelPosition: 'below', labelOffset: 8 });
    drawVectorArrow(ctx, contactX, contactY, contactX + nx * 46, contactY + ny * 46, '#a855f7', 'N', {
      labelPosition: 'left',
      labelOffset: 8,
    });
    drawRotationArc(ctx, cx, cy, cylR + 10, true, -Math.PI * 0.7, Math.PI * 0.45, '#38bdf8');
  }, [isDark, resizeTick, alphaDeg, alphaRad, modelMode, Fval, frVal, frDirUp, sNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza aplicada F</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{Fval.toFixed(1)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rozamiento fr</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{frVal.toFixed(1)} N ({frDirUp ? 'arriba' : 'abajo/izq.'})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a_CM</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{aCM.toFixed(1)} m/s² (sube)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Modelo geométrico</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{modelMode === 'cm' ? 'Clave guía (en CM)' : 'Dibujo (borde sup.)'}</span>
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
            {isPlaying ? 'Pausar' : 'Subir'}
          </button>
          <button
            onClick={() => setModelMode((v) => (v === 'cm' ? 'top' : 'cm'))}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30"
          >
            <Eye className="w-3.5 h-3.5" />
            {modelMode === 'cm' ? 'Cambiar a Borde Sup.' : 'Cambiar a Clave (CM)'}
          </button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>a={aCM} m/s²</span>
            <input type="range" min={1} max={4} step={0.5} value={aCM} onChange={(e) => setACM(Number(e.target.value))} className="w-20 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
