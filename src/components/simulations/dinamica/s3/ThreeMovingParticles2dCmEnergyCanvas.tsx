import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { ThreeMovingParticles2dCmEnergySimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: ThreeMovingParticles2dCmEnergySimulationConfig;
}

export const ThreeMovingParticles2dCmEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const tMax = config?.tEvalS ?? 4;
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showVectors, setShowVectors] = useState<boolean>(true);

  // Exact parameters from Problem 125
  const m1 = 1;
  const m2 = 2;
  const m3 = 2;
  const M = m1 + m2 + m3; // 5 kg

  const v1 = { x: 0, y: 0.8 };
  const v2 = { x: 1, y: 0 };
  const v3 = { x: 0.5, y: 0.5 }; // (sqrt(2)/2) at 45 deg

  const r1 = { x: v1.x * t, y: 2 + v1.y * t };
  const r2 = { x: v2.x * t, y: v2.y * t };
  const r3 = { x: v3.x * t, y: -2 + v3.y * t };

  const vCm = {
    x: (m1 * v1.x + m2 * v2.x + m3 * v3.x) / M, // 0.6 m/s
    y: (m1 * v1.y + m2 * v2.y + m3 * v3.y) / M, // 0.36 m/s
  };
  const rCm = {
    x: vCm.x * t,
    y: -0.4 + vCm.y * t,
  };

  const ecTotal =
    0.5 * m1 * (v1.x ** 2 + v1.y ** 2) +
    0.5 * m2 * (v2.x ** 2 + v2.y ** 2) +
    0.5 * m3 * (v3.x ** 2 + v3.y ** 2); // 1.82 J
  const ecCm = 0.5 * M * (vCm.x ** 2 + vCm.y ** 2); // 1.224 J

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tMax]);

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
    ctx.fillText('Sistema de 3 Partículas en 2D: Trayectoria y Centro de Masa', width / 2, 22);

    // Coordinate mapping: x in [-1, 5], y in [-2.6, 5.8]
    const xMin = -0.8;
    const xMax = 4.8;
    const yMin = -2.6;
    const yMax = 5.6;
    const padX = isCompact ? 34 : 70;
    const padTop = 36;
    const padBot = 28;
    const scale = Math.min(
      (width - 2 * padX) / (xMax - xMin),
      (height - padTop - padBot) / (yMax - yMin)
    );
    const originX = (width - (xMax - xMin) * scale) / 2 - xMin * scale;
    const originY = padTop + yMax * scale;

    const toPx = (xm: number, ym: number) => ({
      x: originX + xm * scale,
      y: originY - ym * scale,
    });

    // Axes
    const axL = toPx(xMin, 0);
    const axR = toPx(xMax, 0);
    const axB = toPx(0, yMin);
    const axT = toPx(0, yMax);
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(axL.x, axL.y);
    ctx.lineTo(axR.x, axR.y);
    ctx.moveTo(axB.x, axB.y);
    ctx.lineTo(axT.x, axT.y);
    ctx.stroke();

    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'left';
    ctx.fillText('x [m]', axR.x - 32, axR.y - 6);
    ctx.fillText('y [m]', axT.x + 6, axT.y + 10);

    // Trajectories up to t
    const drawTrail = (x0: number, y0: number, vx: number, vy: number, color: string, dashed = false) => {
      const p0 = toPx(x0, y0);
      const pt = toPx(x0 + vx * t, y0 + vy * t);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 2 : 1.5;
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      ctx.restore();
    };

    drawTrail(0, 2, v1.x, v1.y, 'rgba(56, 189, 248, 0.55)');
    drawTrail(0, 0, v2.x, v2.y, 'rgba(52, 211, 153, 0.55)');
    drawTrail(0, -2, v3.x, v3.y, 'rgba(168, 85, 247, 0.55)');
    drawTrail(0, -0.4, vCm.x, vCm.y, '#fbbf24', true);

    const drawParticle = (
      pos: { x: number; y: number },
      vel: { x: number; y: number },
      label: string,
      color: string,
      radius: number
    ) => {
      const p = toPx(pos.x, pos.y);
      if (showVectors) {
        const vScale = 36;
        drawVectorArrow(ctx, p.x, p.y, p.x + vel.x * vScale, p.y - vel.y * vScale, color, '', {
          arrowHeadSize: 8,
          lineWidth: 2,
        });
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(label, p.x + radius + 5, p.y - 4);
    };

    drawParticle(r1, v1, 'm₁', '#38bdf8', 7);
    drawParticle(r2, v2, 'm₂', '#34d399', 9);
    drawParticle(r3, v3, 'm₃', '#a855f7', 9);

    // CM Diamond
    const pCm = toPx(rCm.x, rCm.y);
    if (showVectors) {
      drawVectorArrow(ctx, pCm.x, pCm.y, pCm.x + vCm.x * 42, pCm.y - vCm.y * 42, '#fbbf24', 'vCM', {
        labelPosition: 'below',
        labelOffset: 10,
      });
    }
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(pCm.x, pCm.y - 7);
    ctx.lineTo(pCm.x + 7, pCm.y);
    ctx.lineTo(pCm.x, pCm.y + 7);
    ctx.lineTo(pCm.x - 7, pCm.y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [isDark, resizeTick, t, r1, r2, r3, rCm, v1, v2, v3, vCm, showVectors]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">rCM(t={t.toFixed(1)} s)</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            ({rCm.x.toFixed(2)}; {rCm.y.toFixed(2)}) m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">vCM (Constante)</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            (0,60; 0,36) m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Ec del Sistema</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {ecTotal.toFixed(2)} J
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Ec del CM (Exacta)</span>
          <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
            {ecCm.toFixed(3)} J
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
              if (t >= tMax) setT(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : t >= tMax ? 'Repetir' : 'Simular (0→4 s)'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(0);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            t = 0 s
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
            <span>Tiempo t:</span>
            <input
              type="range"
              min={0}
              max={tMax}
              step={0.1}
              value={t}
              onChange={(e) => {
                setIsPlaying(false);
                setT(parseFloat(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
            <span className="font-mono font-bold">{t.toFixed(1)} s</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer text-slate-700 dark:text-neutral-300">
            <input
              type="checkbox"
              checked={showVectors}
              onChange={(e) => setShowVectors(e.target.checked)}
              className="accent-amber-500"
            />
            <span>Vectores v</span>
          </label>
        </div>
      </div>
    </div>
  );
};
