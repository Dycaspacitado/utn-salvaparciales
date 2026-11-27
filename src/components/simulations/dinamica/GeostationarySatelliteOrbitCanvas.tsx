import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers, Radio } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { GeostationarySatelliteOrbitSimulationConfig } from '@/types/exercise';

interface Props {
  config?: GeostationarySatelliteOrbitSimulationConfig;
}

export const GeostationarySatelliteOrbitCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeHours, setTimeHours] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');
  const [orbitMode, setOrbitMode] = useState<'geo' | 'leo'>('geo');

  // Physical parameters:
  // Geo: r = 42164 km ~ 4.2e7 m, v = 11113 km/h = 3087 m/s, T = 24 h
  // Leo: r = 7000 km, v = 27500 km/h = 7600 m/s, T = 1.5 h (90 min)
  const T_earth = 24.0; // hours
  const T_orbit = orbitMode === 'geo' ? 24.0 : 1.5; // hours

  const omegaEarth = (2 * Math.PI) / T_earth;
  const omegaSat = (2 * Math.PI) / T_orbit;

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeHours(0);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        // 1 real sec = 2 simulation hours
        setTimeHours((prev) => prev + dt * 2.0);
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

    const earthRadiusPx = isCompact ? 26 : 36;
    const geoRadiusPx = isCompact ? Math.min(115, Math.min(width - 40, sceneBottom - 40) * 0.42) : 150;
    const leoRadiusPx = isCompact ? 46 : 60;
    const satRadiusPx = orbitMode === 'geo' ? geoRadiusPx : leoRadiusPx;

    const earthAngle = (timeHours * omegaEarth) % (2 * Math.PI);
    const satAngle = (timeHours * omegaSat) % (2 * Math.PI);

    // Ground station on Earth surface (e.g. Argentina antenna)
    const stationX = centerX + Math.cos(earthAngle) * earthRadiusPx;
    const stationY = centerY + Math.sin(earthAngle) * earthRadiusPx;

    // Satellite position
    const satX = centerX + Math.cos(satAngle) * satRadiusPx;
    const satY = centerY + Math.sin(satAngle) * satRadiusPx;

    if (viewMode === 'physical') {
      // Orbit circular path
      ctx.save();
      ctx.strokeStyle = orbitMode === 'geo' ? (isDark ? '#fbbf24' : '#d97706') : isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 1.8;
      ctx.setLineDash(orbitMode === 'geo' ? [] : [4, 4]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, satRadiusPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Earth body
      ctx.save();
      const earthGrad = ctx.createRadialGradient(centerX - 8, centerY - 8, 4, centerX, centerY, earthRadiusPx);
      earthGrad.addColorStop(0, isDark ? '#38bdf8' : '#60a5fa');
      earthGrad.addColorStop(0.7, isDark ? '#0369a1' : '#2563eb');
      earthGrad.addColorStop(1, isDark ? '#082f49' : '#1e3a8a');
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, earthRadiusPx, 0, Math.PI * 2);
      ctx.fill();

      // Atmosphere glow
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.4)' : 'rgba(37, 99, 235, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Terrestrial meridian landmark / Ground Station
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(stationX, stationY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText('Estación Terrena', stationX + 6, stationY - 6);

      // Signal communication link between station and satellite
      ctx.save();
      ctx.strokeStyle = orbitMode === 'geo' ? 'rgba(34, 197, 94, 0.6)' : 'rgba(239, 68, 68, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(stationX, stationY);
      ctx.lineTo(satX, satY);
      ctx.stroke();
      ctx.restore();

      // Satellite Icon
      ctx.save();
      ctx.translate(satX, satY);
      ctx.rotate(satAngle + Math.PI / 2);

      // Satellite solar panels
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(-18, -4, 10, 8);
      ctx.fillRect(8, -4, 10, 8);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.strokeRect(-18, -4, 10, 8);
      ctx.strokeRect(8, -4, 10, 8);

      // Satellite core
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-6, -6, 12, 12);
      ctx.strokeRect(-6, -6, 12, 12);

      // Antenna dish towards Earth
      ctx.beginPath();
      ctx.arc(0, 6, 4, 0, Math.PI);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Vectors: F_grav towards Earth center
      const uRadX = (centerX - satX) / satRadiusPx;
      const uRadY = (centerY - satY) / satRadiusPx;
      drawVectorArrow(
        ctx,
        satX,
        satY,
        satX + uRadX * 45,
        satY + uRadY * 45,
        isDark ? '#ec4899' : '#be185d',
        'Fg (Centrípeta)',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Velocity vector v
      const uTanX = -Math.sin(satAngle);
      const uTanY = Math.cos(satAngle);
      drawVectorArrow(
        ctx,
        satX,
        satY,
        satX + uTanX * 38,
        satY + uTanY * 38,
        isDark ? '#10b981' : '#059669',
        orbitMode === 'geo' ? 'v = 11.113 km/h' : 'v = 27.500 km/h',
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL Canónico de Cátedra
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 12px sans-serif' : 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'DCL Satélite Geoestacionario' : 'DCL Canónico del Satélite Geoestacionario (Referencial Inercial)',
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

      // Satellite dot at center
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

      // Centripetal acceleration in decoupled kinematic lane
      drawVectorArrow(
        ctx,
        centerX - (isCompact ? 20 : 30),
        centerY + 45,
        centerX - (isCompact ? 68 : 95),
        centerY + 45,
        isDark ? '#10b981' : '#059669',
        isCompact ? 'ac = 0,223 m/s²' : 'ac = ω²·r = 0,223 m/s²',
        { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 12 : 14 }
      );

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.textAlign = 'center';
      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillText(
        isCompact ? 'Condición Sincrónica: T = 24 h = 86.400 s' : 'Condición Sincrónica: Período orbital T = 24 h = 86.400 s (igual al de rotación terrestre)',
        centerX,
        centerY + 95
      );
      ctx.fillText(
        isCompact ? 'r ≈ 4,22·10⁷ m  |  v ≈ 11.113 km/h' : 'r = ³√( (G·MT·T²) / (4π²) ) ≈ 4,22·10⁷ m  |  v = 2πr / T ≈ 11.113 km/h',
        centerX,
        centerY + 115
      );
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 285;
      const hudH = isCompact ? 144 : 175;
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
      ctx.fillText('Telemetría Orbital Sincrónica', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`Radio r: ${orbitMode === 'geo' ? '4,22·10⁷ m' : '7.030 km (LEO)'} | T: ${T_orbit.toFixed(1)} h`, hudX + 12, hudY + 40);
        ctx.fillText(`v: ${orbitMode === 'geo' ? '11.113 km/h (3.087 m/s)' : '27.144 km/h (7.540 m/s)'}`, hudX + 12, hudY + 58);
        ctx.fillStyle = orbitMode === 'geo' ? (isDark ? '#22c55e' : '#15803d') : (isDark ? '#f43f5e' : '#e11d48');
        ctx.font = 'bold 10.5px monospace';
        ctx.fillText(orbitMode === 'geo' ? 'Sincronismo: FIJO sobre estación' : 'Asincrónico: Rápido pase LEO', hudX + 12, hudY + 82);
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon: r ≈ 4,2·10⁷ m | v = 11.113 km/h (P.67)', hudX + 12, hudY + 110);
      } else {
        ctx.fillText(`Radio orbital r: ${orbitMode === 'geo' ? '4,22 · 10⁷ m (42.200 km)' : '7.030 km (LEO)'}`, hudX + 14, hudY + 44);
        ctx.fillText(`Período orbital T: ${T_orbit.toFixed(1)} h`, hudX + 14, hudY + 64);
        ctx.fillText(`Velocidad v: ${orbitMode === 'geo' ? '11.113 km/h (3.087 m/s)' : '27.144 km/h (7.540 m/s)'}`, hudX + 14, hudY + 84);

        ctx.fillStyle = orbitMode === 'geo' ? (isDark ? '#22c55e' : '#15803d') : (isDark ? '#f43f5e' : '#e11d48');
        ctx.font = 'bold 11px monospace';
        ctx.fillText(orbitMode === 'geo' ? 'Sincronismo: FIJO sobre estación' : 'Asincrónico: Rápido pase LEO', hudX + 14, hudY + 110);

        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = '10px sans-serif';
        ctx.fillText('Respuesta oficial: r ≈ 4,2·10⁷ m ; v = 11113 km/h', hudX + 14, hudY + 134);
        ctx.fillText('Guía UTN FRBA: Pág. 17 y 42 (Problema 67)', hudX + 14, hudY + 152);
      }
      ctx.restore();
    }  }, [theme, isDark, timeHours, omegaEarth, omegaSat, showHud, viewMode, orbitMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode((prev) => (prev === 'physical' ? 'dcl' : 'physical'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'physical' ? 'Ver DCL Canónico' : 'Ver Vista Orbital'}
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

        {/* Orbit Mode Selector */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
          <button
            onClick={() => setOrbitMode('geo')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              orbitMode === 'geo'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900'
            }`}
          >
            Geoestacionario (T = 24 h)
          </button>
          <button
            onClick={() => setOrbitMode('leo')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              orbitMode === 'leo'
                ? 'bg-sky-500 text-white shadow'
                : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900'
            }`}
          >
            Órbita Baja LEO (T = 1,5 h)
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          t = {timeHours.toFixed(1)} h
        </div>
      </div>
    </div>
  );
};
