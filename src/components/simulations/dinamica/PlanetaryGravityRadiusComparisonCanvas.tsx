import React, { useRef, useEffect, useState } from 'react';
import { Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { PlanetaryGravityRadiusComparisonSimulationConfig } from '@/types/exercise';

interface Props {
  config?: PlanetaryGravityRadiusComparisonSimulationConfig;
}

export const PlanetaryGravityRadiusComparisonCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'planets' | 'dcl'>('planets');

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

    const sceneBottom = isCompact && showHud ? height - 165 : height;
    const centerY = isCompact
      ? viewMode === 'planets'
        ? sceneBottom * 0.44
        : sceneBottom * 0.48
      : viewMode === 'planets'
      ? height * 0.43
      : height * 0.48;
    const earthCenterX = isCompact ? width * 0.26 : width * 0.28;
    const planetCenterX = isCompact ? width * 0.74 : width * 0.72;
    const radiusPx = isCompact ? Math.min(54, width * 0.16) : 72; // Identical radius: RP = RT!

    if (viewMode === 'planets') {
      // Planet 1: Tierra (MT, RT, Peso = 100 N)
      ctx.save();
      const gradT = ctx.createRadialGradient(earthCenterX - 20, centerY - 20, 10, earthCenterX, centerY, radiusPx);
      gradT.addColorStop(0, '#60a5fa');
      gradT.addColorStop(0.7, '#2563eb');
      gradT.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = gradT;
      ctx.beginPath();
      ctx.arc(earthCenterX, centerY, radiusPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TIERRA', earthCenterX, centerY + 24);
      ctx.font = '11px monospace';
      ctx.fillText('Masa: MT', earthCenterX, centerY + 40);
      ctx.fillText('Radio: RT', earthCenterX, centerY + 55);
      ctx.restore();

      // Dynamometer on Earth surface
      const dynX1 = earthCenterX;
      const dynY1 = centerY - radiusPx - 28;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(dynX1 - 10, dynY1 - 24, 20, 48);
      ctx.strokeStyle = '#64748b';
      ctx.strokeRect(dynX1 - 10, dynY1 - 24, 20, 48);

      ctx.fillStyle = '#dc2626';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('100 N', dynX1, dynY1 + 4);

      drawVectorArrow(
        ctx,
        dynX1,
        dynY1 + 24,
        dynX1,
        dynY1 + 58,
        isDark ? '#ec4899' : '#be185d',
        'PT = 100 N',
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Planet 2: Planeta P (MP = 4 MT, RP = RT, Peso = 400 N)
      ctx.save();
      const gradP = ctx.createRadialGradient(planetCenterX - 20, centerY - 20, 10, planetCenterX, centerY, radiusPx);
      gradP.addColorStop(0, '#f87171');
      gradP.addColorStop(0.7, '#dc2626');
      gradP.addColorStop(1, '#991b1b');
      ctx.fillStyle = gradP;
      ctx.beginPath();
      ctx.arc(planetCenterX, centerY, radiusPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PLANETA P', planetCenterX, centerY + 24);
      ctx.font = '11px monospace';
      ctx.fillText('Masa: 4 MT', planetCenterX, centerY + 40);
      ctx.fillText('Radio: RP = RT', planetCenterX, centerY + 55);
      ctx.restore();

      // Dynamometer on Planet P surface
      const dynX2 = planetCenterX;
      const dynY2 = centerY - radiusPx - 28;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(dynX2 - 10, dynY2 - 24, 20, 48);
      ctx.strokeStyle = '#64748b';
      ctx.strokeRect(dynX2 - 10, dynY2 - 24, 20, 48);

      ctx.fillStyle = '#dc2626';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('400 N', dynX2, dynY2 + 4);

      drawVectorArrow(
        ctx,
        dynX2,
        dynY2 + 24,
        dynX2,
        dynY2 + 72,
        isDark ? '#ec4899' : '#be185d',
        'PP = 400 N (4×)',
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Visual equivalence indicator
      ctx.save();
      ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(earthCenterX + radiusPx, centerY);
      ctx.lineTo(planetCenterX - radiusPx, centerY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Mismo Radio Geométrico: RP = RT', width * 0.50, centerY - 8);
      ctx.restore();
    } else {
      // DCL Mode
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Comparación DCL de Dinamómetros en Superficie', width * 0.50, 45);

      // Left: Earth
      const dclCy = 250;
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('En la Tierra (P = 100 N)', earthCenterX, 78);
      drawVectorArrow(
        ctx,
        earthCenterX,
        dclCy,
        earthCenterX,
        dclCy - 75,
        isDark ? '#38bdf8' : '#0284c7',
        'T_dinamómetro = 100 N',
        { labelPosition: 'end', labelOffset: 16 }
      );
      drawVectorArrow(
        ctx,
        earthCenterX,
        dclCy,
        earthCenterX,
        dclCy + 75,
        isDark ? '#ec4899' : '#be185d',
        'P_T = m·g_T = 100 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Right: Planet P
      ctx.fillText('En Planeta P (P = 400 N)', planetCenterX, 78);
      drawVectorArrow(
        ctx,
        planetCenterX,
        dclCy,
        planetCenterX,
        dclCy - 105,
        isDark ? '#38bdf8' : '#0284c7',
        'T_dinamómetro = 400 N',
        { labelPosition: 'end', labelOffset: 16 }
      );
      drawVectorArrow(
        ctx,
        planetCenterX,
        dclCy,
        planetCenterX,
        dclCy + 105,
        isDark ? '#ec4899' : '#be185d',
        'P_P = m·g_P = 400 N',
        { labelPosition: 'end', labelOffset: 16 }
      );
      ctx.restore();
    }

    // Telemetry HUD (colocado debajo centrado para nunca pisar ni los planetas ni el DCL)
    if (showHud) {
      const hudW = isCompact ? width - 20 : 305;
      const hudH = isCompact ? 148 : 178;
      const hudX = isCompact ? 10 : width / 2 - hudW / 2;
      const hudY = height - hudH - 12;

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
      ctx.fillText('Deducción Canónica del Radio RP', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText('PP / PT = 400 / 100 = 4  ⇒  gP = 4 gT', hudX + 12, hudY + 40);
        ctx.fillText('4 = 4·(RT/RP)²  ⇒  (RT/RP)² = 1', hudX + 12, hudY + 58);
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('RP = RT (Radios Idénticos)', hudX + 12, hudY + 84);
        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon: RP = RT | Problema 74 UTN FRBA', hudX + 12, hudY + 112);
      } else {
        ctx.fillText('Razón de pesos: PP / PT = 400 / 100 = 4', hudX + 14, hudY + 44);
        ctx.fillText('Gravedad superficial: gP = 4 gT', hudX + 14, hudY + 64);
        ctx.fillText('g = G·M / R²  ⇒  gP/gT = (MP/MT)·(RT/RP)²', hudX + 14, hudY + 84);
        ctx.fillText('4 = 4 · (RT / RP)²  ⇒  (RT / RP)² = 1', hudX + 14, hudY + 104);

        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('RP = RT (Radios Idénticos)', hudX + 14, hudY + 130);

        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '10px sans-serif';
        ctx.fillText('Respuesta canónica: RP = RT', hudX + 14, hudY + 152);
        ctx.fillText('Guía UTN FRBA: Pág. 18 y 42 (Problema 74)', hudX + 14, hudY + 168);
      }
      ctx.restore();
    }  }, [theme, isDark, showHud, viewMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode((prev) => (prev === 'planets' ? 'dcl' : 'planets'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'planets' ? 'Ver DCL Comparativo' : 'Ver Vista Planetaria'}
          </button>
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

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-xs font-mono text-slate-600 dark:text-neutral-300">
        <div>Planeta P: Densidad cuádruple de la Tierra a igual radio (ρ(P) = 4 ρ(T))</div>
        <div className="text-amber-600 dark:text-amber-400 font-bold">RP = RT</div>
      </div>
    </div>
  );
};
