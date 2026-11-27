import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HorizontalBlockFrictionSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Play, Pause, Activity } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface HorizontalBlockFrictionCanvasProps {
  config?: HorizontalBlockFrictionSimulationConfig;
}

export const HorizontalBlockFrictionCanvas: React.FC<HorizontalBlockFrictionCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del problema 38
  const massKg = config?.massKg ?? 40; // 40 kg
  const frictionN = config?.frictionN ?? 10; // 10 N
  const g = 10; // 10 m/s^2
  const weightN = massKg * g; // 400 N
  const normalN = weightN; // 400 N

  // Estado interactivo
  const [appliedForceN, setAppliedForceN] = useState<number>(50); // 50 N por defecto
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [posX, setPosX] = useState<number>(0);
  const [velocity, setVelocity] = useState<number>(0);

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cálculo de fuerza neta y aceleración horizontal
  // Si F > fr => aceleración positiva hacia la derecha
  // Si F == fr => a = 0 (MRU si ya venía con velocidad)
  // Si F < fr => frena hasta detenerse (a = (F - fr) / m mientras v > 0)
  const netForceN = appliedForceN - frictionN;
  const accelMs2 = netForceN / massKg; // e.g. (50 - 10) / 40 = 1.0 m/s^2

  // Animación continua con integración temporal
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTimestamp = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.1, (now - lastTimestamp) / 1000);
        lastTimestamp = now;

        setVelocity((prevV) => {
          let newV = prevV + accelMs2 * dt;
          if (newV < 0) newV = 0; // No retrocede por rozamiento seco
          return newV;
        });

        setPosX((prevX) => {
          let nextX = prevX + velocity * dt * 45; // Escala gráfica px
          if (nextX > 380) nextX = 0; // Wrap around
          return nextX;
        });

        setSimTime((prevT) => prevT + dt);
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, accelMs2, velocity]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
    setPosX(0);
    setVelocity(0);
    setAppliedForceN(50);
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

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 - PLANO HORIZONTAL CON ROZAMIENTO, BLOQUE Y FUERZAS
      // =======================================================================
      const groundY = height * 0.65;
      const blockW = isCompact ? 72 : 86;
      const blockH = 64;

      // Posición del bloque
      const startX = isCompact ? width * 0.15 : width * 0.2;
      const maxTravel = Math.max(0, width - startX - blockW - (isCompact ? 34 : 60));
      const currentBlockX = startX + (isCompact ? Math.min(posX, maxTravel) : posX);

      // 1. Superficie con rayado inferior
      drawSurfaceWithHatching(
        ctx,
        20,
        groundY,
        width - 20,
        isDark,
        isCompact ? 'Superficie Rugosa (fᵣ = 10 N)' : 'Superficie Horizontal Rugosa (fᵣ = 10 N constante)'
      );

      // 2. Bloque de 40 kg
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(currentBlockX, groundY - blockH, blockW, blockH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0369a1';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m = ${massKg} kg`, currentBlockX + blockW / 2, groundY - blockH / 2 - 2);
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('Bloque Deslizante', currentBlockX + blockW / 2, groundY - blockH / 2 + 13);
      ctx.restore();

      const blockCenterY = groundY - blockH / 2;

      // 3. Vector Fuerza Aplicada F horizontal hacia la derecha
      if (appliedForceN > 0) {
        const forceArrowLen = Math.min(130, Math.max(25, appliedForceN * 1.5));
        drawVectorArrow(
          ctx,
          currentBlockX + blockW,
          blockCenterY,
          currentBlockX + blockW + forceArrowLen,
          blockCenterY,
          '#0066cc',
          `F = ${appliedForceN} N`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }

      // 4. Vector Fuerza de Rozamiento f_r horizontal hacia la izquierda (en la base)
      if (frictionN > 0) {
        const frictionArrowLen = Math.min(70, Math.max(20, frictionN * 3));
        drawVectorArrow(
          ctx,
          currentBlockX,
          groundY - 3,
          currentBlockX - frictionArrowLen,
          groundY - 3,
          '#ef4444',
          `f_r = ${frictionN} N`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }

      // =======================================================================
      // CARRIL CINEMÁTICO SUPERIOR DEDICADO (REGLA DE ORO #5: DESACOPLADO)
      // =======================================================================
      const trackY = height * 0.22;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(30, trackY);
      ctx.lineTo(width - 30, trackY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact ? 'CARRIL CINEMÁTICO EXTERIOR' : 'CARRIL CINEMÁTICO DEDICADO EXTERIOR (ACELERACIÓN Y VELOCIDAD)',
        isCompact ? 16 : 35,
        trackY - 18
      );

      // Vector Aceleración a sobre el bloque en el carril superior
      const trackBlockCenterX = currentBlockX + blockW / 2;
      if (Math.abs(accelMs2) > 0.05) {
        const aLen = Math.min(120, Math.max(20, Math.abs(accelMs2) * 55));
        const aTargetX = accelMs2 > 0 ? trackBlockCenterX + aLen : trackBlockCenterX - aLen;
        const aColor = accelMs2 > 0 ? '#10b981' : '#f97316';
        drawVectorArrow(
          ctx,
          trackBlockCenterX,
          trackY,
          aTargetX,
          trackY,
          aColor,
          `a = ${accelMs2.toFixed(2)} m/s²`,
          { labelPosition: 'below', labelOffset: 12 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('a = 0 m/s² (MRU o Equilibrio)', trackBlockCenterX, trackY - 8);
        ctx.beginPath();
        ctx.arc(trackBlockCenterX, trackY, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vector Velocidad v debajo del carril si está en movimiento
      if (velocity > 0.1) {
        const vLen = Math.min(80, Math.max(15, velocity * 15));
        drawVectorArrow(
          ctx,
          trackBlockCenterX,
          trackY + 22,
          trackBlockCenterX + vLen,
          trackY + 22,
          '#a855f7',
          `v = ${velocity.toFixed(2)} m/s`,
          { labelPosition: 'right', labelOffset: 12 }
        );
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL CON EJES CANÓNICOS DESACOPLADOS
      // =======================================================================
      const dclCenterX = width * 0.48;
      const dclCenterY = height * 0.54;
      const blockW = isCompact ? 68 : 80;
      const blockH = isCompact ? 52 : 60;

      // Ejes canónicos
      ctx.save();
      ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      // Eje X
      ctx.beginPath();
      ctx.moveTo(Math.max(12, dclCenterX - (isCompact ? 115 : 140)), dclCenterY);
      ctx.lineTo(Math.min(width - 12, dclCenterX + (isCompact ? 115 : 160)), dclCenterY);
      ctx.stroke();
      // Eje Y
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - 120);
      ctx.lineTo(dclCenterX, dclCenterY + 120);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('+Y (Normal)', dclCenterX + 10, dclCenterY - 110);
      if (isCompact) {
        ctx.textAlign = 'right';
        ctx.fillText('+X', Math.min(width - 12, dclCenterX + 115), dclCenterY - 8);
      } else {
        ctx.fillText('+X (Movimiento)', dclCenterX + 130, dclCenterY - 8);
      }
      ctx.restore();

      // Título DCL
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = `bold ${isCompact ? 11.5 : 13}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'DCL: Bloque Aislado (40 kg)' : 'DCL Canónico: Bloque Aislado (m = 40 kg)',
        isCompact ? width / 2 : dclCenterX,
        dclCenterY - 150
      );

      // Bloque aislado central
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dclCenterX - blockW / 2, dclCenterY - blockH / 2, blockW, blockH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Bloque', dclCenterX, dclCenterY - 2);
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('40 kg', dclCenterX, dclCenterY + 12);
      ctx.restore();

      // 4 Fuerzas canónicas del DCL:
      // 1. Fuerza Normal N = 400 N vertical arriba
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY - blockH / 2,
        dclCenterX,
        dclCenterY - blockH / 2 - 75,
        '#10b981',
        `N = ${normalN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 2. Peso P = 400 N vertical abajo
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY + blockH / 2,
        dclCenterX,
        dclCenterY + blockH / 2 + 75,
        '#ef4444',
        `P = ${weightN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 3. Fuerza Aplicada F horizontal derecha
      if (appliedForceN > 0) {
        const forceLen = Math.min(isCompact ? 62 : 130, Math.max(25, appliedForceN * 1.6));
        drawVectorArrow(
          ctx,
          dclCenterX + blockW / 2,
          dclCenterY,
          dclCenterX + blockW / 2 + forceLen,
          dclCenterY,
          '#0066cc',
          `F = ${appliedForceN} N`,
          { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
        );
      }

      // 4. Fuerza de Rozamiento f_r horizontal izquierda
      if (frictionN > 0) {
        const frLen = Math.min(isCompact ? 50 : 80, Math.max(25, frictionN * 3.5));
        drawVectorArrow(
          ctx,
          dclCenterX - blockW / 2,
          dclCenterY,
          dclCenterX - blockW / 2 - frLen,
          dclCenterY,
          '#ef4444',
          `f_r = ${frictionN} N`,
          { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 10 : 16 }
        );
      }

      // Carril de aceleración exterior desacoplado superior en DCL
      const dclTrackY = height * 0.16;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(isCompact ? 16 : 40, dclTrackY);
      ctx.lineTo(width - (isCompact ? 16 : 40), dclTrackY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact ? 'CARRIL EXTERIOR (ACELERACIÓN)' : 'CARRIL EXTERIOR: ACELERACIÓN CINEMÁTICA RESULTANTE (CERO VECTOR EN EL CUERPO)',
        isCompact ? 16 : 45,
        dclTrackY - 18
      );

      if (Math.abs(accelMs2) > 0.05) {
        const dclALen = Math.min(110, Math.max(20, Math.abs(accelMs2) * 55));
        const dclATargetX = accelMs2 > 0 ? dclCenterX + dclALen : dclCenterX - dclALen;
        const dclAColor = accelMs2 > 0 ? '#10b981' : '#f97316';
        drawVectorArrow(
          ctx,
          dclCenterX,
          dclTrackY,
          dclATargetX,
          dclTrackY,
          dclAColor,
          `a = ${accelMs2.toFixed(2)} m/s²`,
          { labelPosition: 'below', labelOffset: 12 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('a = 0 m/s²', dclCenterX, dclTrackY - 8);
      }
      ctx.restore();
    }
  }, [appliedForceN, frictionN, massKg, normalN, weightN, accelMs2, velocity, posX, simTime, viewMode, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Controles de barra superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mr-1">
            Presets:
          </span>
          <button
            type="button"
            onClick={() => setAppliedForceN(50)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              appliedForceN === 50
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            F = 50 N (Cátedra: a = 1 m/s²)
          </button>
          <button
            type="button"
            onClick={() => setAppliedForceN(10)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              appliedForceN === 10
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            F = 10 N (MRU: a = 0)
          </button>
          <button
            type="button"
            onClick={() => setAppliedForceN(0)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              appliedForceN === 0
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            F = 0 N (Frenado)
          </button>
        </div>

        {/* Conmutador y herramientas */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            {viewMode === 'real' ? 'Ver DCL Canónico' : 'Ver Montaje 1:1'}
          </button>
          <button
            type="button"
            onClick={() => setShowHud(!showHud)}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title={showHud ? 'Ocultar HUD' : 'Mostrar HUD'}
          >
            {showHud ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-500" /> : <Play className="w-3.5 h-3.5 text-emerald-500" />}
            {isPlaying ? 'Pausar' : 'Simular'}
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
      </div>

      {/* Slider interactivo de fuerza aplicada F */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Sliders className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Fuerza Aplicada F:</span>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={appliedForceN}
          onChange={(e) => setAppliedForceN(parseInt(e.target.value, 10))}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {appliedForceN} N
        </span>
      </div>

      {/* Canvas con altura garantizada */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría HUD Flotante */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
              <span className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Telemetría de Dinámica
              </span>
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase">Problema 38</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza Aplicada F:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{appliedForceN} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza de Rozamiento f_r:</span>
              <span className="font-bold text-red-600 dark:text-red-400">{frictionN} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza Resultante ΣF_x:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{netForceN} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Masa Inercial m:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{massKg} kg</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-emerald-700 dark:text-emerald-300">Aceleración a = ΣF/m:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{accelMs2.toFixed(2)} m/s²</span>
            </div>
            {isPlaying && (
              <div className="flex justify-between">
                <span className="text-purple-700 dark:text-purple-300">Velocidad Instantánea v:</span>
                <span className="font-bold text-purple-700 dark:text-purple-400">{velocity.toFixed(2)} m/s</span>
              </div>
            )}
          </div>
        )}
    </div>
  );
};
