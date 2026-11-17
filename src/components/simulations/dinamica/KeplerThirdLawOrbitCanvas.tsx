import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { KeplerThirdLawOrbitSimulationConfig } from '@/types/exercise';

interface Props {
  config?: KeplerThirdLawOrbitSimulationConfig;
}

export const KeplerThirdLawOrbitCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [radiusAU, setRadiusAU] = useState<number>(2.0); // 1.0 to 4.0 UA
  const [timeYears, setTimeYears] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // G * Ms normalized so that for R = 1 UA, T = 1 year -> v = 2*pi
  // Kepler's 3rd Law: T^2 = R^3 -> T = R^(1.5)
  const periodYears = Math.pow(radiusAU, 1.5);
  const omega = (2 * Math.PI) / periodYears; // rad / year
  const speedNormalized = (2 * Math.PI * radiusAU) / periodYears; // ~ 29.8 km/s * sqrt(1/R)

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeYears(0);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        setTimeYears((prev) => prev + dt * 0.8);
      }
      animationRef.current = requestAnimationFrame(animate);
    },
    [isPlaying]
  );

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 800;
    const height = 520;
    fitLogicalViewport(ctx, canvas, width, height, isDark ? '#0d1117' : '#f8fafc');
    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const centerX = width * 0.44;
    const centerY = height * 0.50;

    // Scale: 1 AU = 60 px
    const scalePx = 55;
    const orbitRadiusPx = radiusAU * scalePx;
    const currentAngle = (timeYears * omega) % (2 * Math.PI);

    const bodyX = centerX + Math.cos(currentAngle) * orbitRadiusPx;
    const bodyY = centerY + Math.sin(currentAngle) * orbitRadiusPx;

    if (viewMode === 'physical') {
      // Draw reference orbits: R = 1 UA (Tierra) for comparison
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.25)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 1.0 * scalePx, 0, Math.PI * 2);
      ctx.stroke();

      // Label 1 UA orbit
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = '10px monospace';
      ctx.fillText('Órbita Test 1,0 UA (T = 1 año)', centerX + scalePx + 6, centerY - 6);
      ctx.restore();

      // Current active orbit
      ctx.save();
      ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitRadiusPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central Star (Sol / Masa Ms)
      const sunGrad = ctx.createRadialGradient(centerX, centerY, 4, centerX, centerY, 24);
      sunGrad.addColorStop(0, '#fef08a');
      sunGrad.addColorStop(0.4, '#f59e0b');
      sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Ms', centerX, centerY + 3);

      // Radial vector line
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(bodyX, bodyY);
      ctx.stroke();
      ctx.restore();

      // Orbiting Planet / Body
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(bodyX, bodyY, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Vectors: F_grav (centripetal towards center)
      const uRadX = (centerX - bodyX) / orbitRadiusPx;
      const uRadY = (centerY - bodyY) / orbitRadiusPx;
      const fLength = 48;
      drawVectorArrow(
        ctx,
        bodyX,
        bodyY,
        bodyX + uRadX * fLength,
        bodyY + uRadY * fLength,
        isDark ? '#ec4899' : '#be185d',
        'Fg (Centrípeta)',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Tangential velocity v
      const uTanX = -Math.sin(currentAngle);
      const uTanY = Math.cos(currentAngle);
      const vLength = 42;
      drawVectorArrow(
        ctx,
        bodyX,
        bodyY,
        bodyX + uTanX * vLength,
        bodyY + uTanY * vLength,
        isDark ? '#10b981' : '#059669',
        'v',
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL Canónico de Cátedra: Cuerpo en órbita circular
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Canónico del Móvil en Órbita Circular', centerX, 50);

      // Axes radial - tangencial
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX - 160, centerY);
      ctx.lineTo(centerX + 160, centerY);
      ctx.moveTo(centerX, centerY - 150);
      ctx.lineTo(centerX, centerY + 150);
      ctx.stroke();

      ctx.font = '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText('Eje Radial (Centro del Sol ←)', centerX - 120, centerY - 10);
      ctx.fillText('Eje Tangencial ↑', centerX + 10, centerY - 135);

      // Particle at origin
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('m', centerX, centerY + 3);

      // Force: Gravitational Attraction F_g
      drawVectorArrow(
        ctx,
        centerX,
        centerY,
        centerX - 100,
        centerY,
        isDark ? '#ec4899' : '#be185d',
        'Fg = G·Ms·m / R²',
        { labelPosition: 'end', labelOffset: 18 }
      );

      // Note: No outwards centrifugal force in inertial reference frame!
      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = '11px sans-serif';
      ctx.fillText('En sistema inercial NO hay fuerza centrífuga que equilibre a Fg.', centerX, centerY + 80);
      ctx.fillText('La fuerza gravitatoria es la FUERZA RESULTANTE centrípeta: Fg = m·ac = m·ω²R', centerX, centerY + 100);

      // Separate kinematic acceleration lane
      drawVectorArrow(
        ctx,
        centerX - 30,
        centerY + 40,
        centerX - 90,
        centerY + 40,
        isDark ? '#10b981' : '#059669',
        'ac = v²/R = ω²R',
        { labelPosition: 'end', labelOffset: 14 }
      );
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = 280;
      const hudH = 175;
      const hudX = width - hudW - 20;
      const hudY = 20;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Telemetría 3ra Ley de Kepler', hudX + 14, hudY + 22);

      ctx.font = '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`Radio orbital R: ${radiusAU.toFixed(2)} UA`, hudX + 14, hudY + 44);
      ctx.fillText(`Período orbital T: ${periodYears.toFixed(2)} años`, hudX + 14, hudY + 64);
      ctx.fillText(`R³: ${(radiusAU ** 3).toFixed(2)} UA³`, hudX + 14, hudY + 84);
      ctx.fillText(`T²: ${(periodYears ** 2).toFixed(2)} años²`, hudX + 14, hudY + 104);

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px monospace';
      const keplerK = (periodYears ** 2) / (radiusAU ** 3);
      ctx.fillText(`Constante T²/R³ = ${keplerK.toFixed(4)}`, hudX + 14, hudY + 128);

      ctx.fillStyle = isDark ? '#10b981' : '#047857';
      ctx.font = '10px sans-serif';
      ctx.fillText('Canon: T² = (4π² / (G·Ms)) · R³', hudX + 14, hudY + 152);
      ctx.restore();
    }  }, [theme, isDark, radiusAU, timeYears, omega, showHud, viewMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d0f12] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* View Mode & HUD toggle buttons */}
        <div className="absolute top-3 left-3 flex gap-2">
          <button
            onClick={() => setViewMode((prev) => (prev === 'physical' ? 'dcl' : 'physical'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'physical' ? 'Ver DCL Canónico' : 'Ver Órbita 1:1'}
          </button>
          <button
            onClick={() => setShowHud((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          </button>
        </div>
      </div>

      {/* Interactive Controls Bar */}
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
          <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400">Radio Orbital R:</span>
          <input
            type="range"
            min="1.0"
            max="3.5"
            step="0.1"
            value={radiusAU}
            onChange={(e) => setRadiusAU(parseFloat(e.target.value))}
            className="w-32 accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">{radiusAU.toFixed(1)} UA</span>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          T² = R³ ⇒ T = {periodYears.toFixed(2)} años
        </div>
      </div>
    </div>
  );
};
