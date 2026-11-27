import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { CarTruckIntersectionCollisionSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: CarTruckIntersectionCollisionSimulationConfig;
}

export const CarTruckIntersectionCollisionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mCar = config?.carMassKg ?? 2000;
  const mTruck = config?.truckMassKg ?? 5000;
  const vCarKmh = config?.carSpeedKmh ?? 70;
  const vTruckKmh = config?.truckSpeedKmh ?? 21;

  const mTot = mCar + mTruck; // 7000 kg
  const vfxKmh = (mCar * vCarKmh) / mTot; // 20 km/h
  const vfyKmh = (mTruck * vTruckKmh) / mTot; // 15 km/h
  const vfKmh = Math.hypot(vfxKmh, vfyKmh); // 25 km/h
  const angleDeg = (Math.atan2(vfyKmh, vfxKmh) * 180) / Math.PI; // ~36.87 ≈ 37 deg

  const [progress, setProgress] = useState<number>(0); // 0..1; 0.4 = choque
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setProgress((prev) => {
          const next = prev + dt * 0.35;
          if (next >= 1) {
            setIsPlaying(false);
            return 1;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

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

    const cx = Math.round(w * 0.44);
    const cy = Math.round(h * 0.56);
    const roadW = isCompact ? 44 : 56;

    // Calles cruzadas (Oeste-Este y Sur-Norte como pavimento de fondo)
    ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
    ctx.fillRect(0, cy - roadW / 2, w, roadW);
    ctx.beginPath();
    ctx.moveTo(cx - roadW / 2, 0);
    ctx.lineTo(cx + roadW / 2, 0);
    ctx.lineTo(cx + roadW / 2, h);
    ctx.lineTo(cx - roadW / 2, h);
    ctx.closePath();
    ctx.fill();

    // Ejes de referencia
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(16, cy);
    ctx.lineTo(w - 16, cy);
    ctx.moveTo(cx, h - 14);
    ctx.lineTo(cx, 18);
    ctx.stroke();
    ctx.restore();

    // Brújula N / E
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Este (+x)', w - 14, cy - roadW / 2 - 10);
    ctx.textAlign = 'left';
    ctx.fillText('Norte (+y)', cx + roadW / 2 + 8, 28);

    // Trayectoria post-choque a 37° NE
    const rad = Math.atan2(vfyKmh, vfxKmh);
    const postLen = Math.min(w - cx - 32, cy - 28);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + postLen * Math.cos(rad), cy - postLen * Math.sin(rad));
    ctx.stroke();
    ctx.restore();

    // Arco del ángulo α = 37°
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, -rad, 0);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('α = 37°', cx + 46, cy - 12);

    const tCol = 0.4;
    if (progress < tCol) {
      const s = progress / tCol;
      const carX = 48 + s * (cx - 48);
      const truckY = h - 34 - s * (h - 34 - cy);

      // Auto (Oeste -> Este)
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(carX - 18, cy - 11, 36, 22, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('2 t', carX, cy);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textBaseline = 'bottom';
      ctx.fillText('70 km/h →', Math.max(48, carX), cy - 16);

      // Camión (Sur -> Norte)
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(cx - 14, truckY - 22, 28, 44, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('5 t', cx, truckY);

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('↑ 21 km/h', cx + 20, truckY);
    } else {
      const s = (progress - tCol) / (1 - tCol);
      const dist = s * postLen * 0.85;
      const gx = cx + dist * Math.cos(rad);
      const gy = cy - dist * Math.sin(rad);

      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-rad);
      ctx.fillStyle = '#10b981';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-22, -14, 44, 28, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('7000 kg', 0, 0);
      ctx.restore();

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('vf = 25 km/h (37° NE)', Math.min(w - 150, gx + 22), Math.max(30, gy - 18));
    }

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      isCompact ? 'Choque plástico (px y py conservados)' : 'Choque plástico en intersección (px y py conservados)',
      14,
      12
    );
  }, [progress, isDark, resizeTick, vfxKmh, vfyKmh]);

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
          <span className="text-slate-500 dark:text-slate-400 block">Componentes vf</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {vfxKmh.toFixed(0)} i + {vfyKmh.toFixed(0)} j km/h
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Módulo |vf|</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vfKmh.toFixed(0)} km/h</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Dirección α</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{angleDeg.toFixed(1)}° ≈ 37° NE</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Masa conjunta</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{mTot} kg</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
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
              setProgress(0);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={progress}
            onChange={(e) => {
              setIsPlaying(false);
              setProgress(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer"
          />
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0.4);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            Choque
          </button>
        </div>
      </div>
    </div>
  );
};
