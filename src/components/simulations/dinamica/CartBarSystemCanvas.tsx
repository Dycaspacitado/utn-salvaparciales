import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CartBarSystemSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers, ArrowLeftRight } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface CartBarSystemCanvasProps {
  config?: CartBarSystemSimulationConfig;
}

export const CartBarSystemCanvas: React.FC<CartBarSystemCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const cartMassKg = config?.cartMassKg ?? 0.4; // 400 g = 0.4 kg
  const barMassKg = config?.barMassKg ?? 0.05; // 50 g = 0.05 kg
  const defaultForce = config?.forceN ?? 1.0; // 1 N
  const g = 10; // m/s^2

  const [forceExt, setForceExt] = useState<number>(defaultForce);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica del sistema
  // M_total = m_cart + m_bar = 0.45 kg
  const totalMass = cartMassKg + barMassKg;
  // a = F / M_total = 1 / 0.45 = 20 / 9 ≈ 2.22 m/s^2
  const accel = totalMass > 0 ? forceExt / totalMass : 0;
  // F_union = m_cart * a = 0.4 * (20 / 9) = 8 / 9 ≈ 0.8889 N ≈ 0.89 N
  const fUnion = cartMassKg * accel;

  // Pesos y normales
  const pCart = cartMassKg * g; // 4 N
  const pBar = barMassKg * g; // 0.5 N

  // Cinemática
  const maxTime = 3.5;
  const currentDisp = 0.5 * accel * simTime * simTime;
  const currentVel = accel * simTime;

  // Animación loop
  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= maxTime) {
            setIsPlaying(false);
            return maxTime;
          }
          return next;
        });
      }

      if (active) animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, maxTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  // Renderizado en Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    // Fondo
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const isCompact = width < 620;

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1
      // =======================================================================
      const groundY = height * 0.55;
      const railStartX = isCompact ? 14 : 40;
      const railEndX = width - (isCompact ? 14 : 40);

      // Riel horizontal liso
      drawSurfaceWithHatching(
        ctx,
        railStartX,
        groundY,
        railEndX,
        isDark,
        isCompact ? 'Riel Sin Fricción' : 'Riel Horizontal Sin Fricción'
      );

      // Escala cinemática
      const scaleDisp = isCompact ? 20 : 45; // px / metro
      const baseCartX = isCompact
        ? 20 + Math.min(width - 210, currentDisp * scaleDisp)
        : 120 + Math.min(width - 380, currentDisp * scaleDisp);

      // Dimensiones del Carrito (400 g)
      const cartW = isCompact ? 76 : 110;
      const cartH = isCompact ? 40 : 50;
      const wheelR = isCompact ? 8 : 10;
      const cartY = groundY - cartH - wheelR * 2 + 2;

      // Dimensiones de la Barra (50 g)
      const barW = isCompact ? 44 : 60;
      const barH = isCompact ? 28 : 34;
      const barX = baseCartX + cartW + 6; // unión a 6px
      const barY = groundY - barH - wheelR * 2 + 8;

      // 1. Carrito (Chasis)
      ctx.fillStyle = isDark ? '#1e3a8a' : '#3b82f6';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#1d4ed8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(baseCartX, cartY, cartW, cartH, 6);
      ctx.fill();
      ctx.stroke();

      // Ruedas del Carrito
      const wheel1X = baseCartX + (isCompact ? 18 : 25);
      const wheel2X = baseCartX + cartW - (isCompact ? 18 : 25);
      const wheelY = groundY - wheelR;

      [wheel1X, wheel2X].forEach((wx) => {
        ctx.fillStyle = isDark ? '#334155' : '#64748b';
        ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(wx, wheelY, wheelR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(wx, wheelY, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Rótulo del Carrito
      ctx.fillStyle = '#ffffff';
      ctx.font = isCompact ? 'bold 10px ui-monospace, monospace' : 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Carrito', baseCartX + cartW / 2, cartY + cartH / 2 - 2);
      ctx.font = isCompact ? '8.5px ui-monospace, monospace' : '9.5px ui-monospace, monospace';
      ctx.fillText('mc = 400 g', baseCartX + cartW / 2, cartY + cartH / 2 + 12);

      // 2. Acople / Enlace mecánico entre carrito y barra
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(baseCartX + cartW, cartY + cartH / 2 - 5, 6, 10);

      // 3. Barra delantera (50 g)
      ctx.fillStyle = isDark ? '#b45309' : '#f59e0b';
      ctx.strokeStyle = isDark ? '#fde68a' : '#d97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, barH, 4);
      ctx.fill();
      ctx.stroke();

      // Rótulo de la Barra
      ctx.fillStyle = '#ffffff';
      ctx.font = isCompact ? 'bold 9px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Barra', barX + barW / 2, barY + barH / 2 - 2);
      ctx.font = '8.5px ui-monospace, monospace';
      ctx.fillText('mb = 50 g', barX + barW / 2, barY + barH / 2 + 10);

      // =======================================================================
      // FUERZA EXTERNA F APLICADA A LA BARRA (1 N)
      // =======================================================================
      const forceScale = isCompact ? 34 : 75; // px / N
      const fEndX = Math.min(width - 14, barX + barW + forceExt * forceScale);
      drawVectorArrow(
        ctx,
        barX + barW,
        barY + barH / 2,
        fEndX,
        barY + barH / 2,
        '#6366f1',
        `F = ${forceExt.toFixed(2)} N`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 12 : 16 }
      );

      // =======================================================================
      // REGLA DE ORO #5: CARRIL CINEMÁTICO SUPERIOR PARA a
      // =======================================================================
      const aLaneY = cartY - 35;
      const aCenterX = baseCartX + (cartW + barW) / 2;

      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(baseCartX, aLaneY);
      ctx.lineTo(Math.min(width - 14, barX + barW + 50), aLaneY);
      ctx.stroke();
      ctx.restore();

      drawVectorArrow(
        ctx,
        aCenterX - 30,
        aLaneY,
        aCenterX - 30 + Math.min(65, accel * (isCompact ? 22 : 35)),
        aLaneY,
        '#eab308',
        `a = ${accel.toFixed(2)} m/s²`,
        { labelPosition: 'above', labelOffset: 12, subLabel: isCompact ? undefined : 'Aceleración del sistema' }
      );
    } else {
      // =======================================================================
      // MODO 2: DCL DESACOPLADO CARRITO VS BARRA (ACCIÓN Y REACCIÓN)
      // =======================================================================
      const bannerH = isCompact ? 34 : 36;
      const bannerW = isCompact ? width - 20 : 250;
      const bannerY = height - (isCompact ? 42 : 50);
      const panelW = isCompact ? width - 20 : 240;
      const panelH = isCompact ? Math.floor((bannerY - 24) / 2) : 350;
      const dclCartX = isCompact ? width / 2 : width * 0.28;
      const dclBarX = isCompact ? width / 2 : width * 0.72;
      const dclCartY = isCompact ? 8 + panelH / 2 : height * 0.5;
      const dclBarY = isCompact ? 16 + panelH + panelH / 2 : height * 0.5;

      // -------------------------------------------------------------
      // Panel 1: DCL del Carrito (m_c = 400 g)
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclCartX - panelW / 2, dclCartY - panelH / 2, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL CARRITO (Aislado)', dclCartX, dclCartY - panelH / 2 + (isCompact ? 17 : 22));
      ctx.fillText('mc = 0,40 kg (400 g)', dclCartX, dclCartY - panelH / 2 + (isCompact ? 32 : 42));

      const originY1 = isCompact ? dclCartY - 4 : dclCartY;

      // Partícula Carrito
      ctx.fillStyle = '#3b82f6';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dclCartX, originY1, isCompact ? 10 : 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const scaleDclF = isCompact ? 42 : 75;

      // Fuerza que la barra ejerce sobre el carrito (hacia la derecha)
      drawVectorArrow(
        ctx,
        dclCartX,
        originY1,
        dclCartX + Math.min(isCompact ? 68 : 110, fUnion * scaleDclF),
        originY1,
        '#10b981',
        `F_unión = ${fUnion.toFixed(2)} N`,
        {
          labelPosition: isCompact ? 'above' : 'end',
          labelOffset: isCompact ? 10 : 16,
          subLabel: isCompact ? undefined : '(Barra → Carrito)',
        }
      );

      // Normal (sostiene carrito y barra), peso y componente vertical de la unión
      const ncLen = isCompact ? 42 : 65;
      const pcLen = isCompact ? 40 : 65;
      const vLen = isCompact ? 26 : 40;
      const sideOffset = isCompact ? 34 : 45;
      drawVectorArrow(ctx, dclCartX, originY1, dclCartX, originY1 - ncLen, '#10b981', `N_c = ${(pCart + pBar).toFixed(1)} N`, {
        labelPosition: isCompact ? 'left' : 'end',
        labelOffset: isCompact ? 10 : 14,
      });
      drawVectorArrow(ctx, dclCartX - sideOffset, originY1 + 8, dclCartX - sideOffset, originY1 + pcLen, '#ef4444', `P_c = ${pCart.toFixed(1)} N`, {
        labelPosition: isCompact ? 'left' : 'end',
        labelOffset: isCompact ? 8 : 14,
      });
      drawVectorArrow(ctx, dclCartX + sideOffset, originY1 + 8, dclCartX + sideOffset, originY1 + vLen, '#f59e0b', `V = ${pBar.toFixed(1)} N`, {
        labelPosition: isCompact ? 'right' : 'end',
        labelOffset: isCompact ? 8 : 14,
        subLabel: isCompact ? undefined : '(Barra → Carrito)',
      });

      // Ecuación dinámica
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.fillText('Σ Fx = F(unión) = mc · a', dclCartX, dclCartY + panelH / 2 - (isCompact ? 30 : 50));
      const eqCart = isCompact
        ? `F(u) = ${cartMassKg.toFixed(2)}·${accel.toFixed(2)} = ${fUnion.toFixed(2)} N`
        : `F(unión) = ${cartMassKg.toFixed(2)} kg · ${accel.toFixed(2)} m/s² = ${fUnion.toFixed(2)} N`;
      ctx.fillText(eqCart, dclCartX, dclCartY + panelH / 2 - (isCompact ? 14 : 32));
      ctx.restore();

      // -------------------------------------------------------------
      // Panel 2: DCL de la Barra (m_b = 50 g)
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclBarX - panelW / 2, dclBarY - panelH / 2, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL BARRA (Aislada)', dclBarX, dclBarY - panelH / 2 + (isCompact ? 17 : 22));
      ctx.fillText('mb = 0,05 kg (50 g)', dclBarX, dclBarY - panelH / 2 + (isCompact ? 32 : 42));

      const originY2 = isCompact ? dclBarY - 4 : dclBarY;

      // Partícula Barra
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dclBarX, originY2, isCompact ? 9 : 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Fuerza externa F tirando hacia adelante (+X)
      drawVectorArrow(
        ctx,
        dclBarX,
        originY2,
        dclBarX + Math.min(isCompact ? 68 : 115, forceExt * scaleDclF),
        originY2,
        '#6366f1',
        `F = ${forceExt.toFixed(2)} N`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // Reacción del carrito sobre la barra (hacia atrás -X)
      drawVectorArrow(
        ctx,
        dclBarX,
        originY2,
        dclBarX - Math.min(isCompact ? 68 : 105, fUnion * scaleDclF),
        originY2,
        '#10b981',
        `-F_unión = ${fUnion.toFixed(2)} N`,
        {
          labelPosition: isCompact ? 'above' : 'left',
          labelOffset: isCompact ? 10 : 18,
          subLabel: isCompact ? undefined : '(Carrito → Barra)',
        }
      );

      // Componente vertical de la unión (el carrito sostiene a la barra) y peso de la barra
      const vertBarLen = isCompact ? 32 : 45;
      drawVectorArrow(ctx, dclBarX, originY2, dclBarX, originY2 - vertBarLen, '#f59e0b', `V = ${pBar.toFixed(1)} N`, {
        labelPosition: isCompact ? 'right' : 'end',
        labelOffset: isCompact ? 8 : 14,
        subLabel: isCompact ? undefined : '(Carrito → Barra)',
      });
      drawVectorArrow(ctx, dclBarX, originY2, dclBarX, originY2 + vertBarLen, '#ef4444', `P_b = ${pBar.toFixed(1)} N`, {
        labelPosition: isCompact ? 'right' : 'end',
        labelOffset: isCompact ? 8 : 14,
      });

      // Ecuación dinámica
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.fillText('Σ Fx = F - F(unión) = mb · a', dclBarX, dclBarY + panelH / 2 - (isCompact ? 30 : 50));
      const eqBar = isCompact
        ? `${forceExt.toFixed(2)} - ${fUnion.toFixed(2)} = ${(forceExt - fUnion).toFixed(2)} N = ${barMassKg.toFixed(2)}·a`
        : `${forceExt.toFixed(2)} N - ${fUnion.toFixed(2)} N = ${(forceExt - fUnion).toFixed(2)} N = ${barMassKg.toFixed(2)}·a`;
      ctx.fillText(eqBar, dclBarX, dclBarY + panelH / 2 - (isCompact ? 14 : 32));
      ctx.restore();

      // Cartel central de 3ra Ley de Newton
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(width / 2 - bannerW / 2, bannerY, bannerW, bannerH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#10b981';
      ctx.font = isCompact ? 'bold 9px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('3ra Ley de Newton (Acción-Reacción)', width / 2, bannerY + 14);
      ctx.fillText(`|F(c→b)| = |F(b→c)| = ${fUnion.toFixed(2)} N (horizontal)`, width / 2, bannerY + 27);
      ctx.restore();
    }
  }, [viewMode, forceExt, cartMassKg, barMassKg, accel, fUnion, pCart, pBar, currentDisp, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector de Modo */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-slate-100 dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#23201d] p-1 rounded-xl border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode('real')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Montaje Físico 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            DCL Desacoplado Carrito vs Barra
          </button>
        </div>

        <button
          onClick={() => setShowHud(!showHud)}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
            showHud
              ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
              : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500'
          }`}
        >
          {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Canvas Container: ALTURA FIJA GARANTIZADA w-full h-[540px] sm:h-[600px] lg:h-[640px] */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Sistema Carrito + Barra</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                M_tot = 0,45 kg
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Aplicada:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{forceExt.toFixed(2)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza de Unión:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{fUnion.toFixed(2)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{accel.toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Velocidad v(t):</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">{currentVel.toFixed(2)} m/s</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa Carrito:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">400 g</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa Barra:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">50 g</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] text-slate-500 font-mono">
              La barra transmite {fUnion.toFixed(2).replace('.', ',')} N (horizontal) al carrito para acelerar sus 400 g.
            </div>
          </div>
        )}

      {/* Controles de Simulación y Slider de Fuerza */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => {
              setForceExt(1.0);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              forceExt === 1.0
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Oficial: F = 1,00 N (a = 2,22 m/s², F_u = 0,89 N)
          </button>

          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">F:</span>
            <input
              type="range"
              min="0.2"
              max="3.0"
              step="0.1"
              value={forceExt}
              onChange={(e) => {
                setForceExt(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-20 sm:w-24 accent-indigo-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {forceExt.toFixed(1)} N
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
