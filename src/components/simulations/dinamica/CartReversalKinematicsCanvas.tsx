import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CartReversalKinematicsSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff, Layers, Sliders, FastForward, Flag } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface CartReversalKinematicsCanvasProps {
  config?: CartReversalKinematicsSimulationConfig;
}

export const CartReversalKinematicsCanvas: React.FC<CartReversalKinematicsCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const cartMass = config?.cartMassKg ?? 0.6; // 0.6 kg (600 g)
  const hangMass = config?.hangMassKg ?? 0.4; // 0.4 kg (400 g)
  const v0 = config?.v0Ms ?? -8; // -8 m/s (hacia la izquierda)
  const g = 10; // 10 m/s^2

  // Aceleración constante del sistema hacia la derecha
  // a = hangMass * g / (cartMass + hangMass) = 0.4 * 10 / 1.0 = 4.0 m/s^2
  const a = (hangMass * g) / (cartMass + hangMass);
  const tension = cartMass * a; // 2.4 N

  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Instante de inversión de marcha: v(t_inv) = 0 => v0 + a * t = 0 => t = -v0 / a = 8 / 4 = 2 s
  const tInv = -v0 / a;
  const xInv = v0 * tInv + 0.5 * a * tInv * tInv; // -8 m

  // Cinemática en el instante actual t:
  // v(t) = v0 + a * t
  const currentV = v0 + a * simTime;
  // x(t) = v0 * t + 0.5 * a * t^2
  const currentX = v0 * simTime + 0.5 * a * simTime * simTime;

  // Distancia recorrida L(t):
  // Si t <= tInv: L(t) = |x(t)|
  // Si t > tInv: L(t) = |xInv| + (x(t) - xInv) = 8 + (x(t) - (-8)) = 8 + x(t) + 8 = 16 + x(t)
  const currentL = simTime <= tInv ? Math.abs(currentX) : Math.abs(xInv) + (currentX - xInv);
  // Desplazamiento neto d(t) = |currentX|
  const currentD = Math.abs(currentX);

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
          if (next >= 6.0) {
            setIsPlaying(false);
            return 6.0;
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
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleJumpToT2 = () => {
    setIsPlaying(false);
    setSimTime(2.0);
  };

  const handleJumpToT5 = () => {
    setIsPlaying(false);
    setSimTime(5.0);
  };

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

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MONTAJE FÍSICO 1:1: MESA LISA, CARRITO, POLEA Y MASA COLGANTE
      // =======================================================================
      const tableY = height * 0.58;
      const tableLeftX = 40;
      const tableRightX = width - 110;

      // 1. Mesa y soporte de polea
      drawSurfaceWithHatching(ctx, tableLeftX, tableY, tableRightX, isDark, 'Mesa Horizontal Sin Fricción (μ = 0)');

      // Borde vertical derecho de la mesa donde cae la masa
      ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tableRightX, tableY);
      ctx.lineTo(tableRightX, height - 30);
      ctx.stroke();

      // Polea en el extremo derecho
      const pulleyRadius = 18;
      const pulleyCenterX = tableRightX + 14;
      const pulleyCenterY = tableY - 14;

      // Soporte en ángulo para la polea
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tableRightX, tableY);
      ctx.lineTo(pulleyCenterX, pulleyCenterY);
      ctx.stroke();

      // Disco de polea
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3, 0, Math.PI * 2);
      ctx.fill();

      // 2. Escala métrica sobre la mesa
      // Rango en x: de -10 m a +12 m
      // Origen x=0 situado convenientemente en el centro-derecha de la mesa
      const originPxX = width * 0.45;
      const metersToPx = (tableRightX - tableLeftX - 120) / 22; // Escala ~ 18-20 px por metro

      // Eje métrico horizontal
      const rulerY = tableY + 20;
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tableLeftX + 10, rulerY);
      ctx.lineTo(tableRightX - 10, rulerY);
      ctx.stroke();

      // Marcas métricas cada 2 metros
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let m = -10; m <= 12; m += 2) {
        const markX = originPxX + m * metersToPx;
        if (markX > tableLeftX && markX < tableRightX - 10) {
          ctx.beginPath();
          ctx.moveTo(markX, rulerY - 4);
          ctx.lineTo(markX, rulerY + 4);
          ctx.stroke();

          ctx.fillStyle = m === 0 ? (isDark ? '#38bdf8' : '#0284c7') : (isDark ? '#64748b' : '#94a3b8');
          ctx.fillText(`${m}m`, markX, rulerY + 14);
        }
      }

      // 3. Posición física del carrito
      const cartPxX = originPxX + currentX * metersToPx;
      const cartW = 60;
      const cartH = 34;
      const cartY = tableY - cartH - 10;

      // Ruedas del carrito
      const wheelR = 6;
      ctx.fillStyle = isDark ? '#334155' : '#64748b';
      ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
      ctx.lineWidth = 1.5;
      // Rueda delantera y trasera
      ctx.beginPath();
      ctx.arc(cartPxX - 18, tableY - wheelR, wheelR, 0, Math.PI * 2);
      ctx.arc(cartPxX + 18, tableY - wheelR, wheelR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Chasis del carrito M
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.25)' : '#dbeafe';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cartPxX - cartW / 2, cartY, cartW, cartH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`M=600g`, cartPxX, cartY + cartH / 2 + 3);

      // Enganche de cuerda en la trompa del carrito
      const hookX = cartPxX + cartW / 2;
      const hookY = cartY + cartH / 2;

      // 4. Cuerda horizontal y vertical
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hookX, hookY);
      ctx.lineTo(pulleyCenterX, pulleyCenterY - pulleyRadius);
      ctx.stroke();

      // Rama vertical que cuelga la masa m
      // Desplazamiento vertical de m es congruente con el carrito:
      // Cuando el carro se mueve a la izquierda (x < 0), la masa sube
      // Cuando el carro se mueve a la derecha (x > 0), la masa baja
      const hangRopeX = pulleyCenterX + pulleyRadius;
      const baseHangY = tableY + 50;
      // Desplazamiento proporcional: hangDisp = currentX * metersToPx
      const hangY = baseHangY + currentX * (metersToPx * 0.7);

      ctx.beginPath();
      ctx.moveTo(hangRopeX, pulleyCenterY);
      ctx.lineTo(hangRopeX, hangY);
      ctx.stroke();

      // Masa colgante m
      const hangW = 34;
      const hangH = 30;
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(hangRopeX - hangW / 2, hangY, hangW, hangH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fde047' : '#b45309';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m=400g`, hangRopeX, hangY + hangH / 2 + 3);

      // 5. Carriles Cinemáticos Exteriores (Regla de Oro #5)
      // Carril superior para velocidad \vec{v}
      const vRailY = cartY - 24;
      if (Math.abs(currentV) > 0.1) {
        const vLen = Math.sign(currentV) * Math.min(65, Math.abs(currentV) * 4.5);
        drawVectorArrow(
          ctx,
          cartPxX,
          vRailY,
          cartPxX + vLen,
          vRailY,
          currentV < 0 ? '#ef4444' : '#10b981',
          `v = ${currentV.toFixed(1)} m/s`,
          { labelPosition: 'above', labelOffset: 12 }
        );
      } else {
        // En inversión v = 0
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.fillText('v = 0 (Punto de Inversión)', cartPxX, vRailY - 4);
      }

      // Carril de aceleración \vec{a} constante hacia la derecha (+X)
      const aRailY = cartY - 48;
      drawVectorArrow(
        ctx,
        cartPxX - 25,
        aRailY,
        cartPxX + 25,
        aRailY,
        '#3b82f6',
        `a = ${a.toFixed(1)} m/s²`,
        { labelPosition: 'above', labelOffset: 12, dashed: true }
      );

      // Indicadores destacados de puntos clave:
      // x = 0 (inicio)
      ctx.save();
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.moveTo(originPxX, tableY - 60);
      ctx.lineTo(originPxX, tableY);
      ctx.stroke();

      // x = -8 m (inversión a t = 2 s)
      const invPxX = originPxX + xInv * metersToPx;
      ctx.strokeStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(invPxX, tableY - 60);
      ctx.lineTo(invPxX, tableY);
      ctx.stroke();

      // x = +10 m (posición a t = 5 s)
      const target5PxX = originPxX + 10 * metersToPx;
      ctx.strokeStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(target5PxX, tableY - 60);
      ctx.lineTo(target5PxX, tableY);
      ctx.stroke();
      ctx.restore();

      // Rótulos de puntos clave
      ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillText('x₀ = 0 (t=0s)', originPxX, tableY - 66);
      ctx.fillStyle = '#ef4444';
      ctx.fillText('x = -8m (t=2s, v=0)', invPxX, tableY - 66);
      ctx.fillStyle = '#10b981';
      ctx.fillText('x = +10m (t=5s)', target5PxX, tableY - 66);

    } else {
      // =======================================================================
      // MODO 2: DCL DE CUERPOS AISLADOS (CERO SUPERPOSICIÓN)
      // =======================================================================
      const colWidth = width / 3;
      const centerY = height * 0.45;

      // 1. DCL CARRITO M = 600 g (Columna 1)
      const c1X = colWidth * 0.7;
      const bW = 64;
      const bH = 44;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.25)' : '#dbeafe';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(c1X - bW / 2, centerY - bH / 2, bW, bH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CARRO M (0.6 kg)', c1X, centerY + 4);

      // Normal hacia arriba
      const normalN = cartMass * g;
      drawVectorArrow(ctx, c1X, centerY - bH / 2, c1X, centerY - bH / 2 - 50, '#10b981', `N = ${normalN.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });
      // Peso hacia abajo
      drawVectorArrow(ctx, c1X, centerY + bH / 2, c1X, centerY + bH / 2 + 50, '#ef4444', `P_M = ${normalN.toFixed(1)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });
      // Tensión hacia la derecha
      drawVectorArrow(ctx, c1X + bW / 2, centerY, c1X + bW / 2 + 55, centerY, '#38bdf8', `T = ${tension.toFixed(1)} N`, {
        labelPosition: 'right',
        labelOffset: 16,
      });

      // Carril cinemático de aceleración (arriba a la derecha)
      drawVectorArrow(
        ctx,
        c1X - 25,
        centerY - bH / 2 - 75,
        c1X + 35,
        centerY - bH / 2 - 75,
        '#3b82f6',
        `a = ${a.toFixed(1)} m/s²`,
        { labelPosition: 'above', labelOffset: 14, dashed: true }
      );
      ctx.restore();

      // 2. DCL MASA COLGANTE m = 400 g (Columna 2)
      const c2X = colWidth * 1.8;
      const hW = 54;
      const hH = 44;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(c2X - hW / 2, centerY - hH / 2, hW, hH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fde047' : '#b45309';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MASA m (0.4 kg)', c2X, centerY + 4);

      // Tensión hacia arriba T = 2.4 N
      drawVectorArrow(ctx, c2X, centerY - hH / 2, c2X, centerY - hH / 2 - 40, '#38bdf8', `T = ${tension.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });
      // Peso hacia abajo P_m = 4 N
      const pHang = hangMass * g;
      drawVectorArrow(ctx, c2X, centerY + hH / 2, c2X, centerY + hH / 2 + 65, '#ef4444', `P_m = ${pHang.toFixed(1)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });

      // Carril cinemático de aceleración (a la derecha exterior)
      drawVectorArrow(
        ctx,
        c2X + hW / 2 + 25,
        centerY - 15,
        c2X + hW / 2 + 25,
        centerY + 35,
        '#3b82f6',
        `a = ${a.toFixed(1)} m/s²`,
        { labelPosition: 'right', labelOffset: 14, dashed: true }
      );
      ctx.restore();

      // 3. DCL POLEA DE DESVÍO (Columna 3)
      const c3X = colWidth * 2.7;
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(c3X, centerY, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('POLEA', c3X, centerY + 4);

      // Tensión horizontal hacia la izquierda
      drawVectorArrow(ctx, c3X - 24, centerY - 14, c3X - 24 - 45, centerY - 14, '#38bdf8', `T = ${tension.toFixed(1)} N`, {
        labelPosition: 'left',
        labelOffset: 16,
      });
      // Tensión vertical hacia abajo
      drawVectorArrow(ctx, c3X + 14, centerY + 24, c3X + 14, centerY + 24 + 45, '#38bdf8', `T = ${tension.toFixed(1)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });
      // Reacción diagonal del eje
      const rVal = Math.hypot(tension, tension);
      drawVectorArrow(ctx, c3X, centerY, c3X + 38, centerY - 38, '#f59e0b', `R = ${rVal.toFixed(1)} N (45°)`, {
        labelPosition: 'right',
        labelOffset: 16,
      });
      ctx.restore();
    }
  }, [viewMode, simTime, currentX, currentV, currentL, currentD, a, tension, cartMass, hangMass, g, tInv, xInv, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Contenedor Canvas */}
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <div className="flex rounded-xl bg-white/90 dark:bg-[#181614]/90 p-0.5 border border-slate-200 dark:border-[#373432] shadow-sm backdrop-blur-xs">
            <button
              onClick={() => setViewMode('real')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'real'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Montaje 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'dcl'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              DCL Cuerpos Aislados
            </button>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className="p-1.5 rounded-xl bg-white/90 dark:bg-[#181614]/90 border border-slate-200 dark:border-[#373432] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27] transition-all shadow-sm backdrop-blur-xs cursor-pointer"
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Cinemática y Dinámica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Cinemática y Dinámica</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                t = {simTime.toFixed(2)} s
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Velocidad v(t):</span>
                <span
                  className={`font-bold ${
                    currentV < 0 ? 'text-rose-500' : currentV > 0 ? 'text-emerald-500' : 'text-amber-500'
                  }`}
                >
                  {currentV.toFixed(2)} m/s
                </span>
                <span className="text-[9px] text-slate-600 dark:text-slate-400 block">
                  {currentV < 0 ? '← Izquierda' : currentV > 0 ? '→ Derecha' : 'Detenido (v=0)'}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Posición x(t):</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">
                  {currentX >= 0 ? `+${currentX.toFixed(2)}` : currentX.toFixed(2)} m
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Longitud Recorrida L:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{currentL.toFixed(2)} m</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Desplazamiento d:</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">{currentD.toFixed(2)} m</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[10px] font-mono flex justify-between text-slate-500">
              <span>Aceleración constante:</span>
              <span className="font-bold text-blue-600 dark:text-blue-400">a = 4.00 m/s² (→)</span>
            </div>
          </div>
        )}

      {/* Controles de Reproducción y Puntos Clave */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Pastillas de Salto Instantáneo a Puntos Clave */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-xs"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pausa' : 'Simular'}
            </button>

            <button
              onClick={handleReset}
              className="p-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
              title="Reiniciar a t = 0 s"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={handleJumpToT2}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-xs ${
                Math.abs(simTime - 2.0) < 0.05
                  ? 'bg-amber-600 text-white'
                  : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
              }`}
            >
              <Flag className="w-3.5 h-3.5 text-amber-500" />
              Saltar a Inversión (t = 2 s)
            </button>

            <button
              onClick={handleJumpToT5}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-xs ${
                Math.abs(simTime - 5.0) < 0.05
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
              }`}
            >
              <FastForward className="w-3.5 h-3.5 text-emerald-500" />
              Saltar a t = 5 s (Preguntas Guía)
            </button>
          </div>

          {/* Slider de tiempo continuo 0 - 6 s */}
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Tiempo t:</span>
            <input
              type="range"
              min="0"
              max="6"
              step="0.05"
              value={simTime}
              onChange={(e) => {
                setIsPlaying(false);
                setSimTime(parseFloat(e.target.value));
              }}
              className="w-28 sm:w-36 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {simTime.toFixed(2)}s
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
