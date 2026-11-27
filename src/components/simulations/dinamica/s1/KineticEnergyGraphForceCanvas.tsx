import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { KineticEnergyGraphForceSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: KineticEnergyGraphForceSimulationConfig;
}

export const KineticEnergyGraphForceCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 0.5;
  const [posX, setPosX] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const evalAt = (x: number) => {
    if (x <= 1) {
      const ec = 0.25;
      return { ec, fx: 0, v: Math.sqrt((2 * ec) / mKg) };
    }
    if (x <= 2) {
      const ec = 0.25 + 2 * (x - 1);
      return { ec, fx: 2, v: Math.sqrt((2 * ec) / mKg) };
    }
    const ec = Math.max(0, 2.25 - 0.75 * (x - 2));
    return { ec, fx: -0.75, v: Math.sqrt((2 * ec) / mKg) };
  };

  const cur = evalAt(posX);
  const impulseTotal = mKg * (0 - evalAt(0).v); // -0.5 kg·m/s

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPosX((prev) => {
        const next = prev + dt * 1.1;
        if (next >= 5) {
          setIsPlaying(false);
          return 5;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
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
    const isNarrow = w < 620;

    // Dos gráficos: Ec(x) y Fx(x)
    const drawGraphs = () => {
      const topY = 22;
      const gH = isNarrow ? h * 0.24 : h * 0.50;

      // Gráfico 1: Ec(x)
      const g1X = isNarrow ? 38 : 48;
      const g1W = isNarrow ? w - 62 : w * 0.42;
      const g1Y0 = topY + gH;
      const mapX1 = (xv: number) => g1X + (xv / 5) * g1W;
      const mapEc = (ev: number) => g1Y0 - (ev / 2.6) * gH;

      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(g1X, topY);
      ctx.lineTo(g1X, g1Y0);
      ctx.lineTo(g1X + g1W + 6, g1Y0);
      ctx.stroke();

      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(mapX1(0), mapEc(0.25));
      ctx.lineTo(mapX1(1), mapEc(0.25));
      ctx.lineTo(mapX1(2), mapEc(2.25));
      ctx.lineTo(mapX1(5), mapEc(0));
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(mapX1(posX), mapEc(cur.ec), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Ec (J)', g1X + 4, topY + 6);
      ctx.textAlign = 'center';
      [0, 1, 2, 5].forEach((xv) => ctx.fillText(`${xv}`, mapX1(xv), g1Y0 + 12));
      ctx.textAlign = 'right';
      ctx.fillText('2,25', g1X - 4, mapEc(2.25) + 3);
      ctx.fillText('0,25', g1X - 4, mapEc(0.25) + 3);

      // Gráfico 2: Fx(x) = dEc/dx
      const g2Top = isNarrow ? g1Y0 + 26 : topY;
      const g2X = isNarrow ? 38 : w * 0.54;
      const g2W = isNarrow ? w - 62 : w * 0.41;
      const g2H = isNarrow ? h * 0.22 : gH;
      const g2ZeroY = g2Top + g2H * 0.68;
      const mapX2 = (xv: number) => g2X + (xv / 5) * g2W;
      const mapFx = (fv: number) => g2ZeroY - (fv / 2.4) * (g2H * 0.62);

      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(g2X, g2Top);
      ctx.lineTo(g2X, g2Top + g2H);
      ctx.moveTo(g2X, g2ZeroY);
      ctx.lineTo(g2X + g2W + 6, g2ZeroY);
      ctx.stroke();

      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(mapX2(0), mapFx(0));
      ctx.lineTo(mapX2(1), mapFx(0));
      ctx.moveTo(mapX2(1), mapFx(2));
      ctx.lineTo(mapX2(2), mapFx(2));
      ctx.moveTo(mapX2(2), mapFx(-0.75));
      ctx.lineTo(mapX2(5), mapFx(-0.75));
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(mapX2(posX), mapFx(cur.fx), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.textAlign = 'left';
      ctx.fillText('Fx (N) = dEc/dx', g2X + 4, g2Top + 8);
      ctx.textAlign = 'right';
      ctx.fillText('+2', g2X - 4, mapFx(2) + 3);
      ctx.fillText('-0,75', g2X - 4, mapFx(-0.75) + 3);
      ctx.restore();
    };

    drawGraphs();

    // Pista inferior
    const trackY = h * 0.85;
    const padX = isNarrow ? 34 : 52;
    const trackW = w - padX * 2;
    drawSurfaceWithHatching(ctx, 18, trackY, w - 18, isDark, `m = 500 g | I(0→5 m) = ${impulseTotal.toFixed(1)} kg·m/s î`);

    const blockW = 42;
    const blockH = 26;
    const bx = padX + (posX / 5) * (trackW - blockW);
    const by = trackY - blockH;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, blockW, blockH, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('0.5kg', bx + blockW / 2, by + blockH / 2);
    ctx.restore();

    if (cur.v > 0.05) {
      drawVectorArrow(ctx, bx + blockW, by - 8, bx + blockW + cur.v * 14, by - 8, '#38bdf8', `v=${cur.v.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 6,
      });
    }
    if (Math.abs(cur.fx) > 0.05) {
      drawVectorArrow(ctx, bx + blockW / 2, by + blockH / 2, bx + blockW / 2 + cur.fx * 22, by + blockH / 2, '#f43f5e', `Fx=${cur.fx} N`, {
        labelPosition: 'below',
        labelOffset: 8,
      });
    }
  }, [isDark, resizeTick, posX, cur, impulseTotal]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición x</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{posX.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza Fx(x)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{cur.fx.toFixed(2)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Cinética Ec</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{cur.ec.toFixed(2)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(x)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{cur.v.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => {
              if (posX >= 5) setPosX(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Avanzar'}
          </button>
          {[0, 1, 2, 5].map((xv) => (
            <button
              key={xv}
              onClick={() => {
                setIsPlaying(false);
                setPosX(xv);
              }}
              className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-sky-500/20"
            >
              x={xv}m
            </button>
          ))}
          <button
            onClick={() => {
              setIsPlaying(false);
              setPosX(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>x={posX.toFixed(2)} m</span>
          <input
            type="range"
            min={0}
            max={5}
            step={0.05}
            value={posX}
            onChange={(e) => {
              setIsPlaying(false);
              setPosX(Number(e.target.value));
            }}
            className="w-24 accent-emerald-500"
          />
        </label>
      </div>
    </div>
  );
};
