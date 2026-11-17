import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { TurntableCoinFrictionThresholdSimulationConfig } from '@/types/exercise';

interface Props {
  config?: TurntableCoinFrictionThresholdSimulationConfig;
}

export const TurntableCoinFrictionThresholdCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [radiusCm, setRadiusCm] = useState<number>(9.2); // cm
  const [angle, setAngle] = useState<number>(0);
  const [slipOffset, setSlipOffset] = useState<number>(0); // how much it has slipped outward
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical constants
  // f = 33 1/3 rpm = 100/180 rps = 5/9 Hz
  // omega = 2 * pi * 5 / 9 = 10*pi/9 = 3.4906 rad/s
  const omega = (10 * Math.PI) / 9;
  const omegaSq = omega * omega; // 12.185 s^-2
  const g = 10; // m/s^2
  const criticalRCm = 9.2; // cm
  const muE = (omegaSq * (criticalRCm / 100)) / g; // 0.112 ~ 0.11

  const isSlipping = radiusCm > criticalRCm + 0.05;

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setAngle(0);
    setSlipOffset(0);
  };

  const handleSetThreshold = () => {
    setRadiusCm(9.2);
    setSlipOffset(0);
  };

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const dt = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    setAngle((prev) => (prev + omega * dt) % (2 * Math.PI));

    if (isSlipping) {
      setSlipOffset((prev) => Math.min(60, prev + 25 * dt));
    } else {
      setSlipOffset(0);
    }

    if (isPlaying) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [isPlaying, omega, isSlipping]);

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

    const width = 800;
    const height = 520;
    fitLogicalViewport(ctx, canvas, width, height, isDark ? '#0d1117' : '#f8fafc');
    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const centerX = width / 2 - (viewMode === 'physical' ? 30 : 0);
    const centerY = height / 2;
    const pxPerCm = 15;
    const platterRadiusPx = 14 * pxPerCm; // 210 px (14 cm)

    if (viewMode === 'physical') {
      // Draw Turntable Base & Platter
      ctx.save();
      ctx.translate(centerX, centerY);

      // Vinyl disc background
      ctx.beginPath();
      ctx.arc(0, 0, platterRadiusPx, 0, 2 * Math.PI);
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.fill();
      ctx.strokeStyle = isDark ? '#334155' : '#475569';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Concentric vinyl sound grooves
      ctx.strokeStyle = isDark ? '#1e293b' : '#334155';
      ctx.lineWidth = 1;
      for (let r = 50; r < platterRadiusPx - 8; r += 14) {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, 2 * Math.PI);
        ctx.stroke();
      }

      // Vinyl center label
      ctx.beginPath();
      ctx.arc(0, 0, 40, 0, 2 * Math.PI);
      ctx.fillStyle = isDark ? '#dc2626' : '#b91c1c';
      ctx.fill();
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Center spindle
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();

      // Critical threshold circle (r = 9.2 cm)
      const critPx = criticalRCm * pxPerCm;
      ctx.beginPath();
      ctx.arc(0, 0, critPx, 0, 2 * Math.PI);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.restore();

      // Label on threshold circle
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Radio Crítico: 9.2 cm (Límite μe)', centerX + critPx + 8, centerY - 8);

      // Rotating coin
      const currentR = radiusCm * pxPerCm + slipOffset;
      const coinX = centerX + currentR * Math.cos(angle);
      const coinY = centerY + currentR * Math.sin(angle);

      // Coin disc
      ctx.beginPath();
      ctx.arc(coinX, coinY, 9, 0, 2 * Math.PI);
      ctx.fillStyle = isSlipping ? '#ef4444' : '#eab308';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      // Radial vector (from center to coin)
      ctx.beginPath();
      ctx.setLineDash([2, 3]);
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(coinX, coinY);
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Static friction force vector (pointing towards center along the radius)
      const toCenterX = coinX - Math.cos(angle) * 45;
      const toCenterY = coinY - Math.sin(angle) * 45;
      if (!isSlipping) {
        drawVectorArrow(
          ctx,
          coinX,
          coinY,
          toCenterX,
          toCenterY,
          '#10b981',
          'fe = m·ω²·r',
          { labelPosition: 'end', labelOffset: 14 }
        );
      } else {
        // Slipping indicator
        drawVectorArrow(
          ctx,
          coinX,
          coinY,
          coinX + Math.cos(angle) * 35,
          coinY + Math.sin(angle) * 35,
          '#ef4444',
          '¡Desliza afuera!',
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
    } else {
      // DCL VIEW: Side Cross-Section View of Coin on Rotating Platter
      const cx = width / 2;
      const cy = height / 2 - 20;

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL de la Moneda (Corte Transversal Radial)', cx, cy - 120);

      // Platter surface line
      ctx.beginPath();
      ctx.moveTo(cx - 200, cy + 30);
      ctx.lineTo(cx + 200, cy + 30);
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Axis of rotation marker on the left
      ctx.beginPath();
      ctx.setLineDash([5, 4]);
      ctx.moveTo(cx - 150, cy - 100);
      ctx.lineTo(cx - 150, cy + 100);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#f59e0b';
      ctx.font = '10px monospace';
      ctx.fillText('Eje de Giro', cx - 150, cy - 108);

      // Coin box
      const cW = 50;
      const cH = 20;
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 2;
      ctx.fillRect(cx - cW / 2, cy + 30 - cH, cW, cH);
      ctx.strokeRect(cx - cW / 2, cy + 30 - cH, cW, cH);
      ctx.fillStyle = '#78350f';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Moneda', cx, cy + 24);

      // Forces:
      // Weight P = mg downward
      drawVectorArrow(ctx, cx, cy + 30, cx, cy + 30 + 65, '#f87171', 'P = m·g', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Normal N = mg upward
      drawVectorArrow(ctx, cx, cy + 30 - cH, cx, cy + 30 - cH - 65, '#38bdf8', 'N = m·g', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Static friction fe pointing radially inward (towards the left axis)
      drawVectorArrow(ctx, cx - cW / 2, cy + 30 - cH / 2, cx - cW / 2 - 80, cy + 30 - cH / 2, '#10b981', 'fe = m·ω²·r', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // External kinematic lane for centripetal acceleration ac
      drawVectorArrow(ctx, cx, cy - cH - 55, cx - 70, cy - cH - 55, '#ef4444', 'ac = ω²·r (Hacia el Eje)', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '11px monospace';
      ctx.fillText('Condición de no deslizamiento: fe = m·ω²·r ≤ fe,máx = μe·m·g', cx, cy + 120);
      ctx.fillText('μe = (ω²·r_máx) / g = (12,185 · 0,092) / 10 = 0,11', cx, cy + 138);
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
      ctx.fillText('TELEMETRÍA ROTACIONAL', hudX + 12, hudY + 20);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText(`Frecuencia f: 33 1/3 rpm (0.56 Hz)`, hudX + 12, hudY + 40);
      ctx.fillText(`Velocidad Angular ω: ${omega.toFixed(3)} rad/s`, hudX + 12, hudY + 58);
      ctx.fillText(`Distancia al Eje r: ${radiusCm.toFixed(1)} cm`, hudX + 12, hudY + 76);
      ctx.fillText(`Coeficiente Calculado μe: 0.11`, hudX + 12, hudY + 94);

      const statusColor = !isSlipping ? '#10b981' : '#ef4444';
      ctx.fillStyle = statusColor;
      ctx.font = 'bold 10px monospace';
      ctx.fillText(
        !isSlipping ? 'ESTADO: Quieta (fe ≤ fe,máx)' : 'ESTADO: ¡Desliza respecto al plato!',
        hudX + 12,
        hudY + 115
      );
    }  }, [isDark, viewMode, showHud, radiusCm, angle, slipOffset, isSlipping, omega, resizeTick]);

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
          <button
            onClick={handleSetThreshold}
            className="px-3 py-1.5 bg-amber-600/80 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold transition"
          >
            Radio Límite (9.2 cm)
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
              Plato Giratorio 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              DCL Transversal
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

      {/* Bottom Radius Slider */}
      <div className="w-full flex items-center justify-between gap-4 mt-3 px-1 text-xs text-slate-600 dark:text-slate-400">
        <span>r = 2.0 cm (Adherencia Fuerte)</span>
        <div className="flex-1 flex flex-col items-center">
          <input
            type="range"
            min={2.0}
            max={14.0}
            step={0.1}
            value={radiusCm}
            onChange={(e) => {
              setRadiusCm(parseFloat(e.target.value));
              setSlipOffset(0);
            }}
            className="w-full accent-blue-500 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
          />
          <span className="text-slate-900 dark:text-white font-mono mt-1">Distancia r: {radiusCm.toFixed(1)} cm</span>
        </div>
        <span>r = 14.0 cm (Deslizamiento)</span>
      </div>
    </div>
  );
};
