import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaTwoSpringsParallelSimulationConfig } from '@/types/moa_sims';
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
  config?: MoaTwoSpringsParallelSimulationConfig;
}

export const MoaTwoSpringsParallelCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defM = config?.massKg ?? 1.0;
  const defK1 = config?.k1 ?? 100;
  const defK2 = config?.k2 ?? 150;
  const ampM = config?.amplitudeM ?? 0.1;

  const [massKg, setMassKg] = useState(defM);
  const [k1, setK1] = useState(defK1);
  const [k2, setK2] = useState(defK2);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setMassKg(defM);
    setK1(defK1);
    setK2(defK2);
    setT(0);
    setIsPlaying(false);
  }, [defM, defK1, defK2]);

  const kEq = k1 + k2;
  const omega = Math.sqrt(kEq / massKg);
  const freq = omega / (2 * Math.PI);
  const period = 1 / freq;

  const xM = ampM * Math.cos(omega * t);
  const f1N = -k1 * xM;
  const f2N = -k2 * xM;
  const fNetN = -(k1 + k2) * xM;

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt * 0.5) % (2 * period));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, period]);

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
    const sceneH = isCompact ? h * 0.48 : h;
    const leftWallX = 24;
    const rightWallX = sceneW - 24;
    const eqX = (leftWallX + rightWallX) / 2;
    const railY = isCompact ? sceneH * 0.58 + 10 : h * 0.48;
    const maxAmpPx = Math.min(54, (rightWallX - leftWallX) * 0.20);
    const xPx = eqX + (xM / ampM) * maxAmpPx;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `k eq=${kEq} N/m | f=${freq.toFixed(2)} Hz | x=${(xM * 100).toFixed(1)} cm`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, leftWallX, railY - 40, leftWallX, railY + 40, isDark, 'left');
    drawAnchoredSupport(ctx, rightWallX, railY - 40, rightWallX, railY + 40, isDark, 'right');

    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(leftWallX, railY + 24);
    ctx.lineTo(rightWallX, railY + 24);
    ctx.stroke();

    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(eqX, railY - 34);
    ctx.lineTo(eqX, railY + 34);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('O (x=0)', eqX, railY + 46);
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.fillText(`k₁=${k1}`, (leftWallX + xPx - 23) / 2, railY + 44);
    ctx.fillText(`k₂=${k2}`, (xPx + 23 + rightWallX) / 2, railY + 44);
    ctx.restore();

    const blockW = 46;
    const blockH = 38;
    drawHorizontalSpring(ctx, leftWallX, xPx - blockW / 2, railY, 7, 16, '#38bdf8');
    drawHorizontalSpring(ctx, xPx + blockW / 2, rightWallX, railY, 7, 16, '#f59e0b');
    drawMassBox(ctx, xPx, railY, blockW, blockH, `${massKg.toFixed(1)}kg`, isDark, '#10b981');

    // Fuerzas F1 y F2 sumadas en el mismo sentido restitutivo
    const fMax = kEq * ampM;
    if (Math.abs(fNetN) > 0.06 * fMax) {
      const f1Len = (f1N / fMax) * 60;
      const f2Len = (f2N / fMax) * 60;
      drawVectorArrow(ctx, xPx, railY - 36, xPx + f1Len, railY - 36, '#38bdf8', `F₁=${f1N.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, xPx, railY - 64, xPx + f2Len, railY - 64, '#f59e0b', `F₂=${f2N.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawTextWithSub(ctx, `d > l`, '10', ` + l₂₀  ⇒  resortes en paralelo (k eq = k₁ + k₂)`, 18, 24, isDark ? '#e2e8f0' : '#0f172a', 11, 'left');
      drawTextWithSub(ctx, `f = (1/2π)√((k₁+k₂)/m) = ${freq.toFixed(2)} Hz`, '', '', 18, h - 20, '#10b981', 11, 'left');
    }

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
          fn: (tau) => ampM * 100 * Math.cos(omega * tau),
          maxAbs: ampM * 100,
          color: '#10b981',
          label: 'x(t) [cm]',
          valueText: `${(xM * 100).toFixed(2)} cm`,
        },
        {
          fn: (tau) => -kEq * ampM * Math.cos(omega * tau),
          maxAbs: fMax,
          color: '#f43f5e',
          label: 'F neta = -(k₁+k₂)x [N]',
          valueText: `${fNetN.toFixed(2)} N`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, massKg, k1, k2, ampM, kEq, omega, freq, period, t, xM, f1N, f2N, fNetN]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Constante equivalente</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">kₑq = {kEq} N/m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Frecuencia f</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{freq.toFixed(3)} Hz</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerzas (F₁ / F₂)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{f1N.toFixed(1)} N / {f2N.toFixed(1)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza total F₁ + F₂</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{fNetN.toFixed(2)} N</span>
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
              setMassKg(defM);
              setK1(defK1);
              setK2(defK2);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>k₁={k1}</span>
            <input
              type="range"
              min={50}
              max={250}
              step={25}
              value={k1}
              onChange={(e) => setK1(Number(e.target.value))}
              className="w-16 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>k₂={k2}</span>
            <input
              type="range"
              min={50}
              max={250}
              step={25}
              value={k2}
              onChange={(e) => setK2(Number(e.target.value))}
              className="w-16 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>m={massKg.toFixed(1)} kg</span>
            <input
              type="range"
              min={0.5}
              max={3.0}
              step={0.5}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="w-16 accent-emerald-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
