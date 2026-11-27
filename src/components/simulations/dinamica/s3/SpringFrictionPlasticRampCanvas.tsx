import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { SpringFrictionPlasticRampSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: SpringFrictionPlasticRampSimulationConfig;
}

export const SpringFrictionPlasticRampCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 4;
  const m2 = config?.m2Kg ?? 1;
  const k = config?.kNm ?? 600;
  const dx = config?.compressionM ?? 0.5;
  const fr = config?.frictionN ?? 25;
  const dRough = config?.roughDistM ?? 0.75;
  const v2 = config?.v2Ms ?? 5;
  const hTarget = config?.targetHeightM ?? 0.4;

  const eel = 0.5 * k * dx * dx; // 75 J
  const lfr = -fr * dRough; // -18.75 J
  const v1Pre = Math.sqrt((2 * (eel + lfr)) / m1); // sqrt(28.125) = 5.3033 m/s
  const vPostCol = (m1 * v1Pre - m2 * v2) / (m1 + m2); // 3.2426 m/s
  const vFinal = Math.sqrt(Math.max(0, vPostCol * vPostCol - 2 * 10 * hTarget)); // 1.5858 m/s

  // Progress p in [0, 3]: [0,1] rough track, [1,2] collision instant/approach, [2,3] smooth ramp to h=0.4 m
  const [p, setP] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const currentStage = p < 1 ? '1. Resorte + Roce' : p < 2 ? '2. Choque Plástico' : '3. Rampa Lisa (h = 40 cm)';
  const currentV =
    p < 1
      ? v1Pre * Math.sqrt(Math.max(0.05, p))
      : p < 2
      ? vPostCol
      : Math.sqrt(Math.max(0, vPostCol * vPostCol - 2 * 10 * hTarget * (p - 2)));

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setP((prev) => {
        const next = prev + dt * 0.75;
        if (next >= 3) {
          setIsPlaying(false);
          return 3;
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
    ctx.fillText('Resorte, Tramo con Roce, Choque Plástico y Rampa', width / 2, 22);

    const floorY = height * 0.76;
    const wallX = isCompact ? 26 : 56;
    const colX = width * 0.56;
    const rampBaseX = width * 0.64;
    const rampTopX = width - (isCompact ? 34 : 68);
    const rampTopY = height * 0.36;

    // Ground & Ramp profile
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wallX, floorY - 56);
    ctx.lineTo(wallX, floorY);
    ctx.lineTo(rampBaseX, floorY);
    ctx.lineTo(rampTopX, rampTopY);
    ctx.stroke();

    // Rough patch highlight between wallX+50 and colX
    const roughStart = wallX + (isCompact ? 42 : 70);
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(roughStart, floorY + 2);
    ctx.lineTo(colX, floorY + 2);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fda4af' : '#be123c';
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Roce 25 N (0,75 m)', (roughStart + colX) / 2, floorY + 18);

    // Height callout at ramp top
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(rampTopX, floorY);
    ctx.lineTo(rampTopX, rampTopY);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = isDark ? '#7dd3fc' : '#0369a1';
    ctx.fillText('h=40 cm', rampTopX - 24, (floorY + rampTopY) / 2);

    // Spring coils
    const springStretch = p < 0.35 ? (1 - p / 0.35) * 0.45 : 0;
    const springEndX = roughStart + 16 - springStretch * 28;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const coils = 8;
    const len = springEndX - wallX;
    ctx.moveTo(wallX, floorY - 16);
    for (let i = 1; i < coils; i++) {
      const sx = wallX + (i / coils) * len;
      const sy = floorY - 16 + (i % 2 === 0 ? -8 : 8);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(springEndX, floorY - 16);
    ctx.stroke();

    // Positions
    if (p < 1) {
      const x1 = springEndX + 18 + p * (colX - springEndX - 36);
      const x2 = colX + 58 - p * 40;

      // m1
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x1 - 18, floorY - 32, 36, 30);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x1 - 18, floorY - 32, 36, 30);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('4 kg', x1, floorY - 14);

      // m2 moving left
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(x2 - 12, floorY - 22, 24, 20);
      ctx.strokeStyle = '#ffffff';
      ctx.strokeRect(x2 - 12, floorY - 22, 24, 20);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('1kg', x2, floorY - 9);
      drawVectorArrow(ctx, x2, floorY - 32, x2 - 34, floorY - 32, '#f43f5e', '5 m/s', {
        labelPosition: 'above',
        labelOffset: 8,
      });
    } else {
      // Combined 5 kg body
      let cx = colX;
      let cy = floorY;
      let angle = 0;
      if (p < 2) {
        cx = colX + (p - 1) * (rampBaseX - colX);
      } else {
        const u = p - 2;
        cx = rampBaseX + u * (rampTopX - rampBaseX);
        cy = floorY + u * (rampTopY - floorY);
        angle = Math.atan2(rampTopY - floorY, rampTopX - rampBaseX);
      }
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(-20, -30, 40, 28);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-20, -30, 40, 28);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('5 kg', 0, -13);
      ctx.restore();

      drawVectorArrow(
        ctx,
        cx,
        cy - 38,
        cx + Math.cos(angle) * 34,
        cy - 38 + Math.sin(angle) * 34,
        '#34d399',
        `v=${currentV.toFixed(2)}`,
        { labelPosition: 'above', labelOffset: 8 }
      );
    }
  }, [isDark, resizeTick, p, currentV]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Etapa Actual</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {currentStage}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">v₁ Pre-Choque</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {v1Pre.toFixed(3)} m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">v Post-Choque</span>
          <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
            {vPostCol.toFixed(3)} m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">v Final (h = 40 cm)</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {vFinal.toFixed(2)} m/s (guía: 1,58)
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
              if (p >= 3) setP(0);
              setIsPlaying((prev) => !prev);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : p >= 3 ? 'Repetir' : 'Simular'}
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
            Inicio
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Secuencia:</span>
          <input
            type="range"
            min={0}
            max={3}
            step={0.03}
            value={p}
            onChange={(e) => {
              setIsPlaying(false);
              setP(parseFloat(e.target.value));
            }}
            className="w-32 accent-amber-500"
          />
          <span className="font-mono font-bold">{Math.round((p / 3) * 100)}%</span>
        </label>
      </div>
    </div>
  );
};
