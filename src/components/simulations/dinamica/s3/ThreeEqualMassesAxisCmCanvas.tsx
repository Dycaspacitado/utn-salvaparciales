import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid } from '../VectorUtils';
import type { ThreeEqualMassesAxisCmSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: ThreeEqualMassesAxisCmSimulationConfig;
}

export const ThreeEqualMassesAxisCmCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const initialPos = config?.positionsM ?? [1, 5, 6];
  const [x1, setX1] = useState<number>(initialPos[0]);
  const [x2, setX2] = useState<number>(initialPos[1]);
  const [x3, setX3] = useState<number>(initialPos[2]);
  const [massKg, setMassKg] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [phase, setPhase] = useState<number>(0);

  const xCm = (x1 + x2 + x3) / 3;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhase((p) => (p + dt * 2.2) % (Math.PI * 2));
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
    const padX = isCompact ? 34 : 76;
    const barY = height * 0.54;
    const maxAxis = 8;
    const mapX = (xm: number) => padX + (xm / maxAxis) * (width - 2 * padX);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Equilibrio de Masas Iguales sobre el Eje X', width / 2, 24);

    // Subtle test-tilt around fulcrum when playing
    const tilt = isPlaying ? Math.sin(phase) * 0.035 : 0;
    const cmPx = mapX(xCm);

    ctx.save();
    ctx.translate(cmPx, barY);
    ctx.rotate(tilt);
    ctx.translate(-cmPx, -barY);

    // Axis bar
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(mapX(0), barY);
    ctx.lineTo(mapX(maxAxis), barY);
    ctx.stroke();

    // Ticks
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'center';
    for (let m = 0; m <= maxAxis; m += 1) {
      const px = mapX(m);
      ctx.beginPath();
      ctx.moveTo(px, barY - 6);
      ctx.lineTo(px, barY + 6);
      ctx.stroke();
      ctx.fillText(`${m}`, px, barY + 22);
    }

    // Draw the 3 equal masses
    const r = Math.min(22, 11 + massKg * 1.4);
    const items = [
      { x: x1, label: 'm₁', color: '#38bdf8' },
      { x: x2, label: 'm₂', color: '#34d399' },
      { x: x3, label: 'm₃', color: '#a855f7' },
    ];
    items.forEach((it, idx) => {
      const px = mapX(it.x);
      const offsetY =
        (idx === 1 && Math.abs(x2 - x1) < 0.5) || (idx === 2 && Math.abs(x3 - x2) < 0.5)
          ? -r * 2.1
          : 0;
      const py = barY - r - 3 + offsetY;
      ctx.fillStyle = it.color;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.label, px, py);

      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`${it.x.toFixed(1)} m`, px, py - r - 7);
    });
    ctx.restore();

    // Fulcrum triangle at CM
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
    ctx.textAlign = 'center';
    ctx.fillText(`xCM = ${xCm.toFixed(2)} m`, cmPx, barY + 50);
  }, [isDark, resizeTick, x1, x2, x3, xCm, massKg, isPlaying, phase]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Centro de Masa xCM</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {xCm.toFixed(2)} m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Suma de Posiciones</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {(x1 + x2 + x3).toFixed(1)} m / 3
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Momento Neto ∑(xᵢ-xCM)</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            0,00 m (Equilibrio)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Masa Común m</span>
          <span className="font-mono font-bold text-slate-800 dark:text-neutral-100">
            {massKg} kg (se simplifica)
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
            {isPlaying ? 'Pausar' : 'Verificar Equilibrio'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setPhase(0);
              setX1(initialPos[0]);
              setX2(initialPos[1]);
              setX3(initialPos[2]);
              setMassKg(2);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-slate-700 dark:text-neutral-300">
            <span>x₁:</span>
            <input
              type="range"
              min={0}
              max={8}
              step={0.5}
              value={x1}
              onChange={(e) => setX1(parseFloat(e.target.value))}
              className="w-16 accent-sky-500"
            />
            <span className="font-mono">{x1}</span>
          </label>
          <label className="flex items-center gap-1.5 text-slate-700 dark:text-neutral-300">
            <span>x₂:</span>
            <input
              type="range"
              min={0}
              max={8}
              step={0.5}
              value={x2}
              onChange={(e) => setX2(parseFloat(e.target.value))}
              className="w-16 accent-emerald-500"
            />
            <span className="font-mono">{x2}</span>
          </label>
          <label className="flex items-center gap-1.5 text-slate-700 dark:text-neutral-300">
            <span>x₃:</span>
            <input
              type="range"
              min={0}
              max={8}
              step={0.5}
              value={x3}
              onChange={(e) => setX3(parseFloat(e.target.value))}
              className="w-16 accent-purple-500"
            />
            <span className="font-mono">{x3}</span>
          </label>
          <label className="flex items-center gap-1.5 text-slate-700 dark:text-neutral-300">
            <span>m:</span>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={massKg}
              onChange={(e) => setMassKg(parseFloat(e.target.value))}
              className="w-14 accent-amber-500"
            />
            <span className="font-mono">{massKg}kg</span>
          </label>
        </div>
      </div>
    </div>
  );
};
