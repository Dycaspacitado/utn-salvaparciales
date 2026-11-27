import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MovablePulleyMechanicalAdvantageSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff, Layers, Sliders, Scale } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface MovablePulleyMechanicalAdvantageCanvasProps {
  config?: MovablePulleyMechanicalAdvantageSimulationConfig;
}

export const MovablePulleyMechanicalAdvantageCanvas: React.FC<MovablePulleyMechanicalAdvantageCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const weightMN = config?.weightMN ?? 200; // 200 N (M = 20 kg)
  const weightSmallN = config?.weightSmallN ?? 50; // 50 N (m = 5 kg)
  const g = config?.g ?? 10; // 10 m/s^2

  const massM = weightMN / g; // 20 kg
  const massSmall = weightSmallN / g; // 5 kg

  // Dinámica analítica exacta:
  // P_M - 2T = M * a_M
  // T - P_m = m * a_m = m * (2 * a_M)
  // Multiplicando por 2: 2T - 2*P_m = 4*m * a_M
  // Sumando: P_M - 2*P_m = (M + 4*m) * a_M
  // a_M = (P_M - 2*P_m) / (M + 4*m) = (200 - 100) / (20 + 20) = 100 / 40 = 2.5 m/s^2
  const aM = (weightMN - 2 * weightSmallN) / (massM + 4 * massSmall); // 2.5 m/s^2
  const am = 2 * aM; // 5.0 m/s^2
  const tension = weightSmallN + massSmall * am; // 50 + 5*5 = 75 N

  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Desplazamientos cinemáticos
  const maxTime = 1.8;
  const dispM = 0.5 * aM * simTime * simTime; // baja
  const dispm = 0.5 * am * simTime * simTime; // sube (el doble)

  const vM = aM * simTime;
  const vm = am * simTime;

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
      // MONTAJE FÍSICO 1:1: SISTEMA DE POLEA FIJA Y POLEA MÓVIL
      // =======================================================================
      const ceilingY = 50;
      drawSurfaceWithHatching(ctx, 40, ceilingY, width - 40, isDark, 'Techo Rígido de Laboratorio');

      // Geometría del sistema
      const fixedPulleyRadius = 26;
      const movablePulleyRadius = 24;

      const fixedPulleyCenterX = width * 0.58;
      const fixedPulleyCenterY = ceilingY + 50;

      // Anclaje de la polea fija al techo
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(fixedPulleyCenterX, ceilingY);
      ctx.lineTo(fixedPulleyCenterX, fixedPulleyCenterY);
      ctx.stroke();

      // Cuerda fija anclada en el techo
      const anchorCeilingX = fixedPulleyCenterX - 2 * movablePulleyRadius;
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.beginPath();
      ctx.arc(anchorCeilingX, ceilingY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Desplazamiento visual en px:
      // Escala: 1 m = 35 px
      const pxScale = 32;
      const dispMPx = dispM * pxScale;
      const dispmPx = dispm * pxScale;

      // Posición de la polea móvil (desciende con M)
      const baseMovablePulleyY = ceilingY + 140;
      const movablePulleyCenterY = baseMovablePulleyY + dispMPx;
      const movablePulleyCenterX = anchorCeilingX + movablePulleyRadius;

      // Cuerda:
      // 1. Desde el anclaje del techo baja vertical al lado izquierdo de la polea móvil
      // 2. Abraza la polea móvil por abajo
      // 3. Sube por el lado derecho de la polea móvil hacia el lado izquierdo de la polea fija
      // 4. Abraza la polea fija por arriba
      // 5. Baja por el lado derecho de la polea fija y cuelga la masa m
      const ropeLeftX = anchorCeilingX;
      const ropeMidX = movablePulleyCenterX + movablePulleyRadius;
      const ropeRightX = fixedPulleyCenterX + fixedPulleyRadius;

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      // Segmento 1: Techo a polea móvil
      ctx.moveTo(ropeLeftX, ceilingY);
      ctx.lineTo(ropeLeftX, movablePulleyCenterY);
      // Arco inferior de la polea móvil
      ctx.arc(movablePulleyCenterX, movablePulleyCenterY, movablePulleyRadius, Math.PI, 0, true);
      // Segmento 2: Polea móvil a polea fija
      ctx.lineTo(fixedPulleyCenterX - fixedPulleyRadius, fixedPulleyCenterY);
      // Arco superior de la polea fija
      ctx.arc(fixedPulleyCenterX, fixedPulleyCenterY, fixedPulleyRadius, Math.PI, 0, false);

      // Posición vertical de la masa pequeña m (asciende)
      const baseSmallMassY = height - 120;
      const smallMassY = baseSmallMassY - dispmPx;
      // Segmento 3: Polea fija a masa m
      ctx.lineTo(ropeRightX, smallMassY);
      ctx.stroke();

      // Polea Fija (Superior)
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(fixedPulleyCenterX, fixedPulleyCenterY, fixedPulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(fixedPulleyCenterX, fixedPulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Polea Móvil (Inferior)
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(movablePulleyCenterX, movablePulleyCenterY, movablePulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(movablePulleyCenterX, movablePulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Varilla/gancho de suspensión del cuerpo M colgado del eje de la polea móvil
      const hookLen = 28;
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(movablePulleyCenterX, movablePulleyCenterY);
      ctx.lineTo(movablePulleyCenterX, movablePulleyCenterY + movablePulleyRadius + hookLen);
      ctx.stroke();

      // Bloque Pesado M (20 kg, 200 N)
      const massMW = 68;
      const massMH = 52;
      const massMY = movablePulleyCenterY + movablePulleyRadius + hookLen;
      ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.25)' : '#fee2e2';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(movablePulleyCenterX - massMW / 2, massMY, massMW, massMH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('M = 20 kg', movablePulleyCenterX, massMY + massMH / 2 - 2);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('(P(M) = 200 N)', movablePulleyCenterX, massMY + massMH / 2 + 12);

      // Bloque Ligero m (5 kg, 50 N)
      const massSmallW = 46;
      const massSmallH = 36;
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ropeRightX - massSmallW / 2, smallMassY, massSmallW, massSmallH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fde047' : '#b45309';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m = 5 kg', ropeRightX, smallMassY + massSmallH / 2 - 2);
      ctx.font = '8.5px "JetBrains Mono", monospace';
      ctx.fillText('(P(m) = 50 N)', ropeRightX, smallMassY + massSmallH / 2 + 10);

      // Carriles Cinemáticos Exteriores (Regla de Oro #5)
      // Carril para M (desciende con aM = 2.5 m/s^2) - a la izquierda de M
      const railMX = movablePulleyCenterX - massMW / 2 - 24;
      drawVectorArrow(
        ctx,
        railMX,
        massMY + 8,
        railMX,
        massMY + 42,
        '#ef4444',
        `a_M = 2.5 m/s²`,
        { labelPosition: 'left', labelOffset: 12, dashed: true }
      );

      // Carril para m (asciende con am = 5.0 m/s^2, el doble) - a la derecha de m
      const railmX = ropeRightX + massSmallW / 2 + 24;
      drawVectorArrow(
        ctx,
        railmX,
        smallMassY + 32,
        railmX,
        smallMassY - 14,
        '#10b981',
        `a_m = 5.0 m/s² (2 a_M)`,
        { labelPosition: 'right', labelOffset: 12, dashed: true }
      );

      // Etiquetas didácticas de las poleas
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillText('Polea Fija', fixedPulleyCenterX, fixedPulleyCenterY - fixedPulleyRadius - 6);
      ctx.fillText('Polea Móvil', movablePulleyCenterX, movablePulleyCenterY - movablePulleyRadius - 6);

    } else {
      // =======================================================================
      // MODO 2: DCL DE CUERPOS AISLADOS (CERO SUPERPOSICIÓN)
      // =======================================================================
      const colWidth = width / 3;
      const centerY = height * 0.48;

      // -----------------------------------------------------------------------
      // 1. DCL BLOQUE M + POLEA MÓVIL (Columna 1)
      // -----------------------------------------------------------------------
      const c1X = colWidth * 0.65;
      const bW = 64;
      const bH = 50;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.roundRect(c1X - bW / 2, centerY - bH / 2, bW, bH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CUERPO M', c1X, centerY - 2);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('(con Polea Móvil)', c1X, centerY + 12);

      // Dos fuerzas de tensión hacia arriba 2T (T en cada rama)
      drawVectorArrow(ctx, c1X - 16, centerY - bH / 2, c1X - 16, centerY - bH / 2 - 50, '#38bdf8', `T = 75 N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });
      drawVectorArrow(ctx, c1X + 16, centerY - bH / 2, c1X + 16, centerY - bH / 2 - 50, '#38bdf8', `T = 75 N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });

      // Peso gravitatorio hacia abajo P_M = 200 N
      drawVectorArrow(ctx, c1X, centerY + bH / 2, c1X, centerY + bH / 2 + 70, '#ef4444', `P_M = 200 N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });

      // Carril cinemático exterior a la derecha: a_M = 2.5 m/s^2 hacia abajo
      drawVectorArrow(
        ctx,
        c1X + bW / 2 + 25,
        centerY - 15,
        c1X + bW / 2 + 25,
        centerY + 35,
        '#ef4444',
        `a_M = 2.5 m/s²`,
        { labelPosition: 'right', labelOffset: 14, dashed: true }
      );
      ctx.restore();

      // -----------------------------------------------------------------------
      // 2. DCL CUERPO MENOR m (Columna 2)
      // -----------------------------------------------------------------------
      const c2X = colWidth * 1.65;
      const smW = 52;
      const smH = 42;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.2)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.roundRect(c2X - smW / 2, centerY - smH / 2, smW, smH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fde047' : '#b45309';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CUERPO m', c2X, centerY - 2);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('(m = 5 kg)', c2X, centerY + 12);

      // Tensión T = 75 N hacia arriba (T > P_m)
      drawVectorArrow(ctx, c2X, centerY - smH / 2, c2X, centerY - smH / 2 - 60, '#38bdf8', `T = 75 N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });

      // Peso gravitatorio hacia abajo P_m = 50 N
      drawVectorArrow(ctx, c2X, centerY + smH / 2, c2X, centerY + smH / 2 + 40, '#ef4444', `P_m = 50 N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });

      // Carril cinemático exterior a la derecha: a_m = 5.0 m/s^2 hacia arriba
      drawVectorArrow(
        ctx,
        c2X + smW / 2 + 25,
        centerY + 25,
        c2X + smW / 2 + 25,
        centerY - 25,
        '#10b981',
        `a_m = 5.0 m/s²`,
        { labelPosition: 'right', labelOffset: 14, dashed: true }
      );
      ctx.restore();

      // -----------------------------------------------------------------------
      // 3. DCL POLEA FIJA SUPERIOR (Columna 3)
      // -----------------------------------------------------------------------
      const c3X = colWidth * 2.65;
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(c3X, centerY, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('POLEA FIJA', c3X, centerY + 4);

      // Reacción de soporte del techo hacia arriba R = 2T = 150 N
      drawVectorArrow(ctx, c3X, centerY - 24, c3X, centerY - 24 - 65, '#f59e0b', `R_techo = 150 N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });

      // Tensiones hacia abajo
      drawVectorArrow(ctx, c3X - 16, centerY + 18, c3X - 16, centerY + 18 + 50, '#38bdf8', `T = 75 N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });
      drawVectorArrow(ctx, c3X + 16, centerY + 18, c3X + 16, centerY + 18 + 50, '#38bdf8', `T = 75 N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });
      ctx.restore();
    }
  }, [viewMode, simTime, dispM, dispm, aM, am, tension, weightMN, weightSmallN, massM, massSmall, g, isDark, resizeTick]);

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

        {/* HUD Telemetría Dinámica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Aparejo Potencial</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                a_m = 2 · a_M
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Acel. M (baja):</span>
                <span className="font-bold text-rose-500">{aM.toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Acel. m (sube):</span>
                <span className="font-bold text-emerald-500">{am.toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T cuerda:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{tension.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Soporte polea móvil:</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">2T = {(2 * tension).toFixed(0)} N</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              Por cada 1 cm que desciende M, la masa m asciende 2 cm.
            </div>
          </div>
        )}

      {/* Controles de Reproducción */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-xs"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pausa' : 'Simular Movimiento'}
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
              title="Reiniciar"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Tiempo t:</span>
            <input
              type="range"
              min="0"
              max={maxTime}
              step="0.02"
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
