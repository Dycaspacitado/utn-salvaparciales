import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawSurfaceWithHatching, drawVectorArrow } from '../VectorUtils';
import type { StretchedSpringTwoBlocksOscillationSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: StretchedSpringTwoBlocksOscillationSimulationConfig;
}

export const StretchedSpringTwoBlocksOscillationCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 0.1;
  const m2 = config?.m2Kg ?? 0.4;
  const k = config?.kNm ?? 100;
  const l0 = config?.naturalLengthM ?? 0.2;
  const lInit = config?.initialLengthM ?? 0.4;
  const lEval = config?.evalLengthM ?? 0.3;

  const amp = lInit - l0; // 0.20 m
  const mu = (m1 * m2) / (m1 + m2); // 0.08 kg
  const omega = Math.sqrt(k / mu); // sqrt(1250) = 35.355 rad/s

  // Phase theta = omega * t; cos(theta) = 1 at l=40cm, cos(pi/3) = 0.5 at l=30cm
  const [theta, setTheta] = useState<number>(Math.PI / 3); // Start at target l = 30 cm
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const dx = amp * Math.cos(theta);
  const lengthM = l0 + dx;
  const forceN = k * Math.abs(dx);
  const a1 = (k * dx) / m1; // positive right when stretched
  const a2 = -(k * dx) / m2; // negative left when stretched

  // Speeds from energy/momentum: v_rel = omega * amp * |sin(theta)|
  const vRel = omega * amp * Math.abs(Math.sin(theta));
  const v1 = vRel * (m2 / (m1 + m2));
  const v2 = vRel * (m1 / (m1 + m2));

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Slow-motion factor so harmonic motion is clearly observable
      setTheta((prev) => (prev + dt * 2.2) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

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
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Oscilación de Dos Masas Unidas a un Resorte (l₀ = 20 cm)', width / 2, 22);

    const floorY = height * 0.66;
    const padX = isCompact ? 24 : 52;
    drawSurfaceWithHatching(ctx, padX, floorY, width - padX, isDark, 'Superficie Sin Rozamiento');

    // CM is fixed at x_CM; x1 - x_CM = -0.8 * L, x2 - x_CM = +0.2 * L
    const cmX = width * 0.62;
    const pxPerM = isCompact ? 420 : 680;
    const x1Edge = cmX - (m2 / (m1 + m2)) * lengthM * pxPerM;
    const x2Edge = cmX + (m1 / (m1 + m2)) * lengthM * pxPerM;

    const w1 = isCompact ? 32 : 40;
    const h1 = 26;
    const w2 = isCompact ? 46 : 58;
    const h2 = 38;
    const b1Cx = x1Edge - w1 / 2;
    const b2Cx = x2Edge + w2 / 2;

    // Spring connecting x1Edge and x2Edge
    ctx.strokeStyle = Math.abs(lengthM - lEval) < 0.008 ? '#34d399' : '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const coils = 10;
    const sY = floorY - 14;
    ctx.moveTo(x1Edge, sY);
    for (let i = 1; i < coils; i++) {
      const sx = x1Edge + (i / coils) * (x2Edge - x1Edge);
      const sy = sY + (i % 2 === 0 ? -7 : 7);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(x2Edge, sY);
    ctx.stroke();

    // Length dimension above spring
    const dimY = floorY - 54;
    ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x1Edge, dimY);
    ctx.lineTo(x2Edge, dimY);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`L = ${(lengthM * 100).toFixed(1)} cm`, (x1Edge + x2Edge) / 2, dimY - 7);

    // Fixed CM marker
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cmX, floorY - 78);
    ctx.lineTo(cmX, floorY + 24);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillText('CM fijo', cmX, floorY + 34);

    // Block 1 (100 g)
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(b1Cx - w1 / 2, floorY - h1, w1, h1);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(b1Cx - w1 / 2, floorY - h1, w1, h1);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('100 g', b1Cx, floorY - h1 / 2 + 3);

    // Block 2 (400 g)
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(b2Cx - w2 / 2, floorY - h2, w2, h2);
    ctx.strokeStyle = '#ffffff';
    ctx.strokeRect(b2Cx - w2 / 2, floorY - h2, w2, h2);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('400 g', b2Cx, floorY - h2 / 2 + 3);

    // Acceleration arrows
    if (Math.abs(a1) > 1) {
      drawVectorArrow(
        ctx,
        b1Cx,
        floorY - h1 - 14,
        b1Cx + Math.sign(a1) * (isCompact ? 34 : 52),
        floorY - h1 - 14,
        '#f87171',
        `a₁=${Math.abs(a1).toFixed(0)}`,
        { labelPosition: 'above', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        b2Cx,
        floorY - h2 - 14,
        b2Cx + Math.sign(a2) * (isCompact ? 22 : 34),
        floorY - h2 - 14,
        '#f87171',
        `a₂=${Math.abs(a2).toFixed(0)}`,
        { labelPosition: 'above', labelOffset: 10 }
      );
    }
  }, [isDark, resizeTick, lengthM, lEval, m1, m2, a1, a2]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Longitud Resorte L</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {(lengthM * 100).toFixed(1)} cm (F={forceN.toFixed(1)} N)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Velocidades |v₁| ; |v₂|</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {v1.toFixed(2)} ; {v2.toFixed(3)} m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Aceleraciones |a₁| ; |a₂|</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            {Math.abs(a1).toFixed(0)} ; {Math.abs(a2).toFixed(0)} m/s²
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Frecuencia Angular ω</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {omega.toFixed(2)} rad/s
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTheta(Math.PI / 3);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25"
          >
            L = 30 cm
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTheta(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            L = 40 cm
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Fase ωt:</span>
          <input
            type="range"
            min={0}
            max={Math.PI * 2}
            step={0.05}
            value={theta}
            onChange={(e) => {
              setIsPlaying(false);
              setTheta(parseFloat(e.target.value));
            }}
            className="w-28 accent-amber-500"
          />
          <span className="font-mono">{Math.round((theta * 180) / Math.PI)}°</span>
        </label>
      </div>
    </div>
  );
};
