import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaEarthMoonPendulumSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawTextWithSub,
} from './moaHelpers';

interface Props {
  config?: MoaEarthMoonPendulumSimulationConfig;
}

export const MoaEarthMoonPendulumCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defT = config?.periodS ?? 4;
  const gEarth = config?.gravityEarth ?? 10;
  const gRatio = config?.gravityRatio ?? 1 / 6;

  const [period, setPeriod] = useState(defT);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setPeriod(defT);
    setT(0);
    setIsPlaying(false);
  }, [defT]);

  const gMoon = gEarth * gRatio;
  const omega = (2 * Math.PI) / period;
  const lEarthM = gEarth * Math.pow(period / (2 * Math.PI), 2); // 4.053 m
  const lMoonM = gMoon * Math.pow(period / (2 * Math.PI), 2); // 0.675 m
  const thetaMaxDeg = 8;
  const thetaRad = ((thetaMaxDeg * Math.PI) / 180) * Math.cos(omega * t);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt) % (2 * period));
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

    const sceneW = isCompact ? w : w * 0.54;
    const sceneH = isCompact ? h * 0.50 : h;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `T=${period.toFixed(1)}s | L(Tierra)=${lEarthM.toFixed(2)}m | L(Luna)=${lMoonM.toFixed(2)}m`,
        isDark
      );
    }

    const pivY = isCompact ? 54 : 52;
    const maxRopePx = isCompact ? Math.min(130, sceneH * 0.54) : Math.min(280, h * 0.62);
    const scalePxPerM = maxRopePx / Math.max(4.1, lEarthM);
    const earthRopePx = lEarthM * scalePxPerM;
    const moonRopePx = Math.max(22, lMoonM * scalePxPerM);

    const visAng = thetaRad * 2.4;

    const pendulums = [
      {
        cx: sceneW * 0.30,
        ropePx: earthRopePx,
        color: '#38bdf8',
        title: `Tierra (g=${gEarth} m/s²)`,
        lenTxt: `L = ${lEarthM.toFixed(2)} m`,
      },
      {
        cx: sceneW * 0.72,
        ropePx: moonRopePx,
        color: '#f59e0b',
        title: `Luna (g=g/6=${gMoon.toFixed(2)})`,
        lenTxt: `L = ${lMoonM.toFixed(2)} m`,
      },
    ];

    pendulums.forEach((p) => {
      drawAnchoredSupport(ctx, p.cx - 38, pivY, p.cx + 38, pivY, isDark, 'top');
      const bx = p.cx + p.ropePx * Math.sin(visAng);
      const by = pivY + p.ropePx * Math.cos(visAng);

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
      ctx.fillText(p.title, p.cx, isCompact ? sceneH - 26 : h - 38);
      ctx.fillText(p.lenTxt, p.cx, isCompact ? sceneH - 12 : h - 22);
      ctx.restore();
    });

    if (!isCompact) {
      drawTextWithSub(ctx, `Igual período T = ${period.toFixed(1)} s  ⇒  L ∝ g  (L(Luna) = L(Tierra) / 6)`, '', '', 18, 24, isDark ? '#e2e8f0' : '#0f172a', 10.5, 'left');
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
          fn: (tau) => thetaMaxDeg * Math.cos(omega * tau),
          maxAbs: thetaMaxDeg,
          color: '#38bdf8',
          label: 'θ Tierra(t) [°]',
          valueText: `${((thetaRad * 180) / Math.PI).toFixed(2)}°`,
        },
        {
          fn: (tau) => thetaMaxDeg * Math.cos(omega * tau),
          maxAbs: thetaMaxDeg,
          color: '#f59e0b',
          label: 'θ Luna(t) [°]',
          valueText: `T = ${period.toFixed(2)} s`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, period, gEarth, gMoon, omega, lEarthM, lMoonM, thetaRad, t]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período común T</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{period.toFixed(2)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Longitud en Tierra</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{lEarthM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Longitud en Luna (g/6)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{lMoonM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Relación L_T / L_L</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">6,00</span>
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
              setPeriod(defT);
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
            <span>t={t.toFixed(2)} s</span>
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
            <span>T={period.toFixed(1)} s</span>
            <input
              type="range"
              min={2}
              max={6}
              step={0.5}
              value={period}
              onChange={(e) => setPeriod(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
