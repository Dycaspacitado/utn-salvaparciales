import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { OrbitalStringTubeAngularMomentumSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: OrbitalStringTubeAngularMomentumSimulationConfig;
}

export const OrbitalStringTubeAngularMomentumCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 0.2;
  const r1 = config?.r1M ?? 0.4;
  const v1 = config?.v1Ms ?? 2;
  const r2 = config?.r2M ?? 0.2;

  const L0 = m * v1 * r1; // 0.16 kg*m^2/s

  const [radiusM, setRadiusM] = useState<number>(r1);
  const [theta, setTheta] = useState<number>(0.4);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const v = (v1 * r1) / radiusM;
  const omega = v / radiusM;
  const forceN = (m * v * v) / radiusM;
  const workJ = 0.5 * m * (v * v - v1 * v1);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTheta((prev) => (prev + omega * dt * 0.45) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, omega]);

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
    ctx.fillText('Órbita Horizontal por Tubo Vertical (Conservación de L)', width / 2, 22);

    const cx = width * 0.5;
    const cy = height * 0.38;
    const maxRx = Math.min(width * 0.36, 175);
    const rx = (radiusM / r1) * maxRx;
    const ry = rx * 0.42; // 3D perspective ellipse

    // Horizontal plane surface hint
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(100, 116, 139, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, maxRx * 1.15, maxRx * 1.15 * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Active orbit ring
    ctx.strokeStyle = '#38bdf8';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Vertical tube below O
    const tubeTopY = cy;
    const tubeBotY = height - 48;
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.fillRect(cx - 7, tubeTopY, 14, tubeBotY - tubeTopY - 20);
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 7, tubeTopY, 14, tubeBotY - tubeTopY - 20);

    // Hole O
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 7, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('O', cx - 12, cy - 4);

    // Hanging string & downward force F
    const extraPull = (r1 - radiusM) * 80;
    const stringEndY = tubeBotY - 12 + extraPull;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, Math.min(height - 28, stringEndY));
    ctx.stroke();

    drawVectorArrow(
      ctx,
      cx,
      tubeBotY - 20,
      cx,
      Math.min(height - 10, tubeBotY + 28),
      '#f43f5e',
      `F = ${forceN.toFixed(1)} N`,
      { labelPosition: 'right', labelOffset: 10 }
    );

    // Mass m position on perspective ellipse
    const mx = cx + rx * Math.cos(theta);
    const my = cy + ry * Math.sin(theta);

    // String on table from O to m
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(mx, my);
    ctx.stroke();

    // Tangent velocity vector
    const tx = -rx * Math.sin(theta);
    const ty = ry * Math.cos(theta);
    const tMag = Math.hypot(tx, ty) || 1;
    const vLen = 28 + v * 10;
    drawVectorArrow(
      ctx,
      mx,
      my,
      mx + (tx / tMag) * vLen,
      my + (ty / tMag) * vLen,
      '#34d399',
      `v = ${v.toFixed(2)} m/s`,
      { labelPosition: 'above', labelOffset: 10 }
    );

    // Mass sphere
    ctx.fillStyle = '#a855f7';
    ctx.beginPath();
    ctx.arc(mx, my, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('m (200 g)', mx, my - 14);
  }, [isDark, resizeTick, radiusM, r1, theta, v, forceN]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Radio / Velocidad</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            r={(radiusM * 100).toFixed(0)} cm → v={v.toFixed(2)} m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Fuerza Centrípeta F</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            {forceN.toFixed(1)} N
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Trabajo Realizado LF</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {workJ.toFixed(2)} J
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Momento Angular L</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {L0.toFixed(2)} kg·m²/s (cte)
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
            {isPlaying ? 'Pausar' : 'Orbitar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setRadiusM(r1);
              setTheta(0.4);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            r₁ = 40 cm
          </button>
          <button
            type="button"
            onClick={() => setRadiusM(r2)}
            className="px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            r₂ = 20 cm
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Radio r:</span>
          <input
            type="range"
            min={0.15}
            max={0.4}
            step={0.01}
            value={radiusM}
            onChange={(e) => setRadiusM(parseFloat(e.target.value))}
            className="w-28 accent-amber-500"
          />
          <span className="font-mono font-bold">{(radiusM * 100).toFixed(0)} cm</span>
        </label>
      </div>
    </div>
  );
};
