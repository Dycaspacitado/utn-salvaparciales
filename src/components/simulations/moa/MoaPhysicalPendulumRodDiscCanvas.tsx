import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaPhysicalPendulumRodDiscSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawTextWithSub,
} from './moaHelpers';

interface Props {
  config?: MoaPhysicalPendulumRodDiscSimulationConfig;
}

export const MoaPhysicalPendulumRodDiscCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const rodMass = config?.rodMassKg ?? 0.2;
  const rodLength = config?.rodLengthM ?? 1.4;
  const discMass = config?.discMassKg ?? 1.0;
  const discRadius = config?.discRadiusM ?? 0.1;
  const defD = config?.discDistM ?? 1.024;
  const g = config?.gravity ?? 10;

  const [dM, setDM] = useState(defD);
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setDM(defD);
    setT(0);
    setIsPlaying(false);
  }, [defD]);

  const iRodE = (1 / 3) * rodMass * rodLength * rodLength;
  const iDiscE = 0.5 * discMass * discRadius * discRadius + discMass * dM * dM;
  const iTotalE = iRodE + iDiscE; // 1.1842 kg*m^2
  const mTotal = rodMass + discMass;
  const dCm = (rodMass * (rodLength / 2) + discMass * dM) / mTotal;
  const torqueFactor = (rodMass * (rodLength / 2) + discMass * dM) * g; // 11.64 N*m
  const omega = Math.sqrt(torqueFactor / iTotalE);
  const period = (2 * Math.PI) / omega; // 2.004 s ≈ 2 s

  const thMaxDeg = 8;
  const thRad = ((thMaxDeg * Math.PI) / 180) * Math.cos(omega * t);
  const thDotRadS = -((thMaxDeg * Math.PI) / 180) * omega * Math.sin(omega * t);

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
    const pivX = isCompact ? sceneW * 0.34 : sceneW * 0.45;
    const pivY = isCompact ? 54 : 52;
    const rodPx = isCompact ? Math.min(138, sceneH * 0.58) : Math.min(280, h * 0.65);
    const pxPerM = rodPx / rodLength;
    const discDistPx = dM * pxPerM;
    const discRadPx = Math.max(10, discRadius * pxPerM);
    const cmDistPx = dCm * pxPerM;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `IE=${iTotalE.toFixed(3)} kg·m² | T=${period.toFixed(2)} s | d=${dM.toFixed(3)} m`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, pivX - 36, pivY, pivX + 36, pivY, isDark, 'top');

    const visAng = thRad * 2.2;
    const tipX = pivX + rodPx * Math.sin(visAng);
    const tipY = pivY + rodPx * Math.cos(visAng);
    const discX = pivX + discDistPx * Math.sin(visAng);
    const discY = pivY + discDistPx * Math.cos(visAng);
    const cmX = pivX + cmDistPx * Math.sin(visAng);
    const cmY = pivY + cmDistPx * Math.cos(visAng);

    ctx.save();
    // Vertical de equilibrio
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(100, 116, 139, 0.4)';
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(pivX, pivY + rodPx + 14);
    ctx.stroke();
    ctx.setLineDash([]);

    // Varilla rígida
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    // Disco de masa M montado a distancia d de E
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(14, 165, 233, 0.28)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(discX, discY, discRadPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pivote E y CM del conjunto
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(pivX, pivY, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cmX, cmY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f43f5e';
    ctx.fillText('E (pivote)', pivX + 42, pivY);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(isCompact ? `M (${dM.toFixed(2)} m)` : `Disco M (${dM.toFixed(3)} m)`, discX + discRadPx + 14, discY);
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.textAlign = 'right';
    ctx.fillText('CM total', cmX - 10, cmY - 6);
    ctx.restore();

    if (!isCompact) {
      drawTextWithSub(ctx, `Varilla (${rodMass} kg, ${rodLength} m) + Disco (${discMass} kg, R=${discRadius} m)`, '', '', 18, 24, isDark ? '#e2e8f0' : '#0f172a', 10.5, 'left');
      drawTextWithSub(ctx, 'I', 'E', ` = ${iTotalE.toFixed(4)} kg·m²  |  T = ${period.toFixed(3)} s`, 18, h - 20, '#10b981', 11, 'left');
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
          fn: (tau) => thMaxDeg * Math.cos(omega * tau),
          maxAbs: thMaxDeg,
          color: '#38bdf8',
          label: 'θ(t) [°]',
          valueText: `${((thRad * 180) / Math.PI).toFixed(2)}°`,
        },
        {
          fn: (tau) => -thMaxDeg * omega * Math.sin(omega * tau),
          maxAbs: thMaxDeg * omega,
          color: '#10b981',
          label: 'θ̇(t) [°/s]',
          valueText: `${((thDotRadS * 180) / Math.PI).toFixed(1)} °/s`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, rodMass, rodLength, discMass, discRadius, dM, iTotalE, dCm, omega, period, thRad, thDotRadS, t]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia total I(E)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{iTotalE.toFixed(4)} kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período T</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{period.toFixed(3)} s (≈ 2 s)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Par gravitatorio m·g·d</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{torqueFactor.toFixed(2)} N·m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Frecuencia angular ω</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{omega.toFixed(3)} s⁻¹</span>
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
              setDM(defD);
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
            <span>d={dM.toFixed(3)} m</span>
            <input
              type="range"
              min={0.3}
              max={1.3}
              step={0.02}
              value={dM}
              onChange={(e) => setDM(Number(e.target.value))}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
