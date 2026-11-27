import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SphereRollingUpInclineSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawInclineWedge, drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: SphereRollingUpInclineSimulationConfig;
}

export const SphereRollingUpInclineCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultV0 = config?.initialSpeedMs ?? 4;
  const defaultAlpha = config?.angleDeg ?? 30;

  const [v0, setV0] = useState<number>(defaultV0);
  const [alphaDeg, setAlphaDeg] = useState<number>(defaultAlpha);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const alphaRad = (alphaDeg * Math.PI) / 180;
  const sinA = Math.sin(alphaRad);
  // Esfera maciza: a = (5/7) g sin(alpha), fr = (2/7) m g sin(alpha) hacia arriba del plano
  const aDownMag = (5 / 7) * g * sinA;
  const frCoeff = (2 / 7) * sinA; // en múltiplos de mg
  const tApex = v0 / aDownMag;
  const hMax = (7 * v0 * v0) / (10 * g); // 1.12 m independiente de alpha
  const dMax = hMax / Math.max(0.08, sinA);

  const tClamped = Math.min(tApex, Math.max(0, timeS));
  const vNow = Math.max(0, v0 - aDownMag * tClamped);
  const sNow = v0 * tClamped - 0.5 * aDownMag * tClamped * tClamped;
  const hNow = sNow * sinA;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [v0, alphaDeg]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.9;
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
    setV0(defaultV0);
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
        ? `Esfera sube: hmáx = ${hMax.toFixed(2)} m`
        : `Esfera maciza subiendo por plano inclinado (h = 7v₀² / 10g = ${hMax.toFixed(2)} m)`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.78 : h * 0.80;
    drawSurfaceWithHatching(ctx, 16, groundY, w - 16, isDark, '');

    const maxW = isCompact ? w * 0.74 : w * 0.64;
    const maxH = isCompact ? h * 0.42 : h * 0.46;
    const baseLen = Math.min(maxW, maxH / Math.max(0.2, Math.tan(alphaRad)));
    const leftX = isCompact ? w * 0.12 : w * 0.14;
    const { apexX, apexY } = drawInclineWedge(ctx, leftX, groundY, baseLen, alphaRad, isDark, true);

    ctx.save();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`α=${alphaDeg}°`, leftX + 34, groundY - 11);
    ctx.restore();

    const rampLenPx = Math.hypot(baseLen, groundY - apexY);
    const ux = (apexX - leftX) / rampLenPx; // hacia arriba del plano (derecha-arriba)
    const uy = (apexY - groundY) / rampLenPx;
    const nx = uy; // normal hacia arriba-izquierda
    const ny = -ux;

    const sphR = isCompact ? 26 : 34;
    const frac = dMax > 0 ? sNow / dMax : 0;
    const distPx = rampLenPx * (0.20 + 0.56 * frac);
    const contactX = leftX + ux * distPx;
    const contactY = groundY + uy * distPx;
    const cx = contactX + nx * sphR;
    const cy = contactY + ny * sphR;

    drawWheelBody(ctx, cx, cy, sphR, distPx / sphR, isDark, '#38bdf8', 3);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -12, -12, isDark, 'right');
    drawCirMarker(ctx, contactX, contactY, 'CIR', 12, 14, isDark);

    // DCL: mg abajo, N normal, fr hacia ARRIBA del plano (para frenar la rotación horaria!)
    drawVectorArrow(ctx, cx, cy, cx, cy + 56, '#f43f5e', 'mg', { labelPosition: 'below', labelOffset: 8 });
    drawVectorArrow(ctx, contactX, contactY, contactX + nx * 48, contactY + ny * 48, '#a855f7', 'N', {
      labelPosition: 'left',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, contactX, contactY, contactX + ux * 54, contactY + uy * 54, '#f59e0b', 'f_r = (2/7)mg·senα', {
      labelPosition: 'right',
      labelOffset: 10,
    });

    // Cinemática en carril exterior
    if (vNow > 0.05) {
      drawVectorArrow(ctx, cx + nx * 42, cy + ny * 42, cx + nx * 42 + ux * 46, cy + ny * 42 + uy * 46, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
    drawRotationArc(ctx, cx, cy, sphR + 10, true, -Math.PI * 0.7, Math.PI * 0.5, '#10b981');

    // Línea de altura h alcanzada
    ctx.save();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(contactX, contactY);
    ctx.lineTo(apexX + 16, contactY);
    ctx.moveTo(apexX + 12, groundY);
    ctx.lineTo(apexX + 12, contactY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    drawTextWithSub(ctx, 'h = ', `${hNow.toFixed(2)}`, ' m', apexX + 18, (groundY + contactY) / 2, '#10b981', 10.5, 'left');
  }, [isDark, resizeTick, v0, alphaDeg, alphaRad, hMax, dMax, sNow, hNow, vNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura máxima h</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{hMax.toFixed(2)} m (7v₀²/10g)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rozamiento fr (arriba)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{frCoeff.toFixed(3)}·mg (2/7 mg senα)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Desaceleración |a_CM|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aDownMag.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vNow.toFixed(2)} m/s (t={tClamped.toFixed(2)}s)</span>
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
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
          >
            Altura máx.
          </button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₀={v0} m/s</span>
            <input type="range" min={2} max={6} step={1} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="w-16 accent-emerald-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>α={alphaDeg}°</span>
            <input type="range" min={20} max={45} step={5} value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value))} className="w-16 accent-purple-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
