import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { StackedBlocksMaxStaticWorkSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: StackedBlocksMaxStaticWorkSimulationConfig;
}

export const StackedBlocksMaxStaticWorkCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 5;
  const m2 = config?.m2Kg ?? 10;
  const muS = config?.muS ?? 0.3;
  const muK = config?.muK ?? 0.2;
  const durationMax = config?.durationS ?? 6;
  const g = 10;

  const fMaxNoSlip = (m1 + m2) * muS * g; // 45 N
  const [appliedF, setAppliedF] = useState<number>(fMaxNoSlip);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const slips = appliedF > fMaxNoSlip + 0.01;
  const a1 = slips ? muK * g : appliedF / (m1 + m2);
  const a2 = slips ? (appliedF - muK * m1 * g) / m2 : a1;
  const d1 = 0.5 * a1 * timeS * timeS;
  const d2 = 0.5 * a2 * timeS * timeS;
  const workF = appliedF * d2;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 1.4;
        if (next >= durationMax) {
          setIsPlaying(false);
          return durationMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, durationMax]);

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

    const groundY = h * 0.72;
    const padX = isNarrow ? 54 : 84;
    const maxScaleDist = 75; // m
    const trackPx = w - padX - (isNarrow ? 34 : 60);

    drawSurfaceWithHatching(ctx, 18, groundY, w - 18, isDark, 'Piso horizontal sin roce | Roce entre 1 y 2 (μe=0,3, μc=0,2)');

    const b2W = isNarrow ? 76 : 92;
    const b2H = isNarrow ? 38 : 46;
    const b1W = isNarrow ? 44 : 54;
    const b1H = isNarrow ? 30 : 36;

    const x2 = padX + Math.min(1, d2 / maxScaleDist) * (trackPx - b2W);
    const y2 = groundY - b2H;
    // Posición relativa de 1 sobre 2 (si patina, se retrasa hacia la izquierda)
    const relSlipPx = slips ? Math.min(b2W * 0.48, (d2 - d1) * 2.5) : 0;
    const x1 = x2 + (b2W - b1W) / 2 - relSlipPx;
    const y1 = y2 - b1H;

    // Bloque 2
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x2, y2, b2W, b2H, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`2 (${m2} kg)`, x2 + b2W / 2, y2 + b2H / 2);

    // Bloque 1
    ctx.fillStyle = slips
      ? isDark ? 'rgba(244, 63, 94, 0.26)' : '#fecdd3'
      : isDark ? 'rgba(16, 185, 129, 0.24)' : '#bbf7d0';
    ctx.strokeStyle = slips ? '#e11d48' : '#059669';
    ctx.beginPath();
    ctx.roundRect(x1, y1, b1W, b1H, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText(`1 (${m1}kg)`, x1 + b1W / 2, y1 + b1H / 2);
    ctx.restore();

    // Fuerza F empujando desde la izquierda sobre el bloque 2 (como en el PDF)
    drawVectorArrow(ctx, x2 - 44, y2 + b2H / 2, x2 - 2, y2 + b2H / 2, '#f43f5e', `F = ${appliedF.toFixed(0)} N`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    // Roce estático/cinético que acelera al bloque 1
    const fr1 = m1 * a1;
    drawVectorArrow(ctx, x1 + b1W / 2, y2 - 2, x1 + b1W / 2 + 34, y2 - 2, '#fbbf24', `fr=${fr1.toFixed(0)} N`, {
      labelPosition: 'right',
      labelOffset: 8,
    });

    // Estado superior
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = slips ? '#f43f5e' : '#10b981';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(14, 12, w - 28, 36, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = slips ? '#fb7185' : '#10b981';
    ctx.font = `bold ${isNarrow ? 10 : 11}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(
      slips
        ? `¡DESLIZA! F > Fmáz=45 N (a₁=${a1.toFixed(1)} < a₂=${a2.toFixed(1)} m/s²)`
        : `SIN DESLIZAMIENTO (Fmáx=45 N) | d=${d2.toFixed(1)} m | LF=${workF.toFixed(0)} J`,
      w / 2,
      34
    );
    ctx.restore();
  }, [isDark, resizeTick, m1, m2, appliedF, timeS, slips, a1, a2, d1, d2, workF]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{timeS.toFixed(2)} / {durationMax} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración (a₁ / a₂)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{a1.toFixed(2)} / {a2.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Distancia bloque 2</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{d2.toFixed(1)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo LF (6 s)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{workF.toFixed(0)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              if (timeS >= durationMax) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Empujar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setAppliedF(fMaxNoSlip);
              setTimeS(durationMax);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            Fmáx=45 N, t=6 s
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(0);
              setAppliedF(fMaxNoSlip);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>F={appliedF} N</span>
          <input
            type="range"
            min={15}
            max={75}
            step={5}
            value={appliedF}
            onChange={(e) => setAppliedF(Number(e.target.value))}
            className="w-24 accent-rose-500"
          />
        </label>
      </div>
    </div>
  );
};
