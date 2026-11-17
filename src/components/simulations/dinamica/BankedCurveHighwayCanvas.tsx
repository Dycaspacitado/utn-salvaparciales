import React, { useRef, useEffect, useState } from 'react';
import { Eye, Layers, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { BankedCurveHighwaySimulationConfig } from '@/types/exercise';

interface Props {
  config?: BankedCurveHighwaySimulationConfig;
}

export const BankedCurveHighwayCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [speedV, setSpeedV] = useState<number>(25); // m/s
  const [radiusR, setRadiusR] = useState<number>(310); // m
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  const g = 10; // m/s^2

  // Ideal banked angle: tan(theta) = v^2 / (g * R)
  // At v = 25, R = 310 -> tan(theta) = 625 / 3100 = 0.20161 -> theta = 11.399 deg ~ 11.40 deg (11.39 deg in book)
  const tanTheta = (speedV * speedV) / (g * radiusR);
  const thetaRad = Math.atan(tanTheta);
  const thetaDeg = thetaRad * (180 / Math.PI);

  const ac = (speedV * speedV) / radiusR; // m/s^2

  const handleReset = () => {
    setSpeedV(25);
    setRadiusR(310);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 800;
    const height = 520;
    fitLogicalViewport(ctx, canvas, width, height, isDark ? '#0d1117' : '#f8fafc');
    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const groundY = height - 100;
    const roadWidthPx = 360;
    const roadOriginX = 140;

    // Angle of banked road on canvas
    const drawAngleRad = Math.max(0.12, Math.min(0.35, thetaRad * 1.2)); // scaled for clear visualization
    const roadTopX = roadOriginX + roadWidthPx * Math.cos(drawAngleRad);
    const roadTopY = groundY - roadWidthPx * Math.sin(drawAngleRad);

    if (viewMode === 'physical') {
      // Draw road wedge
      ctx.beginPath();
      ctx.moveTo(roadOriginX, groundY);
      ctx.lineTo(roadTopX, roadTopY);
      ctx.lineTo(roadTopX, groundY);
      ctx.closePath();
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.fill();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Road asphalt surface
      ctx.beginPath();
      ctx.moveTo(roadOriginX, groundY);
      ctx.lineTo(roadTopX, roadTopY);
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Angle arc
      ctx.beginPath();
      ctx.arc(roadOriginX, groundY, 70, -drawAngleRad, 0);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`θ = ${thetaDeg.toFixed(2)}°`, roadOriginX + 85, groundY - 14);

      // Car position on the banked road (midpoint)
      const carDist = roadWidthPx * 0.52;
      const carBaseX = roadOriginX + carDist * Math.cos(drawAngleRad);
      const carBaseY = groundY - carDist * Math.sin(drawAngleRad);

      ctx.save();
      ctx.translate(carBaseX, carBaseY);
      ctx.rotate(-drawAngleRad);

      const carW = 85;
      const carH = 42;

      // Car body (rear view of automobile going around curve)
      ctx.fillStyle = isDark ? '#dc2626' : '#b91c1c';
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 2;
      ctx.fillRect(-carW / 2, -carH, carW, carH);
      ctx.strokeRect(-carW / 2, -carH, carW, carH);

      // Car rear windshield
      ctx.fillStyle = isDark ? '#0284c7' : '#bae6fd';
      ctx.fillRect(-carW / 2 + 12, -carH + 6, carW - 24, 18);

      // Taillights
      ctx.fillStyle = '#f87171';
      ctx.fillRect(-carW / 2 + 4, -14, 14, 8);
      ctx.fillRect(carW / 2 - 18, -14, 14, 8);

      // License plate
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-12, -12, 24, 7);

      // Tires
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-carW / 2 + 6, 0, 16, 6);
      ctx.fillRect(carW / 2 - 22, 0, 16, 6);

      ctx.restore();

      // Normal force vector N (perpendicular to road, pointing up and toward curve center)
      const normLen = 110;
      const normAngle = -drawAngleRad - Math.PI / 2;
      const normToX = carBaseX + normLen * Math.cos(normAngle);
      const normToY = carBaseY + normLen * Math.sin(normAngle);
      drawVectorArrow(ctx, carBaseX, carBaseY - 20, normToX, normToY, '#38bdf8', 'N (Normal)', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Weight vector P (straight down)
      drawVectorArrow(ctx, carBaseX, carBaseY - 15, carBaseX, carBaseY + 75, '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Horizontal centripetal acceleration vector ac in dedicated top kinematic lane
      const acLaneY = roadTopY - 55;
      drawVectorArrow(ctx, carBaseX + 60, acLaneY, carBaseX - 60, acLaneY, '#ef4444', `ac = ${ac.toFixed(2)} m/s² (Hacia el Centro)`, {
        labelPosition: 'end',
        labelOffset: 16,
      });
    } else {
      // DCL VIEW: Standard Cartesian Axes (X: Radial toward center, Y: Vertical)
      const cx = width / 2;
      const cy = height / 2 - 15;

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL del Automóvil en Curva Peraltada (Ejes Canónicos)', cx, cy - 130);

      // Coordinate axes
      ctx.beginPath();
      ctx.moveTo(cx - 160, cy);
      ctx.lineTo(cx + 120, cy);
      ctx.moveTo(cx, cy + 120);
      ctx.lineTo(cx, cy - 120);
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText('Eje X (Hacia el Centro)', cx - 140, cy - 8);
      ctx.fillText('Eje Y (Vertical)', cx + 45, cy - 110);

      // Car representation as mass point / box
      ctx.fillStyle = isDark ? '#dc2626' : '#b91c1c';
      ctx.fillRect(cx - 20, cy - 15, 40, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('m', cx, cy + 4);

      // Normal N pointing up-left at angle theta with vertical
      const dclNormLen = 115;
      const nAngle = Math.PI / 2 + drawAngleRad; // angle from +x
      const nx = -dclNormLen * Math.sin(drawAngleRad);
      const ny = -dclNormLen * Math.cos(drawAngleRad);
      drawVectorArrow(ctx, cx, cy, cx + nx, cy + ny, '#38bdf8', 'N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Weight P downward
      drawVectorArrow(ctx, cx, cy, cx, cy + 90, '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Component Ny (upward)
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(cx + nx, cy + ny);
      ctx.lineTo(cx, cy + ny);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = '#38bdf8';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '10px monospace';
      ctx.fillText('N·cos(θ) = m·g', cx + 40, cy + ny / 2);

      // Component Nx (leftward = radial)
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(cx + nx, cy + ny);
      ctx.lineTo(cx + nx, cy);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = '#ef4444';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('N·sen(θ) = m·v²/R', cx + nx / 2, cy + 18);

      // Deductive equations
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '11px monospace';
      ctx.fillText('tan(θ) = v² / (g·R) = 25² / (10·310) = 625 / 3100 = 0,2016', cx, cy + 130);
      ctx.fillText('θ = arctan(0,2016) = 11,39° (Canon Cátedra UTN)', cx, cy + 148);
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = 245;
      const hudH = 135;
      const hudX = width - hudW - 15;
      const hudY = 15;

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
      ctx.fillText('TELEMETRÍA DE PERALTE VIAL', hudX + 12, hudY + 20);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText(`Radio de Curva R: ${radiusR} m`, hudX + 12, hudY + 40);
      ctx.fillText(`Velocidad Nominal v: ${speedV} m/s (90 km/h)`, hudX + 12, hudY + 58);
      ctx.fillText(`Acel. Centrípeta ac: ${ac.toFixed(2)} m/s²`, hudX + 12, hudY + 76);
      ctx.fillText(`tan(θ) = v²/(g·R): ${tanTheta.toFixed(4)}`, hudX + 12, hudY + 94);

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`ÁNGULO PERALTE: ${thetaDeg.toFixed(2)}°`, hudX + 12, hudY + 115);
    }  }, [isDark, viewMode, showHud, speedV, radiusR, thetaRad, thetaDeg, tanTheta, ac, resizeTick]);

  return (
    <div className="w-full flex flex-col items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-slate-900 dark:text-white transition-colors">
      {/* Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
          >
            <RotateCcw size={14} />
            Valores de Cátedra (v = 25 m/s, R = 310 m)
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
              Corte Peralte 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL Ejes Canónicos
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

      {/* Sliders */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 px-1 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <span>Velocidad v:</span>
            <span className="text-slate-900 dark:text-white font-mono">{speedV} m/s ({(speedV * 3.6).toFixed(0)} km/h)</span>
          </div>
          <input
            type="range"
            min={10}
            max={40}
            step={1}
            value={speedV}
            onChange={(e) => setSpeedV(parseInt(e.target.value))}
            className="accent-blue-500 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <span>Radio de Curva R:</span>
            <span className="text-slate-900 dark:text-white font-mono">{radiusR} m</span>
          </div>
          <input
            type="range"
            min={100}
            max={600}
            step={10}
            value={radiusR}
            onChange={(e) => setRadiusR(parseInt(e.target.value))}
            className="accent-blue-500 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
