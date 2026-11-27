import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { PendulumAngleSpeedSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: PendulumAngleSpeedSimulationConfig;
}

export const PendulumAngleSpeedCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const L = config?.lengthM ?? 0.5;
  const vBottom = config?.vBottomMs ?? 1.71;
  const targetAngleDeg = config?.angleCDeg ?? 37;
  const g = config?.gravity ?? 10;

  // alpha inicial: 1 - cos(alpha) = vBottom^2 / (2 g L)
  const cosAlpha = Math.max(-1, Math.min(1, 1 - (vBottom * vBottom) / (2 * g * L)));
  const alphaDeg = (Math.acos(cosAlpha) * 180) / Math.PI; // ~45°

  const [thetaDeg, setThetaDeg] = useState<number>(alphaDeg);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const omegaRef = useRef<number>(0);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    let curTheta = (thetaDeg * Math.PI) / 180;
    let curOmega = omegaRef.current;
    const maxRad = (alphaDeg * Math.PI) / 180;

    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      const steps = 6;
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        curOmega += -(g / L) * Math.sin(curTheta) * h;
        curTheta += curOmega * h;
        if (curTheta > maxRad) {
          curTheta = maxRad;
          curOmega = 0;
        } else if (curTheta < -maxRad) {
          curTheta = -maxRad;
          curOmega = 0;
        }
      }
      omegaRef.current = curOmega;
      setThetaDeg((curTheta * 180) / Math.PI);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, g, L, alphaDeg]);

  const absDeg = Math.abs(thetaDeg);
  const cosT = Math.cos((absDeg * Math.PI) / 180);
  const vNow = Math.sqrt(Math.max(0, 2 * g * L * (cosT - cosAlpha)));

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

    const pivotX = W * 0.5;
    const pivotY = H * 0.16;
    const rPx = Math.min(H * 0.68, W * 0.42);
    const alphaRad = (alphaDeg * Math.PI) / 180;
    const cRad = (targetAngleDeg * Math.PI) / 180;

    ctx.save();
    // Techo
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pivotX - 36, pivotY);
    ctx.lineTo(pivotX + 36, pivotY);
    ctx.stroke();

    // Arco de oscilación [-alpha, +alpha]
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.4)' : 'rgba(2,132,199,0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, rPx, Math.PI / 2 - alphaRad, Math.PI / 2 + alphaRad);
    ctx.stroke();

    // Vertical y límite alpha
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX, pivotY + rPx);
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX - rPx * Math.sin(alphaRad), pivotY + rPx * Math.cos(alphaRad));
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX - rPx * Math.sin(cRad), pivotY + rPx * Math.cos(cRad));
    ctx.stroke();
    ctx.setLineDash([]);

    // Arco de ángulo alpha
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 44, Math.PI / 2, Math.PI / 2 + alphaRad);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`α ≈ ${alphaDeg.toFixed(0)}°`, pivotX - 46, pivotY + 38);

    // Puntos guía
    const mark = (rad: number, label: string, dx: number, dy: number) => {
      const mx = pivotX - rPx * Math.sin(rad);
      const my = pivotY + rPx * Math.cos(rad);
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.beginPath();
      ctx.arc(mx, my, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, mx + dx, my + dy);
    };
    mark(alphaRad, '45°', -18, 6);
    mark(cRad, '37°', -16, 16);
    mark(0, 'Inf', 18, 14);

    // Lenteja actual
    const tRad = (thetaDeg * Math.PI) / 180;
    const bx = pivotX - rPx * Math.sin(tRad);
    const by = pivotY + rPx * Math.cos(tRad);

    ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(bx, by);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#1e293b' : '#dbeafe';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m', bx, by);
    ctx.restore();

    if (vNow > 0.05) {
      const dir = omegaRef.current <= 0 ? 1 : -1;
      const vx = Math.cos(tRad) * dir;
      const vy = Math.sin(tRad) * dir;
      const len = Math.min(72, vNow * 36);
      drawVectorArrow(ctx, bx, by, bx + vx * len, by + vy * len, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'end',
        labelOffset: 14,
      });
    }
  }, [thetaDeg, isDark, resizeTick, alphaDeg, targetAngleDeg, vNow]);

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
              setThetaDeg(alphaDeg);
              omegaRef.current = 0;
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Inicio (α = 45°)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setThetaDeg(targetAngleDeg);
              omegaRef.current = -1;
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Punto 37°
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setThetaDeg(0);
              omegaRef.current = -1;
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Inferior (0°)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setThetaDeg(alphaDeg);
              omegaRef.current = 0;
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
            <Activity className="w-3 h-3 text-sky-500" /> Longitud l
          </span>
          <span className="font-bold text-slate-800 dark:text-slate-100">{(L * 100).toFixed(0)} cm</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Ángulo α máx</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{alphaDeg.toFixed(1)}°</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Ángulo actual</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{absDeg.toFixed(1)}°</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Rapidez v</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
      </div>
    </div>
  );
};
