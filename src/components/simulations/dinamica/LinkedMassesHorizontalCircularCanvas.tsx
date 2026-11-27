import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { LinkedMassesHorizontalCircularSimulationConfig } from '@/types/exercise';

interface Props {
  config?: LinkedMassesHorizontalCircularSimulationConfig;
}

export const LinkedMassesHorizontalCircularCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [angle, setAngle] = useState<number>(0);
  const [useOfficialRadius, setUseOfficialRadius] = useState<boolean>(true);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical parameters from official problem 60
  const m1 = 0.1; // kg (100 g)
  const m2 = 0.2; // kg (200 g)
  const omega = 2.0; // rad/s
  const omegaSq = 4.0; // rad^2/s^2
  const r1 = 0.1; // m (10 cm)
  // Official interpretation: r2 = 0.60 m -> T2 = 0.48 N, T1 = 0.52 N
  // Alternative: r2 = 0.10 + 0.60 = 0.70 m -> T2 = 0.56 N, T1 = 0.60 N
  const r2 = useOfficialRadius ? 0.6 : 0.7;

  const T2 = m2 * omegaSq * r2; // 0.48 N (official)
  const T1 = T2 + m1 * omegaSq * r1; // 0.52 N (official)

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setAngle(0);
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
    const scalePx = isCompact ? Math.min(width - 48, sceneBottom - 48) / 1.55 : 280; // px per meter
    const r1Px = r1 * scalePx; // 28 px
    const r2Px = r2 * scalePx; // 168 px

    if (viewMode === 'physical') {
      // Perspective / top view of circular orbits
      // Orbit 1
      ctx.beginPath();
      ctx.arc(centerX, centerY, r1Px, 0, 2 * Math.PI);
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Orbit 2
      ctx.beginPath();
      ctx.arc(centerX, centerY, r2Px, 0, 2 * Math.PI);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Center point A
      ctx.beginPath();
      ctx.arc(centerX, centerY, 6, 0, 2 * Math.PI);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('A (Centro)', centerX - 25, centerY - 10);

      // Mass 1 position
      const m1X = centerX + r1Px * Math.cos(angle);
      const m1Y = centerY - r1Px * Math.sin(angle);

      // Mass 2 position
      const m2X = centerX + r2Px * Math.cos(angle);
      const m2Y = centerY - r2Px * Math.sin(angle);

      // String 1 (A to m1)
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(m1X, m1Y);
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // String 2 (m1 to m2)
      ctx.beginPath();
      ctx.moveTo(m1X, m1Y);
      ctx.lineTo(m2X, m2Y);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Mass 1 circle
      ctx.beginPath();
      ctx.arc(m1X, m1Y, 9, 0, 2 * Math.PI);
      ctx.fillStyle = '#3b82f6';
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // Mass 2 circle
      ctx.beginPath();
      ctx.arc(m2X, m2Y, 13, 0, 2 * Math.PI);
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // Labels on masses
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('m1', m1X, m1Y + 3);
      ctx.fillText('m2', m2X, m2Y + 3);

      // Dynamic Tension pills
      const mid1X = (centerX + m1X) / 2;
      const mid1Y = (centerY + m1Y) / 2;
      const mid2X = (m1X + m2X) / 2;
      const mid2Y = (m1Y + m2Y) / 2;

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`T1 = ${T1.toFixed(2)} N`, mid1X, mid1Y - 10);

      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`T2 = ${T2.toFixed(2)} N`, mid2X, mid2Y - 10);
    } else {
      // DCL VIEW: Isolated Masses m1 and m2
      const leftX = isCompact ? width / 2 : width / 2 - 160;
      const rightX = isCompact ? width / 2 : width / 2 + 160;
      const cy1 = isCompact ? sceneBottom * 0.27 : height * 0.40;
      const cy2 = isCompact ? sceneBottom * 0.72 : height * 0.40;
      const arrT1 = isCompact ? 34 : 75;
      const arrT2 = isCompact ? 34 : 65;

      // Body 1 DCL
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL: Masa m1 (100 g - Interior)', leftX, isCompact ? cy1 - 58 : cy1 - 120);

      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(leftX, cy1, isCompact ? 17 : 22, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#60a5fa';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('m1', leftX, cy1 + 4);

      const rBob1 = isCompact ? 17 : 22;
      // Forces on m1:
      drawVectorArrow(ctx, leftX - rBob1, cy1, leftX - rBob1 - arrT1, cy1, '#38bdf8', `T1 = ${T1.toFixed(2)} N`, {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 14,
      });
      drawVectorArrow(ctx, leftX + rBob1, cy1, leftX + rBob1 + arrT2, cy1, '#f59e0b', `T2 = ${T2.toFixed(2)} N`, {
        labelPosition: isCompact ? 'below' : 'end',
        labelOffset: isCompact ? 12 : 14,
      });

      // Kinematic acceleration lane for m1 (to the left)
      drawVectorArrow(ctx, leftX, cy1 - (isCompact ? 34 : 45), leftX - (isCompact ? 36 : 50), cy1 - (isCompact ? 34 : 45), '#ef4444', 'ac1 = 0.40 m/s²', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 14,
      });

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '10px monospace';
      ctx.fillText('Σ Fr1 = T1 - T2 = m1·ω²·r1', leftX, isCompact ? cy1 + 38 : cy1 + 85);
      ctx.fillText(`${T1.toFixed(2)} N - ${T2.toFixed(2)} N = 0.04 N`, leftX, isCompact ? cy1 + 54 : cy1 + 102);

      // Body 2 DCL
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL: Masa m2 (200 g - Exterior)', rightX, isCompact ? cy2 - 58 : cy2 - 120);

      const rBob2 = isCompact ? 20 : 26;
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rightX, cy2, rBob2, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('m2', rightX, cy2 + 4);

      drawVectorArrow(ctx, rightX - rBob2, cy2, rightX - rBob2 - (isCompact ? 42 : 80), cy2, '#f59e0b', `T2 = ${T2.toFixed(2)} N`, {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 14,
      });

      drawVectorArrow(ctx, rightX, cy2 - (isCompact ? 36 : 50), rightX - (isCompact ? 38 : 75), cy2 - (isCompact ? 36 : 50), '#ef4444', `ac2 = ${(omegaSq * r2).toFixed(2)} m/s²`, {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 14,
      });

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '10px monospace';
      ctx.fillText('Σ Fr2 = T2 = m2·ω²·r2', rightX, isCompact ? cy2 + 36 : cy2 + 85);
      ctx.fillText(`T2 = 0.2 kg · 4 s⁻² · ${r2} m = ${T2.toFixed(2)} N`, rightX, isCompact ? cy2 + 52 : cy2 + 102);
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 245;
      const hudH = isCompact ? 114 : 135;
      const hudX = isCompact ? 10 : width - hudW - 15;
      const hudY = isCompact ? height - hudH - 10 : viewMode === 'dcl' ? height - hudH - 12 : 15;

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
      ctx.fillText('TELEMETRÍA ROTACIÓN PLANA', hudX + 12, hudY + 19);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      if (isCompact) {
        ctx.fillText(`ω = 2.0 s⁻¹ | r1 = 10 cm | r2 = ${(r2 * 100).toFixed(0)} cm`, hudX + 12, hudY + 38);
        ctx.fillText(`T1 = ${T1.toFixed(2)} N | T2 = ${T2.toFixed(2)} N`, hudX + 12, hudY + 56);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(
          useOfficialRadius ? 'Canon Cátedra: r2 = 60 cm' : 'Alternativa: r2 = 70 cm',
          hudX + 12,
          hudY + 80
        );
      } else {
        ctx.fillText(`Velocidad Angular ω: 2.0 s⁻¹`, hudX + 12, hudY + 40);
        ctx.fillText(`Radio r1: 10 cm | r2: ${(r2 * 100).toFixed(0)} cm`, hudX + 12, hudY + 58);
        ctx.fillText(`Tensión Hilo 1 (T1): ${T1.toFixed(2)} N`, hudX + 12, hudY + 76);
        ctx.fillText(`Tensión Hilo 2 (T2): ${T2.toFixed(2)} N`, hudX + 12, hudY + 94);

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(
          useOfficialRadius ? 'Canon Cátedra: r2 = 60 cm' : 'Alternativa: r2 = 70 cm',
          hudX + 12,
          hudY + 115
        );
      }
    }  }, [isDark, viewMode, showHud, angle, r2, T1, T2, useOfficialRadius, resizeTick]);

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
            onClick={() => setUseOfficialRadius(!useOfficialRadius)}
            className="px-3 py-1.5 bg-amber-600/80 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold transition"
          >
            {useOfficialRadius ? 'Interpretación Cátedra (0.48 N / 0.52 N)' : 'Interpretación Alternativa (0.56 N / 0.60 N)'}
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
              Plano Horizontal 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL Masas Aisladas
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
