import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SledRampKineticHeightSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: SledRampKineticHeightSimulationConfig;
}

export const SledRampKineticHeightCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultKmh = config?.speedKmh ?? 72;
  const g = 10;

  const [speedKmh, setSpeedKmh] = useState<number>(defaultKmh);
  const [progress, setProgress] = useState<number>(1); // 0 en A (arriba), 1 en B (abajo)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const vTargetMs = speedKmh / 3.6;
  const reqHeightM = (vTargetMs * vTargetMs) / (2 * g); // 20 m para 72 km/h

  // Perfil suave de la rampa del PDF: yNorm(s) de 1 (en A) a 0 (en B)
  const heightFracAt = (s: number) => {
    if (s <= 0.18) return 1;
    if (s >= 0.72) return 0;
    const u = (s - 0.18) / (0.72 - 0.18);
    return 0.5 * (1 + Math.cos(Math.PI * u));
  };

  const curHFrac = heightFracAt(progress);
  const curHeightM = reqHeightM * curHFrac;
  const curVMs = Math.sqrt(Math.max(0, 2 * g * (reqHeightM - curHeightM)));

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.45;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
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

    const leftX = isNarrow ? 36 : 64;
    const rightX = w - (isNarrow ? 26 : 54);
    const baseY = h * 0.78;
    const topY = Math.max(44, baseY - Math.min(180, (reqHeightM / 45) * 180));
    const spanX = rightX - leftX;

    drawSurfaceWithHatching(ctx, 18, baseY, w - 18, isDark, 'Sin rozamiento: m·g·h = ½·m·v²');

    // Línea vertical de cota h a la izquierda (igual al dibujo del PDF)
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(leftX - 10, topY);
    ctx.lineTo(leftX - 10, baseY);
    ctx.moveTo(leftX - 15, topY);
    ctx.lineTo(leftX - 5, topY);
    ctx.moveTo(leftX - 15, baseY);
    ctx.lineTo(leftX - 5, baseY);
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`h=${reqHeightM.toFixed(1)}m`, leftX - 14, (topY + baseY) / 2);

    // Curva de la pista A -> B
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const s = i / 80;
      const px = leftX + s * spanX;
      const py = baseY - heightFracAt(s) * (baseY - topY);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Etiquetas A y B
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', leftX + spanX * 0.1, topY - 12);
    ctx.fillText('B', leftX + spanX * 0.85, baseY - 36);
    ctx.restore();

    // Trineo en la pista
    const sx = leftX + progress * spanX;
    const sy = baseY - heightFracAt(progress) * (baseY - topY);
    const ds = 0.01;
    const syNext = baseY - heightFracAt(Math.min(1, progress + ds)) * (baseY - topY);
    const angle = Math.atan2(syNext - sy, ds * spanX);

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(angle);
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-18, -18, 36, 14, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-10, -3, 3, 0, Math.PI * 2);
    ctx.arc(10, -3, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
    ctx.restore();

    if (curVMs > 0.3) {
      const vxLen = Math.min(68, curVMs * 2.5);
      drawVectorArrow(
        ctx,
        sx,
        sy - 24,
        sx + Math.cos(angle) * vxLen,
        sy - 24 + Math.sin(angle) * vxLen,
        '#10b981',
        `v=${curVMs.toFixed(1)} m/s`,
        { labelPosition: 'above', labelOffset: 8 }
      );
    }
  }, [isDark, resizeTick, progress, reqHeightM, curVMs]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Meta (B)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vTargetMs.toFixed(1)} m/s ({speedKmh} km/h)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura Requerida h</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{reqHeightM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura Actual</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{curHeightM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Actual</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{curVMs.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Lanzar desde A'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
              setSpeedKmh(defaultKmh);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>v={speedKmh} km/h</span>
          <input
            type="range"
            min={36}
            max={108}
            step={9}
            value={speedKmh}
            onChange={(e) => setSpeedKmh(Number(e.target.value))}
            className="w-24 accent-emerald-500"
          />
        </label>
      </div>
    </div>
  );
};
