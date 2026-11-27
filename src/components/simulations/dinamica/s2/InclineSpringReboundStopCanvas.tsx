import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { InclineSpringReboundStopSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: InclineSpringReboundStopSimulationConfig;
}

export const InclineSpringReboundStopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 10;
  const angleDeg = config?.angleDeg ?? 37;
  const k = config?.springKNm ?? 440;
  const dxMax = config?.compressionM ?? 1;
  const muC = config?.muC ?? 0.2;
  const g = config?.gravity ?? 10;

  const px = m * g * 0.6; // 60 N
  const fr = muC * m * g * 0.8; // 16 N
  const ePeMax = 0.5 * k * dxMax * dxMax; // 220 J
  const d1 = ePeMax / (px - fr); // 220 / 44 = 5 m
  const d2 = ePeMax / (px + fr); // 220 / 76 = 2.8947 m
  const dBelowInit = d1 - d2; // 2.105 m ~ 2.1 m

  // progress 0..0.55 bajada d1=5m, 0.55..1 rebote d2=2.895m
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.35;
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

  const sFromBottomMax = progress <= 0.55 ? (1 - progress / 0.55) * d1 : ((progress - 0.55) / 0.45) * d2;
  const curDx = Math.max(0, dxMax - sFromBottomMax);
  const goingDown = progress <= 0.55;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (W <= 0 || H <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, W, H, 32, isDark);

    const rad = (angleDeg * Math.PI) / 180;
    const botX = W * 0.14;
    const botY = H * 0.82;
    const rampLenPx = Math.min(W * 0.72, H * 0.9);
    const ux = Math.cos(rad);
    const uy = -Math.sin(rad);
    const nx = -Math.sin(rad);
    const ny = -Math.cos(rad);

    const topX = botX + rampLenPx * ux;
    const topY = botY + rampLenPx * uy;
    const pxPerM = rampLenPx / (d1 + 0.4);

    const springNatLenPx = 1.4 * pxPerM;
    const curCompPx = curDx * pxPerM;
    const springEndPx = Math.max(18, springNatLenPx - curCompPx);
    const blockDistFromBotPx = (sFromBottomMax + 0.4) * pxPerM;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(51,65,85,0.35)' : 'rgba(203,213,225,0.45)';
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(topX, topY);
    ctx.lineTo(topX, botY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(topX, topY);
    ctx.moveTo(botX - 18, botY);
    ctx.lineTo(topX + 18, botY);
    ctx.stroke();

    // Tope inferior
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(botX + nx * 32, botY + ny * 32);
    ctx.stroke();

    // Resorte
    const coils = 8;
    const offN = 14;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(botX + nx * offN, botY + ny * offN);
    for (let i = 0; i < coils * 2; i++) {
      const f = (i + 0.5) / (coils * 2);
      const s = f * springEndPx;
      const wOff = offN + (i % 2 === 0 ? -7 : 7);
      ctx.lineTo(botX + ux * s + nx * wOff, botY + uy * s + ny * wOff);
    }
    ctx.lineTo(botX + ux * springEndPx + nx * offN, botY + uy * springEndPx + ny * offN);
    ctx.stroke();

    // Marcador posición inicial (arriba) y parada final (2,1 m por debajo)
    const initDistPx = (d1 + 0.4) * pxPerM;
    const stopDistPx = (d2 + 0.4) * pxPerM;
    ctx.strokeStyle = '#38bdf8';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(botX + ux * initDistPx, botY + uy * initDistPx);
    ctx.lineTo(botX + ux * initDistPx + nx * 36, botY + uy * initDistPx + ny * 36);
    ctx.moveTo(botX + ux * stopDistPx, botY + uy * stopDistPx);
    ctx.lineTo(botX + ux * stopDistPx + nx * 36, botY + uy * stopDistPx + ny * 36);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Inicio', botX + ux * initDistPx + nx * 44, botY + uy * initDistPx + ny * 44);
    ctx.fillText('Detención', botX + ux * stopDistPx + nx * 44, botY + uy * stopDistPx + ny * 44);

    // Bloque 10 kg
    const bx = botX + ux * blockDistFromBotPx;
    const by = botY + uy * blockDistFromBotPx;
    ctx.translate(bx, by);
    ctx.rotate(-rad);
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.fillRect(0, -24, 34, 24);
    ctx.strokeRect(0, -24, 34, 24);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('10kg', 17, -12);
    ctx.restore();

    const cxBlock = botX + ux * (blockDistFromBotPx + 17) + nx * 12;
    const cyBlock = botY + uy * (blockDistFromBotPx + 17) + ny * 12;
    if (progress > 0.02 && progress < 0.99) {
      const fDir = goingDown ? 1 : -1;
      drawVectorArrow(ctx, cxBlock, cyBlock, cxBlock + fDir * ux * 34, cyBlock + fDir * uy * 34, '#f97316', 'fr = 16 N', {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
  }, [angleDeg, sFromBottomMax, curDx, goingDown, progress, isDark, resizeTick, d1, d2]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(0.55);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Máx compresión (Δx = 1 m)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(1);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Detención tras rebote
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (progress >= 0.99) setProgress(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] font-mono text-xs grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
            <Activity className="w-3 h-3 text-sky-500" /> Constante k
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{k} N/m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Bajada d₁ / Subida d₂</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{d1.toFixed(1)} m / {d2.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Distancia al inicio</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{dBelowInit.toFixed(2)} m (≈ 2,1 m)</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Fase</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{goingDown ? 'Descenso' : 'Rebote arriba'}</span>
        </div>
      </div>
    </div>
  );
};
