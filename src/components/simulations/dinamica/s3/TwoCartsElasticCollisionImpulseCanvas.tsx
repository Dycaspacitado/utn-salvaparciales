import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawSurfaceWithHatching, drawVectorArrow } from '../VectorUtils';
import type { TwoCartsElasticCollisionImpulseSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: TwoCartsElasticCollisionImpulseSimulationConfig;
}

export const TwoCartsElasticCollisionImpulseCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mA = config?.mAKg ?? 100;
  const vIA = config?.vIAMs ?? 10;
  const mB = config?.mBKg ?? 150;
  const vIB = config?.vIBMs ?? 0;

  const vFA = ((mA - mB) * vIA + 2 * mB * vIB) / (mA + mB); // -2 m/s
  const vFB = ((mB - mA) * vIB + 2 * mA * vIA) / (mA + mB); // +8 m/s
  const impA = mA * (vFA - vIA); // -1200 N*s
  const impB = mB * (vFB - vIB); // +1200 N*s

  // Progress p in [0, 2]: p < 1 approach, p = 1 impact, p > 1 post-collision
  const [p, setP] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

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
    ctx.fillText('Choque Elástico Entre Dos Carritos e Impulso Mutuo', width / 2, 22);

    const trackY = height * 0.64;
    const padX = isCompact ? 26 : 56;
    drawSurfaceWithHatching(ctx, padX, trackY, width - padX, isDark, 'Vía Rectilínea');

    const centerColX = width * 0.52;
    const wA = isCompact ? 48 : 64;
    const wB = isCompact ? 56 : 74;
    const hCart = 34;

    let xA = centerColX - wA / 2;
    let xB = centerColX + wB / 2;
    const travel = width * 0.30;

    if (p <= 1) {
      xA = centerColX - wA / 2 - (1 - p) * travel;
      xB = centerColX + wB / 2;
    } else {
      const q = p - 1;
      xA = centerColX - wA / 2 - q * travel * 0.25; // rebounds left at -2 m/s
      xB = centerColX + wB / 2 + q * travel * 0.95; // moves right at +8 m/s
    }

    const drawCart = (cx: number, w: number, color: string, label: string, massText: string) => {
      const top = trackY - hCart - 10;
      ctx.fillStyle = color;
      ctx.fillRect(cx - w / 2, top, w, hCart);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - w / 2, top, w, hCart);

      // Wheels
      ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
      for (const wx of [cx - w * 0.28, cx + w * 0.28]) {
        ctx.beginPath();
        ctx.arc(wx, trackY - 5, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, top + 14);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(massText, cx, top + 27);
    };

    drawCart(xA, wA, '#38bdf8', 'Carrito A', `${mA} kg`);
    drawCart(xB, wB, '#f43f5e', 'Carrito B', `${mB} kg`);

    // Vectors
    const vCurA = p < 1 ? vIA : vFA;
    const vCurB = p < 1 ? vIB : vFB;

    drawVectorArrow(
      ctx,
      xA,
      trackY - hCart - 22,
      xA + vCurA * (isCompact ? 4.5 : 6.5),
      trackY - hCart - 22,
      '#34d399',
      `vA = ${vCurA} m/s`,
      { labelPosition: 'above', labelOffset: 10 }
    );

    if (Math.abs(vCurB) > 0.1) {
      drawVectorArrow(
        ctx,
        xB,
        trackY - hCart - 22,
        xB + vCurB * (isCompact ? 4.5 : 6.5),
        trackY - hCart - 22,
        '#34d399',
        `vB = ${vCurB} m/s`,
        { labelPosition: 'above', labelOffset: 10 }
      );
    } else {
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('vB = 0 m/s', xB, trackY - hCart - 22);
    }

    // Impact flash & impulse pair near p = 1
    if (p >= 0.85 && p <= 1.25) {
      drawVectorArrow(
        ctx,
        centerColX - 4,
        trackY - hCart / 2 - 10,
        centerColX - 58,
        trackY - hCart / 2 - 10,
        '#fbbf24',
        'IA = -1200 N·s',
        { labelPosition: 'below', labelOffset: 16 }
      );
      drawVectorArrow(
        ctx,
        centerColX + 4,
        trackY - hCart / 2 - 10,
        centerColX + 58,
        trackY - hCart / 2 - 10,
        '#fbbf24',
        'IB = +1200 N·s',
        { labelPosition: 'below', labelOffset: 16 }
      );
    }
  }, [isDark, resizeTick, p, mA, mB, vIA, vIB, vFA, vFB]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Velocidad Final v&apos;A</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {vFA.toFixed(1)} m/s (rebota ←)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Velocidad Final v&apos;B</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            +{vFB.toFixed(1)} m/s (avanza →)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Impulso sobre A</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {impA.toFixed(0)} N·s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Impulso sobre B</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            +{impB.toFixed(0)} N·s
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
            {isPlaying ? 'Pausar' : p >= 2 ? 'Repetir' : 'Chocar'}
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
            Antes
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setP(1.05);
            }}
            className="px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700"
          >
            Ver Impulso
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Fase:</span>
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
          <span className="font-mono font-bold">{p < 1 ? 'Pre' : p <= 1.2 ? 'Choque' : 'Post'}</span>
        </label>
      </div>
    </div>
  );
};
