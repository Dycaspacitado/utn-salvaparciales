import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { FiniteRampParabolicLaunchSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: FiniteRampParabolicLaunchSimulationConfig;
}

export const FiniteRampParabolicLaunchCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const L = config?.rampLengthM ?? 18;
  const angleDeg = config?.angleDeg ?? 37;
  const v0 = config?.v0Ms ?? 20;
  const muC = config?.muC ?? 0.5;
  const g = config?.gravity ?? 10;

  const sinA = 0.6;
  const cosA = 0.8;
  const hTop = L * sinA; // 10.8 m
  const xTop = L * cosA; // 14.4 m

  // En rampa: a = -(g sinA + muC g cosA) = -(6 + 4) = -10 m/s^2
  const aRamp = g * sinA + muC * g * cosA; // 10 m/s^2
  const vTopSq = v0 * v0 - 2 * aRamp * L; // 400 - 360 = 40
  const vTop = Math.sqrt(vTopSq); // ~6.325 m/s
  const tRamp = (v0 - vTop) / aRamp; // ~1.3675 s

  // Vuelo parabólico desde (xTop, hTop) con vx = vTop cos37, vy0 = vTop sin37
  const vx = vTop * cosA;
  const vy0 = vTop * sinA;
  const tApexFlight = vy0 / g; // 0.3795 s
  const hMax = hTop + (vy0 * vy0) / (2 * g); // 11.52 m
  const tFlight = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * hTop)) / g; // ~1.90 s
  const tTotal = tRamp + tFlight;
  const vFloor = Math.sqrt(vTopSq + 2 * g * hTop); // sqrt(40 + 216) = 16 m/s

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setT((prev) => {
        const next = prev + dt * 0.9;
        if (next >= tTotal) {
          setIsPlaying(false);
          return tTotal;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tTotal]);

  let mx = 0;
  let my = 0;
  let vMag = v0;
  let phaseLabel = 'Subida por rampa (18 m)';

  if (t <= tRamp) {
    const s = v0 * t - 0.5 * aRamp * t * t;
    mx = s * cosA;
    my = s * sinA;
    vMag = v0 - aRamp * t;
  } else {
    const tf = t - tRamp;
    mx = xTop + vx * tf;
    my = Math.max(0, hTop + vy0 * tf - 0.5 * g * tf * tf);
    const vy = vy0 - g * tf;
    vMag = Math.hypot(vx, vy);
    phaseLabel = tf <= tApexFlight ? 'Ascenso parabólico' : 'Caída libre al piso';
  }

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

    const floorY = H * 0.84;
    const leftX = W * 0.1;
    const maxXM = xTop + vx * tFlight + 2; // ~26 m
    const pxPerM = Math.min((W * 0.82) / maxXM, (H * 0.68) / (hMax + 1));

    const toPx = (xM: number, yM: number) => ({
      x: leftX + xM * pxPerM,
      y: floorY - yM * pxPerM,
    });

    ctx.save();
    // Piso
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(leftX - 16, floorY);
    ctx.lineTo(W * 0.94, floorY);
    ctx.stroke();

    // Rampa finita de 18 m
    const topP = toPx(xTop, hTop);
    const botP = toPx(0, 0);
    ctx.fillStyle = isDark ? 'rgba(51,65,85,0.35)' : 'rgba(203,213,225,0.45)';
    ctx.beginPath();
    ctx.moveTo(botP.x, botP.y);
    ctx.lineTo(topP.x, topP.y);
    ctx.lineTo(topP.x, botP.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(botP.x, botP.y);
    ctx.lineTo(topP.x, topP.y);
    ctx.stroke();

    // Trayectoria parabólica punteada
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(topP.x, topP.y);
    for (let i = 1; i <= 30; i++) {
      const tf = (i / 30) * tFlight;
      const px = toPx(xTop + vx * tf, Math.max(0, hTop + vy0 * tf - 0.5 * g * tf * tf));
      ctx.lineTo(px.x, px.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Cota h_max = 11,52 m
    const apexP = toPx(xTop + vx * tApexFlight, hMax);
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.beginPath();
    ctx.arc(apexP.x, apexP.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`h máx = ${hMax.toFixed(2)} m`, apexP.x, apexP.y - 12);

    // Ángulo 37°
    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.fillText('37°', botP.x + 36, botP.y - 8);

    // Móvil
    const mp = toPx(mx, my);
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mp.x, mp.y - 6, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawVectorArrow(ctx, mp.x, mp.y - 6, mp.x + 28, mp.y - 24, '#10b981', `v = ${vMag.toFixed(1)} m/s`, {
      labelPosition: 'above',
      labelOffset: 10,
    });
  }, [t, mx, my, vMag, isDark, resizeTick, xTop, hTop, vx, vy0, tFlight, tApexFlight, hMax, g]);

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
              setT(tRamp);
            }}
            className="px-2 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Borde rampa (10,8 m)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(tRamp + tApexFlight);
            }}
            className="px-2 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Cima (11,52 m)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(tTotal);
            }}
            className="px-2 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Piso (16 m/s)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (t >= tTotal - 0.05) setT(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Lanzar'}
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
            <Activity className="w-3 h-3 text-sky-500" /> Tramo
          </span>
          <span className="font-bold text-slate-800 dark:text-slate-100">{phaseLabel}</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Altura y / máx</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{my.toFixed(2)} m / {hMax.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">v borde / piso</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vTop.toFixed(2)} / {vFloor.toFixed(0)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Errata Guía p. 46</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">11,52 m exacto (guía: 11,96 m)</span>
        </div>
      </div>
    </div>
  );
};
