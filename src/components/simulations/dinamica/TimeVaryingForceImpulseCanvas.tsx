import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Target } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { TimeVaryingForceImpulseSimulationConfig } from '@/types/exercise';

interface Props {
  config?: TimeVaryingForceImpulseSimulationConfig;
}

export const TimeVaryingForceImpulseCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeS, setTimeS] = useState<number>(1.0); // from t = 1s to t = 3s
  const [showHud, setShowHud] = useState<boolean>(true);

  // Physical parameters:
  // mass m = 10 kg
  // F(t) = -1 (t - 2) i + 3 (-t^2 + 1) j (N)
  // v(1s) = -2 i + 3 j (m/s)
  // p(1s) = m * v(1s) = -20 i + 30 j (N s)
  // Impulse between 1 and t:
  // Ix(t) = - [ t^2 / 2 - 2t ]_1^t = - ( t^2/2 - 2t - (0.5 - 2) ) = - (t^2/2 - 2t + 1.5)
  // Iy(t) = 3 [ -t^3 / 3 + t ]_1^t = -t^3 + 3t - (-1 + 3) = -t^3 + 3t - 2
  // At t = 3s:
  // Ix(3) = - (4.5 - 6 + 1.5) = 0 N s
  // Iy(3) = -27 + 9 - 2 = -20 N s
  // => I = -20 j (N s)
  // p(3s) = p(1s) + I = -20 i + (30 - 20) j = -20 i + 10 j (N s)
  // v(3s) = p(3s) / m = -2 i + 1 j (m/s)
  const m = 10; // kg
  const t = Math.max(1.0, Math.min(3.0, timeS));

  // Current Instantaneous Force F(t)
  const Fx = -(t - 2.0);
  const Fy = 3.0 * (-t * t + 1.0);

  // Integrated Impulse from 1 to t
  const Ix = -(0.5 * t * t - 2.0 * t + 1.5);
  const Iy = -t * t * t + 3.0 * t - 2.0;

  // Momentum
  const px = -20.0 + Ix;
  const py = 30.0 + Iy;

  // Velocity
  const vx = px / m;
  const vy = py / m;

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeS(1.0);
  };

  const handleJumpToT3 = () => {
    setTimeS(3.0);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        setTimeS((prev) => {
          const next = prev + dt * 0.5;
          return next > 3.05 ? 1.0 : next;
        });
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

    // Plane Layout
    const originX = isCompact ? width / 2 : width * 0.44;
    const originY = height * 0.52;
    const axisLeftX = isCompact ? 24 : 40;
    const axisRightX = isCompact ? width - 48 : width * 0.72;

    // Coordinate Axes
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(axisLeftX, originY);
    ctx.lineTo(axisRightX, originY);
    ctx.moveTo(originX, 50);
    ctx.lineTo(originX, height - 60);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '10px monospace';
    ctx.fillText('+X (î)', axisRightX + 8, originY + 4);
    ctx.fillText('+Y (ĵ)', originX + 6, 60);
    ctx.restore();

    // Map velocity trajectory on screen (scale px per m/s)
    const scaleV = isCompact ? Math.min(34, (width - 96) / 5) : 45;
    const posX = originX + vx * scaleV;
    const posY = originY - vy * scaleV;

    // Draw velocity trace from t=1 to t=3
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.4)' : 'rgba(217, 119, 6, 0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    for (let simT = 1.0; simT <= 3.01; simT += 0.05) {
      const simIx = -(0.5 * simT * simT - 2.0 * simT + 1.5);
      const simIy = -simT * simT * simT + 3.0 * simT - 2.0;
      const simVx = (-20.0 + simIx) / m;
      const simVy = (30.0 + simIy) / m;
      const sx = originX + simVx * scaleV;
      const sy = originY - simVy * scaleV;
      if (simT === 1.0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();

    // Vectors anchored outside circle edge (r = 16) so stems never cross '10 kg' label
    const bodyR = 16;
    const fScale = isCompact ? 1.8 : 2.5;
    const fMag = Math.hypot(Fx * fScale, -Fy * fScale) || 1;
    drawVectorArrow(
      ctx,
      posX + ((Fx * fScale) / fMag) * bodyR,
      posY + ((-Fy * fScale) / fMag) * bodyR,
      posX + Fx * fScale,
      posY - Fy * fScale,
      isDark ? '#ec4899' : '#be185d',
      `F(t) = (${Fx.toFixed(1)}î + ${Fy.toFixed(1)}ĵ) N`,
      { labelPosition: 'end', labelOffset: 16 }
    );

    const vArrowScale = isCompact ? 18 : 25;
    const vMag = Math.hypot(vx * vArrowScale, -vy * vArrowScale) || 1;
    drawVectorArrow(
      ctx,
      posX + ((vx * vArrowScale) / vMag) * bodyR,
      posY + ((-vy * vArrowScale) / vMag) * bodyR,
      posX + vx * vArrowScale,
      posY - vy * vArrowScale,
      isDark ? '#10b981' : '#059669',
      `v = (${vx.toFixed(1)}î + ${vy.toFixed(1)}ĵ) m/s`,
      { labelPosition: 'end', labelOffset: 14 }
    );

    // Body (m = 10 kg) rendered ON TOP so circle & label are never crossed by vector shafts
    ctx.save();
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(posX, posY, bodyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('10 kg', posX, posY);
    ctx.restore();

  }, [theme, isDark, t, Fx, Fy, Ix, Iy, px, py, vx, vy, showHud, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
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

      {showHud && (
        <div className="p-3 rounded-xl bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 font-mono text-xs grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <span className="text-slate-500 dark:text-neutral-400 block text-[10px]">Tiempo (m = 10 kg)</span>
            <span className="font-bold text-slate-800 dark:text-neutral-100">t = {t.toFixed(2)} s | F(t) = {Fx.toFixed(1)} î + {Fy.toFixed(1)} ĵ N</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-neutral-400 block text-[10px]">a) Impulso I = ∫F dt</span>
            <span className="font-bold text-sky-600 dark:text-sky-400">{Ix.toFixed(1)} î + {Iy.toFixed(1)} ĵ N·s</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-neutral-400 block text-[10px]">b) Cantidad de movimiento p(t)</span>
            <span className="font-bold text-amber-600 dark:text-amber-400">{px.toFixed(1)} î + {py.toFixed(1)} ĵ N·s</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-neutral-400 block text-[10px]">c) Velocidad v(t)</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{vx.toFixed(2)} î + {vy.toFixed(2)} ĵ m/s</span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            onClick={handleJumpToT3}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors"
          >
            <Target className="w-3.5 h-3.5" />
            Saltar a t = 3 s (Meta)
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          t = {t.toFixed(2)} s | I = -20ĵ N·s | v(3s) = -2î + 1ĵ m/s
        </div>
      </div>
    </div>
  );
};
