import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { SolarMassEarthOrbitSimulationConfig } from '@/types/exercise';

interface Props {
  config?: SolarMassEarthOrbitSimulationConfig;
}

export const SolarMassEarthOrbitCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [radiusE8Km, setRadiusE8Km] = useState<number>(1.5); // 1.5 * 10^8 km
  const [timeDays, setTimeDays] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical calculations:
  // r = 1.5e11 m, T = 365.25 days = 3.156e7 s
  // G = 6.674e-11
  // Ms = (4 * pi^2 * r^3) / (G * T^2) ~ 2.0e30 kg
  const r_m = radiusE8Km * 1e11;
  const T_sec = 365.25 * 86400; // 3.15576e7 s
  const G = 6.6743e-11;
  const M_sun = (4 * Math.PI * Math.PI * Math.pow(r_m, 3)) / (G * Math.pow(T_sec, 2)); // ~ 1.99e30 ~ 2.0e30 kg
  const v_ms = (2 * Math.PI * r_m) / T_sec; // ~ 29800 m/s ~ 29.8 km/s
  const v_kms = v_ms / 1000;

  const omega = (2 * Math.PI) / 365.25; // rad / day

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeDays(0);
    setRadiusE8Km(1.5);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        // 1 sec = 25 simulation days
        setTimeDays((prev) => prev + dt * 25);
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

    // Visual radius
    const orbitRadiusPx = isCompact
      ? Math.min(width - 44, sceneBottom - 44) * 0.44 * (radiusE8Km / 2.2)
      : 135 * (radiusE8Km / 1.5);
    const currentAngle = (timeDays * omega) % (2 * Math.PI);

    const earthX = centerX + Math.cos(currentAngle) * orbitRadiusPx;
    const earthY = centerY + Math.sin(currentAngle) * orbitRadiusPx;

    if (viewMode === 'physical') {
      // Orbit circle
      ctx.save();
      ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitRadiusPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Sun body & Corona
      ctx.save();
      const coronaGrad = ctx.createRadialGradient(centerX, centerY, 8, centerX, centerY, 42);
      coronaGrad.addColorStop(0, '#fef08a');
      coronaGrad.addColorStop(0.3, '#f59e0b');
      coronaGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = coronaGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SOL', centerX, centerY + 4);
      ctx.restore();

      // Earth body
      ctx.save();
      const earthGrad = ctx.createRadialGradient(earthX - 3, earthY - 3, 2, earthX, earthY, 11);
      earthGrad.addColorStop(0, isDark ? '#38bdf8' : '#60a5fa');
      earthGrad.addColorStop(0.7, isDark ? '#0284c7' : '#2563eb');
      earthGrad.addColorStop(1, isDark ? '#0c4a6e' : '#1e3a8a');
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(earthX, earthY, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tierra', earthX, earthY - 16);
      ctx.restore();

      // Vectors: F_grav (Centrípeta hacia el Sol)
      const uRadX = (centerX - earthX) / orbitRadiusPx;
      const uRadY = (centerY - earthY) / orbitRadiusPx;
      drawVectorArrow(
        ctx,
        earthX,
        earthY,
        earthX + uRadX * 52,
        earthY + uRadY * 52,
        isDark ? '#ec4899' : '#be185d',
        'Fg (Centrípeta)',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Tangential velocity v
      const uTanX = -Math.sin(currentAngle);
      const uTanY = Math.cos(currentAngle);
      drawVectorArrow(
        ctx,
        earthX,
        earthY,
        earthX + uTanX * 45,
        earthY + uTanY * 45,
        isDark ? '#10b981' : '#059669',
        `v ≈ ${v_kms.toFixed(1)} km/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL Canónico de Cátedra
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 12px sans-serif' : 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'DCL Tierra Orbitando al Sol' : 'DCL Canónico de la Tierra Orbitando al Sol (Referencial Inercial)',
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
        isCompact ? 'Eje Radial (← Sol)' : 'Eje Radial (Centro Sol ←)',
        Math.max(12, centerX - (isCompact ? 115 : 150)),
        centerY - 10
      );
      ctx.fillText('Eje Tangencial ↑', centerX + 10, centerY - (isCompact ? 105 : 135));

      // Earth dot at center
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 11, 0, Math.PI * 2);
      ctx.fill();

      // Only Gravitational Force towards Sun
      drawVectorArrow(
        ctx,
        centerX,
        centerY,
        centerX - (isCompact ? 68 : 110),
        centerY,
        isDark ? '#ec4899' : '#be185d',
        'Fg = G·Ms·mT / r²',
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 12 : 18 }
      );

      // Kinematic acceleration in external lane
      drawVectorArrow(
        ctx,
        centerX - (isCompact ? 20 : 30),
        centerY + 45,
        centerX - (isCompact ? 68 : 95),
        centerY + 45,
        isDark ? '#10b981' : '#059669',
        isCompact ? 'ac ≈ 5,9·10⁻³ m/s²' : 'ac = v²/r = ω²·r ≈ 5,9·10⁻³ m/s²',
        { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 12 : 14 }
      );

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.textAlign = 'center';
      ctx.font = isCompact ? '9.5px sans-serif' : '11px sans-serif';
      ctx.fillText(
        isCompact ? 'G·Ms·mT / r² = mT · (4π² / T²) · r' : 'Segunda Ley: G·Ms·mT / r² = mT · (4π² / T²) · r',
        centerX,
        centerY + 95
      );
      ctx.fillText(
        isCompact ? 'Ms = (4π² · r³) / (G · T²)' : 'Despeje canónico de la masa del Sol: Ms = (4π² · r³) / (G · T²)',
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
      ctx.fillText('Determinación de la Masa del Sol', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`Radio r: ${radiusE8Km.toFixed(2)}·10⁸ km | T: 1 año`, hudX + 12, hudY + 40);
        ctx.fillText(`Velocidad orbital v: ${v_kms.toFixed(1)} km/s`, hudX + 12, hudY + 58);
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`Ms = ${(M_sun / 1e30).toFixed(2)} · 10³⁰ kg`, hudX + 12, hudY + 84);
        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon: Ms ≈ 2·10³⁰ kg | Problema 70 UTN FRBA', hudX + 12, hudY + 112);
      } else {
        ctx.fillText(`Radio orbital r: ${radiusE8Km.toFixed(2)} · 10⁸ km`, hudX + 14, hudY + 44);
        ctx.fillText(`Período terrestre T: 1 año (365,25 d)`, hudX + 14, hudY + 64);
        ctx.fillText(`Velocidad orbital v: ${v_kms.toFixed(1)} km/s`, hudX + 14, hudY + 84);

        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(`Ms = ${(M_sun / 1e30).toFixed(2)} · 10³⁰ kg`, hudX + 14, hudY + 112);

        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '10px sans-serif';
        ctx.fillText('Respuesta oficial de cátedra: Ms ≈ 2 · 10³⁰ kg', hudX + 14, hudY + 136);
        ctx.fillText('Guía UTN FRBA: Pág. 18 y 42 (Problema 70)', hudX + 14, hudY + 152);
      }
      ctx.restore();
    }  }, [theme, isDark, radiusE8Km, timeDays, omega, v_kms, M_sun, showHud, viewMode, resizeTick]);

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

        {/* Orbit Radius Slider */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400">Radio Orbital r:</span>
          <input
            type="range"
            min="1.0"
            max="2.5"
            step="0.05"
            value={radiusE8Km}
            onChange={(e) => setRadiusE8Km(parseFloat(e.target.value))}
            className="w-32 accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">{radiusE8Km.toFixed(2)} · 10⁸ km</span>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          t = {timeDays.toFixed(0)} días ({(timeDays / 365.25).toFixed(2)} años)
        </div>
      </div>
    </div>
  );
};
