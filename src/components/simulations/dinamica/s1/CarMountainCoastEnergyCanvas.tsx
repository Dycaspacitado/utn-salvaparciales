import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CarMountainCoastEnergySimulationConfig } from '@/types/dinamica_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: CarMountainCoastEnergySimulationConfig;
}

export const CarMountainCoastEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 1500;
  const defaultKmh = config?.speedKmh ?? 90;
  const hSummit = config?.remainingHeightM ?? 20;
  const g = 10;

  const [speedKmh, setSpeedKmh] = useState<number>(defaultKmh);
  const [progress, setProgress] = useState<number>(0); // 0..1 hasta la altura alcanzada (tope en cima o hMax)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const v0Ms = speedKmh / 3.6; // 25 m/s
  const hMaxM = (v0Ms * v0Ms) / (2 * g); // 31.25 m
  const reachesSummit = hMaxM >= hSummit;
  const peakHeightM = Math.min(hSummit, hMaxM);
  const curHeightM = progress * peakHeightM;
  const curVMs = Math.sqrt(Math.max(0, v0Ms * v0Ms - 2 * g * curHeightM));

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.55;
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

    const leftX = isNarrow ? 36 : 56;
    const rightX = w - (isNarrow ? 32 : 56);
    const baseY = h * 0.80;
    const maxVisH = 36; // escala vertical hasta 36 m para mostrar cima (20 m) y d=31.25 m
    const mapY = (hm: number) => baseY - (hm / maxVisH) * (baseY - 48);

    const summitX = leftX + (rightX - leftX) * 0.68;
    const summitY = mapY(hSummit);

    // Montaña perfil suave desde (leftX, baseY) hasta (summitX, summitY) y meseta cima
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.35)' : 'rgba(203, 213, 225, 0.55)';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(leftX, baseY);
    ctx.lineTo(summitX, summitY);
    ctx.lineTo(rightX, summitY);
    ctx.lineTo(rightX, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(leftX, baseY);
    ctx.lineTo(summitX, summitY);
    ctx.lineTo(rightX, summitY);
    ctx.stroke();

    // Línea punteada cima h = 20 m
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(leftX, summitY);
    ctx.lineTo(summitX, summitY);
    ctx.stroke();

    // Línea de altura teórica máxima d = 31.25 m
    const yMaxTheory = mapY(Math.min(maxVisH, hMaxM));
    ctx.strokeStyle = reachesSummit ? '#10b981' : '#f43f5e';
    ctx.beginPath();
    ctx.moveTo(leftX, yMaxTheory);
    ctx.lineTo(rightX, yMaxTheory);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Cima: h = ${hSummit} m`, leftX + 6, summitY - 6);

    ctx.fillStyle = reachesSummit ? '#10b981' : '#f43f5e';
    ctx.fillText(
      `d máx = v₀²/(2g) = ${hMaxM.toFixed(2)} m (${reachesSummit ? 'Sí llega' : 'No llega'})`,
      leftX + 6,
      yMaxTheory - 6
    );
    ctx.restore();

    // Auto subiendo por la pendiente
    const slopeFrac = peakHeightM / hSummit;
    const carFrac = progress * slopeFrac;
    const cx = leftX + carFrac * (summitX - leftX);
    const cy = baseY - carFrac * (baseY - summitY);
    const angle = Math.atan2(summitY - baseY, summitX - leftX);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-18, -16, 36, 12, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(-10, -3, 3.5, 0, Math.PI * 2);
    ctx.arc(10, -3, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (curVMs > 0.3) {
      const vLen = Math.min(60, curVMs * 2);
      drawVectorArrow(
        ctx,
        cx,
        cy - 20,
        cx + Math.cos(angle) * vLen,
        cy - 20 + Math.sin(angle) * vLen,
        '#10b981',
        `v=${curVMs.toFixed(1)} m/s`,
        { labelPosition: 'above', labelOffset: 8 }
      );
    }
  }, [isDark, resizeTick, progress, hSummit, hMaxM, peakHeightM, reachesSummit, curVMs]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Inicial</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{v0Ms.toFixed(1)} m/s ({speedKmh} km/h)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">¿Alcanza Cima (20 m)?</span>
          <span className={`font-bold ${reachesSummit ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {reachesSummit ? 'Sí' : 'No'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura Máxima d</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{hMaxM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Actual ({mKg} kg)</span>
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
            {isPlaying ? 'Pausar' : 'Subir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            Ver Cima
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
          <span>v₀={speedKmh} km/h</span>
          <input
            type="range"
            min={54}
            max={108}
            step={9}
            value={speedKmh}
            onChange={(e) => setSpeedKmh(Number(e.target.value))}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
