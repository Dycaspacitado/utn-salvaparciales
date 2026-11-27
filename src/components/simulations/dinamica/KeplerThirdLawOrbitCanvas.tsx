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
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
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
      if (!isPlaying) return;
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

    // Scale: 1 AU = scalePx px
    const scalePx = isCompact ? Math.min(width - 36, sceneBottom - 36) * 0.44 / 3.5 : 55;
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
      ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
      if (isCompact) {
        ctx.textAlign = 'center';
        ctx.fillText('1,0 UA (T = 1 año)', centerX, centerY - scalePx - 6);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText('Órbita Test 1,0 UA (T = 1 año)', centerX + scalePx + 6, centerY - 6);
      }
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
      ctx.font = isCompact ? 'bold 12px sans-serif' : 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'DCL Móvil en Órbita Circular' : 'DCL Canónico del Móvil en Órbita Circular',
        centerX,
        isCompact ? 34 : 50
      );

      // Axes radial - tangencial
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
        isCompact ? 'Eje Radial (← Sol)' : 'Eje Radial (Centro del Sol ←)',
        Math.max(12, centerX - (isCompact ? 115 : 150)),
        centerY - 10
      );
      ctx.fillText('Eje Tangencial ↑', centerX + 10, centerY - (isCompact ? 105 : 135));

      // Particle at origin
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('m', centerX, centerY + 3);

      // Force: Gravitational Attraction F_g
      drawVectorArrow(
        ctx,
        centerX,
        centerY,
        centerX - (isCompact ? 68 : 100),
        centerY,
        isDark ? '#ec4899' : '#be185d',
        'Fg = G·Ms·m / R²',
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 12 : 18 }
      );

      // Note: No outwards centrifugal force in inertial reference frame!
      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = isCompact ? '9.5px sans-serif' : '11px sans-serif';
      ctx.textAlign = 'center';
      if (isCompact) {
        ctx.fillText('Sin fuerza centrífuga en marco inercial.', centerX, centerY + 84);
        ctx.fillText('Fg es resultante centrípeta: Fg = m·ac', centerX, centerY + 100);
      } else {
        ctx.fillText('En sistema inercial NO hay fuerza centrífuga que equilibre a Fg.', centerX, centerY + 80);
        ctx.fillText('La fuerza gravitatoria es la FUERZA RESULTANTE centrípeta: Fg = m·ac = m·ω²R', centerX, centerY + 100);
      }

      // Separate kinematic acceleration lane
      drawVectorArrow(
        ctx,
        centerX - (isCompact ? 20 : 30),
        centerY + 40,
        centerX - (isCompact ? 68 : 90),
        centerY + 40,
        isDark ? '#10b981' : '#059669',
        'ac = v²/R = ω²R',
        { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 12 : 14 }
      );
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 280;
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
      ctx.fillText('Telemetría 3ra Ley de Kepler', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`R = ${radiusAU.toFixed(2)} UA | T = ${periodYears.toFixed(2)} años`, hudX + 12, hudY + 40);
        ctx.fillText(`R³ = ${(radiusAU ** 3).toFixed(2)} UA³ | T² = ${(periodYears ** 2).toFixed(2)} años²`, hudX + 12, hudY + 58);
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 10.5px monospace';
        const keplerK = (periodYears ** 2) / (radiusAU ** 3);
        ctx.fillText(`Constante T²/R³ = ${keplerK.toFixed(4)}`, hudX + 12, hudY + 84);
        ctx.fillStyle = isDark ? '#10b981' : '#047857';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon: T² = (4π² / (G·Ms)) · R³', hudX + 12, hudY + 112);
      } else {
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
      }
      ctx.restore();
    }  }, [theme, isDark, radiusAU, timeYears, omega, showHud, viewMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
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

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d0f12] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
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
