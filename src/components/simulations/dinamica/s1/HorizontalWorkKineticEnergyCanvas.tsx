import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HorizontalWorkKineticEnergySimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: HorizontalWorkKineticEnergySimulationConfig;
}

export const HorizontalWorkKineticEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 10;
  const frN = config?.frictionN ?? 20;
  const v0Ms = config?.v0Ms ?? 4;
  const defaultF = config?.appliedForceN ?? 50;
  const distTarget = config?.distanceM ?? 8;

  const [appliedF, setAppliedF] = useState<number>(defaultF);
  const [posM, setPosM] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const netF = appliedF - frN;
  const workNet = netF * posM;
  const ec0 = 0.5 * mKg * v0Ms * v0Ms; // 80 J
  const ecCur = Math.max(0, ec0 + workNet);
  const vCur = Math.sqrt((2 * ecCur) / mKg);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPosM((prev) => {
        const next = prev + dt * 2.4;
        if (next >= distTarget) {
          setIsPlaying(false);
          return distTarget;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, distTarget]);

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
    const sceneW = isNarrow ? w : w * 0.67;

    const groundY = isNarrow ? h * 0.65 : h * 0.68;
    const padX = isNarrow ? 34 : 52;
    const trackW = sceneW - padX * 2 - 40;

    drawSurfaceWithHatching(ctx, 18, groundY, sceneW - 18, isDark, `Plano rugoso (fr = ${frN} N) | d = ${posM.toFixed(1)} / ${distTarget} m`);

    const blockW = isNarrow ? 48 : 58;
    const blockH = isNarrow ? 36 : 42;
    const bx = padX + (posM / distTarget) * (trackW - blockW);
    const by = groundY - blockH;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, blockW, blockH, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${mKg} kg`, bx + blockW / 2, by + blockH / 2);
    ctx.restore();

    drawVectorArrow(ctx, bx + blockW, by + blockH / 2, bx + blockW + Math.min(72, appliedF * 1.1), by + blockH / 2, '#f43f5e', `F=${appliedF} N`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, bx, groundY - 6, bx - 32, groundY - 6, '#f97316', `fr=${frN} N`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, bx + blockW / 2, by - 16, bx + blockW / 2 + Math.min(72, vCur * 7), by - 16, '#10b981', `v=${vCur.toFixed(2)} m/s`, {
      labelPosition: 'above',
      labelOffset: 8,
    });

    if (!isNarrow) {
      const px = sceneW + 8;
      const pw = w - px - 14;
      const py = 18;
      const ph = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.78)' : 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Teorema Trabajo-Energía', px + 12, py + 24);

      const maxE = Math.max(400, ec0 + Math.abs(appliedF - frN) * distTarget);
      const bars = [
        { lbl: `Ec₀ = ${ec0.toFixed(0)} J`, val: ec0, c: '#38bdf8' },
        { lbl: `L(R) = ${workNet.toFixed(0)} J`, val: workNet, c: '#fbbf24' },
        { lbl: `Ec = ${ecCur.toFixed(0)} J`, val: ecCur, c: '#10b981' },
      ];
      bars.forEach((b, i) => {
        const y = py + 62 + i * 64;
        ctx.fillStyle = b.c;
        ctx.fillText(b.lbl, px + 12, y);
        ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.fillRect(px + 12, y + 10, pw - 24, 16);
        ctx.fillStyle = b.c;
        ctx.fillRect(px + 12, y + 10, Math.max(0, (pw - 24) * (b.val / maxE)), 16);
      });
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.84)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 32, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Ec₀=80 J + L(R)=${workNet.toFixed(0)} J = Ec=${ecCur.toFixed(0)} J`, w / 2, 29);
      ctx.restore();
    }
  }, [isDark, resizeTick, mKg, frN, appliedF, posM, distTarget, workNet, ec0, ecCur, vCur]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza Resultante R</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{netF.toFixed(0)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo Total LR</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{workNet.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Cinética Ec</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{ecCur.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vCur.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (posM >= distTarget) setPosM(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Avanzar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPosM(distTarget);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            d = 8 m (Meta)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPosM(0);
              setAppliedF(defaultF);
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
            min={20}
            max={90}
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
