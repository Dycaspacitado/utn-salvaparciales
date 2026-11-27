import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { BallisticPendulumLoopSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: BallisticPendulumLoopSimulationConfig;
}

export const BallisticPendulumLoopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const M = config?.blockMassKg ?? 1;
  const mA = config?.bulletMassKg ?? 0.02;
  const L = config?.cordLengthM ?? 1;
  const maxAngleDeg = config?.maxAngleDeg ?? 30;
  const g = 10;

  // Inciso a)
  const vBottomA = Math.sqrt(2 * g * L * (1 - Math.cos((maxAngleDeg * Math.PI) / 180))); // 1.637 m/s
  const vp = ((M + mA) / mA) * vBottomA; // 83.48 m/s
  // Inciso b)
  const vBottomLoop = Math.sqrt(5 * g * L); // 7.071 m/s
  const mB = (M * vBottomLoop) / (vp - vBottomLoop); // 0.0925 kg = 92.5 g

  const [mode, setMode] = useState<'a' | 'b'>('a');
  const [progress, setProgress] = useState<number>(0); // 0..1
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

  // Calcular ángulo en función de progress
  const impactP = 0.25;
  let thetaRad = 0;
  if (progress > impactP) {
    const s = (progress - impactP) / (1 - impactP);
    if (mode === 'a') {
      thetaRad = ((maxAngleDeg * Math.PI) / 180) * Math.sin(s * (Math.PI / 2));
    } else {
      thetaRad = 2 * Math.PI * s;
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

    // Techo y pivote O
    const pivotX = Math.round(w * 0.52);
    const pivotY = mode === 'b' ? Math.round(h * 0.5) : Math.round(h * 0.18);
    const cordPx = mode === 'b' ? Math.min(w * 0.32, h * 0.34) : Math.min(w * 0.42, h * 0.58);

    if (mode === 'a') {
      // Techo con rayado
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.fillRect(pivotX - 95, pivotY - 14, 190, 14);
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pivotX - 95, pivotY);
      ctx.lineTo(pivotX + 95, pivotY);
      ctx.stroke();
    } else {
      // Órbita circular completa punteada
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.4)' : 'rgba(2,132,199,0.35)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, cordPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Posición de equilibrio y posición máxima punteada (modo a)
    if (mode === 'a') {
      const maxAng = (maxAngleDeg * Math.PI) / 180;
      const ghostX = pivotX + cordPx * Math.sin(maxAng);
      const ghostY = pivotY + cordPx * Math.cos(maxAng);

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.5)';
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(pivotX, pivotY + cordPx);
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(ghostX, ghostY);
      ctx.stroke();
      ctx.strokeRect(ghostX - 18, ghostY - 14, 36, 28);
      ctx.restore();

      // Arco del ángulo 30°
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, cordPx * 0.42, Math.PI / 2 - maxAng, Math.PI / 2);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('30°', pivotX + cordPx * 0.16, pivotY + cordPx * 0.48);
    }

    // Bloque actual
    const bx = pivotX + cordPx * Math.sin(thetaRad);
    const by = pivotY + cordPx * Math.cos(thetaRad);

    // Cuerda L = 1 m
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // Pivote O
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('O', pivotX - 9, pivotY + 4);
    ctx.fillText('L = 1 m', pivotX - 10, pivotY + cordPx * 0.45);

    // Bloque M
    const bw = isCompact ? 34 : 40;
    const bh = isCompact ? 26 : 30;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-thetaRad);
    ctx.fillStyle = isDark ? '#1d4ed8' : '#2563eb';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-sans-serif, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M = 1kg', 0, 0);
    ctx.restore();

    // Bala m antes / dentro del bloque
    const startBulletX = Math.max(24, pivotX - cordPx * 1.15);
    const bulletX = progress < impactP ? startBulletX + (progress / impactP) * (pivotX - bw / 2 - startBulletX) : bx;
    const bulletY = progress < impactP ? pivotY + cordPx : by;

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(bulletX, bulletY, 5, 0, Math.PI * 2);
    ctx.fill();

    if (progress < impactP) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bulletX + 10, bulletY);
      ctx.lineTo(bulletX + 38, bulletY);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(mode === 'a' ? 'm = 20 g, vp' : 'm = 92,5 g, vp', bulletX + 18, bulletY - 16);
    }

    if (mode === 'b') {
      // Indicar condición mínima en la cúspide
      ctx.fillStyle = isDark ? '#34d399' : '#059669';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Cúspide: T ≥ 0 ⇒ vtop = √(gL) = 3,16 m/s', pivotX, Math.max(18, pivotY - cordPx - 16));
    }

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      mode === 'a' ? 'a) Péndulo balístico: apartamiento θ = 30°' : 'b) Vuelta completa vertical (T ≥ 0 en cúspide)',
      14,
      12
    );
  }, [mode, progress, thetaRad, isDark, resizeTick, maxAngleDeg]);

  const curAngleDeg = ((thetaRad * 180) / Math.PI) % 360;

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
          <span className="text-slate-500 dark:text-slate-400 block">vp proyectil (a)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{vp.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Masa vuelta (b)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(mB * 1000).toFixed(1)} g</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">V post-choque</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {mode === 'a' ? `${vBottomA.toFixed(2)} m/s` : `${vBottomLoop.toFixed(2)} m/s`}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Ángulo θ actual</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{curAngleDeg.toFixed(1)}°</span>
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

        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <button
            onClick={() => {
              setIsPlaying(false);
              setMode('a');
              setProgress(0);
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
              mode === 'a' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            a) Oscilación 30°
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setMode('b');
              setProgress(0);
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
              mode === 'b' ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            b) Vuelta completa
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[160px]">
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
        </div>
      </div>
    </div>
  );
};
