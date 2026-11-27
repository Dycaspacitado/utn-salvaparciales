import React, { useRef, useEffect, useState } from 'react';
import { Eye, Layers, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { EarthGravitationalMassSimulationConfig } from '@/types/exercise';

interface Props {
  config?: EarthGravitationalMassSimulationConfig;
}

export const EarthGravitationalMassCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [gVal, setGVal] = useState<number>(10); // Canon pág. 3: |g| = 10 m/s^2 (alternable a 9.8)
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Constants
  const R_T_km = 6400; // km
  const R_T_m = 6.4e6; // m
  const G = 6.67e-11; // N m^2 / kg^2

  // Mass of Earth: M = (g * R^2) / G
  const M_T = (gVal * R_T_m * R_T_m) / G; // ~ 6.018e24 kg (g=9.8)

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

    const hudHCompact = showHud ? 128 : 0;
    const sceneBottom = isCompact ? height - hudHCompact - 14 : height;
    const earthCenterX = isCompact ? width / 2 : width / 2 - (viewMode === 'physical' ? 30 : 0);
    const earthCenterY = isCompact ? sceneBottom * 0.56 : height / 2 + 20;
    const earthRadiusPx = isCompact ? Math.min(108, Math.min(width, sceneBottom) * 0.34) : 150;

    if (viewMode === 'physical') {
      // Draw Earth globe
      const earthGrad = ctx.createRadialGradient(
        earthCenterX - 30,
        earthCenterY - 40,
        20,
        earthCenterX,
        earthCenterY,
        earthRadiusPx
      );
      earthGrad.addColorStop(0, '#38bdf8');
      earthGrad.addColorStop(0.7, '#0369a1');
      earthGrad.addColorStop(1, '#0c4a6e');

      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadiusPx, 0, 2 * Math.PI);
      ctx.fillStyle = earthGrad;
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Atmospheric glow
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadiusPx + 8, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Continents stylization (simplified green blobs)
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(earthCenterX - 45, earthCenterY - 30, 35, 0, 2 * Math.PI);
      ctx.arc(earthCenterX + 40, earthCenterY + 20, 45, 0, 2 * Math.PI);
      ctx.arc(earthCenterX - 20, earthCenterY + 50, 28, 0, 2 * Math.PI);
      ctx.fill();

      // Earth Center
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();

      // Radius dimension line R_T = 6400 km
      ctx.beginPath();
      ctx.moveTo(earthCenterX, earthCenterY);
      ctx.lineTo(earthCenterX + earthRadiusPx, earthCenterY);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('RT = 6.400 km', earthCenterX + earthRadiusPx * 0.5, earthCenterY - 8);

      // Test mass m on surface (North Pole area)
      const testMassX = earthCenterX;
      const testMassY = earthCenterY - earthRadiusPx;

      ctx.beginPath();
      ctx.arc(testMassX, testMassY, 8, 0, 2 * Math.PI);
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('m', testMassX, testMassY - 12);

      // Gravity force vector P = mg towards center
      drawVectorArrow(
        ctx,
        testMassX,
        testMassY,
        testMassX,
        testMassY + (isCompact ? 55 : 70),
        '#ef4444',
        isCompact ? 'Fg = m·g' : `Fg = G·(MT·m)/RT² = m·g`,
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL & DERIVATION VIEW
      const cx = width / 2;
      const cy = isCompact ? sceneBottom * 0.44 : height / 2 - 20;

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'Deducción de la Masa Terrestre' : 'Deducción Universal de la Masa Terrestre', cx, isCompact ? 24 : cy - 120);

      // Mass m isolated
      ctx.beginPath();
      ctx.arc(cx, cy - 30, 15, 0, 2 * Math.PI);
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('m', cx, cy - 26);

      // Gravitational attraction towards Earth center
      drawVectorArrow(ctx, cx - (isCompact ? 16 : 0), cy - 14, cx - (isCompact ? 16 : 0), cy + 56, '#38bdf8', isCompact ? 'Fg = G·MT·m/RT²' : 'Fg = G·MT·m / RT²', {
        labelPosition: isCompact ? 'left' : 'end',
        labelOffset: 14,
      });

      // Equivalent weight
      drawVectorArrow(ctx, cx + (isCompact ? 16 : 35), cy - 14, cx + (isCompact ? 16 : 35), cy + 56, '#f87171', 'P = m·g', {
        labelPosition: isCompact ? 'right' : 'end',
        labelOffset: 14,
      });

      // Deduction formulas
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillText(isCompact ? 'mg = G·MT·m/RT² ⇒ g = G·MT/RT²' : 'm·g = G·(MT·m) / RT²  ⇒  g = G·MT / RT²', cx, cy + (isCompact ? 84 : 105));
      ctx.fillText('MT = (g · RT²) / G', cx, cy + (isCompact ? 102 : 125));
      ctx.fillText(isCompact ? `MT = (${gVal}·(6,4·10⁶)²)/(6,67·10⁻¹¹) ≈ 6·10²⁴ kg` : `MT = (${gVal} · (6,4·10⁶)²) / (6,67·10⁻¹¹) ≈ 6·10²⁴ kg`, cx, cy + (isCompact ? 120 : 145));
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 245;
      const hudH = isCompact ? 122 : 135;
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
      ctx.fillText('TELEMETRÍA GRAVITACIONAL', hudX + 12, hudY + 20);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
      ctx.fillText(`Radio RT: 6.400 km | G: 6.67·10⁻¹¹`, hudX + 12, hudY + 38);
      ctx.fillText(`Gravedad Superficial g: ${gVal} m/s²`, hudX + 12, hudY + 56);
      ctx.fillText(`Masa Exacta: ${(M_T / 1e24).toFixed(2)}·10²⁴ kg`, hudX + 12, hudY + 74);

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(`Canon Cátedra: mT ≈ 6·10²⁴ kg`, hudX + 12, hudY + 98);
    }  }, [isDark, viewMode, showHud, gVal, M_T, resizeTick]);

  return (
    <div className="w-full flex flex-col items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-slate-900 dark:text-white transition-colors">
      {/* Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setGVal(10)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              gVal === 10 ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300'
            }`}
          >
            g = 10 m/s² (6.14·10²⁴ ≈ 6·10²⁴ kg)
          </button>
          <button
            onClick={() => setGVal(9.8)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              gVal === 9.8 ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300'
            }`}
          >
            g = 9.8 m/s² (6.02·10²⁴ kg)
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
              Geometría 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-md font-medium transition ${
                viewMode === 'dcl' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Deducción Analítica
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
