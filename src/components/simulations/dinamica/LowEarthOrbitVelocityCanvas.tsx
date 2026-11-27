import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { LowEarthOrbitVelocitySimulationConfig } from '@/types/exercise';

interface Props {
  config?: LowEarthOrbitVelocitySimulationConfig;
}

export const LowEarthOrbitVelocityCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [altKm, setAltKm] = useState<number>(630); // 630 km
  const [timeMin, setTimeMin] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical constants
  const RT_km = 6400; // km
  const r_km = RT_km + altKm; // 7030 km
  const r_m = r_km * 1000;
  const GM = 3.986e14; // G * M_T (m^3 / s^2)

  // v = sqrt(GM / r)
  const v_ms = Math.sqrt(GM / r_m); // ~ 7530 m/s = 7.53 km/s ~ 7.5 km/s
  const v_kms = v_ms / 1000;
  const T_sec = (2 * Math.PI * r_m) / v_ms; // ~ 5870 s
  const T_min = T_sec / 60; // ~ 97.8 min
  const omega = (2 * Math.PI) / T_min; // rad / min

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeMin(0);
    setAltKm(630);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        // 1 sec = 2.5 simulation minutes
        setTimeMin((prev) => prev + dt * 2.5);
      }
      animationRef.current = requestAnimationFrame(animate);
    },
    [isPlaying]
  );

  useEffect(() => {
    if (!isPlaying) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      lastTimeRef.current = null;
      return;
    }
    lastTimeRef.current = null;
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isPlaying, animate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const isCompact = rect.width > 0 && rect.width < 620;
    let width = 800;
    let height = 520;
    if (isCompact) {
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height > 0 ? rect.height : 540;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
      ctx.fillRect(0, 0, width, height);
    } else {
      fitLogicalViewport(ctx, canvas, width, height, isDark ? '#0d1117' : '#f8fafc');
    }
    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const sceneBottom = isCompact && showHud ? height - 162 : height;
    const centerX = isCompact ? width / 2 : width * 0.44;
    const centerY = isCompact ? sceneBottom * 0.50 : height * 0.50;

    // Visual scale: Earth radius R_T (6400 km)
    const earthRadiusPx = isCompact ? Math.min(74, Math.min(width - 40, sceneBottom - 40) * 0.25) : 100;
    const satRadiusPx = earthRadiusPx + altKm * (earthRadiusPx / 6400);

    const currentAngle = (timeMin * omega) % (2 * Math.PI);
    const satX = centerX + Math.cos(currentAngle) * satRadiusPx;
    const satY = centerY + Math.sin(currentAngle) * satRadiusPx;

    if (viewMode === 'physical') {
      // Orbit circle
      ctx.save();
      ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(centerX, centerY, satRadiusPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Earth sphere
      ctx.save();
      const earthGrad = ctx.createRadialGradient(centerX - 25, centerY - 25, 10, centerX, centerY, earthRadiusPx);
      earthGrad.addColorStop(0, isDark ? '#38bdf8' : '#60a5fa');
      earthGrad.addColorStop(0.65, isDark ? '#0284c7' : '#2563eb');
      earthGrad.addColorStop(1, isDark ? '#0c4a6e' : '#1e3a8a');
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, earthRadiusPx, 0, Math.PI * 2);
      ctx.fill();

      // Atmosphere ring
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(37, 99, 235, 0.35)';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TIERRA', centerX, centerY - 6);
      ctx.font = '9px monospace';
      ctx.fillText('RT = 6.400 km', centerX, centerY + 10);
      ctx.restore();

      // Radial altitude dashed line
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)';
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(satX, satY);
      ctx.stroke();
      ctx.restore();

      // Satellite model
      ctx.save();
      ctx.translate(satX, satY);
      ctx.rotate(currentAngle + Math.PI / 2);

      // Solar wings
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(-15, -3, 8, 6);
      ctx.fillRect(7, -3, 8, 6);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.strokeRect(-15, -3, 8, 6);
      ctx.strokeRect(7, -3, 8, 6);

      // Chassis
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-5, -5, 10, 10);
      ctx.strokeRect(-5, -5, 10, 10);
      ctx.restore();

      // Vectors: F_grav (Centrípeta hacia el centro de la Tierra)
      const uRadX = (centerX - satX) / satRadiusPx;
      const uRadY = (centerY - satY) / satRadiusPx;
      drawVectorArrow(
        ctx,
        satX,
        satY,
        satX + uRadX * 48,
        satY + uRadY * 48,
        isDark ? '#ec4899' : '#be185d',
        'Fg (Centrípeta)',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Velocity vector v (Tangencial)
      const uTanX = -Math.sin(currentAngle);
      const uTanY = Math.cos(currentAngle);
      drawVectorArrow(
        ctx,
        satX,
        satY,
        satX + uTanX * 42,
        satY + uTanY * 42,
        isDark ? '#10b981' : '#059669',
        `v = ${v_kms.toFixed(1)} km/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL Canónico de Cátedra
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 12px sans-serif' : 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'DCL Satélite Órbita Baja (LEO)' : 'DCL Canónico del Satélite en Órbita Baja (LEO)',
        centerX,
        isCompact ? 34 : 50
      );

      // Axes
      const axH = isCompact ? 115 : 160;
      const axV = isCompact ? 115 : 150;
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX - axH, centerY);
      ctx.lineTo(centerX + axH, centerY);
      ctx.moveTo(centerX, centerY - axV);
      ctx.lineTo(centerX, centerY + axV);
      ctx.stroke();

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact ? 'Eje Radial (← Tierra)' : 'Eje Radial (Centro Tierra ←)',
        Math.max(12, centerX - (isCompact ? 115 : 150)),
        centerY - 10
      );
      ctx.fillText('Eje Tangencial ↑', centerX + 10, centerY - (isCompact ? 105 : 135));

      // Satellite particle at center
      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
      ctx.fill();

      // Only Gravitational Force towards Earth
      drawVectorArrow(
        ctx,
        centerX,
        centerY,
        centerX - (isCompact ? 68 : 110),
        centerY,
        isDark ? '#ec4899' : '#be185d',
        'Fg = G·MT·m / r²',
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 12 : 18 }
      );

      // Kinematic acceleration in external lane
      drawVectorArrow(
        ctx,
        centerX - (isCompact ? 20 : 25),
        centerY + 45,
        centerX - (isCompact ? 68 : 95),
        centerY + 45,
        isDark ? '#10b981' : '#059669',
        `ac = v²/r = ${( (v_ms*v_ms) / r_m ).toFixed(2)} m/s²`,
        { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 12 : 14 }
      );

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.textAlign = 'center';
      ctx.font = isCompact ? '10px sans-serif' : '11px sans-serif';
      ctx.fillText(
        isCompact ? 'Fg = m·ac ⇒ G·MT / r² = v² / r' : 'Segunda Ley: Fg = m·ac  ⇒  G·MT·m / r² = m · v² / r',
        centerX,
        centerY + 95
      );
      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillText(
        isCompact
          ? `v = √(G·MT / r) ≈ ${v_kms.toFixed(1)} km/s`
          : `v = √(G·MT / r) = √(6,67·10⁻¹¹ · 6·10²⁴ / ${r_km}·10³) ≈ ${v_kms.toFixed(1)} km/s`,
        centerX,
        centerY + 115
      );
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 285;
      const hudH = isCompact ? 142 : 175;
      const hudX = isCompact ? 10 : width - hudW - 20;
      const hudY = isCompact ? height - hudH - 10 : 20;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 11px sans-serif' : 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Telemetría Orbital LEO (h = 630 km)', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`Altura h: ${altKm} km | r = RT + h: ${r_km} km`, hudX + 12, hudY + 40);
        ctx.fillText(`Período orbital T: ${T_min.toFixed(1)} min`, hudX + 12, hudY + 58);
        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`v = ${v_kms.toFixed(1)} km/s (${v_ms.toFixed(0)} m/s)`, hudX + 12, hudY + 84);
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon: v = 7,5 km/s | Problema 68 UTN FRBA', hudX + 12, hudY + 112);
      } else {
        ctx.fillText(`Altura sobre superficie h: ${altKm} km`, hudX + 14, hudY + 44);
        ctx.fillText(`Radio orbital r = RT + h: ${r_km} km`, hudX + 14, hudY + 64);
        ctx.fillText(`Período de revolución T: ${T_min.toFixed(1)} min`, hudX + 14, hudY + 84);

        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(`Velocidad v = ${v_kms.toFixed(1)} km/s (${v_ms.toFixed(0)} m/s)`, hudX + 14, hudY + 112);

        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = '10px sans-serif';
        ctx.fillText('Respuesta canónica oficial: v = 7,5 km/s', hudX + 14, hudY + 136);
        ctx.fillText('Guía UTN FRBA: Pág. 17 y 42 (Problema 68)', hudX + 14, hudY + 152);
      }
      ctx.restore();
    }  }, [theme, isDark, altKm, timeMin, omega, v_kms, v_ms, r_km, r_m, T_min, showHud, viewMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode((prev) => (prev === 'physical' ? 'dcl' : 'physical'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'physical' ? 'Ver DCL Canónico' : 'Ver Montaje 1:1'}
          </button>
          <button
            onClick={() => setShowHud((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          </button>
        </div>

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d0f12] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        {/* Altitude Slider */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400">Altura orbital h:</span>
          <input
            type="range"
            min="300"
            max="1500"
            step="10"
            value={altKm}
            onChange={(e) => setAltKm(parseInt(e.target.value, 10))}
            className="w-32 accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">{altKm} km</span>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          v = {v_kms.toFixed(2)} km/s | T = {T_min.toFixed(1)} min
        </div>
      </div>
    </div>
  );
};
