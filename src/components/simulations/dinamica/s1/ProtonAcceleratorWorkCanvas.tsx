import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ProtonAcceleratorWorkSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: ProtonAcceleratorWorkSimulationConfig;
}

export const ProtonAcceleratorWorkCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mProton = config?.protonMassKg ?? 1.7e-27;
  const defaultV = (config?.finalSpeedMs ?? 2e7) / 1e7; // en unidades de 10^7 m/s

  const [targetVScale, setTargetVScale] = useState<number>(defaultV);
  const [progress, setProgress] = useState<number>(0); // 0..1 del tubo acelerador
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Aceleración uniforme en el tubo => v(x) = vFinal * sqrt(progress)
  const vFinalMs = targetVScale * 1e7;
  const curVMs = vFinalMs * Math.sqrt(progress);
  const curEcJ = 0.5 * mProton * curVMs * curVMs;
  const totalWorkJ = 0.5 * mProton * vFinalMs * vFinalMs;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.55;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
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

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w <= 0 || h <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, w, h, 32, isDark);
    const isNarrow = w < 620;

    // Tubo acelerador lineal
    const tubeX = isNarrow ? 26 : 56;
    const tubeW = w - tubeX * 2;
    const tubeH = isNarrow ? 82 : 96;
    const tubeY = h * 0.36;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(226, 232, 240, 0.75)';
    ctx.strokeStyle = isDark ? '#475569' : '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tubeX, tubeY, tubeW, tubeH, 10);
    ctx.fill();
    ctx.stroke();

    // Etapas RF / placas aceleradoras
    const stages = 5;
    for (let i = 1; i < stages; i++) {
      const sx = tubeX + (tubeW * i) / stages;
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(2, 132, 199, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx, tubeY + 4);
      ctx.lineTo(sx, tubeY + tubeH * 0.32);
      ctx.moveTo(sx, tubeY + tubeH * 0.68);
      ctx.lineTo(sx, tubeY + tubeH - 4);
      ctx.stroke();
    }

    // Estela energética del protón
    const pStart = tubeX + 24;
    const pEnd = tubeX + tubeW - 24;
    const px = pStart + progress * (pEnd - pStart);
    const py = tubeY + tubeH / 2;

    const grad = ctx.createLinearGradient(pStart, py, px, py);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.05)');
    grad.addColorStop(1, 'rgba(244, 63, 94, 0.65)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(pStart, py);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Protón (+)
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(px, py, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('p+', px, py);

    // Etiquetas tubo
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('v₀ = 0 m/s', tubeX, tubeY - 10);
    ctx.textAlign = 'right';
    ctx.fillText(`vf = ${targetVScale.toFixed(1)}·10⁷ m/s`, tubeX + tubeW, tubeY - 10);
    ctx.restore();

    drawVectorArrow(ctx, px + 14, py, px + 14 + (isNarrow ? 34 : 52), py, '#fbbf24', 'Fe', {
      labelPosition: 'above',
      labelOffset: 10,
    });

    // Barra de energía cinética adquirida L = ΔEc
    const barX = tubeX;
    const barY = tubeY + tubeH + 34;
    const barW = tubeW;
    const barH = 22;
    ctx.save();
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 6);
    ctx.fill();

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.roundRect(barX, barY, Math.max(4, barW * progress), barH, 6);
    ctx.fill();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      `L(Fe) = ΔEc = ${(curEcJ * 1e13).toFixed(2)}·10⁻¹³ J  (Meta: ${(totalWorkJ * 1e13).toFixed(2)}·10⁻¹³ J)`,
      w / 2,
      barY + barH + 18
    );
    ctx.restore();
  }, [isDark, resizeTick, progress, targetVScale, curEcJ, totalWorkJ]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Masa del Protón</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">1,7·10⁻²⁷ kg</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Actual</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(curVMs / 1e7).toFixed(2)}·10⁷ m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo Eléctrico L</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(curEcJ * 1e13).toFixed(2)}·10⁻¹³ J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo Final (Meta)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{(totalWorkJ * 1e13).toFixed(2)}·10⁻¹³ J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Acelerar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            Salida (Meta)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
              setTargetVScale(defaultV);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>vf={targetVScale.toFixed(1)}·10⁷ m/s</span>
          <input
            type="range"
            min={1.0}
            max={3.0}
            step={0.2}
            value={targetVScale}
            onChange={(e) => setTargetVScale(Number(e.target.value))}
            className="w-24 accent-rose-500"
          />
        </label>
      </div>
    </div>
  );
};
