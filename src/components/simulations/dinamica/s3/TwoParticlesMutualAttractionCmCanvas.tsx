import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { TwoParticlesMutualAttractionCmSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: TwoParticlesMutualAttractionCmSimulationConfig;
}

export const TwoParticlesMutualAttractionCmCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mA = config?.massAKg ?? 1;
  const mB = config?.massBKg ?? 2;
  const d0 = config?.initialSeparationM ?? 1.2;
  const forceN = config?.forceN ?? 0.1;

  const aA = forceN / mA; // 0.1 m/s^2
  const aB = -forceN / mB; // -0.05 m/s^2
  const tCollide = Math.sqrt((2 * d0) / (aA - aB)); // 4 s
  const xCm = (mB * d0) / (mA + mB); // 0.8 m

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const xA = 0.5 * aA * t * t;
  const xB = d0 + 0.5 * aB * t * t;
  const vA = aA * t;
  const vB = aB * t;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tCollide) {
          setIsPlaying(false);
          return tCollide;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tCollide]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 360;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, width, height, width < 500 ? 24 : 32, isDark);

    const isCompact = width < 520;
    const padX = isCompact ? 48 : 96;
    const axisY = height * 0.56;
    const mapX = (xm: number) => padX + (xm / d0) * (width - 2 * padX);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Atracción Interna Sin Fuerzas Exteriores (CM Fijo)', width / 2, 24);

    // Axis line
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX - 20, axisY);
    ctx.lineTo(width - padX + 20, axisY);
    ctx.stroke();

    // Ticks from 0 to 1.2 m
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'center';
    for (let m = 0; m <= 1.201; m += 0.2) {
      const px = mapX(m);
      ctx.beginPath();
      ctx.moveTo(px, axisY - 5);
      ctx.lineTo(px, axisY + 5);
      ctx.stroke();
      ctx.fillText(`${m.toFixed(1)} m`, px, axisY + 20);
    }

    // Fixed CM vertical marker
    const cmPx = mapX(xCm);
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cmPx, axisY - 82);
    ctx.lineTo(cmPx, axisY + 46);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(cmPx, axisY - 7);
    ctx.lineTo(cmPx + 7, axisY);
    ctx.lineTo(cmPx, axisY + 7);
    ctx.lineTo(cmPx - 7, axisY);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.fillText('CM = 0,8 m (Reposo)', cmPx, axisY - 90);
    ctx.restore();

    const pAx = mapX(xA);
    const pBx = mapX(xB);

    // Particle A
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(pAx, axisY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('A', pAx, axisY);

    // Particle B
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(pBx, axisY, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillText('B', pBx, axisY);

    // Internal force arrows (action-reaction) while separated
    if (t < tCollide - 0.05) {
      const fLen = isCompact ? 34 : 50;
      drawVectorArrow(ctx, pAx + 16, axisY - 26, pAx + 16 + fLen, axisY - 26, '#34d399', 'F = 0,1 N', {
        labelPosition: 'above',
        labelOffset: 10,
      });
      drawVectorArrow(ctx, pBx - 21, axisY - 26, pBx - 21 - fLen, axisY - 26, '#34d399', 'F = 0,1 N', {
        labelPosition: 'above',
        labelOffset: 10,
      });
    } else {
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 12px sans-serif';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('¡Choque en x = 0,8 m!', cmPx, axisY - 36);
    }
  }, [isDark, resizeTick, d0, xCm, xA, xB, t, tCollide]);

  return (
    <div data-sim-container="true" className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Tiempo t</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {t.toFixed(2)} s / {tCollide.toFixed(1)} s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Posición A (1 kg)</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {xA.toFixed(3)} m (v={vA.toFixed(2)})
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Posición B (2 kg)</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            {xB.toFixed(3)} m (v={vB.toFixed(2)})
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Posición CM</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {xCm.toFixed(2)} m (vCM = 0)
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (t >= tCollide) setT(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : t >= tCollide ? 'Repetir' : 'Iniciar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(0);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-neutral-300">
          <span>Instante t:</span>
          <input
            type="range"
            min={0}
            max={tCollide}
            step={0.05}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-32 accent-amber-500"
          />
          <span className="font-mono font-bold">{t.toFixed(2)} s</span>
        </label>
      </div>
    </div>
  );
};
