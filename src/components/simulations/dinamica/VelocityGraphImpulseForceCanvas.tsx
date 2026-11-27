import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid } from './VectorUtils';
import { VelocityGraphImpulseForceSimulationConfig } from '@/types/exercise';

interface Props {
  config?: VelocityGraphImpulseForceSimulationConfig;
}

export const VelocityGraphImpulseForceCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeS, setTimeS] = useState<number>(0); // 0 to 0.9 s
  const [activeInterval, setActiveInterval] = useState<'0-0.4' | '0-0.8'>('0-0.4');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Physical parameters:
  // mass m = 2 g = 2e-3 kg
  // v(t) profile from official book figure (pág 19):
  // [0, 0.1]: v = 0.2
  // [0.1, 0.3]: line from 0.2 to -0.2 (slope = -2 m/s^2)
  // [0.3, 0.5]: v = -0.2
  // [0.5, 0.7]: line from -0.2 to +0.2 (slope = +2 m/s^2)
  // [0.7, 0.9]: v = 0.2
  const getVelocity = (t: number) => {
    if (t <= 0.1) return 0.2;
    if (t <= 0.3) return 0.2 - 2.0 * (t - 0.1);
    if (t <= 0.5) return -0.2;
    if (t <= 0.7) return -0.2 + 2.0 * (t - 0.5);
    return 0.2;
  };

  const currentV = getVelocity(timeS);
  const currentA =
    timeS > 0.1 && timeS < 0.3 ? -2.0 : timeS > 0.5 && timeS < 0.7 ? +2.0 : 0.0;
  const currentF = 2e-3 * currentA; // N

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeS(0);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        setTimeS((prev) => {
          const next = prev + dt * 0.25;
          return next > 0.9 ? 0 : next;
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

    const sceneBottom = isCompact && showHud ? height - 158 : height;

    // Graph Layout
    const originX = isCompact ? 48 : 80;
    const originY = isCompact ? sceneBottom * 0.50 : height * 0.50;
    const graphW = isCompact ? width - 86 : width * 0.52;
    const scaleT = graphW / 0.9; // px per second
    const scaleV = isCompact ? Math.min(125, (sceneBottom - 70) / 0.45) : 160; // px per (m/s)
    const vAxisHalf = isCompact ? Math.min(95, sceneBottom * 0.36) : 120;
    const areaHalf = isCompact ? Math.min(86, sceneBottom * 0.32) : 110;

    // Axes
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(originX - 10, originY);
    ctx.lineTo(originX + graphW + 20, originY); // T axis
    ctx.moveTo(originX, originY - vAxisHalf);
    ctx.lineTo(originX, originY + vAxisHalf); // V axis
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('t (s)', originX + graphW + 16, originY + 14);
    ctx.fillText('v (m/s)', originX - 10, originY - vAxisHalf - 8);

    // Grid ticks on T
    for (let t = 0.1; t <= 0.91; t += 0.1) {
      const px = originX + t * scaleT;
      ctx.beginPath();
      ctx.moveTo(px, originY - 4);
      ctx.lineTo(px, originY + 4);
      ctx.stroke();
      ctx.fillText(t.toFixed(1), px, originY + 16);
    }

    // Grid ticks on V: +0.2, +0.1, 0, -0.1, -0.2
    ctx.textAlign = 'right';
    for (let v = -0.2; v <= 0.25; v += 0.1) {
      if (Math.abs(v) < 0.01) continue;
      const py = originY - v * scaleV;
      ctx.beginPath();
      ctx.moveTo(originX - 4, py);
      ctx.lineTo(originX + 4, py);
      ctx.stroke();
      ctx.fillText(v.toFixed(1), originX - 8, py + 4);
    }
    ctx.restore();

    // Highlight active interval area
    ctx.save();
    const intervalMaxT = activeInterval === '0-0.4' ? 0.4 : 0.8;
    ctx.fillStyle = activeInterval === '0-0.4' ? 'rgba(239, 68, 68, 0.12)' : 'rgba(56, 189, 248, 0.12)';
    ctx.beginPath();
    ctx.rect(originX, originY - areaHalf, intervalMaxT * scaleT, areaHalf * 2);
    ctx.fill();

    ctx.strokeStyle = activeInterval === '0-0.4' ? '#ef4444' : '#38bdf8';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(originX + intervalMaxT * scaleT, originY - areaHalf);
    ctx.lineTo(originX + intervalMaxT * scaleT, originY + areaHalf);
    ctx.stroke();
    ctx.restore();

    // Draw Official Curve v(t)
    ctx.save();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let t = 0; t <= 0.901; t += 0.01) {
      const px = originX + t * scaleT;
      const py = originY - getVelocity(t) * scaleV;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Tracking bead at current timeS
    const beadX = originX + timeS * scaleT;
    const beadY = originY - currentV * scaleV;

    ctx.save();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(beadX, beadY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = '#f59e0b';
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(beadX, originY);
    ctx.lineTo(beadX, beadY);
    ctx.stroke();
    ctx.restore();

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 295;
      const hudH = isCompact ? 140 : 185;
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
      ctx.fillText('Impulso y Fuerza Media en Gráfica v(t)', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`m = 2 g | t = ${timeS.toFixed(2)} s | v = ${currentV.toFixed(2)} m/s`, hudX + 12, hudY + 38);
        ctx.fillText(`F(inst) = ${(currentF * 1000).toFixed(1)} mN`, hudX + 12, hudY + 55);
        if (activeInterval === '0-0.4') {
          ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
          ctx.font = 'bold 10px monospace';
          ctx.fillText('[0; 0,4 s]: Δv = -0,4 m/s', hudX + 12, hudY + 76);
          ctx.fillText('F(media) = -2·10⁻³ N', hudX + 12, hudY + 93);
        } else {
          ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
          ctx.font = 'bold 10px monospace';
          ctx.fillText('[0; 0,8 s]: Δv = 0 m/s', hudX + 12, hudY + 76);
          ctx.fillText('F(media) = 0 N', hudX + 12, hudY + 93);
        }
        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon UTN FRBA: Problema 78', hudX + 12, hudY + 118);
      } else {
        ctx.fillText(`Masa puntual: m = 2 g = 2 · 10⁻³ kg`, hudX + 14, hudY + 44);
        ctx.fillText(`Tiempo actual: t = ${timeS.toFixed(2)} s`, hudX + 14, hudY + 64);
        ctx.fillText(`v(t): ${currentV.toFixed(2)} m/s | F(inst): ${(currentF * 1000).toFixed(1)} mN`, hudX + 14, hudY + 84);

        if (activeInterval === '0-0.4') {
          ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
          ctx.font = 'bold 11px monospace';
          ctx.fillText('Intervalo [0; 0,4 s]:', hudX + 14, hudY + 110);
          ctx.fillText('Δv = -0,2 - 0,2 = -0,4 m/s', hudX + 14, hudY + 128);
          ctx.fillText('F(media) = -2 · 10⁻³ N', hudX + 14, hudY + 146);
        } else {
          ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
          ctx.font = 'bold 11px monospace';
          ctx.fillText('Intervalo [0; 0,8 s]:', hudX + 14, hudY + 110);
          ctx.fillText('Δv = 0,2 - 0,2 = 0 m/s', hudX + 14, hudY + 128);
          ctx.fillText('F(media) = 0 N', hudX + 14, hudY + 146);
        }

        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '10px sans-serif';
        ctx.fillText('Canon UTN FRBA: Pág. 19 y 42 (Problema 78)', hudX + 14, hudY + 170);
      }
      ctx.restore();
    }  }, [theme, isDark, timeS, currentV, currentF, activeInterval, showHud, resizeTick]);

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

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        {/* Interval selector */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
          <button
            onClick={() => setActiveInterval('0-0.4')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              activeInterval === '0-0.4'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-600 dark:text-neutral-400'
            }`}
          >
            Intervalo [0; 0,4 s]
          </button>
          <button
            onClick={() => setActiveInterval('0-0.8')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
              activeInterval === '0-0.8'
                ? 'bg-sky-500 text-white shadow'
                : 'text-slate-600 dark:text-neutral-400'
            }`}
          >
            Intervalo [0; 0,8 s]
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          {activeInterval === '0-0.4' ? 'F_med = -2 · 10⁻³ N' : 'F_med = 0'}
        </div>
      </div>
    </div>
  );
};
