import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid } from '../VectorUtils';
import type { EarthMoonBarycenterSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: EarthMoonBarycenterSimulationConfig;
}

export const EarthMoonBarycenterCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const massRatio = config?.massRatioEarthMoon ?? 77;
  const distRadii = config?.distanceInEarthRadii ?? 60;
  const earthRadiusKm = config?.earthRadiusKm ?? 6370;

  const [viewMode, setViewMode] = useState<'zoom-earth' | 'full-orbit'>('zoom-earth');
  const [angle, setAngle] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const dTotalKm = distRadii * earthRadiusKm; // 382200 km
  const rCmKm = (distRadii * earthRadiusKm) / (massRatio + 1); // 4900 km
  const depthBelowSurfaceKm = earthRadiusKm - rCmKm; // 1470 km

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAngle((a) => (a + dt * 1.1) % (Math.PI * 2));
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
    ctx.fillText(
      viewMode === 'zoom-earth'
        ? 'Baricentro Tierra-Luna (Zoom Interior Terrestre)'
        : 'Órbita Mutua Alrededor del Centro de Masa (CM)',
      width / 2,
      24
    );

    if (viewMode === 'zoom-earth') {
      const cx = width * 0.42;
      const cy = height * 0.54;
      const rEarthPx = Math.min(width, height) * 0.31;
      const cmOffsetPx = rEarthPx * (rCmKm / earthRadiusKm);

      // CM stays fixed at (cx, cy); Earth center orbits around CM at radius cmOffsetPx!
      const earthCenterX = cx - Math.cos(angle) * cmOffsetPx;
      const earthCenterY = cy - Math.sin(angle) * cmOffsetPx;
      const moonDirX = Math.cos(angle);
      const moonDirY = Math.sin(angle);

      // Earth circle
      const grad = ctx.createRadialGradient(
        earthCenterX - rEarthPx * 0.25,
        earthCenterY - rEarthPx * 0.25,
        8,
        earthCenterX,
        earthCenterY,
        rEarthPx
      );
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.75, '#0284c7');
      grad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, rEarthPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#7dd3fc' : '#0369a1';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Earth center dot
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Line from Earth center through CM toward Moon
      const lineEndX = cx + moonDirX * (rEarthPx * 1.45);
      const lineEndY = cy + moonDirY * (rEarthPx * 1.45);
      ctx.save();
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(earthCenterX, earthCenterY);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.stroke();
      ctx.restore();

      // Segment rCM inside Earth
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(earthCenterX, earthCenterY);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      // CM Crosshair
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CM (4900 km)', cx + 10, cy - 8);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Centro T', earthCenterX, earthCenterY + 15);

      // Moon direction badge at right
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'left';
      const badgeX = Math.min(width - 135, cx + rEarthPx + 18);
      ctx.fillText('Hacia la Luna →', badgeX, cy + 28);
      ctx.fillText(`(d = 60 RT)`, badgeX, cy + 44);
    } else {
      // Full orbital view (compressed scale so both bodies fit)
      const cmX = width * 0.48;
      const cmY = height * 0.54;
      const maxOrbit = Math.min(width * 0.38, height * 0.34);
      const rEarthOrbit = 8;
      const rMoonOrbit = maxOrbit;

      const earthX = cmX - Math.cos(angle) * rEarthOrbit;
      const earthY = cmY - Math.sin(angle) * rEarthOrbit;
      const moonX = cmX + Math.cos(angle) * rMoonOrbit;
      const moonY = cmY + Math.sin(angle) * rMoonOrbit;

      // Moon orbit ring
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cmX, cmY, rMoonOrbit, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Connecting axis
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(earthX, earthY);
      ctx.lineTo(moonX, moonY);
      ctx.stroke();

      // Earth
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(earthX, earthY, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // CM inside Earth
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(cmX, cmY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Moon
      ctx.fillStyle = isDark ? '#cbd5e1' : '#64748b';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tierra (77 ML)', earthX, earthY + 32);
      ctx.fillText('Luna (ML)', moonX, moonY - 14);
    }
  }, [isDark, resizeTick, viewMode, angle, rCmKm, earthRadiusKm]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Distancia al CM</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {rCmKm.toFixed(0)} km
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Radio Terrestre RT</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {earthRadiusKm} km
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Profundidad Bajo Superficie</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {depthBelowSurfaceKm.toFixed(0)} km (interior)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Separación Tierra-Luna</span>
          <span className="font-mono font-bold text-slate-800 dark:text-neutral-100">
            {dTotalKm.toLocaleString('es-AR')} km
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Orbitar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setAngle(0);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode('zoom-earth')}
            className={`px-2.5 py-1 rounded text-xs font-semibold ${
              viewMode === 'zoom-earth'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            Interior Terrestre
          </button>
          <button
            type="button"
            onClick={() => setViewMode('full-orbit')}
            className={`px-2.5 py-1 rounded text-xs font-semibold ${
              viewMode === 'full-orbit'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            Sistema Completo
          </button>
        </div>
      </div>
    </div>
  );
};
