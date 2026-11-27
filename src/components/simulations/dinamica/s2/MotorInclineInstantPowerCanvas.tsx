import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { MotorInclineInstantPowerSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: MotorInclineInstantPowerSimulationConfig;
}

export const MotorInclineInstantPowerCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 500;
  const angleDeg = config?.angleDeg ?? 37;
  const a = config?.accelMs2 ?? 0.4;
  const muC = config?.muC ?? 0.25;
  const tTarget = config?.targetTimeS ?? 5;
  const g = config?.gravity ?? 10;

  const px = m * g * 0.6; // 3000 N
  const fr = muC * m * g * 0.8; // 1000 N
  const fm = px + fr + m * a; // 4200 N
  const tMax = 8;

  const [t, setT] = useState<number>(tTarget);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const vNow = a * t;
  const sNow = 0.5 * a * t * t;
  const powerKW = (fm * vNow) / 1000;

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
    const rampLenPx = Math.min(W * 0.68, H * 0.86);
    const ux = Math.cos(rad);
    const uy = -Math.sin(rad);
    const nx = -Math.sin(rad);
    const ny = -Math.cos(rad);
    const topX = botX + rampLenPx * ux;
    const topY = botY + rampLenPx * uy;

    const sMax = 0.5 * a * tMax * tMax; // 12.8 m
    const distPx = 30 + (sNow / sMax) * (rampLenPx - 90);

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

    // Motor arriba tirando con cable
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.fillRect(topX - 18, topY - 26, 36, 26);
    ctx.strokeRect(topX - 18, topY - 26, 36, 26);

    // Cable paralelo a la rampa
    const bx = botX + ux * distPx;
    const by = botY + uy * distPx;
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bx + ux * 40 + nx * 13, by + uy * 40 + ny * 13);
    ctx.lineTo(topX + nx * 13, topY + ny * 13);
    ctx.stroke();

    // Ángulo 37°
    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText('37°', botX + 46, botY - 8);

    // Bloque 500 kg
    ctx.translate(bx, by);
    ctx.rotate(-rad);
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.fillRect(0, -26, 44, 26);
    ctx.strokeRect(0, -26, 44, 26);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('500 kg', 22, -13);
    ctx.restore();

    const cx = bx + ux * 22 + nx * 13;
    const cy = by + uy * 22 + ny * 13;
    drawVectorArrow(ctx, cx, cy, cx + ux * 54, cy + uy * 54, '#0284c7', `Fm = ${fm} N`, {
      labelPosition: 'above',
      labelOffset: 12,
    });
    drawVectorArrow(ctx, cx, cy, cx - ux * 34, cy - uy * 34, '#f97316', `fr = ${fr} N`, {
      labelPosition: 'below',
      labelOffset: 12,
    });
  }, [t, sNow, angleDeg, fm, fr, a, isDark, resizeTick]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <Sliders className="w-3.5 h-3.5 text-sky-500 shrink-0" />
          <span className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Tiempo t:
          </span>
          <input
            type="range"
            min="0"
            max={tMax}
            step="0.1"
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="flex-1 accent-sky-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 w-12 text-right">
            {t.toFixed(1)} s
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(5);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            t = 5 s (8,4 kW)
          </button>
          <button
            type="button"
            onClick={() => {
              if (t >= tMax - 0.05) setT(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Subir'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Fuerza motor Fm
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{fm} N</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Velocidad v(t)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Potencia P(t)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{powerKW.toFixed(2)} kW</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Desplazamiento s</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{sNow.toFixed(2)} m</span>
        </div>
      </div>
    </div>
  );
};
