import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BlockConstantForceEnergySimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: BlockConstantForceEnergySimulationConfig;
}

export const BlockConstantForceEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 100;
  const defaultF = config?.forceN ?? 200;
  const maxTime = config?.timeS ?? 5;

  const [forceN, setForceN] = useState<number>(defaultF);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const accel = forceN / mKg;
  const impulse = forceN * timeS;
  const velocity = accel * timeS;
  const distM = 0.5 * accel * timeS * timeS;
  const kineticJ = 0.5 * mKg * velocity * velocity;
  const maxDist = 0.5 * (forceN / mKg) * maxTime * maxTime;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 1.25;
        if (next >= maxTime) {
          setIsPlaying(false);
          return maxTime;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, maxTime]);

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

    // Pista superior/central
    const groundY = isNarrow ? h * 0.62 : h * 0.66;
    const padX = isNarrow ? 30 : 48;
    const sceneW = isNarrow ? w : w * 0.66;
    const trackW = sceneW - padX * 2 - 58;

    drawSurfaceWithHatching(ctx, 18, groundY, sceneW - 18, isDark, 'Plano horizontal sin rozamiento');

    const blockW = isNarrow ? 54 : 64;
    const blockH = isNarrow ? 38 : 44;
    const frac = maxDist > 0 ? distM / maxDist : 0;
    const bx = padX + frac * (trackW - blockW);
    const by = groundY - blockH;

    // Regla
    ctx.save();
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Δx = ${distM.toFixed(1)} m  (t = ${timeS.toFixed(2)} s)`, padX + trackW / 2, groundY + 20);
    ctx.restore();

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

    drawVectorArrow(ctx, bx + blockW, by + blockH / 2, bx + blockW + (isNarrow ? 46 : 64), by + blockH / 2, '#f43f5e', `F = ${forceN} N`, {
      labelPosition: 'above',
      labelOffset: 10,
    });
    if (velocity > 0.2) {
      drawVectorArrow(ctx, bx + blockW / 2, by - 14, bx + blockW / 2 + Math.min(76, velocity * 6), by - 14, '#10b981', `v = ${velocity.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    // Panel derecho de Impulso y Energía (o arriba en móvil)
    if (!isNarrow) {
      const px = sceneW + 10;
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
      ctx.fillText('Impulso vs Trabajo', px + 12, py + 24);

      const maxImp = forceN * maxTime;
      const maxEn = 0.5 * mKg * Math.pow((forceN / mKg) * maxTime, 2);

      // Barra Impulso
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(`I = F·t = ${impulse.toFixed(0)} N·s`, px + 12, py + 62);
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.fillRect(px + 12, py + 72, pw - 24, 18);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(px + 12, py + 72, (pw - 24) * (maxImp > 0 ? impulse / maxImp : 0), 18);

      // Barra Energía Cinética = Trabajo
      ctx.fillStyle = '#10b981';
      ctx.fillText(`LF = ΔEc = ${(kineticJ / 1000).toFixed(2)} kJ`, px + 12, py + 128);
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.fillRect(px + 12, py + 138, pw - 24, 18);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(px + 12, py + 138, (pw - 24) * (maxEn > 0 ? kineticJ / maxEn : 0), 18);

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`a = F/m = ${accel.toFixed(2)} m/s²`, px + 12, py + 190);
      ctx.fillText(`Ec = ½·m·v² = ${kineticJ.toFixed(0)} J`, px + 12, py + 208);
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.84)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 34, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`I = ${impulse.toFixed(0)} N·s  |  LF = ΔEc = ${(kineticJ / 1000).toFixed(2)} kJ`, w / 2, 30);
      ctx.restore();
    }
  }, [isDark, resizeTick, mKg, forceN, timeS, maxTime, accel, impulse, velocity, distM, maxDist, kineticJ]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{timeS.toFixed(2)} / {maxTime} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Impulso I = F·Δt</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{impulse.toFixed(0)} N·s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{velocity.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo LF = ΔEc</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{kineticJ.toFixed(0)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (timeS >= maxTime) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Impulsar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(maxTime);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            t = 5 s (Meta)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(0);
              setForceN(defaultF);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>F={forceN} N</span>
          <input
            type="range"
            min={50}
            max={400}
            step={25}
            value={forceN}
            onChange={(e) => setForceN(Number(e.target.value))}
            className="w-24 accent-rose-500"
          />
        </label>
      </div>
    </div>
  );
};
