import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaCosKinematicsSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawHorizontalSpring,
  drawKinematicsGraphsPanel,
  drawMassBox,
  drawTextWithSub,
} from './moaHelpers';

interface Props {
  config?: MoaCosKinematicsSimulationConfig;
}

export const MoaCosKinematicsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defA = config?.amplitudeCm ?? 5;
  const defOmega = config?.omegaRadS ?? 100;
  const defPhase = config?.phaseRad ?? 2.1;

  const [ampCm, setAmpCm] = useState(defA);
  const [omega, setOmega] = useState(defOmega);
  const [phase, setPhase] = useState(defPhase);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setAmpCm(defA);
    setOmega(defOmega);
    setPhase(defPhase);
    setT(0);
    setIsPlaying(false);
  }, [defA, defOmega, defPhase]);

  const period = (2 * Math.PI) / omega;
  const arg = omega * t + phase;
  const xCm = ampCm * Math.cos(arg);
  const vMS = -(ampCm / 100) * omega * Math.sin(arg);
  const aMS2 = -(ampCm / 100) * omega * omega * Math.cos(arg);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    // Cámara lenta 40x para visualizar un período de 62,8 ms con fluidez
    const timeScale = 0.025;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt * timeScale) % (2 * period));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, period]);

  const handleReset = () => {
    setIsPlaying(false);
    setAmpCm(defA);
    setOmega(defOmega);
    setPhase(defPhase);
    setT(0);
  };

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

    const sceneW = isCompact ? w : w * 0.52;
    const sceneH = isCompact ? h * 0.44 : h;
    const wallX = isCompact ? 26 : 34;
    const railY = isCompact ? sceneH * 0.56 + 18 : h * 0.46;
    const eqX = wallX + (sceneW - wallX - 28) * 0.58;
    const maxAmpPx = Math.min(sceneW - eqX - 36, (eqX - wallX - 66) * 0.72);
    const xPx = eqX + (xCm / Math.max(1, ampCm)) * maxAmpPx;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `x=${xCm.toFixed(2)} cm | v=${vMS.toFixed(2)} m/s | a=${aMS2.toFixed(0)} m/s²`,
        isDark
      );
    }

    // Pared fija y guía horizontal
    drawAnchoredSupport(ctx, wallX, railY - 44, wallX, railY + 44, isDark, 'left');
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(wallX, railY + 24);
    ctx.lineTo(sceneW - 18, railY + 24);
    ctx.stroke();

    // Marcadores -A, O, +A
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? 'rgba(245, 158, 11, 0.45)' : 'rgba(217, 119, 6, 0.45)';
    [-1, 0, 1].forEach((sgn) => {
      const mx = eqX + sgn * maxAmpPx;
      ctx.beginPath();
      ctx.moveTo(mx, railY - 34);
      ctx.lineTo(mx, railY + 34);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    ctx.font = 'bold 10.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(`-${ampCm} cm`, eqX - maxAmpPx, railY + 46);
    ctx.fillText('O (x=0)', eqX, railY + 46);
    ctx.fillText(`+${ampCm} cm`, eqX + maxAmpPx, railY + 46);
    ctx.restore();

    // Resorte y masa
    const blockW = 46;
    const blockH = 38;
    drawHorizontalSpring(ctx, wallX, xPx - blockW / 2, railY, 9, 18, '#38bdf8');
    drawMassBox(ctx, xPx, railY, blockW, blockH, 'm', isDark, '#38bdf8');

    // Flechas de v y a en carriles separados fuera del bloque
    const vMaxMS = (ampCm / 100) * omega;
    const aMaxMS2 = (ampCm / 100) * omega * omega;
    if (Math.abs(vMS) > 0.05 * vMaxMS) {
      const vLen = (vMS / vMaxMS) * 52;
      drawVectorArrow(ctx, xPx, railY - 38, xPx + vLen, railY - 38, '#10b981', `v = ${vMS.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
    if (Math.abs(aMS2) > 0.05 * aMaxMS2) {
      const aLen = (aMS2 / aMaxMS2) * 52;
      drawVectorArrow(ctx, xPx, railY - 68, xPx + aLen, railY - 68, '#f43f5e', `a = ${aMS2.toFixed(0)} m/s²`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }

    // Título de escena en escritorio
    if (!isCompact) {
      drawTextWithSub(ctx, 'x(t) = A cos(ωt + θ)', '', `  |  T = ${(period * 1000).toFixed(2)} ms`, 20, 24, isDark ? '#e2e8f0' : '#0f172a', 12, 'left');
      drawTextWithSub(ctx, 'x', '0', ` = ${(ampCm * Math.cos(phase)).toFixed(2)} cm`, 20, h - 22, '#38bdf8', 11, 'left');
    }

    // Panel de curvas x(t), v(t), a(t)
    const gx = isCompact ? 12 : sceneW + 6;
    const gy = isCompact ? sceneH + 10 : 18;
    const gw = isCompact ? w - 24 : w - gx - 14;
    const gh = isCompact ? h - gy - 12 : h - 36;
    drawKinematicsGraphsPanel(
      ctx,
      gx,
      gy,
      gw,
      gh,
      t,
      2 * period,
      [
        {
          fn: (tau) => ampCm * Math.cos(omega * tau + phase),
          maxAbs: ampCm,
          color: '#38bdf8',
          label: 'x(t) [cm]',
          valueText: `${xCm.toFixed(2)} cm`,
        },
        {
          fn: (tau) => -(ampCm / 100) * omega * Math.sin(omega * tau + phase),
          maxAbs: vMaxMS,
          color: '#10b981',
          label: 'v(t) [m/s]',
          valueText: `${vMS.toFixed(2)} m/s`,
        },
        {
          fn: (tau) => -(ampCm / 100) * omega * omega * Math.cos(omega * tau + phase),
          maxAbs: aMaxMS2,
          color: '#f43f5e',
          label: 'a(t) [m/s²]',
          valueText: `${aMS2.toFixed(0)} m/s²`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, ampCm, omega, phase, t, period, xCm, vMS, aMS2]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período T (cámara lenta 40×)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{period.toFixed(4)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición x(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{xCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vMS.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a(t)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aMS2.toFixed(1)} m/s²</span>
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
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(0);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Ir a t=0
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>t={(t * 1000).toFixed(1)} ms</span>
            <input
              type="range"
              min={0}
              max={2 * period}
              step={period / 100}
              value={t}
              onChange={(e) => {
                setIsPlaying(false);
                setT(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>θ={phase.toFixed(2)} rad</span>
            <input
              type="range"
              min={0}
              max={6.28}
              step={0.1}
              value={phase}
              onChange={(e) => setPhase(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
