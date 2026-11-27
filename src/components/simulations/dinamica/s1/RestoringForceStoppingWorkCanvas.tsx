import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RestoringForceStoppingWorkSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: RestoringForceStoppingWorkSimulationConfig;
}

export const RestoringForceStoppingWorkCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 5;
  const defaultV0 = config?.v0Ms ?? 6;
  const kNm = config?.kNm ?? 20;

  const [v0Ms, setV0Ms] = useState<number>(defaultV0);
  const [phase, setPhase] = useState<number>(Math.PI / 2); // 0 en x=0, PI/2 en detención x=d
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const omega = Math.sqrt(kNm / mKg); // 2 rad/s
  const dStop = v0Ms / omega; // 3 m para v0=6
  const curX = dStop * Math.sin(phase);
  const curV = v0Ms * Math.cos(phase);
  const curFx = -kNm * curX;
  const curWork = -0.5 * kNm * curX * curX; // -10 x^2 J

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((prev) => {
        const next = prev + dt * 1.4;
        if (next >= Math.PI / 2) {
          setIsPlaying(false);
          return Math.PI / 2;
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

    // Gráfico F(x) = -20 x arriba
    const gx0 = isNarrow ? 44 : 64;
    const gw = w - gx0 - (isNarrow ? 26 : 44);
    const gTop = 26;
    const gBot = isNarrow ? h * 0.50 : h * 0.52;
    const maxD = Math.max(4, dStop);
    const fMin = -kNm * maxD;

    const mapGX = (xv: number) => gx0 + (xv / maxD) * gw;
    const mapGF = (fv: number) => gTop + (fv / fMin) * (gBot - gTop);

    ctx.save();
    // Área triangular sombreada del trabajo negativo
    ctx.fillStyle = 'rgba(244, 63, 94, 0.24)';
    ctx.beginPath();
    ctx.moveTo(gx0, gTop);
    ctx.lineTo(mapGX(curX), mapGF(curFx));
    ctx.lineTo(mapGX(curX), gTop);
    ctx.closePath();
    ctx.fill();

    // Ejes F(x)
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx0, gTop);
    ctx.lineTo(gx0, gBot + 8);
    ctx.moveTo(gx0, gTop);
    ctx.lineTo(gx0 + gw + 6, gTop);
    ctx.stroke();

    // Recta F(x) = -20x
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(gx0, gTop);
    ctx.lineTo(mapGX(dStop), mapGF(-kNm * dStop));
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(mapGX(curX), mapGF(curFx), 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = w < 480 ? 'bold 10px "JetBrains Mono", monospace' : 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      w < 480 ? `Fx = -20x | L(F) = ${curWork.toFixed(1)} J` : `Fx(x) = -20·x (N)  |  Área = LF = ${curWork.toFixed(1)} J`,
      Math.min(gx0 + 10, w - 190),
      gBot
    );
    ctx.textAlign = 'right';
    ctx.fillText('0', gx0 - 6, gTop + 4);
    ctx.fillText(`${(-kNm * dStop).toFixed(0)}`, gx0 - 6, mapGF(-kNm * dStop) + 4);
    ctx.textAlign = 'center';
    ctx.fillText(`d=${dStop.toFixed(1)}m`, mapGX(dStop), gTop - 8);
    ctx.restore();

    // Pista inferior
    const groundY = h * 0.82;
    drawSurfaceWithHatching(ctx, 18, groundY, w - 18, isDark, `Detención en d = ${dStop.toFixed(2)} m (L = -10·d² = ${(-10 * dStop * dStop).toFixed(0)} J)`);

    const bx = mapGX(curX) - 20;
    const by = groundY - 34;
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, 40, 34, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${mKg}kg`, bx + 20, by + 17);
    ctx.restore();

    if (curX > 0.05) {
      drawVectorArrow(ctx, bx, by + 17, bx - Math.min(60, Math.abs(curFx) * 0.9), by + 17, '#f43f5e', `F=${curFx.toFixed(0)} N`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
    if (curV > 0.1) {
      drawVectorArrow(ctx, bx + 20, by - 10, bx + 20 + curV * 8, by - 10, '#10b981', `v=${curV.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
  }, [isDark, resizeTick, mKg, kNm, dStop, curX, curV, curFx, curWork]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición x</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{curX.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza Fx = -20x</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{curFx.toFixed(1)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo L = -10x²</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{curWork.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Distancia Detención d</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{dStop.toFixed(2)} m</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (phase >= Math.PI / 2) setPhase(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Frenar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(Math.PI / 2);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            x = d (Meta)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(0);
              setV0Ms(defaultV0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>v₀={v0Ms} m/s</span>
          <input
            type="range"
            min={2}
            max={8}
            step={1}
            value={v0Ms}
            onChange={(e) => setV0Ms(Number(e.target.value))}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
