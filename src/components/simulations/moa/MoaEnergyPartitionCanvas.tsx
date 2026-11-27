import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaEnergyPartitionSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawMassBox,
  drawTextWithSub,
  drawVerticalSpring,
} from './moaHelpers';

interface Props {
  config?: MoaEnergyPartitionSimulationConfig;
}

export const MoaEnergyPartitionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const ampCm = config?.amplitudeCm ?? 10;
  const omega = config?.omegaRadS ?? 4;
  const phi = config?.phaseRad ?? 0;

  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setT(0);
    setIsPlaying(false);
  }, [ampCm, omega, phi]);

  const period = (2 * Math.PI) / omega;
  const ratio = Math.cos(omega * t + phi); // x / A
  const xCm = ampCm * ratio;
  const epFrac = ratio * ratio; // Ep / EM = (x/A)^2
  const ecFrac = 1 - epFrac; // Ec / EM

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

  const jumpToRatio = (targetCos: number) => {
    setIsPlaying(false);
    const angle = Math.acos(targetCos);
    let tNew = (angle - phi) / omega;
    while (tNew < 0) tNew += period;
    setT(tNew);
  };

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

    const sceneW = isCompact ? w : w * 0.44;
    const sceneH = isCompact ? h * 0.46 : h;
    const cx = sceneW * 0.48;
    const ceilY = isCompact ? 48 : 40;
    const eqY = isCompact ? sceneH * 0.62 : h * 0.56;
    const ampPx = isCompact ? 42 : 84;
    const massY = eqY + ratio * ampPx;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `x/A=${ratio.toFixed(2)} | Ec=${(ecFrac * 100).toFixed(0)}% Em | Ep=${(epFrac * 100).toFixed(0)}% Em`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, cx - 48, ceilY, cx + 48, ceilY, isDark, 'top');
    ctx.save();
    ctx.setLineDash([4, 4]);
    [
      { y: eqY - ampPx, txt: '-A', col: '#f59e0b' },
      { y: eqY, txt: 'x=0', col: '#38bdf8' },
      { y: eqY + ampPx, txt: '+A', col: '#f59e0b' },
    ].forEach((m) => {
      ctx.strokeStyle = m.col;
      ctx.beginPath();
      ctx.moveTo(cx - 42, m.y);
      ctx.lineTo(cx + 42, m.y);
      ctx.stroke();
      ctx.fillStyle = m.col;
      ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(m.txt, cx + 48, m.y);
    });
    ctx.restore();

    drawVerticalSpring(ctx, cx, ceilY, massY - 16, 9, 18, '#38bdf8');
    drawMassBox(ctx, cx, massY, 44, 30, 'm', isDark, '#38bdf8');

    // Panel derecho: Parábolas E(x) + barras de reparto energético
    const px = isCompact ? 12 : sceneW + 6;
    const py = isCompact ? sceneH + 10 : 18;
    const pw = isCompact ? w - 24 : w - px - 14;
    const ph = isCompact ? h - py - 12 : h - 36;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 10);
    ctx.fill();
    ctx.stroke();

    const innerX = px + 16;
    const innerW = pw - 32;
    const barSectionH = isCompact ? 54 : 76;
    const graphTop = py + 24;
    const graphH = Math.max(80, ph - barSectionH - 42);
    const graphBot = graphTop + graphH;

    // Título del panel
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Energía en función de x ∈ [-A, +A]', innerX, py + 14);

    // Eje x y línea E_M
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(innerX, graphBot);
    ctx.lineTo(innerX + innerW, graphBot);
    ctx.moveTo(innerX + innerW / 2, graphTop);
    ctx.lineTo(innerX + innerW / 2, graphBot);
    ctx.stroke();

    // Línea horizontal E_M
    ctx.strokeStyle = '#f59e0b';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(innerX, graphTop + 8);
    ctx.lineTo(innerX + innerW, graphTop + 8);
    ctx.stroke();
    ctx.setLineDash([]);

    const curveH = graphH - 12;
    // Parábola Ep = E_M (x/A)^2
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const u = -1 + (2 * i) / 80;
      const gx = innerX + ((u + 1) / 2) * innerW;
      const gy = graphBot - u * u * curveH;
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.stroke();

    // Parábola Ec = E_M (1 - (x/A)^2)
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const u = -1 + (2 * i) / 80;
      const gx = innerX + ((u + 1) / 2) * innerW;
      const gy = graphBot - (1 - u * u) * curveH;
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.stroke();

    // Puntos actuales sobre ambas parábolas
    const curGx = innerX + ((ratio + 1) / 2) * innerW;
    const epGy = graphBot - epFrac * curveH;
    const ecGy = graphBot - ecFrac * curveH;

    ctx.strokeStyle = isDark ? 'rgba(248, 250, 252, 0.35)' : 'rgba(15, 23, 42, 0.35)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(curGx, graphTop + 8);
    ctx.lineTo(curGx, graphBot);
    ctx.stroke();
    ctx.setLineDash([]);

    [
      { y: epGy, col: '#38bdf8' },
      { y: ecGy, col: '#10b981' },
    ].forEach((pt) => {
      ctx.fillStyle = pt.col;
      ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(curGx, pt.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Barras de fracción energética abajo del gráfico
    const barY = graphBot + 18;
    const barW = Math.max(40, innerW - 110);
    const barH = 12;

    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Ec ${(ecFrac * 100).toFixed(0)}%`, innerX, barY + 6);
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.fillRect(innerX + 86, barY, barW, barH);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(innerX + 86, barY, Math.max(2, barW * ecFrac), barH);

    const barY2 = barY + 20;
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`Ep ${(epFrac * 100).toFixed(0)}%`, innerX, barY2 + 6);
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.fillRect(innerX + 86, barY2, barW, barH);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(innerX + 86, barY2, Math.max(2, barW * epFrac), barH);

    ctx.restore();

    if (!isCompact) {
      drawTextWithSub(ctx, `x = ${xCm.toFixed(2)} cm  |  x/A = ${ratio.toFixed(3)}`, '', '', 18, h - 20, isDark ? '#cbd5e1' : '#334155', 11, 'left');
    }
  }, [isDark, resizeTick, ampCm, ratio, xCm, epFrac, ecFrac]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición relativa x/A</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{ratio.toFixed(3)} ({xCm.toFixed(2)} cm)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fracción Cinética Ec/Eₘ</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(ecFrac * 100).toFixed(1)}% ({ecFrac.toFixed(3)} Eₘ)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fracción Potencial Ep/Eₘ</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(epFrac * 100).toFixed(1)}% ({epFrac.toFixed(3)} Eₘ)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Mecánica</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">100% Eₘ = Ec + Ep</span>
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
            Reset
          </button>
          <button
            type="button"
            onClick={() => jumpToRatio(0.5)}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            x = A/2 (75% / 25%)
          </button>
          <button
            type="button"
            onClick={() => jumpToRatio(Math.SQRT1_2)}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            x = +A√2/2 (Ec=Ep)
          </button>
          <button
            type="button"
            onClick={() => jumpToRatio(-Math.SQRT1_2)}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors"
          >
            x = -A√2/2 (Ec=Ep)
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
        </div>
      </div>
    </div>
  );
};
