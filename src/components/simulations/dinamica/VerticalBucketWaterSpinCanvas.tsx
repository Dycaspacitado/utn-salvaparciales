import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { VerticalBucketWaterSpinSimulationConfig } from '@/types/exercise';

interface Props {
  config?: VerticalBucketWaterSpinSimulationConfig;
}

export const VerticalBucketWaterSpinCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedV, setSpeedV] = useState<number>(3.16); // m/s (critical speed)
  const [angle, setAngle] = useState<number>(0); // radians
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Constants
  const R = 1.0; // m
  const g = 10; // m/s^2
  const vMin = Math.sqrt(g * R); // 3.162 m/s

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const omega = speedV / R; // rad/s
  const ac = (speedV * speedV) / R; // m/s^2

  const handleReset = () => {
    setIsPlaying(false);
    setAngle(0);
  };

  const handleSetCritical = () => {
    setSpeedV(3.16);
  };

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const dt = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    setAngle((prev) => (prev + omega * dt) % (2 * Math.PI));

    if (isPlaying) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [isPlaying, omega]);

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
    const centerX = isCompact ? width / 2 : width / 2 - (viewMode === 'physical' ? 30 : 0);
    const centerY = isCompact ? sceneBottom / 2 : height / 2;
    const radiusPx = isCompact ? Math.min(115, Math.min(width - 64, sceneBottom - 64) / 2) : 160;

    if (viewMode === 'physical') {
      // Draw circular dashed trajectory
      ctx.beginPath();
      ctx.arc(centerX, centerY, radiusPx, 0, 2 * Math.PI);
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Center pivot point
      ctx.beginPath();
      ctx.arc(centerX, centerY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fill();

      // Bucket position
      // angle = 0 is bottom, PI/2 is right, PI is top (zenith)
      const currentAngle = angle;
      const bucketX = centerX + radiusPx * Math.sin(currentAngle);
      const bucketY = centerY - radiusPx * Math.cos(currentAngle);

      // Rotating arm / rope
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(bucketX, bucketY);
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw bucket oriented radially outward
      ctx.save();
      ctx.translate(bucketX, bucketY);
      // Bucket orientation: bottom faces away from center
      const bucketAngle = currentAngle + Math.PI / 2;
      ctx.rotate(bucketAngle);

      const bW = 34;
      const bH = 26;

      // Bucket body (trapezoid)
      ctx.beginPath();
      ctx.moveTo(-bW / 2, -bH / 2);
      ctx.lineTo(bW / 2, -bH / 2);
      ctx.lineTo(bW / 2 - 4, bH / 2);
      ctx.lineTo(-bW / 2 + 4, bH / 2);
      ctx.closePath();
      ctx.fillStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // Water inside bucket
      const isSpilling = speedV < 3.16 && Math.abs(currentAngle - Math.PI) < 0.6;
      ctx.beginPath();
      ctx.moveTo(-bW / 2 + 3, 2);
      ctx.lineTo(bW / 2 - 3, 2);
      ctx.lineTo(bW / 2 - 5, bH / 2 - 2);
      ctx.lineTo(-bW / 2 + 5, bH / 2 - 2);
      ctx.closePath();
      ctx.fillStyle = isSpilling ? '#f87171' : '#38bdf8';
      ctx.fill();

      ctx.restore();

      // If spilling, draw water droplets falling down
      if (isSpilling) {
        ctx.fillStyle = '#60a5fa';
        for (let i = 0; i < 6; i++) {
          const dropX = bucketX + (i - 2.5) * 8;
          const dropY = bucketY + 20 + (i % 3) * 12;
          ctx.beginPath();
          ctx.arc(dropX, dropY, 3, 0, 2 * Math.PI);
          ctx.fill();
        }

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('¡EL AGUA SE DERRAMA!', bucketX, bucketY - 24);
      }

      // Kinematic acceleration arrow pointing toward center (in decoupled radial lane)
      const toCenterX = bucketX - (bucketX - centerX) * 0.4;
      const toCenterY = bucketY - (bucketY - centerY) * 0.4;
      drawVectorArrow(
        ctx,
        bucketX,
        bucketY,
        toCenterX,
        toCenterY,
        '#ef4444',
        `ac = ${ac.toFixed(2)} m/s²`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Tangential velocity vector
      const vDirX = Math.cos(currentAngle);
      const vDirY = Math.sin(currentAngle);
      drawVectorArrow(
        ctx,
        bucketX,
        bucketY,
        bucketX + 45 * vDirX,
        bucketY + 45 * vDirY,
        '#10b981',
        `v = ${speedV.toFixed(2)} m/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Zenith indicator
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CÉNIT (Punto Crítico Superior)', centerX, centerY - radiusPx - 18);
    } else {
      // DCL COMPARISON VIEW: Zenith (Left) vs Nadir (Right)
      const leftX = isCompact ? width / 2 : width / 2 - 160;
      const rightX = isCompact ? width / 2 : width / 2 + 160;
      const cyZ = isCompact ? sceneBottom * 0.23 : showHud ? Math.max(height * 0.62, 315) : height / 2;
      const cyN = isCompact ? sceneBottom * 0.72 : cyZ;

      // 1. ZENITH (Top)
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'CÉNIT (Condición Crítica)' : 'CÉNIT (Punto Superior - Condición Crítica)', leftX, isCompact ? cyZ - 46 : cyZ - 140);

      // Bucket & Water representation
      const boxW = isCompact ? 62 : 70;
      const boxH = isCompact ? 32 : 40;
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.15)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(leftX - boxW / 2, cyZ - boxH / 2, boxW, boxH);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('Agua (m)', leftX, cyZ + 4);

      // Forces at Zenith:
      drawVectorArrow(ctx, leftX - 14, cyZ + boxH / 2, leftX - 14, cyZ + boxH / 2 + (isCompact ? 42 : 70), '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      const normalRatio = (ac - g) / g;
      if (normalRatio > 0.05) {
        drawVectorArrow(
          ctx,
          leftX + 14,
          cyZ + boxH / 2,
          leftX + 14,
          cyZ + boxH / 2 + (isCompact ? 36 : 60) * Math.min(2, normalRatio),
          '#38bdf8',
          `N = m(v²/R - g)`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
        ctx.fillText(isCompact ? 'N = 0 (Límite Crítico)' : 'N = 0 (Límite Crítico de Derrame)', isCompact ? leftX + 68 : leftX + 30, cyZ + (isCompact ? 26 : 45));
      }

      drawVectorArrow(
        ctx,
        leftX - (isCompact ? 58 : 75),
        cyZ - (isCompact ? 20 : 30),
        leftX - (isCompact ? 58 : 75),
        cyZ + (isCompact ? 32 : 50),
        '#ef4444',
        'ac = v²/R',
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '10px monospace';
      ctx.fillText(
        isCompact ? 'ΣFc = P + N = mv²/R ⇒ v ≥ √(gR) = 3,16 m/s' : 'Σ Fc = P + N = m·v²/R',
        leftX,
        isCompact ? cyZ + 84 : cyZ + 120
      );
      if (!isCompact) ctx.fillText('N ≥ 0  ⇒  v ≥ √(g·R) = 3,16 m/s', leftX, cyZ + 138);

      // 2. NADIR (Bottom)
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'NADIR (Máxima Tracción)' : 'NADIR (Punto Inferior - Máxima Tracción)', rightX, isCompact ? cyN - 76 : cyN - 140);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.15)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(rightX - boxW / 2, cyN - boxH / 2, boxW, boxH);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('Agua (m)', rightX, cyN + 4);

      drawVectorArrow(ctx, rightX, cyN + boxH / 2, rightX, cyN + boxH / 2 + (isCompact ? 38 : 65), '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 14,
      });
      drawVectorArrow(ctx, rightX, cyN - boxH / 2, rightX, cyN - boxH / 2 - (isCompact ? 48 : 90), '#38bdf8', 'N = m(g + v²/R)', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      drawVectorArrow(
        ctx,
        rightX + (isCompact ? 58 : 75),
        cyN + (isCompact ? 20 : 30),
        rightX + (isCompact ? 58 : 75),
        cyN - (isCompact ? 32 : 50),
        '#ef4444',
        'ac = v²/R',
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '10px monospace';
      ctx.fillText(
        isCompact ? 'ΣFc = N - P = mv²/R ⇒ N = m(g + v²/R) > P' : 'Σ Fc = N - P = m·v²/R',
        rightX,
        isCompact ? cyN + 78 : cyN + 120
      );
      if (!isCompact) ctx.fillText('N = m·(g + v²/R) > P', rightX, cyN + 138);
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 240;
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
      ctx.fillText('TELEMETRÍA CIRCULAR VERTICAL', hudX + 12, hudY + 19);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      if (isCompact) {
        ctx.fillText(`R = 1.00 m | v = ${speedV.toFixed(2)} m/s | ω = ${omega.toFixed(2)} rad/s`, hudX + 12, hudY + 38);
        ctx.fillText(`Acel. Centrípeta ac = ${ac.toFixed(2)} m/s²`, hudX + 12, hudY + 56);
        const statusColor = speedV >= 3.16 ? '#10b981' : '#ef4444';
        ctx.fillStyle = statusColor;
        ctx.font = 'bold 10px monospace';
        ctx.fillText(
          speedV >= 3.16 ? 'ESTADO: Agua Confinada (Segura)' : 'ESTADO: ¡Derrame Inminente!',
          hudX + 12,
          hudY + 80
        );
      } else {
        ctx.fillText(`Radio R: 1.00 m | g: 10 m/s²`, hudX + 12, hudY + 40);
        ctx.fillText(`Velocidad v: ${speedV.toFixed(2)} m/s`, hudX + 12, hudY + 58);
        ctx.fillText(`Velocidad Angular ω: ${omega.toFixed(2)} rad/s`, hudX + 12, hudY + 76);
        ctx.fillText(`Acel. Centrípeta ac: ${ac.toFixed(2)} m/s²`, hudX + 12, hudY + 94);

        const statusColor = speedV >= 3.16 ? '#10b981' : '#ef4444';
        ctx.fillStyle = statusColor;
        ctx.font = 'bold 10px monospace';
        ctx.fillText(
          speedV >= 3.16 ? 'ESTADO: Agua Confinada (Segura)' : 'ESTADO: ¡Derrame Inminente!',
          hudX + 12,
          hudY + 115
        );
      }
    }  }, [isDark, viewMode, showHud, speedV, angle, ac, omega, resizeTick]);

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
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white rounded-lg text-xs font-semibold transition"
          >
            <RotateCcw size={14} />
            Reiniciar
          </button>
          <button
            onClick={handleSetCritical}
            className="px-3 py-1.5 bg-amber-600/80 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Velocidad Mínima Crítica (3.16 m/s)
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
              Giro Físico 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL Cénit vs Nadir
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

      {/* Bottom Speed Slider */}
      <div className="w-full flex items-center justify-between gap-4 mt-3 px-1 text-xs text-slate-600 dark:text-slate-400">
        <span>v = 1.50 m/s (Derrame)</span>
        <div className="flex-1 flex flex-col items-center">
          <input
            type="range"
            min={1.5}
            max={6.0}
            step={0.05}
            value={speedV}
            onChange={(e) => setSpeedV(parseFloat(e.target.value))}
            className="w-full accent-blue-500 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <span className="text-slate-900 dark:text-white font-mono mt-1">Velocidad: {speedV.toFixed(2)} m/s</span>
        </div>
        <span>v = 6.00 m/s (Supercrítica)</span>
      </div>
    </div>
  );
};
