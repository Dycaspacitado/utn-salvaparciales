import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { ConicalPendulumPeriodSimulationConfig } from '@/types/exercise';

interface Props {
  config?: ConicalPendulumPeriodSimulationConfig;
}

export const ConicalPendulumPeriodCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [anglePhi, setAnglePhi] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical constants from Problem 63
  const l = 1.0; // m
  const thetaDeg = 30; // deg
  const thetaRad = 30 * (Math.PI / 180);
  const g = 10; // m/s^2

  // Height h = l * cos(theta) = 0.866 m
  const h = l * Math.cos(thetaRad);
  // Period T = 2 * pi * sqrt(h / g) = 2 * pi * sqrt(0.0866) = 1.849 s ~ 1.85 s
  const period = 2 * Math.PI * Math.sqrt(h / g); // 1.849 s
  const omega = (2 * Math.PI) / period; // 3.398 rad/s

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setAnglePhi(0);
    setElapsedTime(0);
  };

  const handleJumpOnePeriod = () => {
    setIsPlaying(false);
    setAnglePhi(0);
    setElapsedTime(period);
  };

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const dt = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    setAnglePhi((prev) => (prev + omega * dt) % (2 * Math.PI));
    setElapsedTime((prev) => prev + dt);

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

    const hudHCompact = showHud ? 124 : 0;
    const sceneBottom = isCompact ? height - hudHCompact - 14 : height;
    const apexX = isCompact ? width / 2 : width / 2 - (viewMode === 'physical' ? 30 : 0);
    const apexY = isCompact ? 76 : 85;
    const hPx = isCompact ? Math.min(165, sceneBottom - 135) : 200;
    const rPx = isCompact ? Math.min(100, width * 0.32) : 115;
    const baseCenterY = apexY + hPx;

    if (viewMode === 'physical') {
      // Perspective cone
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(apexX - rPx, baseCenterY);
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(apexX + rPx, baseCenterY);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();

      // Cone vertical height h
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(apexX, baseCenterY);
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText('h = l·cos(30°) = 0.87 m', apexX + 8, (apexY + baseCenterY) / 2);

      // Base ellipse
      ctx.beginPath();
      const ellipseRy = 32;
      ctx.ellipse(apexX, baseCenterY, rPx, ellipseRy, 0, 0, 2 * Math.PI);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Pivot
      ctx.beginPath();
      ctx.arc(apexX, apexY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();

      // Angle theta arc
      ctx.beginPath();
      ctx.arc(apexX, apexY, 40, Math.PI / 2 - thetaRad, Math.PI / 2);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('30°', apexX + 8, apexY + 52);

      // Mass bob position
      const bobX = apexX + rPx * Math.cos(anglePhi);
      const bobY = baseCenterY + ellipseRy * Math.sin(anglePhi);

      // String
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(bobX, bobY);
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Bob
      ctx.beginPath();
      ctx.arc(bobX, bobY, 11, 0, 2 * Math.PI);
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // Chronometer widget in canvas
      const chronW = isCompact ? Math.min(170, width - 24) : 160;
      const chronH = 44;
      const chronX = isCompact ? 12 : 35;
      const chronY = isCompact ? 12 : 25;
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.9)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(chronX, chronY, chronW, chronH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 9.5px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('CRONÓMETRO DE REVOLUCIÓN', chronX + 10, chronY + 16);
      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`t = ${(elapsedTime % period).toFixed(2)} / ${period.toFixed(2)} s`, chronX + 10, chronY + 35);
    } else {
      // DCL VIEW
      const cx = width / 2;
      const cy = isCompact ? sceneBottom * 0.45 : height / 2;

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'DCL y Período de Revolución' : 'DCL y Deducción del Período de Revolución', cx, isCompact ? 24 : cy - 130);

      // Bob representation
      ctx.beginPath();
      ctx.arc(cx, cy, isCompact ? 14 : 18, 0, 2 * Math.PI);
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('m', cx, cy + 4);

      const tLen = isCompact ? 80 : 110;
      const toTx = cx - tLen * Math.sin(thetaRad);
      const toTy = cy - tLen * Math.cos(thetaRad);
      drawVectorArrow(ctx, cx, cy, toTx, toTy, '#38bdf8', 'T', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      drawVectorArrow(ctx, cx, cy, cx, cy + (isCompact ? 62 : 85), '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Deduction formulas
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillText(isCompact ? 'Y: T·cos θ = mg | X: T·sen θ = mω²l·sen θ' : 'Eje Y: T·cos(θ) = m·g  |  Eje X: T·sen(θ) = m·ω²·(l·sen θ)', cx, cy + (isCompact ? 92 : 115));
      ctx.fillText('ω² = g / (l·cos θ) = g / h', cx, cy + (isCompact ? 108 : 132));
      ctx.fillText(isCompact ? 'T(per) = 2π·√(l·cos 30° / g) = 1,85 s' : 'T(per) = 2π / ω = 2π·√( (l·cos 30°) / g ) = 2π·√(0,0866) = 1,85 s', cx, cy + (isCompact ? 124 : 150));
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 240;
      const hudH = isCompact ? 118 : 135;
      const hudX = isCompact ? 10 : width - hudW - 15;
      const hudY = isCompact ? height - hudH - 8 : 15;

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
      ctx.fillText('TELEMETRÍA PERÍODO CÓNICO', hudX + 12, hudY + 20);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
      ctx.fillText(`Longitud l: 1.0 m | θ: 30° | h: 0.866 m`, hudX + 12, hudY + 38);
      ctx.fillText(`Frecuencia Angular ω: 3.40 rad/s`, hudX + 12, hudY + 56);
      ctx.fillText(`Fórmula: 2π·√(l·cos θ / g)`, hudX + 12, hudY + 74);

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`PERÍODO: ${period.toFixed(2)} s (1.85 s)`, hudX + 12, hudY + 98);
    }  }, [isDark, viewMode, showHud, anglePhi, elapsedTime, period, h, resizeTick]);

  return (
    <div className="w-full flex flex-col items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-slate-900 dark:text-white transition-colors">
      {/* Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            {isPlaying ? 'Pausar' : 'Iniciar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white rounded-lg text-xs font-semibold transition"
          >
            <RotateCcw size={14} />
            Reiniciar
          </button>
          <button
            onClick={handleJumpOnePeriod}
            className="px-3 py-1.5 bg-amber-600/80 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Completar 1 Período (1.85 s)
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
              Revolución 1:1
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
    </div>
  );
};
