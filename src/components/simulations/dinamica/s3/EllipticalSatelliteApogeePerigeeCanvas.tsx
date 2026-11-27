import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { EllipticalSatelliteApogeePerigeeSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: EllipticalSatelliteApogeePerigeeSimulationConfig;
}

export const EllipticalSatelliteApogeePerigeeCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const rtKm = config?.earthRadiusKm ?? 6380;
  const hPerigeeKm = config?.perigeeAltKm ?? 350;
  const hApogeeKm = config?.apogeeAltKm ?? 2550;
  const vMaxKmh = config?.vMaxKmh ?? 29740;

  const rP = rtKm + hPerigeeKm; // 6730 km
  const rA = rtKm + hApogeeKm; // 8930 km
  const semiMajor = (rP + rA) / 2; // 7830 km
  const ecc = (rA - rP) / (rA + rP); // ~0.1405
  const vMinKmh = (vMaxKmh * rP) / rA; // ~22413 km/h

  const [anomalyE, setAnomalyE] = useState<number>(0); // 0 = perigee, PI = apogee
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Instantaneous r and v from Keplerian ellipse & L = rP * vMax
  const rCurKm = semiMajor * (1 - ecc * Math.cos(anomalyE));
  const vCurKmh = Math.sqrt(vMaxKmh * vMinKmh * (2 * semiMajor / rCurKm - 1));

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAnomalyE((E) => {
        // Kepler's 2nd law: dE/dt proportional to 1/(1 - e cos E)
        const dEdt = 1.25 / (1 - ecc * Math.cos(E));
        return (E + dEdt * dt) % (Math.PI * 2);
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, ecc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 360;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, width, height, width < 500 ? 24 : 32, isDark);

    const isCompact = width < 520;
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Órbita Elíptica Terrestre: Perigeo vs Apogeo (Conservación de L)', width / 2, 22);

    // Visual exaggeration for clear ellipse visibility while keeping true focal geometry
    const cx = width * 0.5;
    const cy = height * 0.53;
    const aPx = Math.min(width * 0.36, height * 0.38) * 1.15;
    const visualEcc = 0.42;
    const bPx = aPx * Math.sqrt(1 - visualEcc * visualEcc);
    const focusOffsetPx = aPx * visualEcc;
    // Put Earth at right focus so perigee is right, apogee is left
    const earthX = cx + focusOffsetPx;
    const earthY = cy;
    const earthRPx = Math.min(aPx * 0.38, 52);

    // Orbit ellipse
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, aPx, bPx, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Major axis line
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - aPx - 12, cy);
    ctx.lineTo(cx + aPx + 12, cy);
    ctx.stroke();

    // Earth
    const grad = ctx.createRadialGradient(earthX - 10, earthY - 10, 4, earthX, earthY, earthRPx);
    grad.addColorStop(0, '#38bdf8');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(earthX, earthY, earthRPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tierra', earthX, earthY + 4);

    // Apogee & Perigee markers
    const perigeeX = cx + aPx;
    const apogeeX = cx - aPx;
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillText('Apogeo (A)', apogeeX, cy - bPx * 0.15 - 14);
    ctx.fillText('Perigeo (B)', perigeeX, cy - bPx * 0.15 - 14);

    // Satellite position using visual ellipse
    const satX = cx + aPx * Math.cos(anomalyE);
    const satY = cy - bPx * Math.sin(anomalyE);

    // Radius vector r from Earth center to satellite
    drawVectorArrow(ctx, earthX, earthY, satX, satY, '#fbbf24', 'r', {
      labelPosition: 'above',
      labelOffset: 8,
      lineWidth: 2,
    });

    // Velocity tangent vector
    const tx = -aPx * Math.sin(anomalyE);
    const ty = -bPx * Math.cos(anomalyE);
    const tMag = Math.hypot(tx, ty) || 1;
    const vLen = 24 + ((vCurKmh - vMinKmh) / (vMaxKmh - vMinKmh)) * 26;
    drawVectorArrow(
      ctx,
      satX,
      satY,
      satX + (tx / tMag) * vLen,
      satY + (ty / tMag) * vLen,
      '#34d399',
      'v',
      { labelPosition: 'end', labelOffset: 10 }
    );

    // Satellite body
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(satX, satY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [isDark, resizeTick, anomalyE, vCurKmh, vMaxKmh, vMinKmh]);

  return (
    <div data-sim-container="true" className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Radio Actual r</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {rCurKm.toFixed(0)} km (h={(rCurKm - rtKm).toFixed(0)} km)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Rapidez Instantánea</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {vCurKmh.toFixed(0)} km/h
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Perigeo (rB = 6730 km)</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            vB = {vMaxKmh} km/h
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Apogeo (rA = 8930 km)</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            vA = {Math.round(vMinKmh)} km/h
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Orbitar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setAnomalyE(0);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Perigeo
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setAnomalyE(Math.PI);
            }}
            className="px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            Apogeo
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Anomalía:</span>
          <input
            type="range"
            min={0}
            max={Math.PI * 2}
            step={0.05}
            value={anomalyE}
            onChange={(e) => {
              setIsPlaying(false);
              setAnomalyE(parseFloat(e.target.value));
            }}
            className="w-28 accent-amber-500"
          />
          <span className="font-mono">{Math.round((anomalyE * 180) / Math.PI)}°</span>
        </label>
      </div>
    </div>
  );
};
