import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaVerticalSpringEqSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawMassBox,
  drawTextWithSub,
  drawVerticalSpring,
} from './moaHelpers';

interface Props {
  config?: MoaVerticalSpringEqSimulationConfig;
}

export const MoaVerticalSpringEqCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const l0M = config?.naturalLengthM ?? 1.0;
  const massKg = config?.massKg ?? 0.5;
  const leqM = config?.eqLengthM ?? 1.05;
  const defAmpM = config?.amplitudeM ?? 0.15;
  const g = config?.gravity ?? 10;

  const [ampCm, setAmpCm] = useState(Math.round(defAmpM * 100));
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setAmpCm(Math.round(defAmpM * 100));
    setT(0);
    setIsPlaying(false);
  }, [defAmpM]);

  const deltaEqM = Math.max(0.01, leqM - l0M);
  const k = (massKg * g) / deltaEqM; // 100 N/m
  const omega = Math.sqrt(k / massKg); // 10*sqrt(2)
  const period = (2 * Math.PI) / omega;
  const freq = 1 / period;

  const xCm = ampCm * Math.cos(omega * t);
  const vCmS = -ampCm * omega * Math.sin(omega * t);
  const aCmS2 = -ampCm * omega * omega * Math.cos(omega * t);
  const fRestN = -k * (xCm / 100);
  const fTotalN = massKg * g + k * (xCm / 100);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt * 0.4) % (2 * period));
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

    const sceneW = isCompact ? w : w * 0.48;
    const sceneH = isCompact ? h * 0.48 : h;
    const cx = sceneW * 0.44;
    const ceilY = isCompact ? 50 : 38;
    const eqY = isCompact ? sceneH * 0.62 : h * 0.56;
    const ampPx = isCompact ? 48 : 88;
    const l0Y = eqY - ampPx * 0.35;
    const massY = eqY + (xCm / Math.max(1, ampCm)) * ampPx;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `k=${k.toFixed(0)} N/m | x=${xCm.toFixed(1)} cm | F=${Math.abs(fRestN).toFixed(1)} N`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, cx - 56, ceilY, cx + 56, ceilY, isDark, 'top');

    // Líneas de referencia: l0, equilibrio, -A, +A
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    const refs = [
      { y: eqY - ampPx, label: `-A (-${ampCm} cm)`, col: '#f59e0b' },
      { y: l0Y, label: 'l₀ = 100 cm', col: '#94a3b8' },
      { y: eqY, label: 'l eq = 105 cm', col: '#38bdf8' },
      { y: eqY + ampPx, label: `+A (+${ampCm} cm)`, col: '#f59e0b' },
    ];
    refs.forEach((r) => {
      ctx.strokeStyle = r.col;
      ctx.beginPath();
      ctx.moveTo(cx - 52, r.y);
      ctx.lineTo(cx + 56, r.y);
      ctx.stroke();

      ctx.fillStyle = r.col;
      ctx.font = 'bold 9.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(r.label, cx + 62, r.y);
    });
    ctx.restore();

    const blockW = 46;
    const blockH = 34;
    drawVerticalSpring(ctx, cx, ceilY, massY - blockH / 2, 10, 18, '#38bdf8');
    drawMassBox(ctx, cx, massY, blockW, blockH, '0,5 kg', isDark, '#38bdf8');

    // Vector fuerza restitutiva neta en carril paralelo izquierdo
    if (Math.abs(fRestN) > 0.5) {
      const fLen = (fRestN / (k * (ampCm / 100))) * 46;
      drawVectorArrow(ctx, cx - 44, massY, cx - 44, massY + fLen, '#f43f5e', `F=${Math.abs(fRestN).toFixed(1)} N`, {
        labelPosition: 'left',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawTextWithSub(ctx, `k = ${k.toFixed(0)} N/m  |  ω = ${omega.toFixed(2)} s⁻¹`, '', '', 18, h - 20, isDark ? '#cbd5e1' : '#334155', 11, 'left');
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
          fn: (tau) => ampCm * Math.cos(omega * tau),
          maxAbs: ampCm,
          color: '#38bdf8',
          label: 'x(t) [cm]',
          valueText: `${xCm.toFixed(2)} cm`,
        },
        {
          fn: (tau) => -ampCm * omega * Math.sin(omega * tau),
          maxAbs: ampCm * omega,
          color: '#10b981',
          label: 'v(t) [cm/s]',
          valueText: `${vCmS.toFixed(1)} cm/s`,
        },
        {
          fn: (tau) => -ampCm * omega * omega * Math.cos(omega * tau),
          maxAbs: ampCm * omega * omega,
          color: '#f43f5e',
          label: 'a(t) [cm/s²]',
          valueText: `${aCmS2.toFixed(0)} cm/s²`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, ampCm, k, omega, period, t, xCm, vCmS, aCmS2, fRestN]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">k / T / f</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{k.toFixed(0)} N/m | {period.toFixed(3)} s | {freq.toFixed(2)} Hz</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Elongación x(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{xCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza neta |ma|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{Math.abs(fRestN).toFixed(2)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión total resorte</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{fTotalN.toFixed(2)} N</span>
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
              setAmpCm(Math.round(defAmpM * 100));
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(period);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 transition-colors"
          >
            t = T (F máx)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>t={t.toFixed(3)} s</span>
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
            <span>A={ampCm} cm</span>
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={ampCm}
              onChange={(e) => setAmpCm(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
