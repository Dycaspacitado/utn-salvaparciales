import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaPhysicalPendulumDiscSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawTextWithSub,
} from './moaHelpers';

interface Props {
  config?: MoaPhysicalPendulumDiscSimulationConfig;
}

export const MoaPhysicalPendulumDiscCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const massKg = config?.massKg ?? 0.5;
  const radiusM = config?.radiusM ?? 0.14;
  const defDistM = config?.pivotDistM ?? 0.1;
  const g = config?.gravity ?? 10;

  const [distCm, setDistCm] = useState(Math.round(defDistM * 100));
  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setDistCm(Math.round(defDistM * 100));
    setT(0);
    setIsPlaying(false);
  }, [defDistM]);

  const dM = distCm / 100;
  const iO = 0.5 * massKg * radiusM * radiusM + massKg * dM * dM; // 0.0099 kg·m²
  const lEqM = (radiusM * radiusM) / (2 * dM) + dM; // 0.198 m = 19.8 cm
  const omega = Math.sqrt((massKg * g * dM) / iO); // 7.107 s^-1
  const period = (2 * Math.PI) / omega; // 0.8841 s

  const thMaxDeg = 10;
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
    const pivX = isCompact ? sceneW * 0.36 : sceneW * 0.45;
    const pivY = isCompact ? 105 : h * 0.36;

    const pxPerM = isCompact ? 340 : 600;
    const rPx = radiusM * pxPerM;
    const dPx = dM * pxPerM;
    const lEqPx = Math.min(isCompact ? sceneH - pivY - 26 : h - pivY - 46, lEqM * pxPerM);

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `T=${period.toFixed(3)} s | L eq=${(lEqM * 100).toFixed(1)} cm | d=${distCm} cm`,
        isDark
      );
    }

    // Centro de masa y centro de oscilación equivalentes
    const visAng = thRad * 1.8;
    const cmX = pivX + dPx * Math.sin(visAng);
    const cmY = pivY + dPx * Math.cos(visAng);
    const eqX = pivX + lEqPx * Math.sin(visAng);
    const eqY = pivY + lEqPx * Math.cos(visAng);

    // Disco rotado respecto a O (el centro geométrico del disco es CM)
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(14, 165, 233, 0.16)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cmX, cmY, rPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Vertical de equilibrio
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.45)';
    ctx.beginPath();
    ctx.moveTo(pivX, pivY - rPx * 0.4);
    ctx.lineTo(pivX, pivY + Math.max(lEqPx, dPx + rPx) + 12);
    ctx.stroke();
    ctx.setLineDash([]);

    // Segmento O -> CM -> L_eq
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pivX, pivY);
    ctx.lineTo(eqX, eqY);
    ctx.stroke();

    // Pivote O
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(pivX, pivY, 5, 0, Math.PI * 2);
    ctx.fill();

    // CM
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cmX, cmY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Punto equivalente L_eq
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(eqX, eqY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f43f5e';
    ctx.fillText('O (pivote)', pivX + 36, pivY - 2);
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(`CM (d=${distCm} cm)`, cmX + rPx + 10, cmY);
    ctx.fillStyle = '#10b981';
    ctx.textAlign = 'center';
    ctx.fillText(`L eq = ${(lEqM * 100).toFixed(1)} cm`, pivX, pivY + Math.max(lEqPx, dPx + rPx) + 20);
    ctx.restore();

    drawAnchoredSupport(ctx, pivX - 30, pivY - 2, pivX + 30, pivY - 2, isDark, 'top');

    if (!isCompact) {
      drawTextWithSub(ctx, `Disco R=${(radiusM * 100).toFixed(0)} cm, m=${(massKg * 1000).toFixed(0)} g  |  I`, 'O', ` = ${(iO * 1000).toFixed(2)}×10⁻³ kg·m²`, 18, 24, isDark ? '#e2e8f0' : '#0f172a', 11, 'left');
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
  }, [isDark, resizeTick, massKg, radiusM, distCm, dM, iO, lEqM, omega, period, thRad, thDotRadS, t]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período T</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{period.toFixed(3)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Longitud equivalente</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(lEqM * 100).toFixed(1)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia I(O) (Steiner)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(iO * 1000).toFixed(2)}×10⁻³ kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Frecuencia angular ω</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{omega.toFixed(2)} s⁻¹</span>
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
              setDistCm(Math.round(defDistM * 100));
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
            <span>d={distCm} cm</span>
            <input
              type="range"
              min={3}
              max={14}
              step={1}
              value={distCm}
              onChange={(e) => setDistCm(Number(e.target.value))}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
