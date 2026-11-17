import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclineForceBrakingDescentSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Clock, ShieldCheck, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclineForceBrakingDescentCanvasProps {
  config?: InclineForceBrakingDescentSimulationConfig;
}

export const InclineForceBrakingDescentCanvas: React.FC<InclineForceBrakingDescentCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos de la Cátedra (Problema 46)
  const angleDeg = config?.angleDeg ?? 37;
  const forceN = config?.forceN ?? 40;
  const distFreeM = config?.distFreeM ?? 8;
  const timeFreeS = config?.timeFreeS ?? 2;
  const g = 10;

  // Deducción canónica:
  // Caso 2: a = 2*d / t^2 = 2*8 / 4 = 4 m/s²
  // P_x - f_r = m * a => 6m - f_r = 4m => f_r = 2m
  // Caso 1: F - P_x - f_r = 0 => 40 - 6m - 2m = 0 => 8m = 40 => m = 5 kg => f_r = 10 N
  const massKg = 5;
  const frictionN = 10;
  const accelFreeMs2 = (2 * distFreeM) / (timeFreeS * timeFreeS); // 4 m/s²
  const speedConstantMs = 2; // Rapidez constante demostrativa en Caso con Fuerza

  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = 0.6; // Valor canónico UTN para 37°
  const cosTheta = 0.8; // Valor canónico UTN para 37°

  const weightN = massKg * g; // 50 N
  const pxN = weightN * sinTheta; // 30 N
  const pyN = weightN * cosTheta; // 40 N
  const normalN = pyN; // 40 N

  // Estado del simulador
  const [activeCase, setActiveCase] = useState<'with-force' | 'without-force'>(
    config?.activeCase ?? 'without-force'
  );
  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  const maxTime = activeCase === 'without-force' ? timeFreeS : 4; // 2s para bajada libre, 4s para subida a v=cte

  // Cinemática en función del caso activo
  let currentPosM = 0; // Posición a lo largo del plano (0 en la base, 8 en la cúspide)
  let currentSpeedMs = 0;
  let currentAccelMs2 = 0;

  if (activeCase === 'without-force') {
    // Descenso libre: parte del reposo en la cumbre (pos = 8 m) y desciende hacia pos = 0
    const t = Math.min(simTime, timeFreeS);
    currentAccelMs2 = accelFreeMs2; // 4 m/s² hacia abajo
    currentSpeedMs = currentAccelMs2 * t;
    const distTraveled = 0.5 * currentAccelMs2 * t * t;
    currentPosM = Math.max(0, distFreeM - distTraveled);
  } else {
    // Con fuerza F = 40 N: asciende desde la base (pos = 0) con v = cte hacia pos = 8 m
    const t = Math.min(simTime, distFreeM / speedConstantMs);
    currentAccelMs2 = 0;
    currentSpeedMs = speedConstantMs;
    currentPosM = Math.min(distFreeM, speedConstantMs * t);
  }

  // Animación loop
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        setSimTime((prevT) => {
          const nextT = prevT + dt;
          if (nextT >= maxTime) {
            setIsPlaying(false);
            return maxTime;
          }
          return nextT;
        });

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, maxTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleCaseChange = (newCase: 'with-force' | 'without-force') => {
    setActiveCase(newCase);
    setSimTime(0);
    setIsPlaying(false);
  };

  // Renderizado del Canvas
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
      // MONTAJE FÍSICO 1:1 REAL
      // =======================================================================
      const rampBaseX = width * 0.12;
      const rampBaseY = height * 0.8;
      const rampLengthPx = Math.min(width * 0.72, 440);
      const rampTopX = rampBaseX + rampLengthPx * cosTheta;
      const rampTopY = rampBaseY - rampLengthPx * sinTheta;

      // 1. Rampa inclinada 37°
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.65)' : 'rgba(226, 232, 240, 0.75)';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(rampBaseX, rampBaseY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX, rampBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rayado de suelo
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      for (let x = rampBaseX; x <= rampTopX; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, rampBaseY);
        ctx.lineTo(x - 8, rampBaseY + 8);
        ctx.stroke();
      }

      // Arco del ángulo α = 37°
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rampBaseX, rampBaseY, 36, -thetaRad, 0);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('37°', rampBaseX + 44, rampBaseY - 10);

      // Regla graduada sobre la rampa (0 m a 8 m)
      for (let m = 0; m <= 8; m += 2) {
        const frac = m / 8;
        const markX = rampBaseX + frac * rampLengthPx * cosTheta;
        const markY = rampBaseY - frac * rampLengthPx * sinTheta;

        ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(markX, markY);
        ctx.lineTo(markX - 6 * sinTheta, markY - 6 * cosTheta);
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '10px ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${m}m`, markX - 10 * sinTheta, markY - 10 * cosTheta);
      }
      ctx.restore();

      // 2. Bloque de masa m = 5 kg
      // Posición interpolada a lo largo del plano
      const fracPos = currentPosM / distFreeM;
      const blockCenterX = rampBaseX + fracPos * rampLengthPx * cosTheta;
      const blockCenterY = rampBaseY - fracPos * rampLengthPx * sinTheta;
      const blockW = 54;
      const blockH = 34;

      ctx.save();
      ctx.translate(blockCenterX, blockCenterY);
      ctx.rotate(-thetaRad);

      // Sombra del bloque
      ctx.fillStyle = isDark ? 'rgba(0, 0, 0, 0.4)' : 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(-blockW / 2 + 2, -blockH + 2, blockW, blockH);

      // Cuerpo del bloque
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-blockW / 2, -blockH, blockW, blockH, 5);
      ctx.fill();
      ctx.stroke();

      // Etiqueta del bloque
      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m = 5 kg', 0, -blockH / 2);
      ctx.restore();

      // 3. Fuerzas vectoriales aplicadas (Montaje real con anclajes limpios)
      const anchorX = blockCenterX - (blockH / 2) * sinTheta;
      const anchorY = blockCenterY - (blockH / 2) * cosTheta;

      // Fuerza peso vertical hacia abajo
      drawVectorArrow(ctx, anchorX, anchorY, anchorX, anchorY + 60, '#ef4444', 'P = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Fuerza normal perpendicular al plano
      const normLen = 48;
      const normEndX = anchorX - normLen * sinTheta;
      const normEndY = anchorY - normLen * cosTheta;
      drawVectorArrow(ctx, anchorX, anchorY, normEndX, normEndY, '#3b82f6', 'N = 40 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      if (activeCase === 'with-force') {
        // Fuerza de tiro F = 40 N paralela al plano hacia arriba
        const fLen = 56;
        const fEndX = anchorX + fLen * cosTheta;
        const fEndY = anchorY - fLen * sinTheta;
        drawVectorArrow(ctx, anchorX, anchorY, fEndX, fEndY, '#10b981', 'F = 40 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });

        // Fuerza de fricción f_r = 10 N hacia abajo del plano (opuesta a v)
        const frLen = 30;
        const frEndX = anchorX - frLen * cosTheta;
        const frEndY = anchorY + frLen * sinTheta;
        drawVectorArrow(ctx, anchorX, anchorY, frEndX, frEndY, '#f59e0b', 'f_r = 10 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
      } else {
        // En descenso libre (F = 0), f_r apunta hacia arriba del plano oponiéndose a la bajada
        const frLen = 30;
        const frEndX = anchorX + frLen * cosTheta;
        const frEndY = anchorY - frLen * sinTheta;
        drawVectorArrow(ctx, anchorX, anchorY, frEndX, frEndY, '#f59e0b', 'f_r = 10 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
      }

      // 4. Carril cinemático exterior (Regla #5: NUNCA sobre el cuerpo)
      const laneOffsetY = 42;
      const laneX = blockCenterX - laneOffsetY * sinTheta;
      const laneY = blockCenterY - laneOffsetY * cosTheta;

      if (activeCase === 'with-force') {
        // Velocidad constante v = 2 m/s hacia arriba
        const vLen = 38;
        drawVectorArrow(
          ctx,
          laneX,
          laneY,
          laneX + vLen * cosTheta,
          laneY - vLen * sinTheta,
          '#06b6d4',
          'v = 2 m/s (cte)',
          { labelPosition: 'end', labelOffset: 14 }
        );
      } else {
        // Aceleración hacia abajo del plano
        const aLen = 45;
        drawVectorArrow(
          ctx,
          laneX,
          laneY,
          laneX - aLen * cosTheta,
          laneY + aLen * sinTheta,
          '#8b5cf6',
          'a = 4 m/s²',
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
    } else {
      // =======================================================================
      // MODO DCL: CUERPO AISLADO Y EJES CANÓNICOS X' e Y'
      // =======================================================================
      const dclCenterX = width * 0.5;
      const dclCenterY = height * 0.52;

      // Ejes coordenados rotados a 37°
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);

      // Eje X' (a lo largo del plano)
      const axisLen = 140;
      ctx.beginPath();
      ctx.moveTo(dclCenterX - axisLen * cosTheta, dclCenterY + axisLen * sinTheta);
      ctx.lineTo(dclCenterX + axisLen * cosTheta, dclCenterY - axisLen * sinTheta);
      ctx.stroke();

      // Eje Y' (normal al plano)
      ctx.beginPath();
      ctx.moveTo(dclCenterX + axisLen * sinTheta, dclCenterY + axisLen * cosTheta);
      ctx.lineTo(dclCenterX - axisLen * sinTheta, dclCenterY - axisLen * cosTheta);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulos de ejes
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('+X\'', dclCenterX + (axisLen + 15) * cosTheta, dclCenterY - (axisLen + 15) * sinTheta);
      ctx.fillText('+Y\'', dclCenterX - (axisLen + 15) * sinTheta, dclCenterY - (axisLen + 15) * cosTheta);

      // Bloque aislado
      ctx.translate(dclCenterX, dclCenterY);
      ctx.rotate(-thetaRad);
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-30, -30, 60, 60, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m = 5 kg', 0, 0);
      ctx.restore();

      // Vectores en ejes proyectados X'-Y'
      // 1. Normal N = 40 N sobre +Y'
      const nLen = 75;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX - nLen * sinTheta,
        dclCenterY - nLen * cosTheta,
        '#3b82f6',
        'N = 40 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 2. Peso descompuesto:
      // Py = 40 N sobre -Y'
      const pyLen = 75;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX + pyLen * sinTheta,
        dclCenterY + pyLen * cosTheta,
        '#ef4444',
        'P_y = 40 N',
        { labelPosition: 'end', labelOffset: 16, dashed: true }
      );

      // Px = 30 N sobre -X'
      const pxLen = 58;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX - pxLen * cosTheta,
        dclCenterY + pxLen * sinTheta,
        '#ef4444',
        'P_x = 30 N',
        { labelPosition: 'end', labelOffset: 16, dashed: true }
      );

      // Vector Peso original vertical
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX,
        dclCenterY + 95,
        '#dc2626',
        'P = 50 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      if (activeCase === 'with-force') {
        // F = 40 N sobre +X'
        const fLen = 78;
        drawVectorArrow(
          ctx,
          dclCenterX,
          dclCenterY,
          dclCenterX + fLen * cosTheta,
          dclCenterY - fLen * sinTheta,
          '#10b981',
          'F = 40 N',
          { labelPosition: 'end', labelOffset: 16 }
        );

        // f_r = 10 N sobre -X' (separado limpiamente con offset perpendicular para Regla #5 Cero Superposición)
        const offsetPerp = 14;
        const frStartX = dclCenterX + offsetPerp * sinTheta;
        const frStartY = dclCenterY + offsetPerp * cosTheta;
        const frLen = 36;
        drawVectorArrow(
          ctx,
          frStartX,
          frStartY,
          frStartX - frLen * cosTheta,
          frStartY + frLen * sinTheta,
          '#f59e0b',
          'f_r = 10 N',
          { labelPosition: 'end', labelOffset: 16 }
        );
      } else {
        // En bajada libre: f_r = 10 N sobre +X' (hacia arriba)
        const frLen = 36;
        drawVectorArrow(
          ctx,
          dclCenterX,
          dclCenterY,
          dclCenterX + frLen * cosTheta,
          dclCenterY - frLen * sinTheta,
          '#f59e0b',
          'f_r = 10 N',
          { labelPosition: 'end', labelOffset: 16 }
        );
      }
    }
  }, [activeCase, currentPosM, viewMode, angleDeg, distFreeM, isDark, resizeTick]);

  return (
    <div className="space-y-3">
      {/* Barra de control superior Figma Style */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        {/* Selector de Casos */}
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#21262d] p-1 rounded-lg border border-slate-200 dark:border-[#30363d] text-xs font-mono">
          <button
            onClick={() => handleCaseChange('without-force')}
            className={`px-3 py-1 rounded-md font-semibold transition-colors ${
              activeCase === 'without-force'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Caso F = 0 (Baja 8m en 2s)
          </button>
          <button
            onClick={() => handleCaseChange('with-force')}
            className={`px-3 py-1 rounded-md font-semibold transition-colors ${
              activeCase === 'with-force'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Caso F = 40 N (Sube a v = cte)
          </button>
        </div>

        {/* Conmutador de vistas y HUD */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <Layers className="w-3.5 h-3.5 text-sky-500" />
            <span>{viewMode === 'real' ? 'Ver DCL Rotado' : 'Ver Montaje 1:1'}</span>
          </button>

          <button
            onClick={() => setShowHud(!showHud)}
            className={`p-1.5 rounded-lg border text-xs font-mono transition ${
              showHud
                ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800 text-sky-600 dark:text-sky-300'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-500'
            }`}
            title="Alternar Telemetría HUD"
          >
            {showHud ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-1.5 rounded-lg border text-xs font-mono transition ${
              isPlaying
                ? 'bg-amber-500 border-amber-600 text-white'
                : 'bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-500'
            }`}
            title={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
            title="Reiniciar Simulación"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrubber de tiempo */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Clock className="w-3.5 h-3.5 text-sky-500 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">
          Cronómetro ({activeCase === 'without-force' ? 'Descenso' : 'Ascenso'}):
        </span>
        <input
          type="range"
          min="0"
          max={maxTime}
          step="0.05"
          value={simTime}
          onChange={(e) => {
            setIsPlaying(false);
            setSimTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-sky-500 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {simTime.toFixed(2)} s / {maxTime.toFixed(2)} s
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
                <Activity className="w-3.5 h-3.5" /> Dinámica del Plano 37°
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">Problema 46</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Régimen Activo:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">
                {activeCase === 'without-force' ? 'F = 0 (MRUV Baja)' : 'F = 40 N (MRU Sube)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Posición en Rampa:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{currentPosM.toFixed(2)} m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Velocidad Instantánea:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{currentSpeedMs.toFixed(2)} m/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Aceleración:</span>
              <span className="font-bold text-purple-700 dark:text-purple-400">{currentAccelMs2.toFixed(2)} m/s²</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">a) Masa inercial m:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">5 kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">b) Fuerza de roce f_r:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">10 N (μ = 0,25)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Peso tangencial P_x:</span>
              <span className="font-bold text-red-600 dark:text-red-400">30 N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza Normal N:</span>
              <span className="font-bold text-blue-400">40 N</span>
            </div>
          </div>
        )}
    </div>
  );
};
