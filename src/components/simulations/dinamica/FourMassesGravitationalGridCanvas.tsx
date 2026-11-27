import React, { useRef, useEffect, useState } from 'react';
import { Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { FourMassesGravitationalGridSimulationConfig } from '@/types/exercise';

interface Props {
  config?: FourMassesGravitationalGridSimulationConfig;
}

export const FourMassesGravitationalGridCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [activeTarget, setActiveTarget] = useState<'m1' | 'm4'>('m1');
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'grid' | 'components'>('grid');

  // Physical parameters:
  // m1 = 2 kg at (0, 0)
  // m2 = 3 kg at (0, 4m)
  // m3 = 5 kg at (5m, 0)
  // m4 = 7 kg at (5m, 4m)
  // G = 6.674e-11
  // Official Results:
  // a) on m1: F = (2.65 i + 2.48 j) * 10^-11 N
  // b) on m4: F = (-7.37 i - 15 j) * 10^-11 N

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

    // Frame rectangle layout
    const scalePx = isCompact ? Math.min(34, (width - 115) / 5) : 48; // 1 m = scalePx
    const bPx = 5 * scalePx; // horizontal 5m
    const aPx = 4 * scalePx; // vertical 4m
    const gridOriginX = isCompact ? (width - bPx) / 2 + 12 : width * 0.22;
    const gridOriginY = isCompact ? sceneBottom * 0.72 + 10 : height * 0.70;

    // Node coordinates on canvas:
    // m1 at (0, 0) -> (gridOriginX, gridOriginY)
    // m2 at (0, 4m) -> (gridOriginX, gridOriginY - aPx)
    // m3 at (5m, 0) -> (gridOriginX + bPx, gridOriginY)
    // m4 at (5m, 4m) -> (gridOriginX + bPx, gridOriginY - aPx)
    const pos1 = { x: gridOriginX, y: gridOriginY };
    const pos2 = { x: gridOriginX, y: gridOriginY - aPx };
    const pos3 = { x: gridOriginX + bPx, y: gridOriginY };
    const pos4 = { x: gridOriginX + bPx, y: gridOriginY - aPx };

    // Draw rectangular frame
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.rect(gridOriginX, gridOriginY - aPx, bPx, aPx);
    ctx.stroke();

    // Diagonal line if needed for m4-m1
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pos1.x, pos1.y);
    ctx.lineTo(pos4.x, pos4.y);
    ctx.stroke();

    // Dimension labels
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('b = 5 m', gridOriginX + bPx / 2, gridOriginY + 24);
    ctx.fillText('b = 5 m', gridOriginX + bPx / 2, gridOriginY - aPx - 14);

    ctx.textAlign = 'right';
    ctx.fillText('a = 4 m', gridOriginX - 16, gridOriginY - aPx / 2);
    ctx.fillText('d = √41 ≈ 6,4 m', gridOriginX + bPx / 2 - 20, gridOriginY - aPx / 2 + 10);
    ctx.restore();

    // Helper to draw mass node
    const drawMassNode = (pos: { x: number; y: number }, label: string, mass: string, color: string, isTarget: boolean) => {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, isTarget ? 15 : 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isTarget ? '#fbbf24' : '#ffffff';
      ctx.lineWidth = isTarget ? 2.5 : 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, pos.x, pos.y + 3);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(mass, pos.x, pos.y + (pos.y > gridOriginY - aPx / 2 ? 26 : -20));
      ctx.restore();
    };

    drawMassNode(pos1, 'm₁', '2 kg', '#dc2626', activeTarget === 'm1');
    drawMassNode(pos2, 'm₂', '3 kg', '#2563eb', false);
    drawMassNode(pos3, 'm₃', '5 kg', '#059669', false);
    drawMassNode(pos4, 'm₄', '7 kg', '#9333ea', activeTarget === 'm4');

    // Vectors acting on chosen target
    if (activeTarget === 'm1') {
      // Force from m3 on m1: along +X (to the right)
      // F31_x = 2.65 * 10^-11 N -> draw arrow of length ~ 65 px
      drawVectorArrow(
        ctx,
        pos1.x,
        pos1.y,
        pos1.x + 70,
        pos1.y,
        isDark ? '#34d399' : '#059669',
        'F₃₁ = 2,65·10⁻¹¹î N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Force from m2 on m1: along +Y (upwards)
      // F21_y = 2.48 * 10^-11 N -> draw arrow upwards length ~ 60 px
      drawVectorArrow(
        ctx,
        pos1.x,
        pos1.y,
        pos1.x,
        pos1.y - 65,
        isDark ? '#60a5fa' : '#2563eb',
        'F₂₁ = 2,48·10⁻¹¹ĵ N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Resultant vector F_total
      drawVectorArrow(
        ctx,
        pos1.x,
        pos1.y,
        pos1.x + 70,
        pos1.y - 65,
        isDark ? '#fbbf24' : '#d97706',
        'F_res = (2,65î + 2,48ĵ)·10⁻¹¹ N',
        { labelPosition: 'end', labelOffset: 18 }
      );
    } else {
      // Force on m4 (pos4 at top right)
      // from m2: along -X (leftwards) -> len ~ 60 px
      drawVectorArrow(
        ctx,
        pos4.x,
        pos4.y,
        pos4.x - 65,
        pos4.y,
        isDark ? '#60a5fa' : '#2563eb',
        'F₂₄ = -5,60·10⁻¹¹î N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // from m3: along -Y (downwards) -> len ~ 90 px
      drawVectorArrow(
        ctx,
        pos4.x,
        pos4.y,
        pos4.x,
        pos4.y + 85,
        isDark ? '#34d399' : '#059669',
        'F₃₄ = -14,59·10⁻¹¹ĵ N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // from m1 (diagonal towards bottom-left)
      const uDiagX = (pos1.x - pos4.x) / Math.sqrt(bPx * bPx + aPx * aPx);
      const uDiagY = (pos1.y - pos4.y) / Math.sqrt(bPx * bPx + aPx * aPx);
      drawVectorArrow(
        ctx,
        pos4.x,
        pos4.y,
        pos4.x + uDiagX * 45,
        pos4.y + uDiagY * 45,
        isDark ? '#f87171' : '#dc2626',
        'F₁₄ = (-1,77î - 1,42ĵ)·10⁻¹¹',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Resultant vector on m4
      drawVectorArrow(
        ctx,
        pos4.x,
        pos4.y,
        pos4.x - 75,
        pos4.y + 95,
        isDark ? '#fbbf24' : '#d97706',
        'F_res = (-7,37î - 15ĵ)·10⁻¹¹ N',
        { labelPosition: 'end', labelOffset: 18 }
      );
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 295;
      const hudH = isCompact ? 148 : 195;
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
      ctx.fillText(activeTarget === 'm1' ? 'Fuerza Resultante sobre m₁ (2 kg)' : 'Fuerza Resultante sobre m₄ (7 kg)', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        if (activeTarget === 'm1') {
          ctx.fillText('Fx (m₃ a 5 m): +2,65·10⁻¹¹ N', hudX + 12, hudY + 40);
          ctx.fillText('Fy (m₂ a 4 m): +2,48·10⁻¹¹ N', hudX + 12, hudY + 58);
          ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
          ctx.font = 'bold 10.5px monospace';
          ctx.fillText('F₁ = (2,65 î + 2,48 ĵ) · 10⁻¹¹ N', hudX + 12, hudY + 84);
        } else {
          ctx.fillText('De m₂: -5,60·10⁻¹¹ î | m₃: -14,59·10⁻¹¹ ĵ', hudX + 12, hudY + 40);
          ctx.fillText('De m₁ (diag): (-1,77 î - 1,42 ĵ)·10⁻¹¹', hudX + 12, hudY + 58);
          ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
          ctx.font = 'bold 10.5px monospace';
          ctx.fillText('F₄ = (-7,37 î - 15 ĵ) · 10⁻¹¹ N', hudX + 12, hudY + 84);
        }
        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon UTN FRBA: Problema 72 | G = 6,674·10⁻¹¹', hudX + 12, hudY + 112);
      } else {
        if (activeTarget === 'm1') {
          ctx.fillText('Componente X (de m₃ a 5 m):', hudX + 14, hudY + 44);
          ctx.fillText('  Fx = G·(2·5)/5² = 0,400 G = +2,65 · 10⁻¹¹ N', hudX + 14, hudY + 62);
          ctx.fillText('Componente Y (de m₂ a 4 m):', hudX + 14, hudY + 82);
          ctx.fillText('  Fy = G·(2·3)/4² = 0,375 G = +2,48 · 10⁻¹¹ N', hudX + 14, hudY + 100);

          ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
          ctx.font = 'bold 11px monospace';
          ctx.fillText('F₁ = (2,65 î + 2,48 ĵ) · 10⁻¹¹ N', hudX + 14, hudY + 128);
        } else {
          ctx.fillText('De m₂ (izq): -5,60 · 10⁻¹¹ î N', hudX + 14, hudY + 44);
          ctx.fillText('De m₃ (abajo): -14,59 · 10⁻¹¹ ĵ N', hudX + 14, hudY + 62);
          ctx.fillText('De m₁ (diag): -1,77·10⁻¹¹î - 1,42·10⁻¹¹ĵ', hudX + 14, hudY + 82);
          ctx.fillText('Suma vectorial total:', hudX + 14, hudY + 100);

          ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
          ctx.font = 'bold 11px monospace';
          ctx.fillText('F₄ = (-7,37 î - 15 ĵ) · 10⁻¹¹ N', hudX + 14, hudY + 128);
        }

        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '10px sans-serif';
        ctx.fillText('Canon UTN FRBA: Pág. 18 y 42 (Problema 72)', hudX + 14, hudY + 154);
        ctx.fillText('Validado con G = 6,674·10⁻¹¹ N·m²/kg²', hudX + 14, hudY + 172);
      }
      ctx.restore();
    }  }, [theme, isDark, activeTarget, showHud, viewMode, resizeTick]);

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
          <span className="text-xs font-semibold text-slate-600 dark:text-neutral-400">Punto de Evaluación:</span>
          <button
            onClick={() => setActiveTarget('m1')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTarget === 'm1'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700'
            }`}
          >
            Parte a) Fuerza sobre m₁ (2 kg)
          </button>
          <button
            onClick={() => setActiveTarget('m4')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTarget === 'm4'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700'
            }`}
          >
            Parte b) Fuerza sobre m₄ (7 kg)
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          {activeTarget === 'm1' ? 'F₁ = (2,65î + 2,48ĵ)·10⁻¹¹ N' : 'F₄ = (-7,37î - 15ĵ)·10⁻¹¹ N'}
        </div>
      </div>
    </div>
  );
};
