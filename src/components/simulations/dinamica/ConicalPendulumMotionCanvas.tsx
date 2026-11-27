import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { ConicalPendulumMotionSimulationConfig } from '@/types/exercise';

interface Props {
  config?: ConicalPendulumMotionSimulationConfig;
}

export const ConicalPendulumMotionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [anglePhi, setAnglePhi] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical constants from Problem 62
  const L = 2.0; // m
  const alphaDeg = 30; // deg
  const alphaRad = 30 * (Math.PI / 180);
  const m = 0.4; // kg
  const g = 10; // m/s^2

  // R = L * sin(alpha) = 2 * 0.5 = 1 m
  const R = L * Math.sin(alphaRad); // 1.0 m
  // T * cos(alpha) = m * g -> T = m*g / cos(alpha) = 4 / 0.8660 = 4.6188 N ~ 4.6 N
  const T = (m * g) / Math.cos(alphaRad); // 4.619 N
  // v = sqrt(g * R * tan(alpha)) = sqrt(10 * 1 * 0.57735) = 2.403 m/s ~ 2.4 m/s
  const v = Math.sqrt(g * R * Math.tan(alphaRad)); // 2.403 m/s
  const omega = v / R; // 2.403 rad/s
  const ac = (v * v) / R; // 5.774 m/s^2

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setAnglePhi(0);
  };

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const dt = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    setAnglePhi((prev) => (prev + omega * dt) % (2 * Math.PI));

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

    const hudHCompact = showHud ? 120 : 0;
    const sceneBottom = isCompact ? height - hudHCompact - 14 : height;
    const apexX = isCompact ? width / 2 : width / 2 - (viewMode === 'physical' ? 30 : 0);
    const apexY = isCompact ? 34 : 80;
    const hPx = isCompact ? Math.min(180, sceneBottom - 115) : 220; // vertical height of cone
    const rPx = isCompact ? Math.min(108, width * 0.34) : 130; // radius of horizontal circle in pixels
    const baseCenterY = apexY + hPx;

    if (viewMode === 'physical') {
      // Draw 3D Conical outline
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(apexX - rPx, baseCenterY);
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(apexX + rPx, baseCenterY);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();

      // Cone vertical height axis
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(apexX, baseCenterY);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.stroke();
      ctx.setLineDash([]);

      // Elliptical perspective orbit of the base
      ctx.beginPath();
      const ellipseRy = 38;
      ctx.ellipse(apexX, baseCenterY, rPx, ellipseRy, 0, 0, 2 * Math.PI);
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Apex pivot point
      ctx.beginPath();
      ctx.arc(apexX, apexY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();

      // Angle alpha arc at apex
      ctx.beginPath();
      ctx.arc(apexX, apexY, 45, Math.PI / 2 - alphaRad, Math.PI / 2);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('α = 30°', apexX + 12, apexY + 58);

      // Mass position on elliptical orbit
      const bobX = apexX + rPx * Math.cos(anglePhi);
      const bobY = baseCenterY + ellipseRy * Math.sin(anglePhi);

      // String line
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(bobX, bobY);
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Pendulum bob (sphere)
      ctx.beginPath();
      ctx.arc(bobX, bobY, 12, 0, 2 * Math.PI);
      ctx.fillStyle = '#3b82f6';
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('0.4 kg', bobX, bobY + 3);

      // Tangential velocity vector
      const vDirX = -Math.sin(anglePhi);
      const vDirY = Math.cos(anglePhi) * (ellipseRy / rPx);
      drawVectorArrow(
        ctx,
        bobX,
        bobY,
        bobX + 45 * vDirX,
        bobY + 45 * vDirY,
        '#10b981',
        `v = ${v.toFixed(2)} m/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Inward centripetal acceleration ac pointing toward base center
      const toBaseCenterX = bobX + (apexX - bobX) * 0.45;
      const toBaseCenterY = bobY + (baseCenterY - bobY) * 0.45;
      drawVectorArrow(
        ctx,
        bobX,
        bobY,
        toBaseCenterX,
        toBaseCenterY,
        '#ef4444',
        `ac = ${ac.toFixed(2)} m/s²`,
        { labelPosition: 'end', labelOffset: 16 }
      );
    } else {
      // DCL VIEW: Flat cross-section of conical pendulum (Item a requested by statement)
      const cx = width / 2;
      const cy = isCompact ? sceneBottom * 0.44 : height / 2;

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('a) Diagrama de Cuerpo Libre (DCL) de la Masa m', cx, isCompact ? 22 : cy - 130);

      // Mass bob
      ctx.beginPath();
      ctx.arc(cx, cy, isCompact ? 15 : 18, 0, 2 * Math.PI);
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#60a5fa';
      ctx.font = isCompact ? 'bold 10px sans-serif' : 'bold 11px sans-serif';
      ctx.fillText('m = 0.4 kg', cx, cy + 4);

      // Tension vector T pointing up and toward rotation axis at 30 deg to vertical
      const tLen = isCompact ? 82 : 115;
      const toTx = cx - tLen * Math.sin(alphaRad);
      const toTy = cy - tLen * Math.cos(alphaRad);
      drawVectorArrow(ctx, cx, cy, toTx, toTy, '#38bdf8', 'T = 4.62 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Weight P downward: P = mg = 4 N
      drawVectorArrow(ctx, cx, cy, cx, cy + (isCompact ? 62 : 85), '#f87171', 'P = m·g = 4 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Components of Tension
      // Vertical Ty = T * cos(30) = 4 N
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(toTx, toTy);
      ctx.lineTo(cx, toTy);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = '#38bdf8';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Ty = T·cos(30°) = 4.0 N', cx + 8, toTy / 2 + cy / 2);

      // Horizontal Tx = T * sin(30) = 2.31 N (Centripetal force)
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(toTx, toTy);
      ctx.lineTo(toTx, cy);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = '#ef4444';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ef4444';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'Tx = T·sen(30°)' : 'Tx = T·sen(30°) = m·v²/R', (cx + toTx) / 2, cy + 16);

      // External kinematic acceleration lane (to the left = toward center)
      drawVectorArrow(
        ctx,
        cx,
        cy - (isCompact ? 46 : 65),
        cx - (isCompact ? 55 : 75),
        cy - (isCompact ? 46 : 65),
        '#ef4444',
        isCompact ? 'ac = 5.77 m/s²' : 'ac = 5.77 m/s² (Centrípeta)',
        {
          labelPosition: 'end',
          labelOffset: 14,
        }
      );

      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.textAlign = 'center';
      const eqY1 = isCompact ? sceneBottom - 30 : cy + 120;
      ctx.fillText(
        isCompact ? 'Eje Y: T·cos(30°)=mg ⇒ T = 4.6 N' : 'Eje Y: T·cos(30°) - m·g = 0  ⇒  T = 4 N / 0,866 = 4,6 N',
        cx,
        eqY1
      );
      ctx.fillText(
        isCompact ? 'Eje X: T·sen(30°)=mv²/R ⇒ v = 2.4 m/s' : 'Eje X: T·sen(30°) = m·v²/R  ⇒  v = √(g·R·tan 30°) = 2,4 m/s',
        cx,
        eqY1 + 16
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
      ctx.fillText('TELEMETRÍA PÉNDULO CÓNICO', hudX + 12, hudY + 19);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      if (isCompact) {
        ctx.fillText(`L = 2.0 m | α = 30° | R = 1.0 m`, hudX + 12, hudY + 38);
        ctx.fillText(`v = ${v.toFixed(2)} m/s | T = ${T.toFixed(2)} N`, hudX + 12, hudY + 56);
        ctx.fillText(`ac = ${ac.toFixed(2)} m/s²`, hudX + 12, hudY + 74);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`Canon: v = 2.4 m/s | T = 4.6 N`, hudX + 12, hudY + 96);
      } else {
        ctx.fillText(`Longitud L: 2.0 m | α: 30°`, hudX + 12, hudY + 40);
        ctx.fillText(`Radio R: L·sen(30°) = 1.0 m`, hudX + 12, hudY + 58);
        ctx.fillText(`Velocidad v: ${v.toFixed(2)} m/s (2.4 m/s)`, hudX + 12, hudY + 76);
        ctx.fillText(`Tensión T: ${T.toFixed(2)} N (4.6 N)`, hudX + 12, hudY + 94);

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`Canon Cátedra: v = 2.4 m/s | T = 4.6 N`, hudX + 12, hudY + 115);
      }
    }  }, [isDark, viewMode, showHud, anglePhi, v, T, R, ac, resizeTick]);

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
            {isPlaying ? 'Pausar' : 'Girar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white rounded-lg text-xs font-semibold transition"
          >
            <RotateCcw size={14} />
            Reiniciar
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
              Péndulo Cónico 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL Masa m (Item a)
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
