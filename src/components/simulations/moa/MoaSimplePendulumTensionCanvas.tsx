import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaSimplePendulumTensionSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawTextWithSub,
} from './moaHelpers';

interface Props {
  config?: MoaSimplePendulumTensionSimulationConfig;
}

export const MoaSimplePendulumTensionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const lengthM = config?.lengthM ?? 2;
  const massKg = config?.massKg ?? 0.5;
  const defDeg = config?.maxAngleDeg ?? 6;
  const g = config?.gravity ?? 10;

  const [maxDeg, setMaxDeg] = useState(defDeg);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setMaxDeg(defDeg);
    setT(0);
    setIsPlaying(false);
  }, [defDeg]);

  const omega = Math.sqrt(g / lengthM); // sqrt(5) = 2.236 s^-1
  const period = (2 * Math.PI) / omega; // 2.81 s
  const thetaMaxRad = (maxDeg * Math.PI) / 180;
  const thetaRad = thetaMaxRad * Math.cos(omega * t);
  const thetaDeg = (thetaRad * 180) / Math.PI;
  const omegaAngular = -thetaMaxRad * omega * Math.sin(omega * t);
  const vMS = lengthM * omegaAngular;
  const ecJ = 0.5 * massKg * vMS * vMS;
  const ecMaxJ = massKg * g * lengthM * (1 - Math.cos(thetaMaxRad));
  const tensionN = massKg * g * Math.cos(thetaRad) + (massKg * vMS * vMS) / lengthM;
  const rMinN = massKg * g * Math.cos(thetaMaxRad);
  const rMaxN = massKg * g * (3 - 2 * Math.cos(thetaMaxRad));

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

    const sceneW = isCompact ? w : w * 0.50;
    const sceneH = isCompact ? h * 0.50 : h;
    const pivX = sceneW * 0.5;
    const pivY = isCompact ? 54 : 48;
    const ropePx = isCompact ? Math.min(130, sceneH * 0.54) : Math.min(250, h * 0.58);

    // Amplificación visual controlada (×3) para apreciar θ=6° sin saturar el lienzo
    const visAngle = thetaRad * 3.2;
    const bobX = pivX + ropePx * Math.sin(visAngle);
    const bobY = pivY + ropePx * Math.cos(visAngle);

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `θ=${thetaDeg.toFixed(1)}° | R=${tensionN.toFixed(3)} N | Ec=${ecJ.toFixed(4)} J`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, pivX - 48, pivY, pivX + 48, pivY, isDark, 'top');

    // Vertical de referencia y arco de amplitud
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(100, 116, 139, 0.4)';
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(pivX, pivY + ropePx + 18);
    ctx.stroke();

    const maxVis = thetaMaxRad * 3.2;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.38)';
    ctx.beginPath();
    ctx.arc(pivX, pivY, ropePx, Math.PI / 2 - maxVis, Math.PI / 2 + maxVis);
    ctx.stroke();
    ctx.setLineDash([]);

    // Hilo inextensible
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(bobX, bobY);
    ctx.stroke();

    // Masa pendular
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bobX, bobY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m', bobX, bobY);
    ctx.restore();

    // Vectores de fuerza: Reacción del hilo R (hacia pivote) y Peso P (hacia abajo)
    const dirToPivX = (pivX - bobX) / ropePx;
    const dirToPivY = (pivY - bobY) / ropePx;
    const rLen = 58 * (tensionN / (massKg * g));
    drawVectorArrow(ctx, bobX, bobY, bobX + dirToPivX * rLen, bobY + dirToPivY * rLen, '#f59e0b', `R=${tensionN.toFixed(2)} N`, {
      labelPosition: bobX >= pivX ? 'right' : 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, bobX, bobY, bobX, bobY + 52, '#f43f5e', `P=${(massKg * g).toFixed(1)} N`, {
      labelPosition: 'below',
      labelOffset: 10,
    });

    if (!isCompact) {
      drawTextWithSub(ctx, `L = ${lengthM} m  |  θ`, 'máx', ` = ${maxDeg}° (escala angular ×3,2)`, 18, 22, isDark ? '#e2e8f0' : '#0f172a', 11, 'left');
      drawTextWithSub(ctx, `T = ${period.toFixed(2)} s  |  E`, 'c,máx', ` = ${ecMaxJ.toFixed(4)} J`, 18, h - 20, '#10b981', 11, 'left');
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
          fn: (tau) => maxDeg * Math.cos(omega * tau),
          maxAbs: Math.max(1, maxDeg),
          color: '#38bdf8',
          label: 'θ(t) [°]',
          valueText: `${thetaDeg.toFixed(2)}°`,
        },
        {
          fn: (tau) => {
            const th = thetaMaxRad * Math.cos(omega * tau);
            const v = -lengthM * thetaMaxRad * omega * Math.sin(omega * tau);
            return massKg * g * Math.cos(th) + (massKg * v * v) / lengthM - massKg * g;
          },
          maxAbs: Math.max(0.06, Math.abs(rMaxN - massKg * g) * 1.4),
          color: '#f59e0b',
          label: 'ΔR = R - mg [N]',
          valueText: `R=${tensionN.toFixed(3)} N`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, lengthM, massKg, maxDeg, g, omega, period, thetaMaxRad, thetaRad, thetaDeg, ecJ, ecMaxJ, tensionN, rMaxN, t]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período T / A</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{period.toFixed(2)} s | {thetaMaxRad.toFixed(4)} rad</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">E_c actual / E_c máx</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{ecJ.toFixed(4)} / {ecMaxJ.toFixed(4)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión hilo R(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{tensionN.toFixed(3)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">[Rₘᵢₙ ; Rₘₐₓ]</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">[{rMinN.toFixed(2)} ; {rMaxN.toFixed(3)}] N</span>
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
              setMaxDeg(defDeg);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Extremo (Rₘᵢₙ)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(period / 4);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            Vertical (Rₘₐₓ)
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
            <span>θ₀={maxDeg}°</span>
            <input
              type="range"
              min={2}
              max={12}
              step={1}
              value={maxDeg}
              onChange={(e) => setMaxDeg(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
