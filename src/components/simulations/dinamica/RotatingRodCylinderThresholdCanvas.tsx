import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { RotatingRodCylinderThresholdSimulationConfig } from '@/types/exercise';

interface Props {
  config?: RotatingRodCylinderThresholdSimulationConfig;
}

export const RotatingRodCylinderThresholdCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [angle, setAngle] = useState<number>(0); // radians
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical constants from official problem 59
  // f = 60 rpm = 1 rps -> omega = 2 * pi rad/s = 6.283 rad/s
  const omega = 2 * Math.PI;
  const m = 2.25; // kg
  const R = 0.8162; // m ~ 0.82 m
  const g = 10; // m/s^2
  const Ta = 50; // N at zenith
  const Tb = 95; // N at nadir

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setAngle(0);
  };

  const handleJumpToZenith = () => {
    setIsPlaying(false);
    setAngle(Math.PI / 2); // Top (Point A)
  };

  const handleJumpToNadir = () => {
    setIsPlaying(false);
    setAngle((3 * Math.PI) / 2); // Bottom (Point B)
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
      // Circular trajectory
      ctx.beginPath();
      ctx.arc(centerX, centerY, radiusPx, 0, 2 * Math.PI);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Point A and Point B labels on trajectory
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('A (Cénit: TA = 50 N)', centerX, centerY - radiusPx - 15);
      ctx.fillText('B (Nadir: TB = 95 N)', centerX, centerY + radiusPx + 25);

      // Rotating metal rod
      const endX = centerX + radiusPx * Math.cos(angle);
      const endY = centerY - radiusPx * Math.sin(angle);

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Center motor axle
      ctx.beginPath();
      ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
      ctx.fillStyle = isDark ? '#3b82f6' : '#2563eb';
      ctx.fill();

      // Outer stopper at the end of the rod
      const stopperW = 8;
      const stopperH = 26;
      ctx.save();
      ctx.translate(endX, endY);
      ctx.rotate(-angle + Math.PI / 2);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-stopperH / 2, -stopperW, stopperH, stopperW);
      ctx.restore();

      // Cylinder sliding on rod, resting against the outer stopper
      const cylDist = radiusPx - 15;
      const cylX = centerX + cylDist * Math.cos(angle);
      const cylY = centerY - cylDist * Math.sin(angle);

      ctx.save();
      ctx.translate(cylX, cylY);
      ctx.rotate(-angle + Math.PI / 2);
      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.fillRect(-12, -10, 24, 20);
      ctx.strokeRect(-12, -10, 24, 20);
      ctx.restore();

      // Dynamic force vectors in physical view
      // Stopper force T acts radially inward toward the center
      const toCenterX = cylX - (cylX - centerX) * 0.45;
      const toCenterY = cylY - (cylY - centerY) * 0.45;
      drawVectorArrow(ctx, cylX, cylY, toCenterX, toCenterY, '#38bdf8', 'T (Tope)', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Weight acts vertically downward
      drawVectorArrow(ctx, cylX, cylY, cylX, cylY + 45, '#f87171', 'P = 22.5 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });
    } else {
      // DCL VIEW: Isolated Points A and B
      const leftX = isCompact ? width / 2 : width / 2 - 160;
      const rightX = isCompact ? width / 2 : width / 2 + 160;
      const cyA = isCompact ? sceneBottom * 0.23 : showHud ? Math.max(height * 0.61, 315) : height / 2 - 20;
      const cyB = isCompact ? sceneBottom * 0.68 : cyA;

      // Point A (Zenith, top)
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Punto A (Cénit - Arriba)', leftX, isCompact ? cyA - 42 : cyA - 136);

      // Cylinder body
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(leftX - 30, cyA - 14, 60, 28);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('m = 2.25 kg', leftX, cyA + 4);

      drawVectorArrow(ctx, leftX - 12, cyA + 14, leftX - 12, cyA + 14 + (isCompact ? 32 : 45), '#f87171', 'P = 22.5 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });
      drawVectorArrow(ctx, leftX + 12, cyA + 14, leftX + 12, cyA + 14 + (isCompact ? 50 : 75), '#38bdf8', 'TA = 50 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      drawVectorArrow(
        ctx,
        leftX - (isCompact ? 52 : 65),
        cyA - 20,
        leftX - (isCompact ? 52 : 65),
        cyA + (isCompact ? 38 : 65),
        '#ef4444',
        isCompact ? 'ac = 32.2 m/s²' : 'ac = ω²·R = 32.2 m/s²',
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '10px monospace';
      ctx.fillText('Σ Fc = TA + m·g = m·ω²·R (72.5 N)', leftX, isCompact ? cyA + 90 : cyA + 115);
      if (!isCompact) ctx.fillText('50 N + 22.5 N = 72.5 N', leftX, cyA + 132);

      // Point B (Nadir, bottom)
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Punto B (Nadir - Abajo)', rightX, isCompact ? cyB - 66 : cyB - 136);

      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(rightX - 30, cyB - 14, 60, 28);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('m = 2.25 kg', rightX, cyB + 4);

      drawVectorArrow(ctx, rightX, cyB + 14, rightX, cyB + 14 + (isCompact ? 32 : 45), '#f87171', 'P = 22.5 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });
      drawVectorArrow(ctx, rightX, cyB - 14, rightX, cyB - 14 - (isCompact ? 42 : 85), '#38bdf8', 'TB = 95 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      drawVectorArrow(
        ctx,
        rightX + (isCompact ? 52 : 65),
        cyB + 22,
        rightX + (isCompact ? 52 : 65),
        cyB - (isCompact ? 35 : 55),
        '#ef4444',
        isCompact ? 'ac = 32.2 m/s²' : 'ac = ω²·R = 32.2 m/s²',
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '10px monospace';
      ctx.fillText('Σ Fc = TB - m·g = m·ω²·R (72.5 N)', rightX, isCompact ? cyB + 74 : cyB + 115);
      if (!isCompact) ctx.fillText('95 N - 22.5 N = 72.5 N', rightX, cyB + 132);

      // Central deduction banner
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
      ctx.fillText(
        isCompact ? 'TB - TA = 2mg ⇒ m = 2.25 kg | R = 0.82 m' : 'TB - TA = 2·m·g  ⇒  45 N = 20·m  ⇒  m = 2.25 kg  |  R = 0.82 m',
        width / 2,
        isCompact ? sceneBottom - 14 : cyB + 160
      );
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
      ctx.fillText('TELEMETRÍA VARILLA Y TOPE', hudX + 12, hudY + 19);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      if (isCompact) {
        ctx.fillText(`f = 60 rpm (1.0 Hz) | ω = 6.28 rad/s`, hudX + 12, hudY + 38);
        ctx.fillText(`Tope A: 50 N | Tope B: 95 N`, hudX + 12, hudY + 56);
        ctx.fillText(`Masa m = 2.25 kg | Longitud R = 0.82 m`, hudX + 12, hudY + 74);
      } else {
        ctx.fillText(`Frecuencia: 60 rpm (1.0 Hz)`, hudX + 12, hudY + 40);
        ctx.fillText(`Velocidad Angular ω: 6.28 rad/s`, hudX + 12, hudY + 58);
        ctx.fillText(`Fuerza Tope A: 50 N | B: 95 N`, hudX + 12, hudY + 76);
        ctx.fillText(`Masa m: 2.25 kg`, hudX + 12, hudY + 94);
        ctx.fillText(`Longitud R: 0.82 m`, hudX + 12, hudY + 112);
      }
    }  }, [isDark, viewMode, showHud, angle, resizeTick]);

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
            {isPlaying ? 'Pausar' : 'Girar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white rounded-lg text-xs font-semibold transition"
          >
            <RotateCcw size={14} />
            Reiniciar
          </button>
          <button
            onClick={handleJumpToZenith}
            className="px-2.5 py-1.5 bg-sky-700 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Punto A (Cénit)
          </button>
          <button
            onClick={handleJumpToNadir}
            className="px-2.5 py-1.5 bg-sky-700 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Punto B (Nadir)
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
              Varilla Giratoria 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL Comparativo A vs B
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
    </div>
  );
};
