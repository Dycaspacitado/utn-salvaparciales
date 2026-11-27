import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DownwardAnglePushSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Play, Pause, Activity, Zap } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface DownwardAnglePushCanvasProps {
  config?: DownwardAnglePushSimulationConfig;
}

export const DownwardAnglePushCanvas: React.FC<DownwardAnglePushCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos del Problema 44
  const massKg = config?.massKg ?? 4;
  const vertAngleDeg = config?.vertAngleDeg ?? 30; // Ángulo con la VERTICAL hacia abajo
  const g = 10;

  const thetaRad = (vertAngleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad); // sin(30°) = 0.5
  const cosTheta = Math.cos(thetaRad); // cos(30°) = 0.8660

  // Coeficiente dinámico deducido en las partes a y b:
  // Parte a: a = 0.5 m/s², fr = 20 N => F·sin(30°) - 20 = 4·0.5 = 2 => 0.5 F = 22 => F = 44 N
  // Parte b: N = 4·10 + 44·cos(30°) = 40 + 38.105 = 78.105 N => mu_c = 20 / 78.105 = 0.256
  // Parte c: a = 0 => F'·sin(30°) = mu_c·(40 + F'·cos(30°)) => F' = 36.8 N
  const muC = 20 / (40 + 44 * cosTheta); // ~0.25606

  const fAccel = 44; // N
  const nAccel = 40 + fAccel * cosTheta; // 78.105 N
  const frAccel = 20; // N
  const aAccel = 0.5; // m/s²

  const fMru = (40 * muC) / (sinTheta - muC * cosTheta); // ~36.82 N
  const nMru = 40 + fMru * cosTheta; // ~71.89 N
  const frMru = muC * nMru; // ~18.41 N
  const aMru = 0; // m/s²

  // Estado interactivo
  const [activeMode, setActiveMode] = useState<'accelerated' | 'mru'>(
    config?.activeMode ?? 'accelerated'
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  const [pos, setPos] = useState<number>(0);
  const [vel, setVel] = useState<number>(0);

  const currentF = activeMode === 'accelerated' ? fAccel : fMru;
  const currentN = activeMode === 'accelerated' ? nAccel : nMru;
  const currentFr = activeMode === 'accelerated' ? frAccel : frMru;
  const currentA = activeMode === 'accelerated' ? aAccel : aMru;
  const currentFx = currentF * sinTheta;
  const currentFy = currentF * cosTheta;

  // Animación continua
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (activeMode === 'accelerated') {
          setVel((prevV) => prevV + currentA * dt);
          setPos((prevX) => {
            const nextX = prevX + (vel + 0.5 * currentA * dt) * dt * 40;
            if (nextX > 250) {
              setVel(0);
              return 0;
            }
            return nextX;
          });
        } else {
          // MRU
          setPos((prevX) => {
            const nextX = prevX + 1.2 * dt * 45;
            return nextX > 250 ? 0 : nextX;
          });
        }

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, activeMode, currentA, vel]);

  const handleReset = () => {
    setIsPlaying(false);
    setPos(0);
    setVel(0);
  };

  const handleToggleMode = (mode: 'accelerated' | 'mru') => {
    setActiveMode(mode);
    setPos(0);
    setVel(0);
    setIsPlaying(false);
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
      // Empuje de la caja con ángulo de 30° con la vertical
      // =======================================================================
      const groundY = height * 0.74;
      const startX = isCompact ? 24 : width * 0.15;
      const boxW = isCompact ? 68 : 82;
      const boxH = isCompact ? 48 : 58;
      const maxTravel = Math.max(0, width - startX - boxW - (isCompact ? 48 : 80));
      const boxX = startX + Math.min(pos, maxTravel);
      const boxY = groundY - boxH;

      // 1. Superficie horizontal
      drawSurfaceWithHatching(
        ctx,
        Math.max(12, startX - 40),
        groundY,
        isCompact ? width - 16 : width * 0.88,
        isDark,
        isCompact
          ? `Piso Rugoso (μc = 0,256 · ${activeMode === 'accelerated' ? 'a = 0,5' : 'MRU'})`
          : `Piso Horizontal Rugoso (μc = 0,256 · ${activeMode === 'accelerated' ? 'a = 0,5 m/s²' : 'MRU a = 0'})`
      );

      // 2. Caja
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m = 4 kg', boxX + boxW / 2, boxY + boxH / 2);

      // 3. Vector Fuerza Aplicada F: entra empujando desde la esquina superior izquierda
      // o sale desde el centro de la caja hacia adelante-abajo formando 30° CON LA VERTICAL
      const centerBoxX = boxX + boxW / 2;
      const centerBoxY = boxY + boxH / 2;

      // Vector empujando: dirección (sin(30°), cos(30°))
      const fVecLen = 95;
      const fEndX = centerBoxX + fVecLen * sinTheta;
      const fEndY = centerBoxY + fVecLen * cosTheta;

      // Línea vertical punteada de referencia (para resaltar que el ángulo es con la vertical)
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(centerBoxX, centerBoxY);
      ctx.lineTo(centerBoxX, centerBoxY + 85);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arco de 30° con la vertical
      ctx.beginPath();
      ctx.arc(centerBoxX, centerBoxY, 38, Math.PI / 2 - thetaRad, Math.PI / 2, false);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('30° vertical', centerBoxX + 10, centerBoxY + 48);

      // Flecha de fuerza F
      drawVectorArrow(
        ctx,
        centerBoxX,
        centerBoxY,
        fEndX,
        fEndY,
        '#38bdf8',
        `F = ${currentF.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 4. Carril cinemático superior exterior (REGLA DE ORO #5)
      const trackY = height * 0.22;
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(startX, trackY);
      ctx.lineTo(Math.min(width - 20, startX + 280), trackY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'CARRIL EXTERIOR' : 'CARRIL CINEMÁTICO DEDICADO EXTERIOR', startX, trackY - 16);

      if (activeMode === 'accelerated') {
        drawVectorArrow(
          ctx,
          startX + 20,
          trackY,
          startX + 100,
          trackY,
          '#ef4444',
          'a = 0,50 m/s²',
          { labelPosition: 'below', labelOffset: 12 }
        );
      } else {
        drawVectorArrow(
          ctx,
          startX + 20,
          trackY,
          startX + 100,
          trackY,
          '#10b981',
          'v = cte (a = 0)',
          { labelPosition: 'below', labelOffset: 12 }
        );
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO DCL: DIAGRAMA DE CUERPO LIBRE DESACOPLADO (REGLA DE ORO #5)
      // Cero superposición, etiquetas periféricas con labelPosition: 'end' y labelOffset: 16
      // =======================================================================
      const dclCenterX = width * 0.50;
      const dclCenterY = isCompact ? height * 0.55 : height * 0.50;
      const axSpanX = isCompact ? 118 : 180;
      const axSpanY = isCompact ? 132 : 160;

      // Ejes coordenados canónicos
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

      // Caja aislada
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

      // 1. Normal N hacia arriba = currentN (78.1 N o 71.9 N)
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY - bh / 2,
        dclCenterX,
        dclCenterY - (isCompact ? 115 : 145),
        '#10b981',
        `N = ${currentN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 2. Peso P = 40 N hacia abajo (descentrado a la izquierda para evitar solape)
      drawVectorArrow(
        ctx,
        dclCenterX - 14,
        dclCenterY + bh / 2,
        dclCenterX - 14,
        dclCenterY + (isCompact ? 95 : 115),
        '#ef4444',
        'P = 40 N',
        { labelPosition: isCompact ? 'left' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // 3. Fuerza aplicada oblicua F con ángulo 30° con la VERTICAL
      const fVecLen = isCompact ? 95 : 135;
      const fEndX = dclCenterX + fVecLen * sinTheta;
      const fEndY = dclCenterY + fVecLen * cosTheta;

      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        fEndX,
        fEndY,
        '#38bdf8',
        `F = ${currentF.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Arco de 30° con la vertical
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 50, Math.PI / 2 - thetaRad, Math.PI / 2, false);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('30° c/vertical', dclCenterX + 10, dclCenterY + 65);

      // Componente F_x = F·sen(30°) horizontal hacia la derecha
      drawVectorArrow(
        ctx,
        dclCenterX + bw / 2,
        dclCenterY,
        dclCenterX + (isCompact ? 76 : 95),
        dclCenterY,
        '#0284c7',
        `F_x = ${currentFx.toFixed(1)} N`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // Componente F_y = F·cos(30°) vertical hacia abajo (descentrado a la derecha)
      drawVectorArrow(
        ctx,
        dclCenterX + 14,
        dclCenterY + bh / 2,
        dclCenterX + 14,
        dclCenterY + (isCompact ? 82 : 105),
        '#0284c7',
        `F_y = ${currentFy.toFixed(1)} N`,
        { labelPosition: isCompact ? 'right' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // 4. Rozamiento f_r hacia la izquierda
      drawVectorArrow(
        ctx,
        dclCenterX - bw / 2,
        dclCenterY,
        dclCenterX - (isCompact ? 78 : 110),
        dclCenterY,
        '#f59e0b',
        `f_r = ${currentFr.toFixed(1)} N`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // Carril exterior de aceleración
      const carrilX = isCompact ? width * 0.76 : width * 0.82;
      const carrilY = isCompact ? 28 : 55;
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CARRIL EXTERIOR', carrilX, carrilY);
      if (activeMode === 'accelerated') {
        drawVectorArrow(
          ctx,
          carrilX - 35,
          carrilY + 20,
          carrilX + 35,
          carrilY + 20,
          '#ef4444',
          'a = 0,5 m/s²',
          { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 12 : 16 }
        );
      } else {
        drawVectorArrow(
          ctx,
          carrilX - 35,
          carrilY + 20,
          carrilX + 35,
          carrilY + 20,
          '#10b981',
          'v = cte (a = 0)',
          { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 12 : 16 }
        );
      }
      ctx.restore();
    }
  }, [viewMode, activeMode, currentF, currentN, currentFr, currentFx, currentFy, pos, isPlaying, thetaRad, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        {/* Selector de Casos: Acelerado vs MRU */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleToggleMode('accelerated')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeMode === 'accelerated'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d]'
            }`}
          >
            a) y b) Acelerado (a = 0,5 m/s²)
          </button>
          <button
            type="button"
            onClick={() => handleToggleMode('mru')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeMode === 'mru'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d]'
            }`}
          >
            c) Velocidad Constante (MRU)
          </button>
        </div>

        {/* Conmutador y Controles */}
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

      {/* Alerta didáctica: Ángulo con la vertical */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs font-mono text-amber-800 dark:text-amber-300">
        <Zap className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
        <span>
          <strong>Clave Pedagógica:</strong> El ángulo de 30° es con la <em>VERTICAL</em> descendente: F_x = F·sen(30°) y F_y = F·cos(30°).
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
                <Activity className="w-3.5 h-3.5" /> Telemetría Problema 44
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">
                {activeMode === 'accelerated' ? 'Acelerado' : 'MRU'}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Ángulo con la Vertical:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">30° (F_x = 0,5 F)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Aceleración a:</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">{currentA.toFixed(2)} m/s²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento f_r:</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{currentFr.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Normal N = P + F_y:</span>
              <span className="font-bold text-purple-700 dark:text-purple-300">{currentN.toFixed(1)} N</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-sky-700 dark:text-sky-300 font-bold">Fuerza Aplicada F:</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">{currentF.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-700 dark:text-emerald-300 font-bold">Coeficiente μ_c:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">0,256</span>
            </div>
          </div>
        )}
    </div>
  );
};
