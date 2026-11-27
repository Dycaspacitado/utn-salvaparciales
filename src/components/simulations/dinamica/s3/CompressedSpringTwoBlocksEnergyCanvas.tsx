import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawSurfaceWithHatching, drawVectorArrow } from '../VectorUtils';
import type { CompressedSpringTwoBlocksEnergySimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: CompressedSpringTwoBlocksEnergySimulationConfig;
}

export const CompressedSpringTwoBlocksEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 0.2;
  const m2 = config?.m2Kg ?? 0.5;
  const k = config?.kNm ?? 700;
  const dx0 = config?.compressionM ?? 0.1;

  const eelTotal = 0.5 * k * dx0 * dx0; // 3.5 J
  const e2Final = eelTotal / (1 + m2 / m1); // 1.0 J
  const e1Final = eelTotal - e2Final; // 2.5 J
  const v1Final = Math.sqrt((2 * e1Final) / m1); // 5 m/s
  const v2Final = Math.sqrt((2 * e2Final) / m2); // 2 m/s

  // Progress p in [0, 2]: [0, 0.5] uncoiling spring, [0.5, 2] separated coasting
  const [p, setP] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const springFrac = Math.min(1, p / 0.5); // 0 = compressed, 1 = natural length
  const e1Cur = p <= 0.5 ? e1Final * (1 - (1 - springFrac) ** 2) : e1Final;
  const e2Cur = p <= 0.5 ? e2Final * (1 - (1 - springFrac) ** 2) : e2Final;
  const v1Cur = Math.sqrt((2 * e1Cur) / m1);
  const v2Cur = Math.sqrt((2 * e2Cur) / m2);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setP((prev) => {
        const next = prev + dt * 0.7;
        if (next >= 2) {
          setIsPlaying(false);
          return 2;
        }
        return next;
      });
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
    ctx.fillText('Resorte Comprimido Entre Dos Bloques (Sin Rozamiento)', width / 2, 22);

    const floorY = height * 0.65;
    const padX = isCompact ? 24 : 52;
    drawSurfaceWithHatching(ctx, padX, floorY, width - padX, isDark, 'Plano Horizontal Liso');

    // CM stays fixed near center! (slightly weighted toward m2)
    const cmX = width * 0.56;
    const w1 = isCompact ? 34 : 42;
    const h1 = 28;
    const w2 = isCompact ? 46 : 58;
    const h2 = 38;

    // Spring rest length visually
    const restSpringPx = isCompact ? 54 : 76;
    const compSpringPx = isCompact ? 26 : 38;
    const curSpringPx = compSpringPx + springFrac * (restSpringPx - compSpringPx);

    // Since m1*dx1 = m2*dx2 => dx1/dx2 = 2.5
    const sepFromCm = p <= 0.5 ? curSpringPx : restSpringPx + (p - 0.5) * (isCompact ? 95 : 155);
    const dx1 = sepFromCm * (m2 / (m1 + m2));
    const dx2 = sepFromCm * (m1 / (m1 + m2));

    const b1RightX = cmX - dx1;
    const b1CenterX = b1RightX - w1 / 2;
    const b2LeftX = cmX + dx2;
    const b2CenterX = b2LeftX + w2 / 2;

    // Draw spring centered between initial edges (detached if p > 0.5)
    const springLeftX = cmX - (curSpringPx * m2) / (m1 + m2);
    const springRightX = cmX + (curSpringPx * m1) / (m1 + m2);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const coils = 8;
    const sY = floorY - 14;
    ctx.moveTo(springLeftX, sY);
    for (let i = 1; i < coils; i++) {
      const sx = springLeftX + (i / coils) * (springRightX - springLeftX);
      const sy = sY + (i % 2 === 0 ? -8 : 8);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(springRightX, sY);
    ctx.stroke();

    // Fixed CM line
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cmX, floorY - 70);
    ctx.lineTo(cmX, floorY + 24);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillText('CM fijo', cmX, floorY + 34);

    // Block 1 (200 g)
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(b1CenterX - w1 / 2, floorY - h1, w1, h1);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(b1CenterX - w1 / 2, floorY - h1, w1, h1);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('200 g', b1CenterX, floorY - h1 / 2 + 3);

    // Block 2 (500 g)
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(b2CenterX - w2 / 2, floorY - h2, w2, h2);
    ctx.strokeStyle = '#ffffff';
    ctx.strokeRect(b2CenterX - w2 / 2, floorY - h2, w2, h2);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('500 g', b2CenterX, floorY - h2 / 2 + 3);

    // Velocity vectors
    if (v1Cur > 0.1) {
      drawVectorArrow(
        ctx,
        b1CenterX,
        floorY - h1 - 12,
        b1CenterX - v1Cur * (isCompact ? 9 : 13),
        floorY - h1 - 12,
        '#34d399',
        `v₁ = ${v1Cur.toFixed(1)} m/s`,
        { labelPosition: 'above', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        b2CenterX,
        floorY - h2 - 12,
        b2CenterX + v2Cur * (isCompact ? 9 : 13),
        floorY - h2 - 12,
        '#34d399',
        `v₂ = ${v2Cur.toFixed(1)} m/s`,
        { labelPosition: 'above', labelOffset: 10 }
      );
    }
  }, [isDark, resizeTick, p, springFrac, m1, m2, v1Cur, v2Cur]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Energía E₁ (200 g)</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {e1Cur.toFixed(2)} J (Final: 2,5 J)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Energía E₂ (500 g)</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            {e2Cur.toFixed(2)} J (Final: 1,0 J)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Energía Elástica Inicial</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {eelTotal.toFixed(2)} J
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Relación p₁ = -p₂</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {(m1 * v1Cur).toFixed(2)} kg·m/s
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (p >= 2) setP(0);
              setIsPlaying((prev) => !prev);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : p >= 2 ? 'Repetir' : 'Liberar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setP(0);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Comprimido
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Avance:</span>
          <input
            type="range"
            min={0}
            max={2}
            step={0.02}
            value={p}
            onChange={(e) => {
              setIsPlaying(false);
              setP(parseFloat(e.target.value));
            }}
            className="w-28 accent-amber-500"
          />
          <span className="font-mono font-bold">{p < 0.5 ? 'Impulso' : 'Separados'}</span>
        </label>
      </div>
    </div>
  );
};
