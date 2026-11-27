import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaGravityLengthCalibrationSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawTelemetryCard,
} from './moaHelpers';

interface Props {
  config?: MoaGravityLengthCalibrationSimulationConfig;
}

export const MoaGravityLengthCalibrationCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const g1 = config?.g1 ?? 9.80;
  const defG2 = config?.g2 ?? 9.81;
  const periodS = config?.periodS ?? 2.0;

  const [g2, setG2] = useState(defG2);
  const [calibrated, setCalibrated] = useState(true);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setG2(defG2);
    setCalibrated(true);
    setT(0);
    setIsPlaying(false);
  }, [defG2]);

  const l1M = g1 * Math.pow(periodS / (2 * Math.PI), 2);
  const l2M = g2 * Math.pow(periodS / (2 * Math.PI), 2);
  const relDeltaPct = ((g2 - g1) / g1) * 100; // +0.102%
  const deltaMm = (l2M - l1M) * 1000;

  const w1 = (2 * Math.PI) / periodS;
  const w2 = calibrated ? w1 : Math.sqrt(g2 / l1M);
  const thMax = 6;
  const th1Rad = ((thMax * Math.PI) / 180) * Math.cos(w1 * t);
  const th2Rad = ((thMax * Math.PI) / 180) * Math.cos(w2 * t);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt) % (2 * periodS));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, periodS]);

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
    const isCompact = w < 620;

    const sceneW = isCompact ? w : w * 0.50;
    const sceneH = isCompact ? h * 0.50 : h;
    const pivX = sceneW * 0.44;
    const pivY = isCompact ? 54 : 50;
    const baseRopePx = isCompact ? Math.min(112, sceneH * 0.44) : Math.min(220, h * 0.52);
    const visDeltaPx = calibrated ? (relDeltaPct / 0.5) * 14 : 0;
    const ropePx = baseRopePx + visDeltaPx;
    const visAng = th2Rad * 2.8;
    const bx = pivX + ropePx * Math.sin(visAng);
    const by = pivY + ropePx * Math.cos(visAng);

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `g₁=${g1.toFixed(2)} → g₂=${g2.toFixed(2)} | ΔL/L=${relDeltaPct >= 0 ? '+' : ''}${relDeltaPct.toFixed(3)}%`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, pivX - 44, pivY, pivX + 44, pivY, isDark, 'top');

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(100, 116, 139, 0.4)';
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(pivX, pivY + baseRopePx + 24);
    ctx.stroke();

    // Nivel L1 original
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(pivX - 30, pivY + baseRopePx);
    ctx.lineTo(pivX + 30, pivY + baseRopePx);
    ctx.stroke();
    ctx.setLineDash([]);

    // Varilla y lenteja del reloj
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(bx, by);
    ctx.stroke();

    ctx.fillStyle = calibrated ? '#10b981' : '#f43f5e';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const labelBaseY = pivY + Math.max(baseRopePx, ropePx) + 28;
    ctx.fillText(`L₁ = ${(l1M * 100).toFixed(2)} cm`, pivX, labelBaseY);
    if (calibrated) {
      ctx.fillStyle = '#10b981';
      ctx.fillText(`ΔL = ${deltaMm >= 0 ? '+' : ''}${deltaMm.toFixed(3)} mm`, pivX, labelBaseY + 15);
    }
    ctx.restore();

    if (!isCompact) {
      drawTelemetryCard(
        ctx,
        sceneW + 6,
        18,
        w - sceneW - 20,
        168,
        'Calibración T = 2π√(L/g) = cte',
        [
          { label: 'Gravedad inicial → final', value: `${g1.toFixed(2)} → ${g2.toFixed(2)} m/s²`, color: '#38bdf8' },
          { label: 'Variación porcentual ΔL/L', value: `${relDeltaPct >= 0 ? '+' : ''}${relDeltaPct.toFixed(3)} %`, color: '#10b981' },
          { label: 'Ajuste de longitud ΔL', value: `${deltaMm >= 0 ? '+' : ''}${deltaMm.toFixed(3)} mm`, color: '#f59e0b' },
        ],
        isDark
      );
      drawKinematicsGraphsPanel(
        ctx,
        sceneW + 6,
        198,
        w - sceneW - 20,
        h - 216,
        t,
        2 * periodS,
        [
          {
            fn: (tau) => thMax * Math.cos(w1 * tau),
            maxAbs: thMax,
            color: '#38bdf8',
            label: 'Reloj patrón (g₁)',
            valueText: `T₁=${periodS.toFixed(3)} s`,
          },
          {
            fn: (tau) => thMax * Math.cos(w2 * tau),
            maxAbs: thMax,
            color: calibrated ? '#10b981' : '#f43f5e',
            label: calibrated ? 'Calibrado (T₂=T₁)' : 'Sin ajustar (adelanta)',
            valueText: `T₂=${((2 * Math.PI) / w2).toFixed(4)} s`,
          },
        ],
        isDark
      );
    } else {
      drawKinematicsGraphsPanel(
        ctx,
        12,
        sceneH + 10,
        w - 24,
        h - sceneH - 22,
        t,
        2 * periodS,
        [
          {
            fn: (tau) => thMax * Math.cos(w1 * tau),
            maxAbs: thMax,
            color: '#38bdf8',
            label: 'Patrón g₁',
            valueText: `T₁=${periodS.toFixed(2)}s`,
          },
          {
            fn: (tau) => thMax * Math.cos(w2 * tau),
            maxAbs: thMax,
            color: calibrated ? '#10b981' : '#f43f5e',
            label: calibrated ? 'Calibrado' : 'Sin calibrar',
            valueText: `ΔL/L=${relDeltaPct.toFixed(3)}%`,
          },
        ],
        isDark
      );
    }
  }, [isDark, resizeTick, g1, g2, periodS, calibrated, l1M, relDeltaPct, deltaMm, w1, w2, th2Rad, t]);

  return (
    <div
      data-sim-container="true"
      className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3"
    >
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs"
      >
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Variación porcentual ΔL/L</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{relDeltaPct >= 0 ? '+' : ''}{relDeltaPct.toFixed(3)} %</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Longitud L₁ → L₂</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(l1M * 100).toFixed(2)} → {(l2M * 100).toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ajuste ΔL</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{deltaMm >= 0 ? '+' : ''}{deltaMm.toFixed(3)} mm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Estado del reloj</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{calibrated ? 'Sincronizado' : 'Desfasado'}</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setG2(defG2);
              setCalibrated(true);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setCalibrated((c) => !c)}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            {calibrated ? 'Ver sin calibrar' : 'Calibrar +ΔL'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>g₂={g2.toFixed(2)} m/s²</span>
            <input
              type="range"
              min={9.76}
              max={9.86}
              step={0.01}
              value={g2}
              onChange={(e) => setG2(Number(e.target.value))}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
