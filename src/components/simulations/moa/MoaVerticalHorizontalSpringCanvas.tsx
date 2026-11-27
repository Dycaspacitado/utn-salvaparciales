import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaVerticalHorizontalSpringSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawHorizontalSpring,
  drawKinematicsGraphsPanel,
  drawMassBox,
  drawTextWithSub,
  drawVerticalSpring,
} from './moaHelpers';

interface Props {
  config?: MoaVerticalHorizontalSpringSimulationConfig;
}

export const MoaVerticalHorizontalSpringCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defM = config?.massKg ?? 1;
  const defK = config?.springK ?? 25;
  const defAmpM = config?.amplitudeM ?? 0.1;

  const [springK, setSpringK] = useState(defK);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setSpringK(defK);
    setT(0);
    setIsPlaying(false);
  }, [defK]);

  const omega = Math.sqrt(springK / defM); // 5 s^-1
  const period = (2 * Math.PI) / omega; // 1.2566 s
  const vMaxMS = omega * defAmpM; // 0.5 m/s

  const dispM = defAmpM * Math.cos(omega * t);
  const velMS = -vMaxMS * Math.sin(omega * t);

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

    const sceneW = isCompact ? w : w * 0.52;
    const sceneH = isCompact ? h * 0.50 : h;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `ω=${omega.toFixed(1)} s⁻¹ | v máx=${vMaxMS.toFixed(2)} m/s | T=${period.toFixed(3)} s`,
        isDark
      );
    }

    // Izquierda: Vertical | Derecha (o abajo): Horizontal
    const vCx = isCompact ? sceneW * 0.25 : sceneW * 0.27;
    const ceilY = isCompact ? 50 : 42;
    const vEqY = isCompact ? sceneH * 0.58 : h * 0.44;
    const vAmpPx = isCompact ? 34 : 62;
    const vMassY = vEqY + (dispM / defAmpM) * vAmpPx;

    drawAnchoredSupport(ctx, vCx - 42, ceilY, vCx + 42, ceilY, isDark, 'top');
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(vCx - 38, vEqY);
    ctx.lineTo(vCx + 38, vEqY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 9.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Vertical (eq)', vCx, isCompact ? sceneH - 12 : h - 22);
    ctx.restore();

    drawVerticalSpring(ctx, vCx, ceilY, vMassY - 16, 8, 16, '#38bdf8');
    drawMassBox(ctx, vCx, vMassY, 40, 30, '1 kg', isDark, '#38bdf8');

    // Horizontal en mitad derecha del área de escena
    const wallX = isCompact ? sceneW * 0.46 : sceneW * 0.48;
    const hEqX = wallX + (sceneW - wallX) * 0.58;
    const hY = isCompact ? sceneH * 0.54 : h * 0.44;
    const hAmpPx = Math.min(sceneW - hEqX - 28, (hEqX - wallX - 54) * 0.65);
    const hMassX = hEqX + (dispM / defAmpM) * hAmpPx;

    drawAnchoredSupport(ctx, wallX, hY - 36, wallX, hY + 36, isDark, 'left');
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(wallX, hY + 20);
    ctx.lineTo(sceneW - 14, hY + 20);
    ctx.stroke();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(hEqX, hY - 28);
    ctx.lineTo(hEqX, hY + 28);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 9.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Horizontal (μ=0)', hEqX, isCompact ? sceneH - 12 : h - 22);
    ctx.restore();

    drawHorizontalSpring(ctx, wallX, hMassX - 20, hY, 7, 16, '#f59e0b');
    drawMassBox(ctx, hMassX, hY, 40, 30, '1 kg', isDark, '#f59e0b');

    if (Math.abs(velMS) > 0.06 * vMaxMS) {
      const vLen = (velMS / vMaxMS) * 40;
      drawVectorArrow(ctx, hMassX, hY - 34, hMassX + vLen, hY - 34, '#10b981', `v=${velMS.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawTextWithSub(ctx, 'Misma k y m ⇒ mismo ω, T y v', 'máx', ' (g solo corre el equilibrio)', 18, 22, isDark ? '#e2e8f0' : '#0f172a', 11, 'left');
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
          fn: (tau) => defAmpM * 100 * Math.cos(omega * tau),
          maxAbs: defAmpM * 100,
          color: '#38bdf8',
          label: 'Elongación [cm]',
          valueText: `${(dispM * 100).toFixed(2)} cm`,
        },
        {
          fn: (tau) => -vMaxMS * Math.sin(omega * tau),
          maxAbs: vMaxMS,
          color: '#10b981',
          label: 'Velocidad v(t) [m/s]',
          valueText: `${velMS.toFixed(2)} m/s`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, defAmpM, springK, omega, period, vMaxMS, t, dispM, velMS]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad máx (vert = horiz)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vMaxMS.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período T = 2π√(m/k)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{period.toFixed(3)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Elongación x(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(dispM * 100).toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad instantánea</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{velMS.toFixed(2)} m/s</span>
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
              setSpringK(defK);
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
              setT(period / 4);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            Equilibrio (v máx)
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
            <span>k={springK} N/m</span>
            <input
              type="range"
              min={10}
              max={50}
              step={5}
              value={springK}
              onChange={(e) => setSpringK(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
