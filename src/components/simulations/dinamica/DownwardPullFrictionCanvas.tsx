import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DownwardPullFrictionSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Play, Pause, Activity, FastForward, Clock } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface DownwardPullFrictionCanvasProps {
  config?: DownwardPullFrictionSimulationConfig;
}

export const DownwardPullFrictionCanvas: React.FC<DownwardPullFrictionCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos del Problema 43
  const massKg = config?.massKg ?? 4;
  const appliedForceN = config?.forceN ?? 50;
  const angleDeg = config?.angleDeg ?? 37;
  const totalTimeS = config?.timeS ?? 1;
  const totalDistanceM = config?.distanceM ?? 4.75;
  const g = 10;

  const thetaRad = (angleDeg * Math.PI) / 180;
  const cosTheta = angleDeg === 37 ? 0.8 : Math.cos(thetaRad); // Canon UTN: cos 37° = 0,8
  const sinTheta = angleDeg === 37 ? 0.6 : Math.sin(thetaRad); // Canon UTN: sen 37° = 0,6

  // Componentes de la fuerza F (hacia abajo y hacia adelante)
  const fX = appliedForceN * cosTheta; // 40 N
  const fY = appliedForceN * sinTheta; // 30 N hacia abajo

  // Cinemática
  const accelMs2 = (2 * totalDistanceM) / (totalTimeS * totalTimeS); // 9.5 m/s²

  // Dinámica: normal aumentada por componente vertical hacia abajo
  const weightN = massKg * g; // 40 N
  const normalN = weightN + fY; // 40 + 30 = 70 N
  const frictionN = fX - massKg * accelMs2; // 40 - 4(9.5) = 40 - 38 = 2 N
  const muC = frictionN / normalN; // 2 / 70 = 0.02857 -> 0.028

  // Estado interactivo
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cinemática instantánea
  const currentPosM = 0.5 * accelMs2 * currentTime * currentTime;
  const currentVelMs = accelMs2 * currentTime;

  // Animación del cronómetro
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        setCurrentTime((prevT) => {
          const nextT = prevT + dt;
          if (nextT >= totalTimeS) {
            setIsPlaying(false);
            return totalTimeS;
          }
          return nextT;
        });

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, totalTimeS]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleJumpToEnd = () => {
    setIsPlaying(false);
    setCurrentTime(totalTimeS);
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
    const isCompact = width < 620;

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1
      // Plano horizontal con bloque empujado oblicuamente hacia abajo
      // =======================================================================
      const groundY = height * 0.72;
      const startX = isCompact ? 24 : width * 0.12;
      const maxTravelPx = isCompact ? width * 0.42 : width * 0.60;
      const currentPx = (currentPosM / totalDistanceM) * maxTravelPx;
      const blockX = startX + currentPx;
      const blockW = isCompact ? 72 : 84;
      const blockH = 56;
      const blockY = groundY - blockH;

      // 1. Superficie horizontal
      drawSurfaceWithHatching(
        ctx,
        Math.max(12, startX - 40),
        groundY,
        isCompact ? width - 16 : width * 0.88,
        isDark,
        isCompact ? 'Mesa Rugosa (N = 70 N)' : 'Superficie Horizontal Rugosa (N = P + Fᵧ = 70 N)'
      );

      // Regla de distancia en el suelo
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX, groundY + 22);
      ctx.lineTo(startX + maxTravelPx, groundY + 22);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('0 m', startX, groundY + 34);
      ctx.fillText(`${totalDistanceM.toFixed(2)} m (t = 1 s)`, startX + maxTravelPx, groundY + 34);

      // 2. Bloque
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(blockX, blockY, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m = 4 kg', blockX + blockW / 2, blockY + blockH / 2);

      // 3. Vector Fuerza F = 50 N hacia abajo a 37° respecto a la horizontal
      // Aplicada sobre el centro superior del bloque o empujando desde atrás
      const forceAttachX = blockX + blockW / 2;
      const forceAttachY = blockY + blockH / 2;
      const fVecLen = 95;
      const fEndX = forceAttachX + fVecLen * cosTheta;
      const fEndY = forceAttachY + fVecLen * sinTheta;

      // Línea horizontal auxiliar para marcar el ángulo de 37°
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(forceAttachX, forceAttachY);
      ctx.lineTo(forceAttachX + 80, forceAttachY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arco de 37° hacia abajo
      ctx.beginPath();
      ctx.arc(forceAttachX, forceAttachY, 32, 0, thetaRad);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('37°', forceAttachX + 38, forceAttachY + 16);
      ctx.restore();

      // Flecha de F
      drawVectorArrow(ctx, forceAttachX, forceAttachY, fEndX, fEndY, '#38bdf8', 'F = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // 4. Carril cinemático superior dedicado (REGLA DE ORO #5)
      const trackY = height * 0.22;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(startX, trackY);
      ctx.lineTo(startX + maxTravelPx, trackY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'CARRIL CINEMÁTICO EXTERIOR' : 'CARRIL CINEMÁTICO DEDICADO EXTERIOR', startX, trackY - 16);

      // Aceleración a = 9.5 m/s²
      drawVectorArrow(
        ctx,
        startX + 30,
        trackY,
        startX + 120,
        trackY,
        '#ef4444',
        'a = 9,50 m/s²',
        { labelPosition: 'below', labelOffset: 12 }
      );

      // Velocidad actual v(t)
      if (currentVelMs > 0.1) {
        const vLen = Math.min(100, currentVelMs * 9);
        drawVectorArrow(
          ctx,
          blockX + blockW + 10,
          groundY - blockH / 2,
          blockX + blockW + 10 + vLen,
          groundY - blockH / 2,
          '#10b981',
          `v = ${currentVelMs.toFixed(1)} m/s`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO DCL: DIAGRAMA DE CUERPO LIBRE DESACOPLADO (REGLA DE ORO #5)
      // Cero superposición, etiquetas periféricas con labelPosition: 'end' y labelOffset: 16
      // =======================================================================
      const dclCenterX = width * 0.50;
      const dclCenterY = isCompact ? height * 0.56 : height * 0.52;
      const axSpanX = isCompact ? 118 : 180;
      const axSpanY = isCompact ? 136 : 160;

      // Ejes cartesianos canónicos X e Y
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Eje X
      ctx.beginPath();
      ctx.moveTo(Math.max(12, dclCenterX - axSpanX), dclCenterY);
      ctx.lineTo(Math.min(width - 12, dclCenterX + axSpanX), dclCenterY);
      ctx.stroke();

      // Eje Y
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - axSpanY);
      ctx.lineTo(dclCenterX, dclCenterY + axSpanY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulos de ejes
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      if (isCompact) {
        ctx.textAlign = 'right';
        ctx.fillText('+X', Math.min(width - 12, dclCenterX + axSpanX), dclCenterY - 8);
        ctx.textAlign = 'left';
        ctx.fillText('-X', Math.max(12, dclCenterX - axSpanX), dclCenterY - 8);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText('+X (Movimiento)', dclCenterX + 145, dclCenterY - 8);
        ctx.fillText('-X (Rozamiento)', dclCenterX - 180, dclCenterY - 8);
      }
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? '+Y (N)' : '+Y (Normal)', dclCenterX, dclCenterY - axSpanY - 6);
      ctx.fillText('-Y (Peso + Fᵧ)', dclCenterX, dclCenterY + axSpanY + 12);

      // Bloque aislado
      const bw = 70;
      const bh = 50;
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(dclCenterX - bw / 2, dclCenterY - bh / 2, bw, bh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m = 4 kg', dclCenterX, dclCenterY);

      // 1. Normal N = 70 N hacia arriba (debe equilibrar P + Fy)
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY - bh / 2,
        dclCenterX,
        dclCenterY - (isCompact ? 115 : 145),
        '#10b981',
        'N = 70 N (P + F_y)',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 2. Peso P = 40 N hacia abajo (etiqueta izquierda)
      drawVectorArrow(
        ctx,
        dclCenterX - 14,
        dclCenterY + bh / 2,
        dclCenterX - 14,
        dclCenterY + (isCompact ? 95 : 115),
        '#ef4444',
        'P = 40 N',
        { labelPosition: 'left', labelOffset: 10 }
      );

      // 3. Fuerza aplicada F = 50 N hacia abajo a 37°
      const fVecLen = isCompact ? 95 : 130;
      const fEndX = dclCenterX + fVecLen * cosTheta;
      const fEndY = dclCenterY + fVecLen * sinTheta;

      drawVectorArrow(ctx, dclCenterX + bw / 2, dclCenterY, fEndX, fEndY, '#38bdf8', 'F = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Proyecciones ortogonales punteadas de F: Fx = 40 N y Fy = 30 N
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(fEndX, fEndY);
      ctx.lineTo(fEndX, dclCenterY); // hacia eje X
      ctx.moveTo(fEndX, fEndY);
      ctx.lineTo(dclCenterX + 14, fEndY); // hacia eje Y
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulo Fx = 40 N
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Fₓ = 40 N', isCompact ? (dclCenterX + bw / 2 + fEndX) / 2 - 4 : fEndX - 20, isCompact ? dclCenterY - 24 : dclCenterY - 12);

      // Vector componente Fy = 30 N hacia abajo (etiqueta derecha lejos de P)
      drawVectorArrow(
        ctx,
        dclCenterX + 14,
        dclCenterY + bh / 2,
        dclCenterX + 14,
        dclCenterY + (isCompact ? 75 : 85),
        '#0284c7',
        'F_y = 30 N',
        { labelPosition: 'right', labelOffset: 10 }
      );

      // 4. Rozamiento fr = 2 N hacia la izquierda
      drawVectorArrow(
        ctx,
        dclCenterX - bw / 2,
        dclCenterY,
        dclCenterX - (isCompact ? 80 : 110),
        dclCenterY,
        '#f59e0b',
        'f_r = 2 N',
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
      );
      ctx.restore();

      // Carril exterior de aceleración
      ctx.save();
      const carrilX = isCompact ? width * 0.76 : width * 0.82;
      const carrilY = isCompact ? 28 : 55;
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CARRIL EXTERIOR', carrilX, carrilY);
      drawVectorArrow(ctx, carrilX - 35, carrilY + 20, carrilX + 35, carrilY + 20, '#ef4444', 'a = 9,5 m/s²', {
        labelPosition: isCompact ? 'below' : 'end',
        labelOffset: isCompact ? 12 : 16,
      });
      ctx.restore();
    }
  }, [viewMode, currentTime, currentPosM, currentVelMs, isPlaying, thetaRad, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Barra de control superior con cronómetro y selector de vistas */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        {/* Controles de reproducción y salto */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-[#0066cc] text-white hover:bg-blue-600 transition-all cursor-pointer shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Simular Empuje'}
          </button>
          <button
            type="button"
            onClick={handleJumpToEnd}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title="Saltar a t = 1 s"
          >
            <FastForward className="w-3.5 h-3.5 text-amber-500" />
            t = 1 s (4,75 m)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Conmutador y HUD */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            {viewMode === 'real' ? 'Ver DCL Desacoplado' : 'Ver Montaje 1:1'}
          </button>
          <button
            type="button"
            onClick={() => setShowHud(!showHud)}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title={showHud ? 'Ocultar HUD' : 'Mostrar HUD'}
          >
            {showHud ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Scrubber de tiempo interactivo de 0 a 1 s */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Clock className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Tiempo t:</span>
        <input
          type="range"
          min="0"
          max={totalTimeS}
          step="0.02"
          value={currentTime}
          onChange={(e) => {
            setIsPlaying(false);
            setCurrentTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {currentTime.toFixed(2)} s / 1,00 s
        </span>
      </div>

      {/* Canvas con altura garantizada estricta */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría HUD Flotante */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
              <span className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Telemetría Problema 43
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">Fuerza a 37°</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Tiempo:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{currentTime.toFixed(2)} s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Distancia Recorrida:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">
                {currentPosM.toFixed(2)} m / {totalDistanceM} m
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Aceleración a:</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">9,50 m/s² (2d/t²)</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Componente F_x:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">40,0 N (50·cos 37°)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Componente F_y:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">30,0 N (50·sen 37°)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Normal N:</span>
              <span className="font-bold text-purple-700 dark:text-purple-300">70,0 N (P + F_y)</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-amber-700 dark:text-amber-300 font-bold">a) Rozamiento f_r:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">2,0 N (40 - 38 N)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-700 dark:text-amber-300 font-bold">b) Coeficiente μ_c:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">0,028 (2N / 70N)</span>
            </div>
          </div>
        )}
    </div>
  );
};
