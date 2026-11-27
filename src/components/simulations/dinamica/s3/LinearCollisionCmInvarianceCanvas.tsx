import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { LinearCollisionCmInvarianceSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: LinearCollisionCmInvarianceSimulationConfig;
}

const CASES = {
  a: { v1: 4, v2: 0, label: 'a) v₁=4, v₂=0' },
  b: { v1: 4, v2: -4, label: 'b) v₁=4, v₂=-4' },
  c: { v1: 4, v2: -2, label: 'c) v₁=4, v₂=-2' },
} as const;

export const LinearCollisionCmInvarianceCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 5;
  const m2 = config?.m2Kg ?? 10;
  const d0 = config?.initialDistanceM ?? 3;
  const M = m1 + m2; // 15 kg

  const [caseKey, setCaseKey] = useState<'a' | 'b' | 'c'>('a');
  const [regime, setRegime] = useState<'plastic' | 'elastic'>('plastic');
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const { v1, v2 } = CASES[caseKey];
  const tMax = 1.6;
  const tCol = d0 / (v1 - v2);
  const xCol = v1 * tCol;
  const vCm = (m1 * v1 + m2 * v2) / M;
  const pCm = M * vCm;
  const xCm = 2 + vCm * t;

  // Post-collision velocities
  const v1Plastic = vCm;
  const v2Plastic = vCm;
  const v1Elastic = ((m1 - m2) * v1 + 2 * m2 * v2) / M;
  const v2Elastic = ((m2 - m1) * v2 + 2 * m1 * v1) / M;

  const v1Cur = t < tCol ? v1 : regime === 'plastic' ? v1Plastic : v1Elastic;
  const v2Cur = t < tCol ? v2 : regime === 'plastic' ? v2Plastic : v2Elastic;

  const x1 = t <= tCol ? v1 * t : xCol + v1Cur * (t - tCol);
  const x2 = t <= tCol ? d0 + v2 * t : xCol + v2Cur * (t - tCol);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => {
        const next = prev + dt * 0.7;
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
    ctx.fillText(
      `Choque ${regime === 'plastic' ? 'Plástico (I)' : 'Elástico (II)'}: Invariancia del CM`,
      width / 2,
      22
    );

    const xMin = -5;
    const xMax = 6.5;
    const padX = isCompact ? 26 : 56;
    const trackY = height * 0.56;
    const mapX = (xm: number) => padX + ((xm - xMin) / (xMax - xMin)) * (width - 2 * padX);

    // Axis
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padX, trackY);
    ctx.lineTo(width - padX, trackY);
    ctx.stroke();

    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'center';
    for (let x = -4; x <= 6; x += 2) {
      const px = mapX(x);
      ctx.beginPath();
      ctx.moveTo(px, trackY - 5);
      ctx.lineTo(px, trackY + 5);
      ctx.stroke();
      ctx.fillText(`${x}m`, px, trackY + 20);
    }

    // Origin A and initial B markers
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText('A(0)', mapX(0), trackY + 36);
    ctx.fillText('B(3)', mapX(3), trackY + 36);

    const p1x = mapX(x1);
    const p2x = mapX(x2);
    const cmPx = mapX(xCm);

    // Draw blocks
    const merged = regime === 'plastic' && t >= tCol;
    if (merged) {
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(p1x - 24, trackY - 30, 48, 28);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p1x - 24, trackY - 30, 48, 28);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('m₁+m₂', p1x, trackY - 12);
    } else {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(p1x - 16, trackY - 26, 32, 24);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p1x - 16, trackY - 26, 32, 24);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('m₁', p1x, trackY - 10);

      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(p2x - 20, trackY - 32, 40, 30);
      ctx.strokeStyle = '#ffffff';
      ctx.strokeRect(p2x - 20, trackY - 32, 40, 30);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('m₂', p2x, trackY - 13);
    }

    // Velocity arrows
    if (Math.abs(v1Cur) > 0.05) {
      drawVectorArrow(ctx, p1x, trackY - 40, p1x + v1Cur * 9, trackY - 40, '#34d399', `${v1Cur.toFixed(1)}`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
    if (!merged && Math.abs(v2Cur) > 0.05) {
      drawVectorArrow(ctx, p2x, trackY - 56, p2x + v2Cur * 9, trackY - 56, '#fb7185', `${v2Cur.toFixed(1)}`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    // CM Diamond
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(cmPx, trackY - 8);
    ctx.lineTo(cmPx + 8, trackY);
    ctx.lineTo(cmPx, trackY + 8);
    ctx.lineTo(cmPx - 8, trackY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.fillText(`xCM = ${xCm.toFixed(2)} m`, cmPx, trackY + 54);
  }, [isDark, resizeTick, regime, t, tCol, x1, x2, xCm, v1Cur, v2Cur]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Posición xCM(t)</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {xCm.toFixed(2)} m (t={t.toFixed(2)}s)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Velocidad vCM</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {vCm.toFixed(2)} m/s (invariante)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Cantidad Mov. pCM</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {pCm.toFixed(0)} kg·m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Estado Choque (t={tCol.toFixed(2)}s)</span>
          <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
            {t < tCol ? 'Antes del choque' : 'Después del choque'}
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
            onClick={() => {
              if (t >= tMax) setT(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : t >= tMax ? 'Repetir' : 'Simular'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            t=0
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
            {(['a', 'b', 'c'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCaseKey(k);
                  setT(0);
                }}
                className={`px-2 py-1 rounded font-semibold ${
                  caseKey === k ? 'bg-amber-500 text-slate-950' : 'text-slate-600 dark:text-neutral-300'
                }`}
              >
                {CASES[k].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setRegime('plastic')}
              className={`px-2 py-1 rounded font-semibold ${
                regime === 'plastic'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-600 dark:text-neutral-300'
              }`}
            >
              I) Plástico
            </button>
            <button
              type="button"
              onClick={() => setRegime('elastic')}
              className={`px-2 py-1 rounded font-semibold ${
                regime === 'elastic'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-600 dark:text-neutral-300'
              }`}
            >
              II) Elástico
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
