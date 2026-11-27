import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaPhaseTrajectorySimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';
import {
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawMassBox,
  drawTextWithSub,
} from './moaHelpers';

interface Props {
  config?: MoaPhaseTrajectorySimulationConfig;
}

export const MoaPhaseTrajectoryCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const periodS = config?.periodS ?? 8;
  const trajCm = config?.trajectoryCm ?? 12;
  const x0Cm = config?.initialXCm ?? -3;
  const targetXCm = config?.targetXCm ?? 1;
  const evalTimeS = config?.evalTimeS ?? 25;

  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setT(0);
    setIsPlaying(false);
  }, [periodS, trajCm, x0Cm]);

  const ampCm = trajCm / 2; // 6 cm
  const omega = (2 * Math.PI) / periodS; // 0.7854 s^-1
  // x0 = -3 cm, v0 > 0 => cos(phi) = -0.5, sin(phi) < 0 => phi = 4pi/3
  const phi0 = (4 * Math.PI) / 3;
  const phaseNow = omega * t + phi0;
  const xCm = ampCm * Math.cos(phaseNow);
  const vCmS = -ampCm * omega * Math.sin(phaseNow);
  const aCmS2 = -ampCm * omega * omega * Math.cos(phaseNow);

  // Instante en el que alcanza x = +1 cm moviéndose hacia +x (v > 0)
  const targetPhase = 2 * Math.PI - Math.acos(targetXCm / ampCm);
  const tTarget = (targetPhase - phi0) / omega; // 0.88 s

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
    const sceneH = isCompact ? h * 0.48 : h;
    const cx = sceneW * 0.5;
    const circleR = isCompact ? Math.min(54, sceneW * 0.18) : Math.min(92, sceneW * 0.25);
    const circleY = isCompact ? 110 : h * 0.34;
    const railY = isCompact ? sceneH - 36 : h * 0.78;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `x=${xCm.toFixed(2)} cm | φ=${(phaseNow / Math.PI).toFixed(2)}π rad | t=${t.toFixed(2)} s`,
        isDark
      );
    }

    // Círculo de referencia (fasor)
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, circleY, circleR, 0, Math.PI * 2);
    ctx.stroke();

    // Ejes del círculo
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(cx - circleR - 14, circleY);
    ctx.lineTo(cx + circleR + 14, circleY);
    ctx.moveTo(cx, circleY - circleR - 14);
    ctx.lineTo(cx, circleY + circleR + 14);
    ctx.stroke();
    ctx.setLineDash([]);

    // Punto fasor P (ángulo físico antihorario => canvas -phaseNow)
    const pCanvasAng = -phaseNow;
    const px = cx + circleR * Math.cos(pCanvasAng);
    const py = circleY + circleR * Math.sin(pCanvasAng);

    // Línea de proyección vertical hacia el oscilador en railY
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, railY - 22);
    ctx.stroke();
    ctx.setLineDash([]);

    // Radio fasor
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, circleY);
    ctx.lineTo(px, py);
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Riel del oscilador [-A, +A]
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - circleR - 18, railY + 22);
    ctx.lineTo(cx + circleR + 18, railY + 22);
    ctx.stroke();

    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`-${ampCm}`, cx - circleR, railY + 34);
    ctx.fillText('0', cx, railY + 34);
    ctx.fillText(`+${ampCm} cm`, cx + circleR, railY + 34);
    ctx.restore();

    drawMassBox(ctx, px, railY, 34, 28, 'm', isDark, '#38bdf8');

    const vMax = ampCm * omega;
    if (Math.abs(vCmS) > 0.05 * vMax) {
      const vLen = (vCmS / vMax) * 44;
      drawVectorArrow(ctx, px, railY - 24, px + vLen, railY - 24, '#10b981', `v=${vCmS.toFixed(1)}`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawTextWithSub(ctx, `T = ${periodS} s  |  A = ${ampCm} cm  |  φ`, '0', ' = 4π/3', 18, 24, isDark ? '#e2e8f0' : '#0f172a', 11.5, 'left');
      drawTextWithSub(ctx, `Fase(t=${t.toFixed(2)}s) = ${(phaseNow / Math.PI).toFixed(2)}π rad`, '', '', 18, h - 18, '#f59e0b', 11, 'left');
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
      2 * periodS,
      [
        {
          fn: (tau) => ampCm * Math.cos(omega * tau + phi0),
          maxAbs: ampCm,
          color: '#38bdf8',
          label: 'x(t) [cm]',
          valueText: `${xCm.toFixed(2)} cm`,
        },
        {
          fn: (tau) => -ampCm * omega * Math.sin(omega * tau + phi0),
          maxAbs: vMax,
          color: '#10b981',
          label: 'v(t) [cm/s]',
          valueText: `${vCmS.toFixed(2)} cm/s`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, periodS, ampCm, omega, phi0, t, phaseNow, xCm, vCmS]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fase (ωt + φ)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(phaseNow / Math.PI).toFixed(2)}π rad</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición x(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{xCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vCmS.toFixed(2)} cm/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a(t)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aCmS2.toFixed(2)} cm/s²</span>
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
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            t=0
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(tTarget);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            x=+{targetXCm} cm ({tTarget.toFixed(2)}s)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(evalTimeS);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors"
          >
            t={evalTimeS} s
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>t={t.toFixed(2)} s</span>
            <input
              type="range"
              min={0}
              max={26}
              step={0.05}
              value={t}
              onChange={(e) => {
                setIsPlaying(false);
                setT(Number(e.target.value));
              }}
              className="w-28 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
