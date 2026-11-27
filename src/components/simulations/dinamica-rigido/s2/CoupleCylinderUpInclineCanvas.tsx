import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CoupleCylinderUpInclineSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawInclineWedge, drawPointDot, drawRotationArc, drawSceneTitle, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: CoupleCylinderUpInclineSimulationConfig;
}

export const CoupleCylinderUpInclineCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 3;
  const r = config?.radiusM ?? 0.1;
  const alphaDeg = config?.angleDeg ?? 30;
  const defaultF = config?.coupleForceN ?? 18;

  const [coupleF, setCoupleF] = useState<number>(defaultF);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const alphaRad = (alphaDeg * Math.PI) / 180;
  const sinA = Math.sin(alphaRad); // 0.5
  const cosA = Math.cos(alphaRad); // 0.866
  // Cupla de brazo r (borde superior y CM): tau = F * r
  // fr - mg sen30 = m a ; F - fr = 1/2 m a -> a = (F - mg sen30) / (1.5 m)
  const aCM = (coupleF - m * g * sinA) / (1.5 * m); // 2/3 = 0.667 m/s^2
  const fr = m * g * sinA + m * aCM; // 17 N hacia arriba del plano
  const Nval = m * g * cosA; // 25.98 N
  const muMin = Math.abs(fr) / Nval; // 0.654

  const maxTime = 1.4;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const sNow = 0.5 * aCM * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [coupleF]);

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
    setCoupleF(defaultF);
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
        ? `Cupla F=${coupleF}N (brazo r) | μe=${muMin.toFixed(2)}`
        : `Cilindro subiendo plano ${alphaDeg}° bajo cupla (brazo = r entre borde sup. y CM)`,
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
    ctx.fillText(`${alphaDeg}°`, leftX + 34, groundY - 10);
    ctx.restore();

    const rampLenPx = Math.hypot(baseLen, groundY - apexY);
    const ux = (apexX - leftX) / rampLenPx;
    const uy = (apexY - groundY) / rampLenPx;
    const nx = uy;
    const ny = -ux;

    const cylR = isCompact ? 34 : 44;
    const distPx = rampLenPx * 0.34 + Math.max(-40, Math.min(rampLenPx * 0.34, sNow * 70));
    const contactX = leftX + ux * distPx;
    const contactY = groundY + uy * distPx;
    const cx = contactX + nx * cylR;
    const cy = contactY + ny * cylR;

    drawWheelBody(ctx, cx, cy, cylR, distPx / cylR, isDark, '#38bdf8', 5);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -14, -10, isDark, 'right');
    drawCirMarker(ctx, contactX, contactY, 'CIR', 12, 14, isDark);

    // Par / cupla: +F en borde superior (sube) y -F en CM (baja) -> fuerza neta nula, momento tau = F*r
    const topX = cx + nx * cylR;
    const topY = cy + ny * cylR;
    drawVectorArrow(ctx, topX, topY, topX + ux * 68, topY + uy * 68, '#f59e0b', `F = ${coupleF} N`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, cx, cy, cx - ux * 68, cy - uy * 68, '#f59e0b', `F = ${coupleF} N`, {
      labelPosition: 'left',
      labelOffset: 8,
    });

    // Rozamiento fr impulsando hacia arriba del plano
    drawVectorArrow(ctx, contactX, contactY, contactX + ux * 64, contactY + uy * 64, '#10b981', `f_r = ${fr.toFixed(1)} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });

    drawVectorArrow(ctx, cx, cy + 2, cx, cy + 56, '#f43f5e', 'mg = 30 N', { labelPosition: 'below', labelOffset: 8 });
    drawVectorArrow(ctx, contactX, contactY, contactX + nx * 46, contactY + ny * 46, '#a855f7', `N=${Nval.toFixed(1)}`, {
      labelPosition: 'left',
      labelOffset: 8,
    });
    drawRotationArc(ctx, cx, cy, cylR * 0.62, aCM >= 0, -Math.PI * 0.7, Math.PI * 0.5, '#10b981');
  }, [isDark, resizeTick, coupleF, alphaDeg, alphaRad, aCM, fr, Nval, muMin, sNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">μe mínimo (sin deslizar)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{muMin.toFixed(3)} (guía 0,65)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a_CM</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{aCM.toFixed(3)} m/s² (guía 0,66)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rozamiento fr (arriba)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{fr.toFixed(1)} N (N={Nval.toFixed(2)} N)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento de cupla M = F·r</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(coupleF * r).toFixed(2)} N·m</span>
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
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>F={coupleF} N</span>
            <input type="range" min={15} max={24} step={1} value={coupleF} onChange={(e) => setCoupleF(Number(e.target.value))} className="w-20 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
