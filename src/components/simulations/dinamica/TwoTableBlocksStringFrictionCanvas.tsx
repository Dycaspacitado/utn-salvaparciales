import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TwoTableBlocksStringFrictionSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Clock, ShieldCheck } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface TwoTableBlocksStringFrictionCanvasProps {
  config?: TwoTableBlocksStringFrictionSimulationConfig;
}

export const TwoTableBlocksStringFrictionCanvas: React.FC<TwoTableBlocksStringFrictionCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos del Problema 48
  const m1Kg = config?.m1Kg ?? 5;
  const m2Kg = config?.m2Kg ?? 8;
  const fr1N = config?.fr1N ?? 20;
  const fr2N = config?.fr2N ?? 30;
  const accelMs2 = config?.accelMs2 ?? 1;
  const g = 10;

  // Cálculos dinámicos
  // Tensión: T - fr1 = m1 * a => T = 5*1 + 20 = 25 N
  const tensionN = m1Kg * accelMs2 + fr1N; // 25 N
  // Fuerza exterior total: F - fr1 - fr2 = (m1 + m2) * a => F = 13*1 + 50 = 63 N
  const forceTotalN = (m1Kg + m2Kg) * accelMs2 + fr1N + fr2N; // 63 N

  const p1N = m1Kg * g; // 50 N
  const p2N = m2Kg * g; // 80 N
  const n1N = p1N; // 50 N
  const n2N = p2N; // 80 N

  const maxTime = 4; // 4 segundos de recorrido

  // Estado del simulador
  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cinemática: x(t) = 0.5 * a * t²
  const currentPosM = 0.5 * accelMs2 * simTime * simTime;
  const currentSpeedMs = accelMs2 * simTime;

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
    const isCompact = width < 620;

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MONTAJE FÍSICO 1:1 REAL
      // =======================================================================
      const tableY = height * 0.72;
      drawSurfaceWithHatching(ctx, 20, tableY, width - 20, isDark, 'Mesa con rozamiento');

      // Escala de desplazamiento en pantalla
      const maxDisplacementPx = isCompact ? 40 : Math.min(width * 0.28, 160);
      const travelPx = (currentPosM / (0.5 * accelMs2 * maxTime * maxTime)) * maxDisplacementPx;

      const baseBlock1X = (isCompact ? 46 : width * 0.18) + travelPx;
      const blockSpacing = isCompact ? 96 : 110;
      const baseBlock2X = baseBlock1X + blockSpacing;

      const b1W = isCompact ? 48 : 54;
      const b1H = 38;
      const b2W = isCompact ? 56 : 68;
      const b2H = 46;

      // 1. Cuerda tensa entre m1 y m2
      ctx.strokeStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(baseBlock1X + b1W / 2, tableY - b1H / 2);
      ctx.lineTo(baseBlock2X - b2W / 2, tableY - b2H / 2);
      ctx.stroke();

      // Rótulo de la cuerda
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'T = 25 N' : 'Cuerda (T = 25 N)',
        (baseBlock1X + b1W / 2 + baseBlock2X - b2W / 2) / 2,
        tableY - b1H / 2 - 8
      );

      // 2. Bloque 1 (m1 = 5 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(baseBlock1X - b1W / 2, tableY - b1H, b1W, b1H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁ = 5 kg', baseBlock1X, tableY - b1H / 2);
      ctx.restore();

      // 3. Bloque 2 (m2 = 8 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(baseBlock2X - b2W / 2, tableY - b2H, b2W, b2H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂ = 8 kg', baseBlock2X, tableY - b2H / 2);
      ctx.restore();

      // 4. Fuerzas en m1
      const m1CenterY = tableY - b1H / 2;
      // Peso P1 = 50 N
      drawVectorArrow(ctx, baseBlock1X, m1CenterY, baseBlock1X, m1CenterY + 48, '#ef4444', 'P₁ = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Normal N1 = 50 N
      drawVectorArrow(ctx, baseBlock1X, m1CenterY, baseBlock1X, m1CenterY - 48, '#3b82f6', 'N₁ = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Tensión T = 25 N hacia la derecha
      drawVectorArrow(ctx, baseBlock1X + b1W / 2, m1CenterY, baseBlock1X + b1W / 2 + 38, m1CenterY, '#10b981', 'T = 25 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Rozamiento fr1 = 20 N hacia la izquierda
      drawVectorArrow(ctx, baseBlock1X - b1W / 2, tableY - 4, baseBlock1X - b1W / 2 - (isCompact ? 20 : 32), tableY - 4, '#f59e0b', 'f_{r1} = 20 N', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });

      // 5. Fuerzas en m2
      const m2CenterY = tableY - b2H / 2;
      // Peso P2 = 80 N
      drawVectorArrow(ctx, baseBlock2X, m2CenterY, baseBlock2X, m2CenterY + 62, '#ef4444', 'P₂ = 80 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Normal N2 = 80 N
      drawVectorArrow(ctx, baseBlock2X, m2CenterY, baseBlock2X, m2CenterY - 62, '#3b82f6', 'N₂ = 80 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Fuerza externa F = 63 N hacia la derecha
      drawVectorArrow(ctx, baseBlock2X + b2W / 2, m2CenterY, baseBlock2X + b2W / 2 + (isCompact ? 42 : 75), m2CenterY, '#8b5cf6', 'F = 63 N', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });
      // Tensión T = 25 N hacia la izquierda (retrae a m2)
      drawVectorArrow(ctx, baseBlock2X - b2W / 2, m2CenterY - 8, baseBlock2X - b2W / 2 - (isCompact ? 30 : 38), m2CenterY - 8, '#10b981', 'T = 25 N', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });
      // Rozamiento fr2 = 30 N hacia la izquierda
      drawVectorArrow(ctx, baseBlock2X - b2W / 2, tableY - 4, baseBlock2X - b2W / 2 - (isCompact ? 32 : 44), tableY - 4, '#f59e0b', 'f_{r2} = 30 N', {
        labelPosition: isCompact ? 'below' : 'end',
        labelOffset: isCompact ? 12 : 16,
      });

      // 6. Carril cinemático exterior superior (Regla de Oro #5)
      const laneY = tableY - b2H - 45;
      const laneX = (baseBlock1X + baseBlock2X) / 2;
      drawVectorArrow(ctx, laneX - 30, laneY, laneX + 30, laneY, '#ec4899', 'a = 1 m/s²', {
        labelPosition: 'end',
        labelOffset: 14,
      });
    } else {
      // =======================================================================
      // MODO DCL: CUERPOS AISLADOS DESACOPLADOS (m1 y m2)
      // =======================================================================
      const dcl1X = isCompact ? width * 0.50 : width * 0.28;
      const dcl1Y = isCompact ? height * 0.27 : height * 0.52;
      const dcl2X = isCompact ? width * 0.50 : width * 0.72;
      const dcl2Y = isCompact ? height * 0.73 : height * 0.52;
      const axH = isCompact ? 104 : 110;
      const axV = isCompact ? 78 : 110;

      // Ejes canónicos para ambos
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Ejes de m1
      ctx.beginPath();
      ctx.moveTo(dcl1X - axH, dcl1Y);
      ctx.lineTo(dcl1X + axH, dcl1Y);
      ctx.moveTo(dcl1X, dcl1Y - axV);
      ctx.lineTo(dcl1X, dcl1Y + axV);
      // Ejes de m2
      ctx.moveTo(dcl2X - axH, dcl2Y);
      ctx.lineTo(dcl2X + axH, dcl2Y);
      ctx.moveTo(dcl2X, dcl2Y - axV);
      ctx.lineTo(dcl2X, dcl2Y + axV);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('+X', dcl1X + axH + 4, dcl1Y);
      ctx.fillText('+Y', dcl1X + (isCompact ? 8 : 0), dcl1Y - axV - 6);
      ctx.fillText('+X', dcl2X + axH + 4, dcl2Y);
      ctx.fillText('+Y', dcl2X + (isCompact ? 8 : 0), dcl2Y - axV - 6);

      // Bloque 1 aislado
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dcl1X - 26, dcl1Y - 26, 52, 52, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁ = 5 kg', dcl1X, dcl1Y);

      // Fuerzas Bloque 1
      // N1 = 50 N
      drawVectorArrow(ctx, dcl1X, dcl1Y - 26, dcl1X, dcl1Y - (isCompact ? 62 : 85), '#3b82f6', 'N₁ = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // P1 = 50 N
      drawVectorArrow(ctx, dcl1X, dcl1Y + 26, dcl1X, dcl1Y + (isCompact ? 62 : 85), '#ef4444', 'P₁ = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // T = 25 N a la derecha
      drawVectorArrow(ctx, dcl1X + 26, dcl1Y, dcl1X + (isCompact ? 68 : 85), dcl1Y, '#10b981', 'T = 25 N', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });
      // fr1 = 20 N a la izquierda
      drawVectorArrow(ctx, dcl1X - 26, dcl1Y, dcl1X - (isCompact ? 68 : 80), dcl1Y, '#f59e0b', 'f_{r1} = 20 N', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });

      // Bloque 2 aislado
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dcl2X - 28, dcl2Y - 28, 56, 56, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂ = 8 kg', dcl2X, dcl2Y);

      // Fuerzas Bloque 2
      // N2 = 80 N
      drawVectorArrow(ctx, dcl2X, dcl2Y - 28, dcl2X, dcl2Y - (isCompact ? 66 : 95), '#3b82f6', 'N₂ = 80 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // P2 = 80 N
      drawVectorArrow(ctx, dcl2X, dcl2Y + 28, dcl2X, dcl2Y + (isCompact ? 66 : 95), '#ef4444', 'P₂ = 80 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // F = 63 N a la derecha
      drawVectorArrow(ctx, dcl2X + 28, dcl2Y, dcl2X + (isCompact ? 76 : 115), dcl2Y, '#8b5cf6', 'F = 63 N', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });
      // Tensión T = 25 N a la izquierda (offset vertical -10 para evitar superposición con fr2 - Regla #5!)
      drawVectorArrow(ctx, dcl2X - 28, dcl2Y - 10, dcl2X - (isCompact ? 68 : 85), dcl2Y - 10, '#10b981', 'T = 25 N', {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });
      // fr2 = 30 N a la izquierda (offset vertical +10)
      drawVectorArrow(ctx, dcl2X - 28, dcl2Y + 10, dcl2X - (isCompact ? 72 : 95), dcl2Y + 10, '#f59e0b', 'f_{r2} = 30 N', {
        labelPosition: isCompact ? 'below' : 'end',
        labelOffset: isCompact ? 12 : 16,
      });

      // Acción-reacción badge indicativo entre las dos tensiones
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'Acción-Reacción Cuerda (T = 25 N)' : 'Acción-Reacción Interna en la Cuerda (T = 25 N)',
        isCompact ? width / 2 : (dcl1X + dcl2X) / 2,
        isCompact ? height * 0.50 : dcl1Y - 100
      );

      ctx.restore();
    }
  }, [currentPosM, viewMode, accelMs2, fr1N, fr2N, isDark, resizeTick]);

  return (
    <div className="space-y-3">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            Dos Bloques Vinculados en Mesa:
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-800">
            F = 63 N | T = 25 N
          </span>
        </div>

        {/* Botones de acción */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <Layers className="w-3.5 h-3.5 text-sky-500" />
            <span>{viewMode === 'real' ? 'Ver DCL Desacoplado' : 'Ver Montaje 1:1'}</span>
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
        <span className="text-slate-600 dark:text-slate-400">Tiempo de arrastre t:</span>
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
                <Activity className="w-3.5 h-3.5" /> Arrastre de Cuerpos con Rozamiento
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">Problema 48</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Desplazamiento Δx:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{currentPosM.toFixed(2)} m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Velocidad Instantánea:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{currentSpeedMs.toFixed(2)} m/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Aceleración Deseada:</span>
              <span className="font-bold text-purple-700 dark:text-purple-400">{accelMs2.toFixed(2)} m/s²</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">a) Fuerza de tiro F:</span>
              <span className="font-bold text-purple-700 dark:text-purple-300">{forceTotalN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">b) Tensión de cuerda T:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">{tensionN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento f_r1 (5 kg):</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">20 N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento f_r2 (8 kg):</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">30 N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento Total Σfr:</span>
              <span className="font-bold text-red-600 dark:text-red-400">50 N</span>
            </div>
          </div>
        )}
    </div>
  );
};
