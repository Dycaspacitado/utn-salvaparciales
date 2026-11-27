import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaVerticalSpringTimeSimulationConfig } from '@/types/moa_sims';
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
  config?: MoaVerticalSpringTimeSimulationConfig;
}

export const MoaVerticalSpringTimeCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const l0Cm = config?.naturalLengthCm ?? 15;
  const massG = config?.massG ?? 50;
  const leqCm = config?.eqLengthCm ?? 17;
  const defAmpCm = config?.amplitudeCm ?? 1;
  const targetYCm = config?.targetYCm ?? 0.5;
  const g = config?.gravity ?? 10;

  const [ampCm, setAmpCm] = useState(defAmpCm);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setAmpCm(defAmpCm);
    setT(0);
    setIsPlaying(false);
  }, [defAmpCm]);

  const massKg = massG / 1000;
  const deltaEqM = Math.max(0.005, (leqCm - l0Cm) / 100);
  const k = (massKg * g) / deltaEqM; // 25 N/m
  const omega = Math.sqrt(k / massKg); // 10*sqrt(5) = 22.36 s^-1
  const freq = omega / (2 * Math.PI); // 3.56 Hz
  const period = 1 / freq;

  // Eje +y hacia arriba desde equilibrio: se suelta en y0 = -A => y(t) = -A cos(ωt)
  const yCm = -ampCm * Math.cos(omega * t);
  const vCmS = ampCm * omega * Math.sin(omega * t);
  const aCmS2 = ampCm * omega * omega * Math.cos(omega * t);
  const tTarget = Math.acos(-Math.min(1, targetYCm / Math.max(0.1, ampCm))) / omega;

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    // Cámara lenta 8x
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt * 0.125) % (2 * period));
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
    const sceneH = isCompact ? h * 0.46 : h;
    const cx = sceneW * 0.46;
    const ceilY = isCompact ? 48 : 36;
    const eqY = isCompact ? sceneH * 0.62 : h * 0.56;
    const ampPx = isCompact ? 42 : 78;
    const massY = eqY - (yCm / Math.max(0.2, ampCm)) * ampPx; // +y arriba => menor Y en canvas
    const targetPx = eqY - (targetYCm / Math.max(0.2, ampCm)) * ampPx;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `f=${freq.toFixed(2)} Hz | y=${yCm.toFixed(2)} cm | t=${t.toFixed(4)} s`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, cx - 54, ceilY, cx + 54, ceilY, isDark, 'top');

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    const lines = [
      { y: eqY - ampPx, text: `+${ampCm} cm`, side: 'right', col: '#f59e0b' },
      { y: targetPx, text: `+${targetYCm} cm`, side: 'left', col: '#10b981' },
      { y: eqY, text: 'y=0 (l eq)', side: 'right', col: '#38bdf8' },
      { y: eqY + ampPx, text: `-${ampCm} cm`, side: 'right', col: '#f59e0b' },
    ];
    lines.forEach((ln) => {
      ctx.strokeStyle = ln.col;
      ctx.beginPath();
      ctx.moveTo(cx - 46, ln.y);
      ctx.lineTo(cx + 46, ln.y);
      ctx.stroke();

      ctx.fillStyle = ln.col;
      ctx.font = 'bold 9.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      if (ln.side === 'right') {
        ctx.textAlign = 'left';
        ctx.fillText(ln.text, cx + 52, ln.y);
      } else {
        ctx.textAlign = 'right';
        ctx.fillText(ln.text, cx - 52, ln.y);
      }
    });
    ctx.restore();

    const blockW = 46;
    const blockH = 32;
    drawVerticalSpring(ctx, cx, ceilY, massY - blockH / 2, 10, 18, '#38bdf8');
    drawMassBox(ctx, cx, massY, blockW, blockH, `${massG} g`, isDark, '#38bdf8');

    const vMax = ampCm * omega;
    if (Math.abs(vCmS) > 0.06 * vMax) {
      const vLen = -(vCmS / vMax) * 44; // +y arriba => canvas negativo
      drawVectorArrow(ctx, cx - 42, massY, cx - 42, massY + vLen, '#10b981', `v=${vCmS.toFixed(1)} cm/s`, {
        labelPosition: 'left',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawTextWithSub(ctx, `k = ${k.toFixed(0)} N/m  |  f = ${freq.toFixed(2)} Hz`, '', '', 18, h - 20, isDark ? '#cbd5e1' : '#334155', 11, 'left');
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
          fn: (tau) => -ampCm * Math.cos(omega * tau),
          maxAbs: ampCm,
          color: '#38bdf8',
          label: 'y(t) [cm]',
          valueText: `${yCm.toFixed(2)} cm`,
        },
        {
          fn: (tau) => ampCm * omega * Math.sin(omega * tau),
          maxAbs: vMax,
          color: '#10b981',
          label: 'v(t) [cm/s]',
          valueText: `${vCmS.toFixed(1)} cm/s`,
        },
        {
          fn: (tau) => ampCm * omega * omega * Math.cos(omega * tau),
          maxAbs: ampCm * omega * omega,
          color: '#f43f5e',
          label: 'a(t) [cm/s²]',
          valueText: `${aCmS2.toFixed(0)} cm/s²`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, ampCm, massG, targetYCm, k, omega, freq, period, t, yCm, vCmS, aCmS2]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Frecuencia f / T</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{freq.toFixed(2)} Hz | {period.toFixed(3)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición y(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{yCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{t.toFixed(4)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a(t)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aCmS2.toFixed(1)} cm/s²</span>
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
              setAmpCm(defAmpCm);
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
              setT(tTarget);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            Saltar a y=+{targetYCm} cm
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>t={(t * 1000).toFixed(1)} ms</span>
            <input
              type="range"
              min={0}
              max={2 * period}
              step={period / 120}
              value={t}
              onChange={(e) => {
                setIsPlaying(false);
                setT(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>A={ampCm.toFixed(1)} cm</span>
            <input
              type="range"
              min={0.8}
              max={3.0}
              step={0.2}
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
