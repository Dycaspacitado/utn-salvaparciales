import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { ExoplanetOrbitKeplerSimulationConfig } from '@/types/exercise';

interface Props {
  config?: ExoplanetOrbitKeplerSimulationConfig;
}

export const ExoplanetOrbitKeplerCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [periodYears, setPeriodYears] = useState<number>(5.0); // 5 years
  const [timeYears, setTimeYears] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical calculations:
  // Ms = 2e30 kg, G = 6.674e-11
  // T = 5 years = 5 * 3.15576e7 s = 1.578e8 s
  // d = cbrt( (G * Ms * T^2) / (4*pi^2) ) = 4.386e11 m = 4.386e8 km ~ 2.93 AU
  const T_sec = periodYears * 365.25 * 86400;
  const G = 6.6743e-11;
  const Ms = 2.0e30;
  const d_m = Math.cbrt((G * Ms * T_sec * T_sec) / (4 * Math.PI * Math.PI)); // ~ 4.386e11 m
  const d_e8km = d_m / 1e11; // ~ 4.386 (* 10^8 km)
  const d_AU = d_m / 1.496e11; // ~ 2.93 UA

  const omega = (2 * Math.PI) / periodYears; // rad / year
  const v_ms = (2 * Math.PI * d_m) / T_sec; // ~ 17470 m/s ~ 17.5 km/s
  const v_kms = v_ms / 1000;

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeYears(0);
    setPeriodYears(5.0);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        // 1 sec = 0.5 simulation years
        setTimeYears((prev) => prev + dt * 0.5);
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

    const hudHCompact = showHud ? 156 : 0;
    const sceneBottom = isCompact ? height - hudHCompact - 14 : height;
    const centerX = isCompact ? width / 2 : width * 0.44;
    const centerY = isCompact ? sceneBottom * 0.50 : height * 0.50;

    // Scale: 1 AU = 50 px on desktop, adaptive on compact
    const maxOrbitR = isCompact ? Math.min(width, sceneBottom) * 0.38 : 185;
    const scalePx = isCompact ? maxOrbitR / Math.max(2.93, d_AU) : 50;
    const earthRadiusPx = 1.0 * scalePx;
    const planetRadiusPx = d_AU * scalePx;

    const planetAngle = (timeYears * omega) % (2 * Math.PI);
    const earthAngle = (timeYears * 2 * Math.PI) % (2 * Math.PI);

    const planetX = centerX + Math.cos(planetAngle) * planetRadiusPx;
    const planetY = centerY + Math.sin(planetAngle) * planetRadiusPx;

    const earthX = centerX + Math.cos(earthAngle) * earthRadiusPx;
    const earthY = centerY + Math.sin(earthAngle) * earthRadiusPx;

    if (viewMode === 'physical') {
      // Reference: Earth orbit at 1 AU
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.3)' : 'rgba(2, 132, 199, 0.3)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, earthRadiusPx, 0, Math.PI * 2);
      ctx.stroke();

      // Earth body
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(earthX, earthY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = '9px monospace';
      ctx.fillText('Tierra (1 UA, T = 1 a)', earthX + 6, earthY - 6);
      ctx.restore();

      // Exoplanet active orbit
      ctx.save();
      ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, planetRadiusPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central Star (Sun, Ms = 2e30 kg)
      ctx.save();
      const sunGrad = ctx.createRadialGradient(centerX, centerY, 6, centerX, centerY, 34);
      sunGrad.addColorStop(0, '#fef08a');
      sunGrad.addColorStop(0.35, '#f59e0b');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 36, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Sol (Ms)', centerX, centerY + 3);
      ctx.restore();

      // Exoplanet Body
      ctx.save();
      const planetGrad = ctx.createRadialGradient(planetX - 3, planetY - 3, 2, planetX, planetY, 9);
      planetGrad.addColorStop(0, '#c084fc');
      planetGrad.addColorStop(0.7, '#9333ea');
      planetGrad.addColorStop(1, '#6b21a8');
      ctx.fillStyle = planetGrad;
      ctx.beginPath();
      ctx.arc(planetX, planetY, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Exoplaneta (T = 5 años)', planetX, planetY - 14);
      ctx.restore();

      // Vectors: Gravitational Centripetal Force towards Sun
      const uRadX = (centerX - planetX) / planetRadiusPx;
      const uRadY = (centerY - planetY) / planetRadiusPx;
      drawVectorArrow(
        ctx,
        planetX,
        planetY,
        planetX + uRadX * 45,
        planetY + uRadY * 45,
        isDark ? '#ec4899' : '#be185d',
        'Fg',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Tangential velocity v
      const uTanX = -Math.sin(planetAngle);
      const uTanY = Math.cos(planetAngle);
      drawVectorArrow(
        ctx,
        planetX,
        planetY,
        planetX + uTanX * 40,
        planetY + uTanY * 40,
        isDark ? '#10b981' : '#059669',
        `v = ${v_kms.toFixed(1)} km/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL Canónico de Cátedra
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'DCL Canónico del Exoplaneta' : 'DCL Canónico del Exoplaneta en Órbita Alrededor del Sol', centerX, isCompact ? 24 : 50);

      // Axes
      const axR = isCompact ? Math.min(115, width * 0.36) : 160;
      const axV = isCompact ? 80 : 150;
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX - axR, centerY);
      ctx.lineTo(centerX + axR, centerY);
      ctx.moveTo(centerX, centerY - axV);
      ctx.lineTo(centerX, centerY + axV);
      ctx.stroke();

      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText(isCompact ? 'Radial (Sol ←)' : 'Eje Radial (Centro del Sol ←)', centerX - axR * 0.55, centerY - 10);
      ctx.fillText('Tangencial ↑', centerX + 10, centerY - axV + 14);

      // Planet particle at center
      ctx.fillStyle = '#9333ea';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
      ctx.fill();

      // Force Fg towards Sun
      drawVectorArrow(
        ctx,
        centerX,
        centerY,
        centerX - (isCompact ? 78 : 110),
        centerY,
        isDark ? '#ec4899' : '#be185d',
        'Fg = G·Ms·m / d²',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Kinematic acceleration in external lane
      drawVectorArrow(
        ctx,
        centerX - 20,
        centerY + 42,
        centerX - (isCompact ? 76 : 95),
        centerY + 42,
        isDark ? '#10b981' : '#059669',
        isCompact ? 'ac = 6,97·10⁻⁴ m/s²' : 'ac = ω²·d = 6,97·10⁻⁴ m/s²',
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = isCompact ? '9.5px sans-serif' : '11px sans-serif';
      ctx.fillText('3ra Ley Kepler: T² = (4π²/(G·Ms))·d³', centerX, centerY + (isCompact ? 80 : 95));
      ctx.fillText(isCompact ? 'd = 4,386·10⁸ km (2,93 UA)' : `d = ³√( (G·Ms·T²) / (4π²) ) = 4,386 · 10⁸ km (2,93 UA)`, centerX, centerY + (isCompact ? 98 : 115));
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 285;
      const hudH = isCompact ? 150 : 175;
      const hudX = isCompact ? 10 : width - hudW - 20;
      const hudY = isCompact ? height - hudH - 8 : 20;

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
      ctx.fillText('Telemetría Orbital del Exoplaneta', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`T: ${periodYears.toFixed(1)} años | Ms: 2·10³⁰ kg`, hudX + 12, hudY + 40);
      ctx.fillText(`Velocidad orbital: ${v_kms.toFixed(1)} km/s`, hudX + 12, hudY + 58);

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = isCompact ? 'bold 10.5px monospace' : 'bold 12px monospace';
      ctx.fillText(`d = 4,386 · 10⁸ km (${d_AU.toFixed(2)} UA)`, hudX + 12, hudY + 84);

      ctx.fillStyle = isDark ? '#10b981' : '#059669';
      ctx.font = isCompact ? '9.5px sans-serif' : '10px sans-serif';
      ctx.fillText('Respuesta oficial: d = 4,386 · 10⁸ km', hudX + 12, hudY + 108);
      ctx.fillText('Guía UTN FRBA: Pág. 18 y 42 (Problema 71)', hudX + 12, hudY + 126);
      ctx.restore();
    }  }, [theme, isDark, periodYears, timeYears, omega, d_m, d_AU, v_kms, showHud, viewMode, resizeTick]);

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

        {/* Period Slider */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400">Período Orbital T:</span>
          <input
            type="range"
            min="2.0"
            max="12.0"
            step="0.5"
            value={periodYears}
            onChange={(e) => setPeriodYears(parseFloat(e.target.value))}
            className="w-32 accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">{periodYears.toFixed(1)} años</span>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          t = {timeYears.toFixed(1)} años ({((timeYears % periodYears) / periodYears * 100).toFixed(0)}% órbita)
        </div>
      </div>
    </div>
  );
};
