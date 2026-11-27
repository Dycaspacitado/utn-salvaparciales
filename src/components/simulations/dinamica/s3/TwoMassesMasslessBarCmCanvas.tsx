import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid } from '../VectorUtils';
import type { TwoMassesMasslessBarCmSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: TwoMassesMasslessBarCmSimulationConfig;
}

export const TwoMassesMasslessBarCmCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 12;
  const m2 = config?.m2Kg ?? 8;
  const barLen = config?.barLengthM ?? 8;
  const initPos2 = config?.initialPos2M ?? 3;
  const targetCm = config?.targetCmM ?? 3;
  const targetPos2 = (targetCm * (m1 + m2)) / m2; // 7.5 m

  const [pos2, setPos2] = useState<number>(initPos2);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const xCm = (m2 * pos2) / (m1 + m2);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPos2((prev) => {
        const diff = targetPos2 - prev;
        if (Math.abs(diff) < 0.04) {
          setIsPlaying(false);
          return targetPos2;
        }
        return prev + Math.sign(diff) * dt * 2.2;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, targetPos2]);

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
    ctx.fillText('Barra Rígida Sin Masa AB con Dos Masas', width / 2, 24);

    const padX = isCompact ? 34 : 84;
    const barY = height * 0.56;
    const mapX = (xm: number) => padX + (xm / barLen) * (width - 2 * padX);

    // Rigid bar AB
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mapX(0), barY);
    ctx.lineTo(mapX(barLen), barY);
    ctx.stroke();

    // Ticks
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'center';
    for (let x = 0; x <= barLen; x += 1) {
      const px = mapX(x);
      ctx.beginPath();
      ctx.moveTo(px, barY - 6);
      ctx.lineTo(px, barY + 6);
      ctx.stroke();
      ctx.fillText(`${x} m`, px, barY + 22);
    }

    // Labels A and B
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('A', mapX(0) - 16, barY + 4);
    ctx.fillText('B', mapX(barLen) + 16, barY + 4);

    // Block m1 at A
    const m1X = mapX(0);
    const w1 = 36;
    const h1 = 34;
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(m1X - w1 / 2, barY - h1 - 3, w1, h1);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(m1X - w1 / 2, barY - h1 - 3, w1, h1);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('m₁', m1X, barY - h1 / 2);
    ctx.fillStyle = isDark ? '#7dd3fc' : '#0369a1';
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillText(`${m1} kg`, m1X, barY - h1 - 10);

    // Block m2 at pos2
    const m2X = mapX(pos2);
    const w2 = 30;
    const h2 = 28;
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(m2X - w2 / 2, barY - h2 - 3, w2, h2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(m2X - w2 / 2, barY - h2 - 3, w2, h2);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('m₂', m2X, barY - h2 / 2 + 2);
    ctx.fillStyle = isDark ? '#fda4af' : '#be123c';
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillText(`${m2} kg (x=${pos2.toFixed(1)}m)`, m2X, barY - h2 - 10);

    // Fulcrum at xCm
    const cmPx = mapX(xCm);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(cmPx, barY + 4);
    ctx.lineTo(cmPx - 12, barY + 30);
    ctx.lineTo(cmPx + 12, barY + 30);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = isDark ? '#fef08a' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.fillText(`CM = ${xCm.toFixed(2)} m`, cmPx, barY + 50);
  }, [isDark, resizeTick, barLen, m1, m2, pos2, xCm]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Posición de m₂ (AC)</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            {pos2.toFixed(2)} m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Centro de Masa xCM</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {xCm.toFixed(2)} m de A
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Caso a) AC = 3 m</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            xCM = 1,20 m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Caso b) xCM = 3 m</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            AC&apos; = 7,50 m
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
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Deslizar a Caso b)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setPos2(initPos2);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Caso a) (3 m)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setPos2(targetPos2);
            }}
            className="px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            Caso b) (7,5 m)
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Posición m₂:</span>
          <input
            type="range"
            min={0.5}
            max={barLen}
            step={0.1}
            value={pos2}
            onChange={(e) => {
              setIsPlaying(false);
              setPos2(parseFloat(e.target.value));
            }}
            className="w-28 accent-amber-500"
          />
          <span className="font-mono font-bold">{pos2.toFixed(1)} m</span>
        </label>
      </div>
    </div>
  );
};
