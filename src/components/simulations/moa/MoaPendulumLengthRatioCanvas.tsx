import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaPendulumLengthRatioSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
} from './moaHelpers';

interface Props {
  config?: MoaPendulumLengthRatioSimulationConfig;
}

export const MoaPendulumLengthRatioCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defN1 = config?.oscPerMin1 ?? 144;
  const defN2 = config?.oscPerMin2 ?? 180;
  const g = config?.gravity ?? 10;

  const [n1, setN1] = useState(defN1);
  const [n2, setN2] = useState(defN2);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setN1(defN1);
    setN2(defN2);
    setT(0);
    setIsPlaying(false);
  }, [defN1, defN2]);

  const f1 = n1 / 60; // 2.4 Hz
  const f2 = n2 / 60; // 3.0 Hz
  const t1 = 1 / f1;
  const t2 = 1 / f2;
  const w1 = 2 * Math.PI * f1;
  const w2 = 2 * Math.PI * f2;
  const l1M = g / (w1 * w1);
  const l2M = g / (w2 * w2);
  const ratioL = Math.pow(n2 / n1, 2); // 1.5625

  const thMax = 8;
  const th1Rad = ((thMax * Math.PI) / 180) * Math.cos(w1 * t);
  const th2Rad = ((thMax * Math.PI) / 180) * Math.cos(w2 * t);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    // Cámara lenta 4x para distinguir 4 vs 5 ciclos
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt * 0.25) % 1.6667);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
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
    const isCompact = w < 620;

    const sceneW = isCompact ? w : w * 0.52;
    const sceneH = isCompact ? h * 0.50 : h;
    const pivY = isCompact ? 54 : 50;
    const maxRopePx = isCompact ? Math.min(126, sceneH * 0.54) : Math.min(240, h * 0.58);
    const maxL = Math.max(l1M, l2M, 0.01);
    const r1Px = Math.max(36, (l1M / maxL) * maxRopePx);
    const r2Px = Math.max(36, (l2M / maxL) * maxRopePx);

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `N₁=${n1}/min | N₂=${n2}/min | L₁/L₂=${ratioL.toFixed(3)}`,
        isDark
      );
    }

    const items = [
      {
        cx: sceneW * 0.30,
        ropePx: r1Px,
        ang: th1Rad * 2.5,
        color: '#38bdf8',
        label: `Péndulo 1 (${f1.toFixed(1)} Hz)`,
        sub: `L₁ = ${(l1M * 100).toFixed(2)} cm`,
      },
      {
        cx: sceneW * 0.72,
        ropePx: r2Px,
        ang: th2Rad * 2.5,
        color: '#f59e0b',
        label: `Péndulo 2 (${f2.toFixed(1)} Hz)`,
        sub: `L₂ = ${(l2M * 100).toFixed(2)} cm`,
      },
    ];

    items.forEach((p) => {
      drawAnchoredSupport(ctx, p.cx - 38, pivY, p.cx + 38, pivY, isDark, 'top');
      const bx = p.cx + p.ropePx * Math.sin(p.ang);
      const by = pivY + p.ropePx * Math.cos(p.ang);

      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.35)';
      ctx.beginPath();
      ctx.moveTo(p.cx, pivY);
      ctx.lineTo(p.cx, pivY + p.ropePx + 12);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.cx, pivY);
      ctx.lineTo(bx, by);
      ctx.stroke();

      ctx.fillStyle = p.color;
      ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(bx, by, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = p.color;
      ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.label, p.cx, isCompact ? sceneH - 26 : h - 38);
      ctx.fillText(p.sub, p.cx, isCompact ? sceneH - 12 : h - 22);
      ctx.restore();
    });

    if (!isCompact) {
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`L₁ / L₂ = (N₂ / N₁)² = ${ratioL.toFixed(4)}`, 18, 24);
      ctx.restore();
    }

    const gx = isCompact ? 12 : sceneW + 6;
    const gy = isCompact ? sceneH + 10 : 18;
    const gw = isCompact ? w - 24 : w - gx - 14;
    const gh = isCompact ? h - gy - 12 : h - 36;
    const tWin = Math.max(t1, t2) * 3;
    drawKinematicsGraphsPanel(
      ctx,
      gx,
      gy,
      gw,
      gh,
      t,
      tWin,
      [
        {
          fn: (tau) => thMax * Math.cos(w1 * tau),
          maxAbs: thMax,
          color: '#38bdf8',
          label: `θ₁(t) (${n1} osc/min)`,
          valueText: `T₁=${t1.toFixed(3)} s`,
        },
        {
          fn: (tau) => thMax * Math.cos(w2 * tau),
          maxAbs: thMax,
          color: '#f59e0b',
          label: `θ₂(t) (${n2} osc/min)`,
          valueText: `T₂=${t2.toFixed(3)} s`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, n1, n2, f1, f2, t1, t2, w1, w2, l1M, l2M, ratioL, th1Rad, th2Rad, t]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Relación L₁ / L₂</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{ratioL.toFixed(4)} (≈ 1,563)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Frecuencia f₁ / f₂</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{f1.toFixed(2)} Hz / {f2.toFixed(2)} Hz</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período T₁ / T₂</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{t1.toFixed(3)} s / {t2.toFixed(3)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Relación T₁ / T₂</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{(n2 / n1).toFixed(3)}</span>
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
              setN1(defN1);
              setN2(defN2);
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
            <span>N₁={n1}/min</span>
            <input
              type="range"
              min={90}
              max={200}
              step={6}
              value={n1}
              onChange={(e) => setN1(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>N₂={n2}/min</span>
            <input
              type="range"
              min={90}
              max={240}
              step={6}
              value={n2}
              onChange={(e) => setN2(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
