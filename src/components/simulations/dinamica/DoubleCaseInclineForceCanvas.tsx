import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DoubleCaseInclineForceSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface DoubleCaseInclineForceCanvasProps {
  config?: DoubleCaseInclineForceSimulationConfig;
}

export const DoubleCaseInclineForceCanvas: React.FC<DoubleCaseInclineForceCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const massKg = config?.massKg ?? 40; // 40 kg
  const g = 10; // m/s^2 canónico
  const weightP = massKg * g; // 400 N
  const inclineDeg = config?.angleDeg ?? 30; // 30°
  const inclineRad = (inclineDeg * Math.PI) / 180;

  // Caso I vs Caso II
  const [activeCase, setActiveCase] = useState<'I' | 'II'>(config?.activeCase ?? 'I');

  // Modo de visualización: Montaje 1:1 vs DCL Ejes X'-Y'
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');

  // Magnitud de la fuerza horizontal (300 N oficial)
  const [forceMag, setForceMag] = useState<number>(config?.forceN ?? 300);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Componentes del peso sobre los ejes de la rampa:
  // Eje X': paralelo a la rampa, positivo hacia ARRIBA
  // Eje Y': perpendicular a la rampa, positivo hacia AFUERA (normal)
  const P_x = -weightP * Math.sin(inclineRad); // -400 * sin(30°) = -200 N (hacia abajo)
  const P_y = -weightP * Math.cos(inclineRad); // -400 * cos(30°) = -346.41 N (aprieta la rampa)

  // En Caso I: F empuja horizontalmente a la derecha (hacia la rampa)
  //   F_x = +F * cos(30°), F_y = -F * sin(30°) (comprime la rampa)
  // En Caso II: F tira horizontalmente a la izquierda (hacia afuera)
  //   F_x = -F * cos(30°), F_y = +F * sin(30°) (alivia la rampa)
  const isCase1 = activeCase === 'I';
  const F_x = isCase1 ? forceMag * Math.cos(inclineRad) : -forceMag * Math.cos(inclineRad);
  const F_y = isCase1 ? -forceMag * Math.sin(inclineRad) : +forceMag * Math.sin(inclineRad);

  // Reacción Normal: R_N + P_y + F_y = 0  =>  R_N = -P_y - F_y
  // Caso I:  R_N = 346.41 - (-150) = 496.41 N ≈ 496.4 N
  // Caso II: R_N = 346.41 - (+150) = 196.41 N ≈ 196.4 N
  const normalRN = Math.max(0, -P_y - F_y);

  // Fuerza resultante paralela a la rampa:
  // Caso I:  F_net = 259.81 - 200 = +59.81 N => a = +1.495 m/s² ≈ +1.5 m/s² (hacia arriba)
  // Caso II: F_net = -259.81 - 200 = -459.81 N => a = -11.495 m/s² ≈ -11.5 m/s² (hacia abajo)
  const netForceParallel = F_x + P_x;
  const accelParallel = netForceParallel / massKg; // con signo respecto a X' (+ sube, - baja)

  // Cinemática a lo largo de la rampa partiendo del reposo
  // s(t) = 0.5 * a * t^2
  // v(t) = a * t
  const currentVel = accelParallel * simTime;
  const currentDisp = 0.5 * accelParallel * simTime * simTime;

  // Loop de simulación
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

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1
      // =======================================================================
      const groundY = height - 60;
      const rampMaxH = Math.min(height * 0.52, 240);
      const rampLength = rampMaxH / Math.sin(inclineRad);
      const rampOriginX = 70;
      const rampOriginY = groundY;

      const rampTopX = rampOriginX + rampLength * Math.cos(inclineRad);
      const rampTopY = groundY - rampMaxH;

      // Superficie inclinada
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(rampOriginX, rampOriginY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX, rampOriginY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Suelo horizontal con rayado técnico
      drawSurfaceWithHatching(ctx, 40, rampOriginY, width - 40, isDark);

      // Ángulo de la rampa 30°
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(rampOriginX, rampOriginY, 45, 0, -inclineRad, true);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('30°', rampOriginX + 52, rampOriginY - 14);

      // Posición del bloque sobre la rampa
      // Base s0 a mitad de rampa
      const baseFraction = isCase1 ? 0.35 : 0.65; // Caso I sube desde abajo; Caso II baja desde arriba
      const pixelScale = 18; // px por metro
      const sClamped = Math.max(-2, Math.min(6, currentDisp));
      const sPosFraction = Math.max(0.12, Math.min(0.88, baseFraction + (sClamped * pixelScale) / rampLength));

      const blockCenterDist = rampLength * sPosFraction;
      const blockCenterX = rampOriginX + blockCenterDist * Math.cos(inclineRad);
      const blockCenterY = rampOriginY - blockCenterDist * Math.sin(inclineRad);

      const blockW = 60;
      const blockH = 40;

      // Dibujar bloque orientado
      ctx.save();
      ctx.translate(blockCenterX, blockCenterY);
      ctx.rotate(-inclineRad);

      // Sombra proyectada
      ctx.fillStyle = isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.15)';
      ctx.fillRect(-blockW / 2 + 3, blockH / 2 - 2, blockW, 4);

      // Cuerpo del bloque
      ctx.fillStyle = isDark ? '#0284c7' : '#38bdf8';
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-blockW / 2, -blockH / 2, blockW, blockH, 5);
      ctx.fill();
      ctx.stroke();

      // Rótulo de la masa
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m = 40 kg', 0, 0);

      ctx.restore();

      // =======================================================================
      // FUERZAS EN MONTAJE FÍSICO (Anclaje periférico, cero superposición)
      // =======================================================================
      const forceScale = 0.28; // px / N

      // 1. Peso P = 400 N vertical hacia abajo
      const pLen = weightP * forceScale;
      drawVectorArrow(
        ctx,
        blockCenterX,
        blockCenterY,
        blockCenterX,
        blockCenterY + pLen,
        '#ef4444',
        'P = 400 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 2. Reacción Normal R_N perpendicular a la rampa (hacia afuera)
      const normalAngle = -inclineRad - Math.PI / 2;
      const rnLen = normalRN * forceScale;
      const rnTargetX = blockCenterX + rnLen * Math.cos(normalAngle);
      const rnTargetY = blockCenterY + rnLen * Math.sin(normalAngle);
      drawVectorArrow(
        ctx,
        blockCenterX,
        blockCenterY,
        rnTargetX,
        rnTargetY,
        '#10b981',
        `R_N = ${normalRN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 3. Fuerza aplicada F horizontal (300 N)
      const fLen = forceMag * forceScale;
      if (isCase1) {
        // Caso I: Horizontal hacia la derecha
        drawVectorArrow(
          ctx,
          blockCenterX - fLen,
          blockCenterY,
          blockCenterX,
          blockCenterY,
          '#6366f1',
          `F = ${forceMag} N (derecha)`,
          { labelPosition: 'left', labelOffset: 20 }
        );
      } else {
        // Caso II: Horizontal hacia la izquierda
        drawVectorArrow(
          ctx,
          blockCenterX,
          blockCenterY,
          blockCenterX - fLen,
          blockCenterY,
          '#ec4899',
          `F = ${forceMag} N (izquierda)`,
          { labelPosition: 'end', labelOffset: 18 }
        );
      }

      // =======================================================================
      // REGLA DE ORO #5: CARRIL CINEMÁTICO DEDICADO (Fuera del cuerpo)
      // =======================================================================
      const laneDist = 65; // distancia perpendicular fuera del cuerpo
      const laneNormAngle = -inclineRad - Math.PI / 2;
      const laneBaseX = blockCenterX + laneDist * Math.cos(laneNormAngle);
      const laneBaseY = blockCenterY + laneDist * Math.sin(laneNormAngle);

      // Eje del carril cinemático paralelo a la rampa
      const accelDir = accelParallel >= 0 ? 1 : -1;
      const aLen = Math.min(80, Math.abs(accelParallel) * 6);
      const aTargetX = laneBaseX + aLen * Math.cos(-inclineRad) * accelDir;
      const aTargetY = laneBaseY + aLen * Math.sin(-inclineRad) * accelDir;

      // Carril guía
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(laneBaseX - 40 * Math.cos(-inclineRad), laneBaseY - 40 * Math.sin(-inclineRad));
      ctx.lineTo(laneBaseX + 90 * Math.cos(-inclineRad), laneBaseY + 90 * Math.sin(-inclineRad));
      ctx.stroke();
      ctx.restore();

      // Vector aceleración en su carril exclusivo
      drawVectorArrow(
        ctx,
        laneBaseX,
        laneBaseY,
        aTargetX,
        aTargetY,
        '#eab308',
        `a = ${Math.abs(accelParallel).toFixed(2)} m/s²`,
        {
          labelPosition: 'end',
          labelOffset: 16,
          subLabel: accelParallel >= 0 ? '(Sube rampa)' : '(Baja rampa)',
        }
      );
    } else {
      // =======================================================================
      // MODO 2: DCL CANÓNICO EJES X'-Y' (Alineado con el plano)
      // =======================================================================
      const originX = width * 0.44;
      const originY = height * 0.52;
      const axisLen = 170;

      // Ejes coordenados X' e Y' rotados 30°
      ctx.save();
      ctx.translate(originX, originY);
      ctx.rotate(-inclineRad);

      // Eje X'
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(-axisLen, 0);
      ctx.lineTo(axisLen, 0);
      ctx.stroke();

      // Eje Y'
      ctx.beginPath();
      ctx.moveTo(0, axisLen * 0.85);
      ctx.lineTo(0, -axisLen);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulos de ejes
      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.fillText('+X\' (Paralelo ↑)', axisLen - 15, -12);
      ctx.fillText('+Y\' (Normal)', 10, -axisLen + 15);

      // Cuerpo puntual en el origen
      ctx.fillStyle = isDark ? '#0284c7' : '#38bdf8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Vectores de fuerza proyectados en X'-Y'
      const scale = 0.26;

      // 1. Reacción Normal R_N a lo largo de +Y'
      const rnPx = normalRN * scale;
      drawVectorArrow(ctx, 0, 0, 0, -rnPx, '#10b981', `R_N = ${normalRN.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // 2. Componente de peso P_x' hacia -X'
      const pxPx = Math.abs(P_x) * scale;
      drawVectorArrow(ctx, 0, 0, -pxPx, 0, '#ef4444', `P_x' = ${Math.abs(P_x).toFixed(0)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
        subLabel: 'P·sen(30°)',
      });

      // 3. Componente de peso P_y' hacia -Y'
      const pyPx = Math.abs(P_y) * scale;
      drawVectorArrow(ctx, 0, 0, 0, pyPx, '#ef4444', `P_y' = ${Math.abs(P_y).toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
        subLabel: 'P·cos(30°)',
      });

      // 4. Componentes de F según el Caso
      if (isCase1) {
        // Caso I: F_x' hacia +X', F_y' hacia -Y' (comprime)
        const fxPx = Math.abs(F_x) * scale;
        const fyPx = Math.abs(F_y) * scale;
        drawVectorArrow(ctx, 0, 0, fxPx, 0, '#6366f1', `F_x' = ${fxPx / scale | 0} N`, {
          labelPosition: 'end',
          labelOffset: 16,
          subLabel: 'F·cos(30°)',
        });
        // F_y' empuja hacia -Y'
        drawVectorArrow(ctx, 0, 0, 0, fyPx, '#818cf8', `F_y' = ${fyPx / scale | 0} N`, {
          labelPosition: 'end',
          labelOffset: 16,
          subLabel: 'F·sen(30°)',
        });
      } else {
        // Caso II: F_x' hacia -X', F_y' hacia +Y' (alivia)
        const fxPx = Math.abs(F_x) * scale;
        const fyPx = Math.abs(F_y) * scale;
        drawVectorArrow(ctx, 0, 0, -fxPx, 0, '#ec4899', `F_x' = ${fxPx / scale | 0} N`, {
          labelPosition: 'end',
          labelOffset: 16,
          subLabel: 'F·cos(30°)',
        });
        drawVectorArrow(ctx, 0, 0, 0, -fyPx, '#f472b6', `F_y' = ${fyPx / scale | 0} N`, {
          labelPosition: 'end',
          labelOffset: 16,
          subLabel: 'F·sen(30°)',
        });
      }

      ctx.restore();

      // Carril de Aceleración en panel DCL (separado a la derecha)
      const dclLaneX = width * 0.82;
      const dclLaneY = height * 0.45;
      const aSign = accelParallel >= 0 ? -1 : 1;
      const aDclLen = Math.min(100, Math.abs(accelParallel) * 8);

      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclLaneX - 50, dclLaneY - 80, 100, 160, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CARRIL CINEMÁTICO', dclLaneX, dclLaneY - 62);
      ctx.fillText('EJE X\'', dclLaneX, dclLaneY - 50);

      drawVectorArrow(
        ctx,
        dclLaneX,
        dclLaneY,
        dclLaneX,
        dclLaneY + aDclLen * aSign,
        '#eab308',
        `a = ${Math.abs(accelParallel).toFixed(2)} m/s²`,
        {
          labelPosition: 'end',
          labelOffset: 16,
          subLabel: accelParallel >= 0 ? '(+ Hacia arriba)' : '(- Hacia abajo)',
        }
      );
      ctx.restore();
    }
  }, [viewMode, activeCase, forceMag, normalRN, accelParallel, currentDisp, isCase1, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector de Vista y Selector de Caso I / Caso II */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-slate-100 dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        {/* Toggle Caso I vs Caso II */}
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#23201d] p-1 rounded-xl border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => {
              setActiveCase('I');
              handleReset();
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeCase === 'I'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            Caso I: F Derecha (a = 1,5 m/s² ↑)
          </button>
          <button
            onClick={() => {
              setActiveCase('II');
              handleReset();
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeCase === 'II'
                ? 'bg-pink-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            Caso II: F Izquierda (a = 11,5 m/s² ↓)
          </button>
        </div>

        {/* Toggle Multi-Vista 1:1 vs DCL */}
        <div className="flex items-center gap-1 bg-white dark:bg-[#23201d] p-1 rounded-xl border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode('real')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Montaje 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            DCL Canónico Ejes X'-Y'
          </button>
        </div>
      </div>

      {/* Canvas Container: ALTURA FIJA GARANTIZADA w-full h-[540px] sm:h-[600px] lg:h-[640px] */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD de Telemetría Dinámica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Telemetría {activeCase === 'I' ? 'Caso I' : 'Caso II'}</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                θ = 30° | m = 40 kg
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Aplicada:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{forceMag} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Normal R_N:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{normalRN.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{Math.abs(accelParallel).toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Sentido Dinámico:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{accelParallel >= 0 ? '↑ Asciende' : '↓ Desciende'}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tiempo Simulado:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">{simTime.toFixed(2)} s</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Velocidad v(t):</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">{Math.abs(currentVel).toFixed(2)} m/s</span>
              </div>
            </div>
          </div>
        )}

      {/* Controles de Simulación y Ajustes */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Presets Canónicos */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => {
              setActiveCase('I');
              setForceMag(300);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              activeCase === 'I' && forceMag === 300
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Caso I: 300 N (R_N = 496,4 N)
          </button>
          <button
            onClick={() => {
              setActiveCase('II');
              setForceMag(300);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              activeCase === 'II' && forceMag === 300
                ? 'bg-pink-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Caso II: 300 N (R_N = 196,4 N)
          </button>
        </div>

        {/* Sliders y Botones */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <input
              type="range"
              min="100"
              max="600"
              step="10"
              value={forceMag}
              onChange={(e) => {
                setForceMag(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-24 sm:w-28 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {forceMag} N
            </span>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
              showHud
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
                : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500'
            }`}
            title="Conmutar Telemetría"
          >
            {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
          </button>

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
