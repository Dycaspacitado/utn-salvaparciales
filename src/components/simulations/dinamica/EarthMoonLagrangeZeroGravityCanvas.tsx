import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, Eye, Target, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { EarthMoonLagrangeZeroGravitySimulationConfig } from '@/types/exercise';

interface Props {
  config?: EarthMoonLagrangeZeroGravitySimulationConfig;
}

export const EarthMoonLagrangeZeroGravityCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [probeDistKm, setProbeDistKm] = useState<number>(345000); // 3.45 * 10^5 km
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'vectors'>('physical');

  // Physical parameters:
  // d_TL = 3.84e5 km = 384000 km
  // m_L = 0.0123 * m_T
  // Equilibrium at: x = 3.84e5 / (1 + sqrt(0.0123)) = 3.84e5 / 1.1109 = 3.456e5 km ~ 3.45e5 km
  const dTL = 384000;
  const d_T = Math.max(1000, probeDistKm);
  const d_L = Math.max(1000, dTL - probeDistKm);

  // Normalized g / (G * m_T):
  const gT_norm = 1.0 / ((d_T / 1000) * (d_T / 1000));
  const gL_norm = 0.0123 / ((d_L / 1000) * (d_L / 1000));
  const gNet = gL_norm - gT_norm; // positive towards Moon

  const isAtEquilibrium = Math.abs(probeDistKm - 345600) < 3000;

  const handleJumpToL1 = () => {
    setProbeDistKm(345600);
  };

  const handleReset = () => {
    setProbeDistKm(200000);
  };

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

    const hudHCompact = showHud ? 158 : 0;
    const sceneBottom = isCompact ? height - hudHCompact - 14 : height;
    const axisY = isCompact ? sceneBottom * 0.50 : height * 0.52;
    const axisStartX = isCompact ? 38 : 90;
    const axisEndX = isCompact ? width - 38 : width - 110;
    const axisLengthPx = axisEndX - axisStartX;

    const toPx = (km: number) => axisStartX + (km / dTL) * axisLengthPx;

    const earthX = toPx(0);
    const moonX = toPx(dTL);
    const l1X = toPx(345600);
    const pX = toPx(probeDistKm);

    // Axis line
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(axisStartX - 30, axisY);
    ctx.lineTo(axisEndX + 30, axisY);
    ctx.stroke();

    // Scale ticks
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = isCompact ? '9px monospace' : '10px monospace';
    ctx.textAlign = 'center';
    const kmStep = isCompact ? 192000 : 96000;
    for (let km = 0; km <= dTL; km += kmStep) {
      const tickX = toPx(km);
      ctx.beginPath();
      ctx.moveTo(tickX, axisY - 5);
      ctx.lineTo(tickX, axisY + 5);
      ctx.stroke();
      ctx.fillText(`${(km / 1000).toFixed(0)}k`, tickX, axisY + 18);
    }
    ctx.restore();

    // Marker L1 Point
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.7)' : 'rgba(217, 119, 6, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(l1X, axisY - 65);
    ctx.lineTo(l1X, axisY + 65);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
    ctx.font = isCompact ? 'bold 10px sans-serif' : 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isCompact ? 'L₁ (3,45·10⁵ km)' : 'Punto Neutro L₁ (d = 3,45 · 10⁵ km)', Math.min(width - 60, l1X), axisY - 72);
    ctx.restore();

    // Earth Sphere
    ctx.save();
    const earthRadius = isCompact ? 22 : 32;
    const gradEarth = ctx.createRadialGradient(earthX - 6, axisY - 6, 3, earthX, axisY, earthRadius);
    gradEarth.addColorStop(0, '#60a5fa');
    gradEarth.addColorStop(0.7, '#2563eb');
    gradEarth.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = gradEarth;
    ctx.beginPath();
    ctx.arc(earthX, axisY, earthRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = isCompact ? 'bold 9.5px sans-serif' : 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isCompact ? 'Tierra' : 'Tierra (MT)', earthX, axisY + 4);
    ctx.restore();

    // Moon Sphere
    ctx.save();
    const moonRadius = isCompact ? 11 : 14;
    const gradMoon = ctx.createRadialGradient(moonX - 3, axisY - 3, 2, moonX, axisY, moonRadius);
    gradMoon.addColorStop(0, '#e2e8f0');
    gradMoon.addColorStop(0.7, '#94a3b8');
    gradMoon.addColorStop(1, '#475569');
    ctx.fillStyle = gradMoon;
    ctx.beginPath();
    ctx.arc(moonX, axisY, moonRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = isCompact ? 'bold 8.5px sans-serif' : 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Luna', moonX, axisY + 3);
    if (!isCompact) ctx.fillText('0,0123 MT', moonX, axisY + 28);
    ctx.restore();

    // Test Probe at pX
    ctx.save();
    ctx.fillStyle = isAtEquilibrium ? '#22c55e' : '#f59e0b';
    ctx.beginPath();
    ctx.arc(pX, axisY, isCompact ? 7 : 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 9.5px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Sonda d=${(probeDistKm / 1000).toFixed(0)}k`, pX, axisY - 14);
    ctx.restore();

    // Gravitational Vectors on probe
    const scaleFactor = isCompact ? 4200 : 7000;
    const lenT = Math.min(isCompact ? 55 : 80, Math.max(12, gT_norm * scaleFactor));
    drawVectorArrow(
      ctx,
      pX,
      axisY - 22,
      pX - lenT,
      axisY - 22,
      isDark ? '#60a5fa' : '#2563eb',
      'g_Tierra (←)',
      { labelPosition: 'end', labelOffset: 12 }
    );

    const lenL = Math.min(isCompact ? 55 : 80, Math.max(12, gL_norm * scaleFactor));
    drawVectorArrow(
      ctx,
      pX,
      axisY + 24,
      pX + lenL,
      axisY + 24,
      isDark ? '#cbd5e1' : '#64748b',
      'g_Luna (→)',
      { labelPosition: 'end', labelOffset: 12 }
    );

    if (isAtEquilibrium) {
      ctx.fillStyle = '#22c55e';
      ctx.font = isCompact ? 'bold 10px sans-serif' : 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? '¡EQUILIBRIO: g(Tierra) = g(Luna)!' : '🎯 ¡EQUILIBRIO GRAVITATORIO EXACTO: g(Tierra) = g(Luna)!', width / 2, axisY + 66);
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 295;
      const hudH = isCompact ? 152 : 185;
      const hudX = isCompact ? 10 : width - hudW - 20;
      const hudY = isCompact ? height - hudH - 8 : 20;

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
      ctx.fillText('Punto de Campo Gravitatorio Nulo', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '9.5px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`d(Tierra): ${(probeDistKm / 1000).toFixed(1)}·10³ km | d(Luna): ${((dTL - probeDistKm) / 1000).toFixed(1)}·10³ km`, hudX + 12, hudY + 40);
      ctx.fillText(`Razón de masas: mL / MT = 0,0123`, hudX + 12, hudY + 58);

      ctx.fillStyle = isAtEquilibrium ? (isDark ? '#22c55e' : '#15803d') : (isDark ? '#fbbf24' : '#b45309');
      ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
      ctx.fillText(isAtEquilibrium ? 'g(net) = 0 (Punto Neutro L₁)' : `Atracción neta hacia: ${gNet > 0 ? 'Luna' : 'Tierra'}`, hudX + 12, hudY + 80);

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = isCompact ? '9.5px sans-serif' : '10px sans-serif';
      ctx.fillText('Canon: d = 3,45 · 10⁵ km de la Tierra', hudX + 12, hudY + 104);
      ctx.fillText('Guía UTN FRBA: Pág. 18 y 42 (Problema 73)', hudX + 12, hudY + 124);
      ctx.restore();
    }  }, [theme, isDark, probeDistKm, gT_norm, gL_norm, gNet, isAtEquilibrium, showHud, viewMode, resizeTick]);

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
        <div className="flex items-center gap-2">
          <button
            onClick={handleJumpToL1}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            <Target className="w-4 h-4" />
            Saltar a d = 3,45 · 10⁵ km
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        {/* Distance Slider */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400">Distancia a Tierra:</span>
          <input
            type="range"
            min="50000"
            max="370000"
            step="1000"
            value={probeDistKm}
            onChange={(e) => setProbeDistKm(parseInt(e.target.value, 10))}
            className="w-36 accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">{(probeDistKm / 1000).toFixed(0)}k km</span>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          d = 3,84·10⁵ / (1 + √0,0123) ≈ 3,45·10⁵ km
        </div>
      </div>
    </div>
  );
};
