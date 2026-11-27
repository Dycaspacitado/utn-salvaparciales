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

    const hudHCompact = showHud ? 124 : 0;
    const sceneBottom = isCompact ? height - hudHCompact - 14 : height;
    const groundY = isCompact ? sceneBottom - 44 : height - 100;
    const roadWidthPx = isCompact ? Math.min(260, width - 64) : 360;
    const roadOriginX = isCompact ? (width - roadWidthPx * Math.cos(Math.max(0.12, Math.min(0.35, thetaRad * 1.2)))) / 2 : 140;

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
      ctx.arc(roadOriginX, groundY, isCompact ? 50 : 70, -drawAngleRad, 0);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`θ = ${thetaDeg.toFixed(2)}°`, roadOriginX + (isCompact ? 56 : 85), groundY - 14);

      // Car position on the banked road (midpoint)
      const carDist = roadWidthPx * 0.52;
      const carBaseX = roadOriginX + carDist * Math.cos(drawAngleRad);
      const carBaseY = groundY - carDist * Math.sin(drawAngleRad);

      ctx.save();
      ctx.translate(carBaseX, carBaseY);
      ctx.rotate(-drawAngleRad);

      const carW = isCompact ? 68 : 85;
      const carH = isCompact ? 34 : 42;

      // Car body (rear view of automobile going around curve)
      ctx.fillStyle = isDark ? '#dc2626' : '#b91c1c';
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 2;
      ctx.fillRect(-carW / 2, -carH, carW, carH);
      ctx.strokeRect(-carW / 2, -carH, carW, carH);

      // Car rear windshield
      ctx.fillStyle = isDark ? '#0284c7' : '#bae6fd';
      ctx.fillRect(-carW / 2 + 10, -carH + 5, carW - 20, Math.round(carH * 0.42));

      // Taillights
      ctx.fillStyle = '#f87171';
      ctx.fillRect(-carW / 2 + 4, -12, 12, 7);
      ctx.fillRect(carW / 2 - 16, -12, 12, 7);

      // License plate
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-10, -10, 20, 6);

      // Tires
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-carW / 2 + 5, 0, 14, 5);
      ctx.fillRect(carW / 2 - 19, 0, 14, 5);

      ctx.restore();

      // Normal force vector N
      const normLen = isCompact ? 76 : 110;
      const normAngle = -drawAngleRad - Math.PI / 2;
      const normToX = carBaseX + normLen * Math.cos(normAngle);
      const normToY = carBaseY + normLen * Math.sin(normAngle);
      drawVectorArrow(ctx, carBaseX, carBaseY - 16, normToX, normToY, '#38bdf8', 'N (Normal)', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Weight vector P (straight down)
      drawVectorArrow(ctx, carBaseX, carBaseY - 12, carBaseX, carBaseY + (isCompact ? 50 : 75), '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Horizontal centripetal acceleration vector ac in dedicated top kinematic lane
      const acLaneY = Math.max(38, roadTopY - (isCompact ? 42 : 55));
      const acHalf = isCompact ? 42 : 60;
      drawVectorArrow(
        ctx,
        carBaseX + acHalf,
        acLaneY,
        carBaseX - acHalf,
        acLaneY,
        '#ef4444',
        isCompact ? `ac = ${ac.toFixed(2)} m/s²` : `ac = ${ac.toFixed(2)} m/s² (Hacia el Centro)`,
        { labelPosition: 'above', labelOffset: 10 }
      );
    } else {
      // DCL VIEW: Standard Cartesian Axes (X: Radial toward center, Y: Vertical)
      const cx = width / 2;
      const cy = isCompact ? sceneBottom * 0.46 : height * 0.39;

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'DCL en Curva Peraltada' : 'DCL del Automóvil en Curva Peraltada (Ejes Canónicos)', cx, isCompact ? 24 : cy - 130);

      const axHalf = isCompact ? Math.min(115, width * 0.36) : 140;
      const axVHalf = isCompact ? 85 : 120;
      ctx.beginPath();
      ctx.moveTo(cx - axHalf, cy);
      ctx.lineTo(cx + axHalf * 0.85, cy);
      ctx.moveTo(cx, cy + axVHalf);
      ctx.lineTo(cx, cy - axVHalf);
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText(isCompact ? 'X (Centro)' : 'Eje X (Hacia el Centro)', cx - axHalf * 0.72, cy - 8);
      ctx.fillText(isCompact ? 'Y' : 'Eje Y (Vertical)', cx + 36, cy - axVHalf + 10);

      // Car representation
      ctx.fillStyle = isDark ? '#dc2626' : '#b91c1c';
      ctx.beginPath();
      ctx.rect(cx - 18, cy - 14, 36, 28);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('m', cx, cy + 4);

      const dclNormLen = isCompact ? 78 : 115;
      const nx = -dclNormLen * Math.sin(drawAngleRad);
      const ny = -dclNormLen * Math.cos(drawAngleRad);
      drawVectorArrow(ctx, cx, cy, cx + nx, cy + ny, '#38bdf8', 'N', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      drawVectorArrow(ctx, cx, cy, cx, cy + (isCompact ? 62 : 90), '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(cx + nx, cy + ny);
      ctx.lineTo(cx, cy + ny);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = '#38bdf8';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '9.5px monospace';
      ctx.fillText('N·cos(θ) = m·g', cx + (isCompact ? 48 : 40), cy + ny / 2);

      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(cx + nx, cy + ny);
      ctx.lineTo(cx + nx, cy);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = '#ef4444';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('N·sen(θ) = m·v²/R', cx + nx / 2 - (isCompact ? 26 : 0), cy + 16);

      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillText(isCompact ? 'tan(θ) = v²/(g·R) = 0,2016' : 'tan(θ) = v² / (g·R) = 25² / (10·310) = 625 / 3100 = 0,2016', cx, cy + (isCompact ? 96 : 130));
      ctx.fillText('θ = arctan(0,2016) = 11,39° (Canon UTN)', cx, cy + (isCompact ? 112 : 148));
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 245;
      const hudH = isCompact ? 118 : 135;
      const hudX = isCompact ? 10 : width - hudW - 15;
      const hudY = isCompact ? height - hudH - 8 : viewMode === 'dcl' ? height - hudH - 12 : 15;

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
      ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
      ctx.fillText(`Radio R: ${radiusR} m | v: ${speedV} m/s (${(speedV * 3.6).toFixed(0)} km/h)`, hudX + 12, hudY + 38);
      ctx.fillText(`Acel. Centrípeta ac: ${ac.toFixed(2)} m/s²`, hudX + 12, hudY + 56);
      ctx.fillText(`tan(θ) = v²/(g·R): ${tanTheta.toFixed(4)}`, hudX + 12, hudY + 74);

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`ÁNGULO PERALTE: ${thetaDeg.toFixed(2)}°`, hudX + 12, hudY + 96);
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
