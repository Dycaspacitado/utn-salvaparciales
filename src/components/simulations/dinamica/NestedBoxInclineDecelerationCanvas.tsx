import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { NestedBoxInclineDecelerationSimulationConfig } from '@/types/exercise';

interface Props {
  config?: NestedBoxInclineDecelerationSimulationConfig;
}

export const NestedBoxInclineDecelerationCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [stage, setStage] = useState<'incline' | 'horizontal' | 'complete'>('complete');
  const [time, setTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical constants
  const mInner = 10; // kg
  const mOuter = 20; // kg
  const mTotal = 30; // kg
  const g = 10; // m/s^2
  const thetaRad = 37 * (Math.PI / 180);
  const sin37 = 0.6;
  const cos37 = 0.8;
  const mu = sin37 / cos37; // 0.75 exacto (canon UTN: sen 37° = 0,6 ; cos 37° = 0,8)

  // Kinematics
  // On incline: v = 5 m/s constant
  const v0 = 5.0; // m/s
  // Incline length = 5 m -> t_incline = 1.0 s
  const tIncline = 1.0;
  // Horizontal plane: a = -mu * g = -7.50 m/s^2
  const aHoriz = -mu * g; // -7.50 m/s^2
  const tHorizStop = v0 / Math.abs(aHoriz); // ~0.667 s
  const dHorizStop = (v0 * v0) / (2 * Math.abs(aHoriz)); // ~1.66 m
  const totalDuration = tIncline + tHorizStop;

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTime(0);
  };

  const handleJumpToStop = () => {
    setIsPlaying(false);
    setTime(totalDuration);
  };

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const dt = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    setTime((prev) => {
      const next = prev + dt;
      if (next >= totalDuration) {
        setIsPlaying(false);
        return totalDuration;
      }
      return next;
    });

    if (isPlaying) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [isPlaying, totalDuration]);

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

  // Current physical variables
  const isHorizPhase = time >= tIncline;
  const tH = Math.max(0, time - tIncline);
  const currentV = isHorizPhase
    ? Math.max(0, v0 + aHoriz * tH)
    : v0;
  const currentA = isHorizPhase ? (currentV > 0 ? aHoriz : 0) : 0;
  const horizDist = isHorizPhase
    ? Math.min(dHorizStop, v0 * tH + 0.5 * aHoriz * tH * tH)
    : 0;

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

    if (viewMode === 'physical') {
      // Geometry of ramp and horizontal floor
      const groundY = isCompact ? height * 0.68 : height - 90;
      const rampLen = isCompact ? Math.min(130, (width - 60) * 0.42) : 220;
      const rampH = rampLen * Math.sin(thetaRad);
      const rampW = rampLen * Math.cos(thetaRad);
      const rampStartX = isCompact ? 24 : 80;
      const cornerX = rampStartX + rampW;
      const rampStartY = groundY - rampH;

      // Draw ramp
      ctx.beginPath();
      ctx.moveTo(rampStartX, rampStartY);
      ctx.lineTo(cornerX, groundY);
      ctx.lineTo(rampStartX, groundY);
      ctx.closePath();
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.stroke();

      // Angle arc 37 deg
      ctx.beginPath();
      ctx.arc(cornerX, groundY, 40, Math.PI, Math.PI + thetaRad);
      ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = '11px monospace';
      ctx.fillText('37°', cornerX - 52, groundY - 10);

      // Draw horizontal ground
      ctx.beginPath();
      ctx.moveTo(cornerX, groundY);
      ctx.lineTo(width - 30, groundY);
      ctx.strokeStyle = isDark ? '#64748b' : '#64748b';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Ground hatching
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      for (let x = cornerX; x < width - 30; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x - 8, groundY + 12);
        ctx.stroke();
      }

      // Box dimensions
      const boxW = isCompact ? 46 : 55;
      const boxH = isCompact ? 34 : 40;
      const innerW = isCompact ? 28 : 32;
      const innerH = isCompact ? 22 : 26;

      let boxX = 0;
      let boxY = 0;
      let boxAngle = 0;

      if (!isHorizPhase) {
        // Sliding down ramp
        const progress = Math.min(1, time / tIncline);
        const s = progress * rampLen;
        const cx = rampStartX + s * Math.cos(thetaRad);
        const cy = rampStartY + s * Math.sin(thetaRad);
        boxAngle = thetaRad;
        boxX = cx - (boxH / 2) * Math.sin(thetaRad);
        boxY = cy - (boxH / 2) * Math.cos(thetaRad);
      } else {
        // Sliding horizontally
        const pxPerM = isCompact ? Math.max(55, (width - cornerX - 38) / 1.75) : 160;
        const currentPx = cornerX + horizDist * pxPerM;
        boxAngle = 0;
        boxX = currentPx;
        boxY = groundY - boxH / 2;
      }

      ctx.save();
      ctx.translate(boxX, boxY);
      ctx.rotate(boxAngle);

      // Outer box (20 kg)
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.35)' : 'rgba(59, 130, 246, 0.2)';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.rect(-boxW / 2, -boxH / 2, boxW, boxH);
      ctx.fill();
      ctx.stroke();

      // Outer box label
      ctx.fillStyle = '#60a5fa';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('20 kg', -boxW / 2 + 3, -boxH / 2 + 10);

      // Inner box (10 kg)
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.45)' : 'rgba(245, 158, 11, 0.3)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(-innerW / 2, -innerH / 2 + 5, innerW, innerH);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('10 kg', 0, 10);

      ctx.restore();

      // Kinematic acceleration lane (above box, completely decoupled from forces)
      if (isHorizPhase && currentV > 0.05) {
        const laneY = boxY - boxH / 2 - 32;
        drawVectorArrow(
          ctx,
          boxX,
          laneY,
          boxX - 60,
          laneY,
          '#ef4444',
          'a = -7.50 m/s² (Frenado)',
          { labelPosition: 'end', labelOffset: 16 }
        );
      }

      // Velocity indicator
      if (currentV > 0.05) {
        const velLaneY = boxY - boxH / 2 - 14;
        const velDir = isHorizPhase ? 0 : thetaRad;
        const toVx = boxX + 45 * Math.cos(velDir);
        const toVy = velLaneY + 45 * Math.sin(velDir);
        drawVectorArrow(
          ctx,
          boxX,
          velLaneY,
          toVx,
          toVy,
          '#10b981',
          `v = ${currentV.toFixed(2)} m/s`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }

      // Distance ruler on horizontal floor
      if (isHorizPhase) {
        const pxPerM = 160;
        const markX = cornerX + dHorizStop * pxPerM;
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.moveTo(markX, groundY - 50);
        ctx.lineTo(markX, groundY + 15);
        ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`d = 1.67 m (Detención)`, markX, groundY + 30);
      }
    } else {
      // DCL VIEW: Desacoplado 100% - Cero superposición en 280px..810px
      const isNarrow = width < 460;
      const sc = Math.min(1, width / 560);
      const leftX = isNarrow ? width * 0.26 : Math.max(125, width / 2 - Math.min(175, width * 0.24));
      const rightX = isNarrow ? width * 0.74 : Math.min(width - 135, width / 2 + Math.min(175, width * 0.24));
      const cy = height * 0.50;

      // Inner box DCL (Left)
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = `bold ${isNarrow ? 11 : 13}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(isNarrow ? 'DCL Interior (10 kg)' : 'DCL: Caja Interior (m = 10 kg)', leftX, 26);

      const bW = Math.round(56 * sc);
      const bH = Math.round(46 * sc);
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.3)' : 'rgba(245, 158, 11, 0.2)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.fillRect(leftX - bW / 2, cy - bH / 2, bW, bH);
      ctx.strokeRect(leftX - bW / 2, cy - bH / 2, bW, bH);
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('10 kg', leftX, cy + 4);

      // Weight Pint = 100 N downward
      drawVectorArrow(ctx, leftX, cy + bH / 2, leftX, cy + bH / 2 + 64 * sc, '#f87171', 'P = 100 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });
      // Normal Nint = 100 N upward
      drawVectorArrow(ctx, leftX, cy - bH / 2, leftX, cy - bH / 2 - 64 * sc, '#38bdf8', 'N = 100 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });
      // Horizontal contact force from outer box: f = -75 N i (to the left)
      drawVectorArrow(ctx, leftX - bW / 2, cy, leftX - bW / 2 - 58 * sc, cy, '#a855f7', 'fx = -75 N', {
        labelPosition: 'above',
        labelOffset: 10,
      });

      // Net contact force summary placed cleanly at bottom margin
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('f(ext→int) = (-75 î + 100 ĵ) N', leftX, height - 22);

      // Outer box DCL (Right)
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = `bold ${isNarrow ? 11 : 13}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(isNarrow ? 'DCL Exterior (20 kg)' : 'DCL: Caja Exterior (M = 20 kg)', rightX, 26);

      // Acceleration lane cleanly near top below title, above N_suelo
      drawVectorArrow(ctx, rightX + 18, 56, rightX - 36 * sc, 56, '#ef4444', 'a = -7.50 m/s²', {
        labelPosition: 'below',
        labelOffset: 10,
      });

      const obW = Math.round(74 * sc);
      const obH = Math.round(54 * sc);
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.fillRect(rightX - obW / 2, cy - obH / 2, obW, obH);
      ctx.strokeRect(rightX - obW / 2, cy - obH / 2, obW, obH);
      ctx.fillStyle = isDark ? '#60a5fa' : '#1d4ed8';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('20 kg', rightX, cy + 4);

      // Outer box forces (P and N'int strictly on opposite left/right sides so never touch!)
      drawVectorArrow(ctx, rightX - 14, cy + obH / 2, rightX - 14, cy + obH / 2 + 66 * sc, '#f87171', 'P = 200 N', {
        labelPosition: 'left',
        labelOffset: 10,
      });
      drawVectorArrow(ctx, rightX + 14, cy + obH / 2, rightX + 14, cy + obH / 2 + 48 * sc, '#fb923c', "N'int = 100 N", {
        labelPosition: 'right',
        labelOffset: 10,
      });
      // Ground normal Nsuelo = 300 N upward (label below acceleration lane)
      drawVectorArrow(ctx, rightX, cy - obH / 2, rightX, cy - obH / 2 - 74 * sc, '#38bdf8', 'N_suelo = 300 N', {
        labelPosition: 'right',
        labelOffset: 10,
      });
      // Ground friction fr = 225 N backward (above arrow to avoid hitting Left panel)
      drawVectorArrow(ctx, rightX - obW / 2, cy, rightX - obW / 2 - 58 * sc, cy, '#eab308', 'fr = 225 N', {
        labelPosition: 'above',
        labelOffset: 10,
      });
      // Reaction from inner box fx' = 75 N forward (above arrow to stay inside right edge)
      drawVectorArrow(ctx, rightX + obW / 2, cy, rightX + obW / 2 + 50 * sc, cy, '#a855f7', "f'x = 75 N", {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
  }, [isDark, viewMode, showHud, time, currentV, currentA, horizDist, isHorizPhase, resizeTick]);

  return (
    <div className="w-full flex flex-col items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-slate-900 dark:text-white transition-colors">
      {/* Top Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white rounded-lg text-xs font-semibold transition"
          >
            <RotateCcw size={14} />
            Reiniciar
          </button>
          <button
            onClick={handleJumpToStop}
            className="px-3 py-1.5 bg-amber-600/80 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Saltar a Detención (1.67 m)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Multi-view toggle */}
          <div className="flex flex-wrap bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setViewMode('physical')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'physical' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers size={12} />
              Montaje Físico 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL Cajas Desacopladas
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

      {/* Telemetría debajo del lienzo */}
      {showHud && (
        <div className="w-full mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs grid grid-cols-2 sm:grid-cols-3 gap-2">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Fase activa</span>
            <span className="font-bold text-sky-600 dark:text-sky-400">{isHorizPhase ? 'Plano Horizontal' : 'Rampa a 37°'}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Velocidad v</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{currentV.toFixed(2)} m/s</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Aceleración a</span>
            <span className="font-bold text-rose-600 dark:text-rose-400">{currentA.toFixed(2)} m/s²</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Dist. Horizontal</span>
            <span className="font-bold text-amber-600 dark:text-amber-400">{horizDist.toFixed(2)} / 1.67 m</span>
          </div>
          <div className="col-span-2">
            <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Fuerza de Contacto (ext→int)</span>
            <span className="font-bold text-purple-600 dark:text-purple-400">(-75 î + 100 ĵ) N</span>
          </div>
        </div>
      )}

      {/* Bottom Timeline Scrub */}
      <div className="w-full flex items-center justify-between gap-4 mt-3 px-1 text-xs text-slate-600 dark:text-slate-400">
        <span>t = {time.toFixed(2)} s</span>
        <input
          type="range"
          min={0}
          max={totalDuration}
          step={0.02}
          value={time}
          onChange={(e) => {
            setIsPlaying(false);
            setTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-blue-500 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
        />
        <span>Total: {totalDuration.toFixed(2)} s</span>
      </div>
    </div>
  );
};
