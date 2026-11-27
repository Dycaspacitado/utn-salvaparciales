import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { VectorForce2DSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, Eye, EyeOff, Layers, Compass } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface VectorForce2DCanvasProps {
  config?: VectorForce2DSimulationConfig;
}

export const VectorForce2DCanvas: React.FC<VectorForce2DCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const massKg = config?.massKg ?? 0.5; // 0.5 kg
  const fx = config?.fx ?? 3; // 3 N
  const fy = config?.fy ?? -2; // -2 N
  const totalDuration = config?.durationS ?? 10; // 10 s

  // Aceleración constante
  const ax = fx / massKg; // 6 m/s^2
  const ay = fy / massKg; // -4 m/s^2
  const aMag = Math.hypot(ax, ay); // sqrt(52) ≈ 7.21 m/s^2
  const fMag = Math.hypot(fx, fy); // sqrt(13) ≈ 3.61 N

  // Estado interactivo
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [showComponents, setShowComponents] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'plane' | 'dcl'>('plane');

  // Cinemática en el tiempo actual
  const currentVx = ax * currentTime;
  const currentVy = ay * currentTime;
  const vMag = Math.hypot(currentVx, currentVy);

  const currentRx = 0.5 * ax * currentTime * currentTime;
  const currentRy = 0.5 * ay * currentTime * currentTime;
  const rMag = Math.hypot(currentRx, currentRy);

  // Valores finales a t = 10s
  const finalRx = 0.5 * ax * totalDuration * totalDuration; // 300 m
  const finalRy = 0.5 * ay * totalDuration * totalDuration; // -200 m
  const finalVx = ax * totalDuration; // 60 m/s
  const finalVy = ay * totalDuration; // -40 m/s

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
        setCurrentTime((prev) => {
          const next = prev + dt * 1.5; // velocidad de reproducción agradable
          if (next >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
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
  }, [isPlaying, totalDuration]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleJumpToEnd = () => {
    setIsPlaying(false);
    setCurrentTime(totalDuration);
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

    if (viewMode === 'plane') {
      // =======================================================================
      // MODO 1: PLANO CARTESIANO (X, Y) SUPERIOR VISTO DESDE ARRIBA
      // =======================================================================
      // Origen del plano cartesiano: colocado cerca de la esquina superior izquierda
      // para dar espacio a r(10s) = (300, -200)m hacia la derecha y hacia abajo
      const originX = 90;
      const originY = 110;

      // Escala de metros a píxeles
      const scaleX = (width - 180) / Math.max(300, finalRx);
      const scaleY = (height - 180) / Math.max(200, Math.abs(finalRy));
      const scale = Math.min(scaleX, scaleY);

      // Ejes cartesianos X e Y
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;

      // Eje X (+ horizontal hacia la derecha)
      ctx.beginPath();
      ctx.moveTo(originX - 30, originY);
      ctx.lineTo(originX + finalRx * scale + 60, originY);
      ctx.stroke();

      // Flecha del eje X
      const axisEndX = originX + finalRx * scale + 60;
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(axisEndX, originY);
      ctx.lineTo(axisEndX - 8, originY - 4);
      ctx.lineTo(axisEndX - 8, originY + 4);
      ctx.closePath();
      ctx.fill();

      // Eje Y (+ vertical hacia ARRIBA, pero en pantalla Y crece hacia abajo:
      // Y matemático positivo hacia arriba, negativo hacia abajo)
      ctx.beginPath();
      ctx.moveTo(originX, originY - 50);
      ctx.lineTo(originX, originY + Math.abs(finalRy) * scale + 50);
      ctx.stroke();

      // Flecha del eje Y (+Y hacia arriba)
      ctx.beginPath();
      ctx.moveTo(originX, originY - 50);
      ctx.lineTo(originX - 4, originY - 42);
      ctx.lineTo(originX + 4, originY - 42);
      ctx.closePath();
      ctx.fill();

      // Rótulos de ejes
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.fillText('+X (m)', axisEndX + 6, originY + 4);
      ctx.fillText('+Y (m)', originX - 6, originY - 56);
      ctx.fillText('0', originX - 16, originY - 8);

      // Marcas métricas en los ejes
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';

      // Marcas en X cada 100m
      [100, 200, 300].forEach((mVal) => {
        const mx = originX + mVal * scale;
        ctx.beginPath();
        ctx.moveTo(mx, originY - 4);
        ctx.lineTo(mx, originY + 4);
        ctx.stroke();
        ctx.fillText(`${mVal}m`, mx - 12, originY - 10);
      });

      // Marcas en Y cada -100m
      [-100, -200].forEach((mVal) => {
        const my = originY - mVal * scale; // pantalla Y abajo
        ctx.beginPath();
        ctx.moveTo(originX - 4, my);
        ctx.lineTo(originX + 4, my);
        ctx.stroke();
        ctx.fillText(`${mVal}m`, originX - 38, my + 3);
      });

      // Línea de la trayectoria recta teórica r(t)
      const targetPxX = originX + finalRx * scale;
      const targetPxY = originY - finalRy * scale; // recordatorio: finalRy es -200, resta lo pone abajo

      ctx.save();
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(targetPxX, targetPxY);
      ctx.stroke();
      ctx.restore();

      // Puntos de muestreo temporal en la trayectoria (t = 2, 4, 6, 8, 10 s)
      [2, 4, 6, 8, 10].forEach((tVal) => {
        const tRx = 0.5 * ax * tVal * tVal;
        const tRy = 0.5 * ay * tVal * tVal;
        const px = originX + tRx * scale;
        const py = originY - tRy * scale;

        ctx.fillStyle = isDark ? '#818cf8' : '#4f46e5';
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.fillText(`t=${tVal}s`, px + 6, py - 6);
      });

      // Posición actual del móvil puck
      const currentPxX = originX + currentRx * scale;
      const currentPxY = originY - currentRy * scale;

      // Líneas auxiliares cartesianas proyectadas a los ejes
      if (showComponents && currentTime > 0.2) {
        ctx.save();
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;

        // Proyección a X
        ctx.beginPath();
        ctx.moveTo(currentPxX, currentPxY);
        ctx.lineTo(currentPxX, originY);
        ctx.stroke();

        // Proyección a Y
        ctx.beginPath();
        ctx.moveTo(currentPxX, currentPxY);
        ctx.lineTo(originX, currentPxY);
        ctx.stroke();
        ctx.restore();
      }

      // Dibujar disco / puck de masa m = 0.5 kg
      ctx.fillStyle = isDark ? '#3b82f6' : '#2563eb';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(currentPxX, currentPxY, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('0.5kg', currentPxX, currentPxY);

      // =======================================================================
      // VECTOR FUERZA APLICADA F = (3i - 2j) N (anclada periféricamente)
      // =======================================================================
      const forceVisualScale = 22; // px por Newton
      const fEndX = currentPxX + fx * forceVisualScale;
      const fEndY = currentPxY - fy * forceVisualScale; // fy es -2 => -(-2) = +2 abajo

      drawVectorArrow(
        ctx,
        currentPxX,
        currentPxY,
        fEndX,
        fEndY,
        '#ef4444',
        `F = 3ǐ - 2ǰ N  (${fMag.toFixed(2)} N)`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Descomposición cartesiana de la fuerza
      if (showComponents) {
        // Componente Fx
        drawVectorArrow(
          ctx,
          currentPxX,
          currentPxY,
          currentPxX + fx * forceVisualScale,
          currentPxY,
          '#f87171',
          'Fx = 3 N',
          { labelPosition: 'above', labelOffset: 14, dashed: true }
        );
        // Componente Fy
        drawVectorArrow(
          ctx,
          currentPxX + fx * forceVisualScale,
          currentPxY,
          fEndX,
          fEndY,
          '#f87171',
          'Fy = -2 N',
          { labelPosition: 'right', labelOffset: 14, dashed: true }
        );
      }

      // =======================================================================
      // REGLA DE ORO #5: CARRILES CINEMÁTICOS DEDICADOS PARA a y v
      // =======================================================================
      // Carril de Velocidad v(t): desfasado lateralmente para evitar superposición
      if (currentTime > 0.1) {
        const velVisualScale = 1.0;
        const vEndX = currentPxX + currentVx * velVisualScale;
        const vEndY = currentPxY - currentVy * velVisualScale;

        // Desfase ortogonal para carril de velocidad (+30 px)
        const angle = Math.atan2(ay, ax);
        const normAngle = angle + Math.PI / 2;
        const offsetDist = 36;
        const vOriginX = currentPxX + offsetDist * Math.cos(normAngle);
        const vOriginY = currentPxY - offsetDist * Math.sin(normAngle);
        const vTargetX = vOriginX + (vEndX - currentPxX);
        const vTargetY = vOriginY + (vEndY - currentPxY);

        drawVectorArrow(
          ctx,
          vOriginX,
          vOriginY,
          vTargetX,
          vTargetY,
          '#10b981',
          `v(t) = ${vMag.toFixed(1)} m/s`,
          {
            labelPosition: 'end',
            labelOffset: 16,
            subLabel: `(${currentVx.toFixed(0)}ǐ - ${Math.abs(currentVy).toFixed(0)}ǰ) m/s`,
          }
        );
      }

      // Panel de Aceleración en esquina dedicada (Aislada, no superpuesta)
      const accelCardX = width - 150;
      const accelCardY = 75;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(accelCardX - 60, accelCardY - 45, 120, 90, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ACELERACIÓN CONSTANTE', accelCardX, accelCardY - 30);
      ctx.fillText('a = F / m = (6ǐ - 4ǰ) m/s²', accelCardX, accelCardY - 18);

      const aCardScale = 4.2;
      drawVectorArrow(
        ctx,
        accelCardX - 18,
        accelCardY + 12,
        accelCardX - 18 + ax * aCardScale,
        accelCardY + 12 - ay * aCardScale,
        '#eab308',
        '|a| = 7.21 m/s²',
        { labelPosition: 'end', labelOffset: 14 }
      );
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL CANÓNICO Y BALANCE DINÁMICO 2D
      // =======================================================================
      const dclCenterX = width * 0.45;
      const dclCenterY = height * 0.5;

      // Ejes coordenados cartesianos centrados
      const axisLen = 160;
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);

      // Eje X
      ctx.beginPath();
      ctx.moveTo(dclCenterX - axisLen, dclCenterY);
      ctx.lineTo(dclCenterX + axisLen, dclCenterY);
      ctx.stroke();

      // Eje Y
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - axisLen);
      ctx.lineTo(dclCenterX, dclCenterY + axisLen);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.fillText('+X (ǐ)', dclCenterX + axisLen - 10, dclCenterY - 10);
      ctx.fillText('+Y (ǰ)', dclCenterX + 10, dclCenterY - axisLen + 15);

      // Partícula en el origen
      ctx.fillStyle = '#2563eb';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('0.5kg', dclCenterX, dclCenterY);

      // Fuerza Resultante F
      const dclScale = 38;
      const fEndX = dclCenterX + fx * dclScale;
      const fEndY = dclCenterY - fy * dclScale; // pantalla invertida para eje Y

      drawVectorArrow(ctx, dclCenterX, dclCenterY, fEndX, fEndY, '#ef4444', 'F = (3ǐ - 2ǰ) N', {
        labelPosition: 'end',
        labelOffset: 16,
        subLabel: `|F| = ${fMag.toFixed(2)} N`,
      });

      // Componentes Fx y Fy en los ejes
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX + fx * dclScale,
        dclCenterY,
        '#f87171',
        'Fx = +3 N',
        { labelPosition: 'above', labelOffset: 14 }
      );
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX,
        fEndY,
        '#f87171',
        'Fy = -2 N',
        { labelPosition: 'left', labelOffset: 14 }
      );

      // Rectángulo de componentes punteado
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dclCenterX + fx * dclScale, dclCenterY);
      ctx.lineTo(fEndX, fEndY);
      ctx.lineTo(dclCenterX, fEndY);
      ctx.stroke();
      ctx.restore();

      // Carril de Aceleración aislado a la derecha
      const laneX = width * 0.82;
      const laneY = height * 0.5;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(laneX - 55, laneY - 75, 110, 150, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CARRIL DE', laneX, laneY - 55);
      ctx.fillText('ACELERACIÓN', laneX, laneY - 42);

      const aScaleDcl = 6.5;
      drawVectorArrow(
        ctx,
        laneX,
        laneY - 5,
        laneX + ax * aScaleDcl,
        laneY - 5 - ay * aScaleDcl,
        '#eab308',
        'a = (6ǐ - 4ǰ) m/s²',
        {
          labelPosition: 'end',
          labelOffset: 16,
          subLabel: `|a| = ${aMag.toFixed(2)} m/s²`,
        }
      );
      ctx.restore();
    }
  }, [viewMode, currentTime, showComponents, ax, ay, fx, fy, fMag, aMag, vMag, massKg, finalRx, finalRy, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector de Vista y Modos */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-slate-100 dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#23201d] p-1 rounded-xl border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode('plane')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'plane'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Plano Cinemático 2D (x, y)
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            DCL Canónico Descompuesto
          </button>
        </div>

        {/* Toggle Descomposición Cartesiana */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowComponents(!showComponents)}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
              showComponents
                ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 font-bold'
                : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Componentes {showComponents ? 'Visibles' : 'Ocultas'}</span>
          </button>

          <button
            onClick={() => setShowHud(!showHud)}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
              showHud
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
                : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500'
            }`}
          >
            {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Canvas Container: ALTURA FIJA GARANTIZADA w-full h-[540px] sm:h-[600px] lg:h-[640px] */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Vectorial 2D */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Telemetría Vectorial 2D</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300">
                m = 0,5 kg | t = {currentTime.toFixed(2)} s
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Aplicada:</span>
                <span className="font-bold text-red-600 dark:text-red-400">3ǐ - 2ǰ N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">6ǐ - 4ǰ m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Velocidad v(t):</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {currentVx.toFixed(1)}ǐ - {Math.abs(currentVy).toFixed(1)}ǰ m/s
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Módulo |v(t)|:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{vMag.toFixed(2)} m/s</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Posición r(t):</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">
                  {currentRx.toFixed(1)}ǐ - {Math.abs(currentRy).toFixed(1)}ǰ m
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Distancia al Origen:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{rMag.toFixed(1)} m</span>
              </div>
            </div>

            {currentTime >= totalDuration - 0.05 && (
              <div className="mt-1 pt-1 border-t border-emerald-200 dark:border-emerald-900/50 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold font-mono">
                ✓ En t = 10 s: v = 60ǐ - 40ǰ m/s | r = 300ǐ - 200ǰ m
              </div>
            )}
          </div>
        )}

      {/* Controles de Tiempo y Scrubber 0-10s */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Scrubber de tiempo 0 - 10 s */}
        <div className="flex items-center gap-3 flex-1 min-w-[220px]">
          <span className="text-xs font-mono font-bold text-slate-500">t:</span>
          <input
            type="range"
            min="0"
            max={totalDuration}
            step="0.05"
            value={currentTime}
            onChange={(e) => {
              setIsPlaying(false);
              setCurrentTime(parseFloat(e.target.value));
            }}
            className="flex-1 accent-blue-600"
          />
          <span className="text-xs font-mono font-bold w-14 text-slate-800 dark:text-slate-100">
            {currentTime.toFixed(2)} s
          </span>
        </div>

        {/* Botones de control */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleJumpToEnd}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-mono font-bold hover:bg-emerald-700 transition-all cursor-pointer"
            title="Saltar a t = 10 s"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>t = 10 s</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
            title="Reiniciar a t = 0 s"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
