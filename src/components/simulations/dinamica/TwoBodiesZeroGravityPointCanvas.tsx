import React, { useRef, useEffect, useState } from 'react';
import { RotateCcw, Eye, Target, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { TwoBodiesZeroGravityPointSimulationConfig } from '@/types/exercise';

interface Props {
  config?: TwoBodiesZeroGravityPointSimulationConfig;
}

export const TwoBodiesZeroGravityPointCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [probeX, setProbeX] = useState<number>(7.2); // meters from m1
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'curves'>('physical');

  // Physical parameters:
  const m1 = 90; // kg at x = 0
  const m2 = 40; // kg at x = 12 m
  const L = 12; // meters

  // Gravitational fields: g1 = G * m1 / x^2, g2 = G * m2 / (L - x)^2
  // We can plot normalized units g / G:
  const d1 = Math.max(0.1, probeX);
  const d2 = Math.max(0.1, L - probeX);
  const g1_norm = m1 / (d1 * d1);
  const g2_norm = m2 / (d2 * d2);
  const gNet_norm = g2_norm - g1_norm; // positive towards m2 (right)

  const isAtEquilibrium = Math.abs(probeX - 7.2) < 0.05;

  const handleJumpToEquilibrium = () => {
    setProbeX(7.2);
  };

  const handleReset = () => {
    setProbeX(4.0);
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

    const sceneBottom = isCompact && showHud ? height - 158 : height;
    const axisY = isCompact ? sceneBottom * 0.52 : height * 0.52;
    const axisStartX = isCompact ? 38 : 90;
    const axisEndX = isCompact ? width - 38 : width - 110;
    const axisLengthPx = axisEndX - axisStartX;

    // Scale: 12 m = axisLengthPx
    const toPx = (m: number) => axisStartX + (m / L) * axisLengthPx;

    const m1X = toPx(0);
    const m2X = toPx(L);
    const nullPointX = toPx(7.2);
    const pX = toPx(probeX);

    if (viewMode === 'physical') {
      // Main Axis Line
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(axisStartX - 20, axisY);
      ctx.lineTo(axisEndX + 20, axisY);
      ctx.stroke();

      // Axis ticks every 1 meter
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      for (let m = 0; m <= L; m += 2) {
        const tickX = toPx(m);
        ctx.beginPath();
        ctx.moveTo(tickX, axisY - 6);
        ctx.lineTo(tickX, axisY + 6);
        ctx.stroke();
        ctx.fillText(`${m}m`, tickX, axisY + 18);
      }
      ctx.restore();

      // Golden marker for null gravity point at 7.2 m
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.7)' : 'rgba(217, 119, 6, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(nullPointX, axisY - 80);
      ctx.lineTo(nullPointX, axisY + 80);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Punto Neutro g = 0 (d = 7,2 m)', nullPointX, axisY - 86);
      ctx.restore();

      // Body 1: m1 = 90 kg
      ctx.save();
      const r1 = 28;
      const grad1 = ctx.createRadialGradient(m1X - 6, axisY - 6, 4, m1X, axisY, r1);
      grad1.addColorStop(0, '#f87171');
      grad1.addColorStop(0.7, '#dc2626');
      grad1.addColorStop(1, '#991b1b');
      ctx.fillStyle = grad1;
      ctx.beginPath();
      ctx.arc(m1X, axisY, r1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 90 kg', m1X, axisY + 4);
      ctx.fillText('x = 0', m1X, axisY + 44);
      ctx.restore();

      // Body 2: m2 = 40 kg
      ctx.save();
      const r2 = 20;
      const grad2 = ctx.createRadialGradient(m2X - 5, axisY - 5, 3, m2X, axisY, r2);
      grad2.addColorStop(0, '#60a5fa');
      grad2.addColorStop(0.7, '#2563eb');
      grad2.addColorStop(1, '#1d4ed8');
      ctx.fillStyle = grad2;
      ctx.beginPath();
      ctx.arc(m2X, axisY, r2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('m₂ = 40 kg', m2X, axisY + 4);
      ctx.fillText('x = 12 m', m2X, axisY + 38);
      ctx.restore();

      // Test Probe Mass at probeX
      ctx.save();
      ctx.fillStyle = isAtEquilibrium ? '#22c55e' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(pX, axisY, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Sonda (x = ${probeX.toFixed(2)} m)`, pX, axisY - 14);
      ctx.restore();

      // Field vectors acting on probe:
      // g1 points towards m1 (left)
      const scaleVector = 18;
      const len1 = Math.min(85, Math.max(12, g1_norm * scaleVector));
      drawVectorArrow(
        ctx,
        pX,
        axisY - 20,
        pX - len1,
        axisY - 20,
        isDark ? '#f87171' : '#dc2626',
        `g₁ = ${g1_norm.toFixed(2)}·G`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // g2 points towards m2 (right)
      const len2 = Math.min(85, Math.max(12, g2_norm * scaleVector));
      drawVectorArrow(
        ctx,
        pX,
        axisY + 22,
        pX + len2,
        axisY + 22,
        isDark ? '#60a5fa' : '#2563eb',
        `g₂ = ${g2_norm.toFixed(2)}·G`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Net acceleration indicator
      if (isAtEquilibrium) {
        ctx.fillStyle = '#22c55e';
        ctx.font = isCompact ? 'bold 10.5px sans-serif' : 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          isCompact ? '🎯 EQUILIBRIO: g₁ = g₂ (g neta = 0)' : '🎯 ¡EQUILIBRIO EXACTO: g₁ = g₂ ⇒ g(neta) = 0!',
          isCompact ? width / 2 : pX,
          axisY + 70
        );
      } else {
        const netDir = gNet_norm > 0 ? 1 : -1;
        const netLen = Math.min(65, Math.abs(gNet_norm) * scaleVector);
        drawVectorArrow(
          ctx,
          pX,
          axisY + 58,
          pX + netDir * netLen,
          axisY + 58,
          isDark ? '#a855f7' : '#9333ea',
          `g_neta hacia ${netDir > 0 ? 'm₂' : 'm₁'}`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
    } else {
      // Curves View: Gravitational Fields g1(x) and g2(x)
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 11.5px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'Curvas Campo Gravitatorio g₁ y g₂' : 'Curvas de Intensidad de Campo Gravitatorio g₁(x) y g₂(x)',
        isCompact ? width / 2 : width * 0.44,
        45
      );

      // Draw Curves g1(x) and g2(x)
      const graphBottom = axisY + 60;
      const graphTop = 75;
      const graphH = graphBottom - graphTop;

      // Plot g1: m1 / x^2
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let pxStep = 1; pxStep <= 11.5; pxStep += 0.1) {
        const val = 90 / (pxStep * pxStep);
        const screenX = toPx(pxStep);
        const screenY = Math.max(graphTop, graphBottom - val * 35);
        if (pxStep === 1) ctx.moveTo(screenX, screenY);
        else ctx.lineTo(screenX, screenY);
      }
      ctx.stroke();

      // Plot g2: m2 / (12 - x)^2
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let pxStep = 0.5; pxStep <= 11; pxStep += 0.1) {
        const val = 40 / ((12 - pxStep) * (12 - pxStep));
        const screenX = toPx(pxStep);
        const screenY = Math.max(graphTop, graphBottom - val * 35);
        if (pxStep === 0.5) ctx.moveTo(screenX, screenY);
        else ctx.lineTo(screenX, screenY);
      }
      ctx.stroke();

      // Intersection at 7.2 m
      const eqVal = 90 / (7.2 * 7.2); // 1.736
      const eqScreenX = toPx(7.2);
      const eqScreenY = graphBottom - eqVal * 35;

      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(eqScreenX, eqScreenY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = isCompact ? 'bold 10px sans-serif' : 'bold 11px sans-serif';
      if (isCompact) {
        ctx.textAlign = 'center';
        ctx.fillText('Intersección: d = 7,2 m (g₁ = g₂)', Math.min(width - 96, Math.max(96, eqScreenX)), eqScreenY - 12);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText('Intersección: d = 7,2 m (g₁ = g₂ = 1,74·G)', eqScreenX + 12, eqScreenY - 6);
      }

      ctx.textAlign = 'left';
      ctx.fillStyle = '#dc2626';
      ctx.fillText('— g₁(x) = 90·G / x²', axisStartX + 10, graphTop + 20);
      ctx.fillStyle = '#2563eb';
      ctx.fillText('— g₂(x) = 40·G / (12-x)²', axisStartX + 10, graphTop + 40);
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 285;
      const hudH = isCompact ? 140 : 175;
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
      ctx.fillText('Telemetría de Punto Neutro Gravitatorio', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`d(m₁=90kg): ${probeX.toFixed(2)} m | d(m₂=40kg): ${(L - probeX).toFixed(2)} m`, hudX + 12, hudY + 40);
        ctx.fillText(`g₁ = ${g1_norm.toFixed(3)}·G | g₂ = ${g2_norm.toFixed(3)}·G`, hudX + 12, hudY + 58);
        ctx.fillStyle = isAtEquilibrium ? (isDark ? '#22c55e' : '#15803d') : (isDark ? '#fbbf24' : '#b45309');
        ctx.font = 'bold 10.5px monospace';
        ctx.fillText(`g(neta) = ${Math.abs(gNet_norm).toFixed(4)} · G ${isAtEquilibrium ? '(NULA)' : ''}`, hudX + 12, hudY + 84);
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon: d = 7,2 m de la masa mayor', hudX + 12, hudY + 112);
      } else {
        ctx.fillText(`Distancia a m₁ (90 kg): ${probeX.toFixed(2)} m`, hudX + 14, hudY + 44);
        ctx.fillText(`Distancia a m₂ (40 kg): ${(L - probeX).toFixed(2)} m`, hudX + 14, hudY + 64);
        ctx.fillText(`Campo g₁ (izq): ${g1_norm.toFixed(3)} · G`, hudX + 14, hudY + 84);
        ctx.fillText(`Campo g₂ (der): ${g2_norm.toFixed(3)} · G`, hudX + 14, hudY + 104);

        ctx.fillStyle = isAtEquilibrium ? (isDark ? '#22c55e' : '#15803d') : (isDark ? '#fbbf24' : '#b45309');
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`g(neta) = ${Math.abs(gNet_norm).toFixed(4)} · G ${isAtEquilibrium ? '(NULA)' : ''}`, hudX + 14, hudY + 128);

        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.font = '10px sans-serif';
        ctx.fillText('Respuesta oficial: d = 7,2 m de la masa mayor', hudX + 14, hudY + 150);
      }
      ctx.restore();
    }  }, [theme, isDark, probeX, g1_norm, g2_norm, gNet_norm, isAtEquilibrium, showHud, viewMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode((prev) => (prev === 'physical' ? 'curves' : 'physical'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'physical' ? 'Ver Curvas g(x)' : 'Ver Montaje 1:1'}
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

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleJumpToEquilibrium}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            <Target className="w-4 h-4" />
            Saltar a Punto Neutro (7,2 m)
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        {/* Position Slider */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400">Posición de la Sonda x:</span>
          <input
            type="range"
            min="1.0"
            max="11.0"
            step="0.05"
            value={probeX}
            onChange={(e) => setProbeX(parseFloat(e.target.value))}
            className="w-36 accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">{probeX.toFixed(2)} m</span>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          90/x² = 40/(12-x)² ⇒ x = 7,2 m
        </div>
      </div>
    </div>
  );
};
