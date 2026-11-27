import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { BouncingRubberBallRadiusSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: BouncingRubberBallRadiusSimulationConfig;
}

export const BouncingRubberBallRadiusCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const diameterCm = config?.diameterCm ?? 10;
  const radiusM = diameterCm / 200; // 0.05 m = 5 cm
  const h0 = config?.initialHeightM ?? 1.0;
  const h1 = config?.firstBounceHeightM ?? 0.5;
  const ratio = h1 / h0; // 0.5
  const g = 10;

  // Alturas hn = h0 * 0.5^n mientras hn > R (n = 4 => h4 = 6.25 cm > 5 cm; n = 5 => 3.125 cm < 5 cm)
  const heights = [0, 1, 2, 3, 4, 5].map((n) => h0 * Math.pow(ratio, n));

  // Tiempos de cada semiarco de caída/subida (para animación continua)
  const bounceDurations = [
    Math.sqrt((2 * h0) / g),
    2 * Math.sqrt((2 * heights[1]) / g),
    2 * Math.sqrt((2 * heights[2]) / g),
    2 * Math.sqrt((2 * heights[3]) / g),
    2 * Math.sqrt((2 * heights[4]) / g),
  ];
  const cumTimes = bounceDurations.reduce<number[]>((acc, d) => {
    acc.push((acc.length ? acc[acc.length - 1] : 0) + d);
    return acc;
  }, []);
  const tMax = cumTimes[cumTimes.length - 1];

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 0.8;
          if (next >= tMax) {
            setIsPlaying(false);
            return tMax;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tMax]);

  // Calcular altura actual del centro de la pelota y conteo de rebotes
  let currentY = h0;
  let bounceCount = 0;
  if (time <= cumTimes[0]) {
    currentY = Math.max(radiusM, h0 - 0.5 * g * time * time);
    bounceCount = time >= cumTimes[0] - 0.01 ? 1 : 0;
  } else {
    for (let i = 1; i < cumTimes.length; i++) {
      if (time <= cumTimes[i] || i === cumTimes.length - 1) {
        bounceCount = i;
        const tStart = cumTimes[i - 1];
        const dur = bounceDurations[i];
        const tMid = tStart + dur / 2;
        const tLocal = Math.min(dur, time - tStart);
        const hPeak = heights[i];
        const frac = (tLocal - dur / 2) / (dur / 2);
        currentY = Math.max(radiusM, hPeak * (1 - frac * frac));
        if (time >= cumTimes[i] - 0.01 && i < 4) bounceCount = i + 1;
        void tMid;
        break;
      }
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth || 800;
    const h = canvas.clientHeight || 360;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isCompact = w < 480;
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const floorY = Math.round(h * 0.86);
    const topY = 44;
    const toPy = (ym: number) => floorY - (ym / 1.1) * (floorY - topY);
    const radiusPx = Math.max(10, floorY - toPy(radiusM));

    // Piso horizontal
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(20, floorY);
    ctx.lineTo(w - 20, floorY);
    ctx.stroke();

    // Umbral crítico R = 5 cm
    const rLineY = toPy(radiusM);
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(20, rLineY);
    ctx.lineTo(w - 20, rLineY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = isDark ? '#fb7185' : '#be123c';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Límite centro R = 5 cm', w - 24, rLineY - 6);

    // 6 columnas horizontales para n = 0..5
    const padX = isCompact ? 38 : 74;
    const colStep = (w - padX * 2) / 5;
    const labels = ['h0 = 1 m', 'h1 = 50 cm', 'h2 = 25 cm', 'h3 = 12,5 cm', 'h4 = 6,25 cm', 'h5 = 3,1 cm (<R)'];

    for (let n = 0; n <= 5; n++) {
      const cx = padX + n * colStep;
      const py = toPy(heights[n]);
      const valid = heights[n] > radiusM;

      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = valid ? 'rgba(56,189,248,0.45)' : 'rgba(244,63,94,0.45)';
      ctx.beginPath();
      ctx.moveTo(cx, floorY);
      ctx.lineTo(cx, py);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = valid ? 'rgba(56,189,248,0.22)' : 'rgba(244,63,94,0.22)';
      ctx.strokeStyle = valid ? '#38bdf8' : '#f43f5e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, py, radiusPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = valid ? (isDark ? '#7dd3fc' : '#0369a1') : isDark ? '#fb7185' : '#be123c';
      ctx.font = `bold ${isCompact ? 10 : 10.5}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      const ly = n % 2 === 0 ? Math.max(36, py - radiusPx - 8) : Math.max(52, py - radiusPx - 20);
      ctx.fillText(isCompact ? (n === 5 ? 'h5<R' : `h${n}`) : labels[n], cx, ly);

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`n=${n}`, cx, floorY + 16);
    }

    // Pelota animada en su posición actual
    const activeCol = Math.min(4, bounceCount);
    const animX = padX + activeCol * colStep;
    const animY = toPy(currentY);

    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(animX, animY, radiusPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Rebotes geométricos hn = (0,5)^n > R = 5 cm (n = 4 totales, 3 adicionales)', 14, 12);
  }, [time, currentY, bounceCount, heights, isDark, resizeTick, radiusM]);

  return (
    <div data-sim-container="true" className="w-full flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Radio pelota (D/2)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">R = 5 cm (0,05 m)</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">4° rebote (h4)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">6,25 cm &gt; 5 cm</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">5° rebote (h5)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">3,125 cm &lt; 5 cm (No)</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Rebotes totales / extra</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">n = 4 (3 adicionales)</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (time >= tMax) setTime(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">h = {(currentY * 100).toFixed(1)} cm</span>
          <input
            type="range"
            min={0}
            max={tMax}
            step={0.02}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
