import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { SatelliteOrbitGravitySimulationConfig } from '@/types/exercise';

interface Props {
  config?: SatelliteOrbitGravitySimulationConfig;
}

export const SatelliteOrbitGravityCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [altitudeKm, setAltitudeKm] = useState<number>(600); // km
  const [angle, setAngle] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Constants
  const R_T_km = 6400; // km
  const R_T_m = 6.4e6; // m
  const G_const = 6.67e-11; // N m^2 / kg^2
  const M_T_kg = 6e24; // Canon Prob. 64: mT ≈ 6·10^24 kg

  // Total orbital radius
  const r_km = R_T_km + altitudeKm;
  // Gravedad orbital mediante Ley de Gravitación Universal: gp = G * MT / (RT + h)^2
  // Para h = 600 km -> r = 7000 km -> gp = 6.67e-11 * 6e24 / (7e6)^2 = 8.17 m/s^2 (guía impresa: 8.1 m/s^2)
  const ratio = R_T_km / r_km;
  const r_m = r_km * 1000;
  const gp = (G_const * M_T_kg) / (r_m * r_m);

  // Orbital speed: v = sqrt(gp * r_m) ~ 7.56 km/s
  const vOrb = Math.sqrt(gp * r_m); // m/s
  const omega = vOrb / r_m; // rad/s

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setAngle(0);
  };

  const handleSetOfficial = () => {
    setAltitudeKm(600);
  };

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const dt = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    // Scale animation speed for visually pleasing motion
    const simOmega = 0.8;
    setAngle((prev) => (prev + simOmega * dt) % (2 * Math.PI));

    if (isPlaying) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = null;
      animationRef.current = requestAnimationFrame(animate);
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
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

    const sceneBottom = isCompact && showHud ? height - 130 : height;
    const earthCenterX = isCompact ? width / 2 : width / 2 - (viewMode === 'physical' ? 30 : 0);
    const earthCenterY = isCompact ? sceneBottom / 2 : height / 2;
    const earthRadiusPx = isCompact ? Math.min(72, Math.min(width - 40, sceneBottom - 40) * 0.24) : 110;
    // Scaled orbit radius
    const orbitRadiusPx = earthRadiusPx * (1 + (altitudeKm / R_T_km) * 3.5);

    if (viewMode === 'physical') {
      // Orbit circular path
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, orbitRadiusPx, 0, 2 * Math.PI);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Earth globe
      const earthGrad = ctx.createRadialGradient(
        earthCenterX - 20,
        earthCenterY - 30,
        15,
        earthCenterX,
        earthCenterY,
        earthRadiusPx
      );
      earthGrad.addColorStop(0, '#38bdf8');
      earthGrad.addColorStop(0.7, '#0369a1');
      earthGrad.addColorStop(1, '#0c4a6e');

      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadiusPx, 0, 2 * Math.PI);
      ctx.fillStyle = earthGrad;
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Atmospheric ring
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadiusPx + 6, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Earth center
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, 4, 0, 2 * Math.PI);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();

      // Satellite position
      const satX = earthCenterX + orbitRadiusPx * Math.cos(angle);
      const satY = earthCenterY + orbitRadiusPx * Math.sin(angle);

      // Draw Satellite icon
      ctx.save();
      ctx.translate(satX, satY);
      ctx.rotate(angle + Math.PI / 2);

      // Satellite main bus
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-7, -7, 14, 14);
      ctx.strokeRect(-7, -7, 14, 14);

      // Solar panels (left and right)
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(-22, -4, 13, 8);
      ctx.fillRect(9, -4, 13, 8);
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 1;
      ctx.strokeRect(-22, -4, 13, 8);
      ctx.strokeRect(9, -4, 13, 8);

      ctx.restore();

      // Gravitational acceleration vector gp directed radially inward
      const toCenterX = satX - Math.cos(angle) * 55;
      const toCenterY = satY - Math.sin(angle) * 55;
      drawVectorArrow(
        ctx,
        satX,
        satY,
        toCenterX,
        toCenterY,
        '#ef4444',
        `gp = ${gp.toFixed(1)} m/s²`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Tangential velocity vector
      const vDirX = -Math.sin(angle);
      const vDirY = Math.cos(angle);
      drawVectorArrow(
        ctx,
        satX,
        satY,
        satX + 45 * vDirX,
        satY + 45 * vDirY,
        '#10b981',
        `v = ${(vOrb / 1000).toFixed(2)} km/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL VIEW
      const cx = isCompact ? width * 0.56 : width / 2;
      const cy = isCompact ? sceneBottom * 0.40 : height / 2;

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL del Satélite Artificial en Órbita Circular', width / 2, isCompact ? cy - 95 : cy - 130);

      // Satellite representation
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(cx - 15, cy - 15, 30, 30);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('ms', cx, cy + 4);

      // Solar panel wings
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.rect(cx - 38, cy - 8, 20, 16);
      ctx.rect(cx + 18, cy - 8, 20, 16);
      ctx.fill();

      // Only force: Earth's gravitational pull toward center (leftward)
      drawVectorArrow(ctx, cx - 38, cy, cx - (isCompact ? 98 : 125), cy, '#ef4444', 'Fg = G·(MT·ms) / r²', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Kinematic acceleration lane (inward)
      drawVectorArrow(
        ctx,
        cx,
        cy - (isCompact ? 38 : 45),
        cx - (isCompact ? 62 : 75),
        cy - (isCompact ? 38 : 45),
        '#ef4444',
        `ac = gp = ${gp.toFixed(2)} m/s²`,
        {
          labelPosition: 'end',
          labelOffset: 14,
        }
      );

      // Deduction formulas
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      const eqCenterX = width / 2;
      const eqStartY = isCompact ? cy + 68 : cy + 95;
      ctx.fillText(`r = RT + h = 6400 + ${altitudeKm} = ${r_km} km`, eqCenterX, eqStartY);
      ctx.fillText('gp = G·MT / r² = 6,67·10⁻¹¹ · 6·10²⁴ / r²', eqCenterX, eqStartY + 18);
      ctx.fillText(
        isCompact
          ? `gp = ${gp.toFixed(2)} m/s² (guía: 8,1 m/s²)`
          : `gp = ${gp.toFixed(2)} m/s² (guía: 8,1 m/s² | con g₀=10: 8,36 m/s²)`,
        eqCenterX,
        eqStartY + 36
      );
      if (!isCompact) {
        ctx.fillText('Canon Cátedra UTN: gp ≈ 8,17 m/s² (guía: 8,1 m/s²)', eqCenterX, eqStartY + 56);
      }
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 245;
      const hudH = isCompact ? 114 : 135;
      const hudX = isCompact ? 10 : width - hudW - 15;
      const hudY = isCompact ? height - hudH - 10 : 15;

      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('TELEMETRÍA ORBITAL SATÉLITE', hudX + 12, hudY + 19);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      if (isCompact) {
        ctx.fillText(`h = ${altitudeKm} km | r = ${r_km} km | RT/r = ${ratio.toFixed(4)}`, hudX + 12, hudY + 38);
        ctx.fillText(`v(orb) = ${(vOrb / 1000).toFixed(2)} km/s`, hudX + 12, hudY + 56);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10.5px monospace';
        ctx.fillText(`GRAVEDAD gp: ${gp.toFixed(2)} m/s² (guía: 8.1)`, hudX + 12, hudY + 80);
      } else {
        ctx.fillText(`Altitud h: ${altitudeKm} km`, hudX + 12, hudY + 40);
        ctx.fillText(`Radio Orbital r: ${r_km} km`, hudX + 12, hudY + 58);
        ctx.fillText(`Velocidad Orbital: ${(vOrb / 1000).toFixed(2)} km/s`, hudX + 12, hudY + 76);
        ctx.fillText(`Relación RT/r: ${ratio.toFixed(4)}`, hudX + 12, hudY + 94);

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`GRAVEDAD gp: ${gp.toFixed(2)} m/s² (guía: 8.1)`, hudX + 12, hudY + 115);
      }
    }  }, [isDark, viewMode, showHud, angle, altitudeKm, r_km, ratio, gp, vOrb, resizeTick]);

  return (
    <div className="w-full flex flex-col items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-slate-900 dark:text-white transition-colors">
      {/* Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            {isPlaying ? 'Pausar' : 'Orbitar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white rounded-lg text-xs font-semibold transition"
          >
            <RotateCcw size={14} />
            Reiniciar
          </button>
          <button
            onClick={handleSetOfficial}
            className="px-3 py-1.5 bg-amber-600/80 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Altura Oficial (h = 600 km)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setViewMode('physical')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'physical' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers size={12} />
              Órbita 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL y Deducción
            </button>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className={`p-1.5 rounded-lg border text-xs font-medium transition ${
              showHud
                ? 'bg-blue-500/20 border-blue-500/40 text-blue-400'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Alternar Telemetría"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] bg-slate-50 dark:bg-slate-950 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Altitude Slider */}
      <div className="w-full flex items-center justify-between gap-4 mt-3 px-1 text-xs text-slate-600 dark:text-slate-400">
        <span>h = 200 km (Baja)</span>
        <div className="flex-1 flex flex-col items-center">
          <input
            type="range"
            min={200}
            max={2000}
            step={50}
            value={altitudeKm}
            onChange={(e) => setAltitudeKm(parseInt(e.target.value))}
            className="w-full accent-blue-500 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <span className="text-slate-900 dark:text-white font-mono mt-1">Altitud Orbital h: {altitudeKm} km</span>
        </div>
        <span>h = 2000 km (Alta)</span>
      </div>
    </div>
  );
};
