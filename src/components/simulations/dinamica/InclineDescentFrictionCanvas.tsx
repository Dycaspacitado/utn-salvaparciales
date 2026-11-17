import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclineDescentFrictionSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Play, Pause, Activity, FastForward, Clock } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclineDescentFrictionCanvasProps {
  config?: InclineDescentFrictionSimulationConfig;
}

export const InclineDescentFrictionCanvas: React.FC<InclineDescentFrictionCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos del Problema 42
  const massKg = config?.massKg ?? 2;
  const angleDeg = config?.angleDeg ?? 37;
  const totalTimeS = config?.timeS ?? 4;
  const totalDistanceM = config?.distanceM ?? 12;
  const g = 10;

  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = angleDeg === 37 ? 0.6 : Math.sin(thetaRad); // Canon UTN: sen 37° = 0,6
  const cosTheta = angleDeg === 37 ? 0.8 : Math.cos(thetaRad); // Canon UTN: cos 37° = 0,8

  // Aceleración y fuerzas
  const accelMs2 = (2 * totalDistanceM) / (totalTimeS * totalTimeS); // 1.5 m/s²
  const weightTotalN = massKg * g; // 20 N
  const weightX = weightTotalN * sinTheta; // 12 N
  const weightY = weightTotalN * cosTheta; // 16 N
  const normalN = weightY; // 16 N
  const frictionN = weightX - massKg * accelMs2; // 9 N
  const muC = frictionN / normalN; // 9/16 = 0.5625

  // Estado interactivo
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cinemática actual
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

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MONTAJE REAL 1:1: RAMPA CON ÁNGULO 37° Y REGLA MÉTRICA GRADUADA
      // =======================================================================
      const rampBaseX = width * 0.12;
      const rampBaseY = height * 0.78;
      const rampLengthPx = Math.min(width * 0.72, 420);
      const rampTopX = rampBaseX + rampLengthPx * Math.cos(thetaRad);
      const rampTopY = rampBaseY - rampLengthPx * Math.sin(thetaRad);

      // 1. Superficie de la rampa (cuña triangular)
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(226, 232, 240, 0.7)';
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rampBaseX, rampBaseY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX, rampBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Arco de ángulo 37° en la base
      ctx.beginPath();
      ctx.arc(rampTopX, rampBaseY, 32, Math.PI, Math.PI - thetaRad, true);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Arco de ángulo en el vértice inferior izquierdo si fuera rampa ascendente
      // Aquí el bloque baja desde rampTop (cúspide) hacia rampBase (base)
      ctx.beginPath();
      ctx.arc(rampBaseX, rampBaseY, 40, -thetaRad, 0);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('37°', rampBaseX + 48, rampBaseY - 10);

      // 2. Regla métrica graduada sobre la superficie (de 0 m en la cúspide a 12 m en la base)
      // Cada metro tiene marca, cada 2 m número
      const uX = -Math.cos(thetaRad); // Dirección hacia abajo de la rampa (desde Top hacia Base)
      const uY = Math.sin(thetaRad);
      const nX = -Math.sin(thetaRad); // Normal exterior
      const nY = -Math.cos(thetaRad);

      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';

      for (let m = 0; m <= totalDistanceM; m += 1) {
        const frac = m / totalDistanceM;
        const tickPosX = rampTopX + frac * (rampBaseX - rampTopX);
        const tickPosY = rampTopY + frac * (rampBaseY - rampTopY);

        const isMajor = m % 2 === 0;
        const tickLen = isMajor ? 9 : 5;

        ctx.lineWidth = isMajor ? 1.5 : 0.8;
        ctx.beginPath();
        ctx.moveTo(tickPosX, tickPosY);
        ctx.lineTo(tickPosX + nX * tickLen, tickPosY + nY * tickLen);
        ctx.stroke();

        if (isMajor) {
          ctx.fillText(`${m}m`, tickPosX + nX * (tickLen + 10), tickPosY + nY * (tickLen + 10));
        }
      }

      // 3. Bloque deslizándose por la rampa
      const blockFrac = currentPosM / totalDistanceM;
      const bCenterRampX = rampTopX + blockFrac * (rampBaseX - rampTopX);
      const bCenterRampY = rampTopY + blockFrac * (rampBaseY - rampTopY);

      const blockW = 54;
      const blockH = 36;
      // Posición del centro del bloque desplazado hacia afuera según la normal
      const blockCenterX = bCenterRampX + nX * (blockH / 2);
      const blockCenterY = bCenterRampY + nY * (blockH / 2);

      ctx.save();
      ctx.translate(blockCenterX, blockCenterY);
      ctx.rotate(-thetaRad); // Orientado con la rampa

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(14, 165, 233, 0.22)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-blockW / 2, -blockH / 2, blockW, blockH, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('2 kg', 0, 0);
      ctx.restore();

      // 4. Carril cinemático exterior dedicado (REGLA DE ORO #5)
      // Fuera del plano, paralelo a la rampa
      const offsetTrack = 70;
      const trackStartX = rampTopX + nX * offsetTrack;
      const trackStartY = rampTopY + nY * offsetTrack;
      const trackEndX = rampBaseX + nX * offsetTrack;
      const trackEndY = rampBaseY + nY * offsetTrack;

      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(trackStartX, trackStartY);
      ctx.lineTo(trackEndX, trackEndY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CARRIL CINEMÁTICO EXTERIOR', trackStartX - 20, trackStartY - 12);

      // Vector aceleración desacoplado
      const aVecLen = 65;
      drawVectorArrow(
        ctx,
        trackStartX + 20 * Math.cos(thetaRad),
        trackStartY + 20 * Math.sin(thetaRad),
        trackStartX + 20 * Math.cos(thetaRad) - aVecLen * Math.cos(thetaRad),
        trackStartY + 20 * Math.sin(thetaRad) + aVecLen * Math.sin(thetaRad),
        '#ef4444',
        'a = 1,5 m/s²',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Vector velocidad actual
      if (currentVelMs > 0.1) {
        const vVecLen = Math.min(80, currentVelMs * 12);
        drawVectorArrow(
          ctx,
          blockCenterX,
          blockCenterY,
          blockCenterX + uX * vVecLen,
          blockCenterY + uY * vVecLen,
          '#10b981',
          `v = ${currentVelMs.toFixed(1)} m/s`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO DCL: SISTEMA CANÓNICO DE EJES ROTADOS X' - Y' (REGLA DE ORO #5)
      // Cero superposición, etiquetas periféricas con labelPosition: 'end' y labelOffset: 16
      // =======================================================================
      const dclCenterX = width * 0.48;
      const dclCenterY = height * 0.52;

      // Ejes coordenados rotados X' (paralelo rampa abajo) e Y' (perpendicular arriba)
      ctx.save();
      ctx.translate(dclCenterX, dclCenterY);
      ctx.rotate(-thetaRad);

      // Líneas de ejes X' e Y'
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Eje X' (- = subida, + = bajada)
      ctx.beginPath();
      ctx.moveTo(-160, 0);
      ctx.lineTo(160, 0);
      ctx.stroke();

      // Eje Y' (+ = normal hacia arriba, - = hacia el piso)
      ctx.beginPath();
      ctx.moveTo(0, -140);
      ctx.lineTo(0, 140);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulos de ejes canónicos
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText("+X' (Plano abajo)", 130, -8);
      ctx.fillText("-X' (Rozamiento)", -160, -8);
      ctx.textAlign = 'center';
      ctx.fillText("+Y' (Normal)", 0, -145);
      ctx.fillText("-Y'", 0, 150);

      // Bloque aislado
      const bw = 64;
      const bh = 44;
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m = 2 kg', 0, 0);

      // 1. Fuerza Normal N = 16 N en +Y' (hacia -y en canvas rotado)
      drawVectorArrow(ctx, 0, -bh / 2, 0, -115, '#10b981', 'N = 16 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // 2. Fuerza de rozamiento fr = 9 N en -X' (hacia -x en canvas rotado, oponiéndose a bajada)
      drawVectorArrow(ctx, -bw / 2, 0, -95, 0, '#f59e0b', 'f_r = 9 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // 3. Componente tangencial del peso Px = 12 N en +X' (hacia +x en canvas rotado)
      drawVectorArrow(ctx, bw / 2, 0, 115, 0, '#38bdf8', 'P_x = 12 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // 4. Componente perpendicular del peso Py = 16 N en -Y' (etiqueta a la derecha para no chocar con P)
      drawVectorArrow(ctx, 0, bh / 2, 0, 100, '#a855f7', 'P_y = 16 N', {
        labelPosition: 'right',
        labelOffset: 12,
      });

      // 5. Peso total P = 20 N (apunta vertical hacia abajo en el mundo real, con ángulo 37° respecto a -Y')
      const pLen = 135;
      const pTipX = -pLen * Math.sin(thetaRad);
      const pTipY = pLen * Math.cos(thetaRad);
      drawVectorArrow(ctx, 0, 0, pTipX, pTipY, '#ef4444', 'P = 20 N', {
        labelPosition: 'end',
        labelOffset: 16,
        dashed: false,
      });

      // Líneas de descomposición punteadas desde la punta de P hacia Px y Py
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.setLineDash([2, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pTipX, pTipY);
      ctx.lineTo(0, pTipY);
      ctx.moveTo(pTipX, pTipY);
      ctx.lineTo(pTipX, 0);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Carril exterior de aceleración desacoplado en esquina superior
      ctx.save();
      const carrilX = width * 0.78;
      const carrilY = 55;
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CARRIL EXTERIOR', carrilX, carrilY);
      drawVectorArrow(ctx, carrilX - 35, carrilY + 20, carrilX + 35, carrilY + 20, '#ef4444', 'a = 1,5 m/s²', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      ctx.restore();
    }
  }, [viewMode, currentTime, currentPosM, currentVelMs, isPlaying, thetaRad, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Barra de control superior con cronómetro, scrubber y conmutador */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        {/* Controles de reproducción y salto */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-[#0066cc] text-white hover:bg-blue-600 transition-all cursor-pointer shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Simular Descenso'}
          </button>
          <button
            type="button"
            onClick={handleJumpToEnd}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title="Saltar a t = 4 s"
          >
            <FastForward className="w-3.5 h-3.5 text-amber-500" />
            t = 4 s (12 m)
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
            {viewMode === 'real' ? "Ver DCL Ejes X'-Y'" : 'Ver Montaje 1:1'}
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

      {/* Scrubber de tiempo interactivo de 0 a 4 s */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Clock className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Tiempo t:</span>
        <input
          type="range"
          min="0"
          max={totalTimeS}
          step="0.05"
          value={currentTime}
          onChange={(e) => {
            setIsPlaying(false);
            setCurrentTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {currentTime.toFixed(2)} s / 4,00 s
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
                <Activity className="w-3.5 h-3.5" /> Rampa 37° con Rozamiento
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">Problema 42</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Tiempo Cronometrado:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{currentTime.toFixed(2)} s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Distancia Recorrida:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">
                {currentPosM.toFixed(2)} m / {totalDistanceM} m
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Velocidad Instantánea:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{currentVelMs.toFixed(2)} m/s</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Aceleración a:</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">1,50 m/s²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Componente P_x:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">12,0 N (P·sen 37°)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Normal N = P_y:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">16,0 N (P·cos 37°)</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-amber-700 dark:text-amber-300 font-bold">a) Fuerza Rozamiento f_r:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">9,0 N (12 - 3 N)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-700 dark:text-amber-300 font-bold">b) Coeficiente μ_c:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">0,56 (9N / 16N)</span>
            </div>
          </div>
        )}
    </div>
  );
};
