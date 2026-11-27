import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InvertedMotionAtwoodSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff, FastForward } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface InvertedMotionAtwoodCanvasProps {
  config?: InvertedMotionAtwoodSimulationConfig;
}

export const InvertedMotionAtwoodCanvas: React.FC<InvertedMotionAtwoodCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 60; // 60 kg
  const m2 = config?.m2Kg ?? 40; // 40 kg
  const v0 = config?.v0Ms ?? -1.0; // -1 m/s (hacia la izquierda, alejándose de la polea)
  const g = config?.g ?? 10; // 10 m/s^2

  // Dinámica analítica exacta de cátedra
  const totalMass = m1 + m2; // 100 kg
  const p1 = m1 * g; // 600 N
  const p2 = m2 * g; // 400 N
  const accel = (m2 * g) / totalMass; // 4.0 m/s^2 hacia la derecha
  const tension = m1 * accel; // 240 N
  const tInversion = Math.abs(v0) / accel; // 0.25 s
  const maxSimTime = 1.2; // s

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cinemática en función del tiempo:
  // x(t) = v0 * t + 0.5 * a * t^2
  // v(t) = v0 + a * t
  const currentDispM = v0 * simTime + 0.5 * accel * simTime * simTime; // metros (negativo = izq, positivo = der)
  const currentVelMs = v0 + accel * simTime;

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
          if (next >= maxSimTime) {
            setIsPlaying(false);
            return maxSimTime;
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
  }, [isPlaying, maxSimTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleJumpToInversion = () => {
    setIsPlaying(false);
    setSimTime(tInversion);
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
      // MODO 1: MONTAJE FÍSICO 1:1 CON INVERSIÓN CINEMÁTICA REAL
      // =======================================================================
      const tableLeft = 50;
      const tableRight = width * 0.72;
      const tableTopY = height * 0.52;
      const pulleyRadius = 16;
      const pulleyCenterX = tableRight;
      const pulleyCenterY = tableTopY - pulleyRadius;

      // Superficie horizontal de la mesa AB
      drawSurfaceWithHatching(ctx, tableLeft, tableTopY, tableRight, isDark, 'Mesa Horizontal Lisa AB (μ = 0)');

      // Borde vertical de la mesa
      ctx.save();
      ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tableRight, tableTopY);
      ctx.lineTo(tableRight, height - 30);
      ctx.stroke();
      ctx.restore();

      // Rótulos de extremos A y B
      ctx.save();
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.fillText('A', tableLeft + 8, tableTopY - 8);
      ctx.fillText('B', tableRight - 16, tableTopY + 22);
      ctx.restore();

      // Dimensiones de bloques
      const block1W = 86;
      const block1H = 50;
      // Posición inicial de m1 (relativa a la mesa)
      // Se mueve a la izquierda hasta 0.25s (-12.5cm) y luego a la derecha
      const pxPerMeter = 160;
      const block1OriginX = tableLeft + (tableRight - tableLeft) * 0.42;
      const block1CurrentX = block1OriginX + currentDispM * pxPerMeter;
      const block1CurrentY = tableTopY - block1H;

      // Polea ideal en B
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eje de la polea
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Soporte en ángulo hacia la mesa
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, pulleyCenterY);
      ctx.lineTo(tableRight, tableTopY + 14);
      ctx.stroke();
      ctx.restore();

      // Cuerda ideal
      // Tramo horizontal: desde el borde derecho de m1 hasta la parte superior de la polea
      const ropeAttachX = block1CurrentX + block1W;
      const ropeAttachY = block1CurrentY + block1H / 2;
      const pulleyTopY = pulleyCenterY - pulleyRadius;
      const pulleyRightX = pulleyCenterX + pulleyRadius;

      ctx.save();
      ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(ropeAttachX, ropeAttachY);
      ctx.lineTo(pulleyCenterX, pulleyTopY);
      ctx.stroke();

      // Tramo vertical de la cuerda: desde la polea hasta m2
      const block2W = 54;
      const block2H = 54;
      // m2 baja proporcionalmente al desplazamiento de m1
      // Cuando m1 se desplaza a la izq (currentDispM < 0), m2 SUBE.
      // Cuando m1 se desplaza a la der (currentDispM > 0), m2 BAJA.
      const block2OriginY = tableTopY + 60;
      const block2CurrentY = block2OriginY + currentDispM * pxPerMeter;
      const block2X = pulleyRightX - block2W / 2;

      ctx.beginPath();
      ctx.moveTo(pulleyRightX, pulleyCenterY);
      ctx.lineTo(pulleyRightX, block2CurrentY);
      ctx.stroke();
      ctx.restore();

      // Bloque 1 sobre la mesa
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(block1CurrentX, block1CurrentY, block1W, block1H, 6);
      ctx.fill();
      ctx.stroke();

      // Texto en Bloque 1
      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 60 kg', block1CurrentX + block1W / 2, block1CurrentY + block1H / 2 + 5);
      ctx.restore();

      // Bloque 2 colgando
      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(block2X, block2CurrentY, block2W, block2H, 6);
      ctx.fill();
      ctx.stroke();

      // Texto en Bloque 2
      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₂ = 40 kg', block2X + block2W / 2, block2CurrentY + block2H / 2 + 5);
      ctx.restore();

      // =======================================================================
      // CARRIL CINEMÁTICO DEDICADO EXTERIOR SUPERIOR (REGLA DE ORO #5)
      // Ni la aceleración ni la velocidad compiten con fuerzas sobre los bloques
      // =======================================================================
      const kinaseY = 46;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(tableLeft, kinaseY - 22, tableRight - tableLeft, 44, 8);
      ctx.fill();
      ctx.stroke();

      // Línea de referencia del carril
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(tableLeft + 15, kinaseY);
      ctx.lineTo(tableRight - 15, kinaseY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Marca de origen x0 y posición actual
      const markX0 = block1OriginX + block1W / 2;
      const markCurrX = block1CurrentX + block1W / 2;

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('x₀ = 0 (t=0)', markX0, kinaseY + 16);

      // Vector aceleración constante (hacia la derecha en verde esmeralda)
      drawVectorArrow(ctx, markCurrX, kinaseY - 10, markCurrX + 55, kinaseY - 10, '#10b981', 'a = 4 m/s² (→)', {
        lineWidth: 2.2,
        labelPosition: 'above',
        labelOffset: 12,
      });

      // Vector velocidad instantánea (azul / cian / violeta)
      if (Math.abs(currentVelMs) > 0.05) {
        const velArrowLen = currentVelMs * 35; // positivo der, negativo izq
        const velColor = currentVelMs < 0 ? '#ef4444' : '#3b82f6';
        const velLabel = `v(t) = ${currentVelMs.toFixed(2)} m/s`;
        drawVectorArrow(ctx, markCurrX, kinaseY + 6, markCurrX + velArrowLen, kinaseY + 6, velColor, velLabel, {
          lineWidth: 2,
          labelPosition: 'below',
          labelOffset: 12,
        });
      } else {
        // En v = 0 (punto de inversión)
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 10px monospace';
        ctx.fillText('⏸ INVERSIÓN (v = 0)', markCurrX, kinaseY + 16);
      }
      ctx.restore();

      // Fuerzas de tracción en las cuerdas (T = 240 N)
      drawVectorArrow(
        ctx,
        ropeAttachX,
        ropeAttachY,
        ropeAttachX + 50,
        ropeAttachY,
        '#f59e0b',
        'T = 240 N',
        { lineWidth: 2.2, labelPosition: 'above', labelOffset: 14 }
      );

      drawVectorArrow(
        ctx,
        block2X + block2W / 2,
        block2CurrentY,
        block2X + block2W / 2,
        block2CurrentY - 50,
        '#f59e0b',
        'T = 240 N',
        { lineWidth: 2.2, labelPosition: 'right', labelOffset: 14 }
      );

      // Peso m2 colgando
      drawVectorArrow(
        ctx,
        block2X + block2W / 2,
        block2CurrentY + block2H,
        block2X + block2W / 2,
        block2CurrentY + block2H + 60,
        '#ef4444',
        'P₂ = 400 N',
        { lineWidth: 2.2, labelPosition: 'below', labelOffset: 14 }
      );
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS / EJES CANÓNICOS (REGLA DE ORO #5)
      // =======================================================================
      const center1X = width * 0.30;
      const center2X = width * 0.72;
      const dclCenterY = height * 0.52;

      // --- DCL CUERPO 1 (m1 = 60 kg) ---
      const b1W = 90;
      const b1H = 55;

      // Ejes canónicos cartesianos para m1
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      // Eje X
      ctx.beginPath();
      ctx.moveTo(center1X - 90, dclCenterY);
      ctx.lineTo(center1X + 110, dclCenterY);
      ctx.stroke();
      // Eje Y
      ctx.beginPath();
      ctx.moveTo(center1X, dclCenterY - 95);
      ctx.lineTo(center1X, dclCenterY + 95);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Bloque 1 centrado
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(center1X - b1W / 2, dclCenterY - b1H / 2, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 60 kg', center1X, dclCenterY + 4);
      ctx.restore();

      // Fuerzas sobre m1:
      // Tensión T = 240 N hacia la derecha (+X)
      drawVectorArrow(
        ctx,
        center1X + b1W / 2,
        dclCenterY,
        center1X + b1W / 2 + 65,
        dclCenterY,
        '#f59e0b',
        'T = 240 N',
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );
      // Normal N1 = 600 N hacia arriba (+Y)
      drawVectorArrow(
        ctx,
        center1X,
        dclCenterY - b1H / 2,
        center1X,
        dclCenterY - b1H / 2 - 65,
        '#06b6d4',
        'N₁ = 600 N',
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );
      // Peso P1 = 600 N hacia abajo (-Y)
      drawVectorArrow(
        ctx,
        center1X,
        dclCenterY + b1H / 2,
        center1X,
        dclCenterY + b1H / 2 + 65,
        '#ef4444',
        'P₁ = 600 N',
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );

      // Carril cinemático exterior de m1
      drawVectorArrow(
        ctx,
        center1X - 30,
        dclCenterY - 110,
        center1X + 45,
        dclCenterY - 110,
        '#10b981',
        'a₁ = 4 m/s² (→)',
        { lineWidth: 2.2, labelPosition: 'above', labelOffset: 12 }
      );

      // Título DCL 1
      ctx.save();
      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Bloque 1 (Horizontal)', center1X, dclCenterY - 160);
      ctx.restore();

      // --- DCL CUERPO 2 (m2 = 40 kg) ---
      const b2W = 75;
      const b2H = 55;

      // Ejes canónicos para m2
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      // Eje Y
      ctx.beginPath();
      ctx.moveTo(center2X, dclCenterY - 95);
      ctx.lineTo(center2X, dclCenterY + 95);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Bloque 2 centrado
      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(center2X - b2W / 2, dclCenterY - b2H / 2, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₂ = 40 kg', center2X, dclCenterY + 4);
      ctx.restore();

      // Fuerzas sobre m2:
      // Tensión T = 240 N hacia arriba (+Y)
      drawVectorArrow(
        ctx,
        center2X,
        dclCenterY - b2H / 2,
        center2X,
        dclCenterY - b2H / 2 - 60,
        '#f59e0b',
        'T = 240 N',
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );
      // Peso P2 = 400 N hacia abajo (-Y)
      drawVectorArrow(
        ctx,
        center2X,
        dclCenterY + b2H / 2,
        center2X,
        dclCenterY + b2H / 2 + 75,
        '#ef4444',
        'P₂ = 400 N',
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );

      // Carril cinemático exterior de m2 (a2 hacia abajo)
      drawVectorArrow(
        ctx,
        center2X + 65,
        dclCenterY - 35,
        center2X + 65,
        dclCenterY + 35,
        '#10b981',
        'a₂ = 4 m/s² (↓)',
        { lineWidth: 2.2, labelPosition: 'right', labelOffset: 12 }
      );

      // Título DCL 2
      ctx.save();
      ctx.fillStyle = isDark ? '#6ee7b7' : '#047857';
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Bloque 2 (Vertical)', center2X, dclCenterY - 160);
      ctx.restore();
    }
  }, [viewMode, simTime, currentDispM, currentVelMs, accel, tension, p1, p2, m1, m2, isDark, resizeTick]);

  // Fase actual
  const currentPhase =
    simTime < 0.245
      ? 'Frenando hacia la izquierda (v < 0, a > 0)'
      : simTime <= 0.255
      ? 'Inversión instantánea de marcha (v = 0)'
      : 'Acelerando hacia la derecha (v > 0, a > 0)';

  return (
    <div className="w-full space-y-3">
      {/* Barra superior de conmutadores y opciones */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#2c2a27] p-1 rounded-xl">
          <button
            onClick={() => setViewMode('real')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-[#383532]'
            }`}
          >
            Montaje Físico 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-[#383532]'
            }`}
          >
            DCL Cuerpos Aislados
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleJumpToInversion}
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-all cursor-pointer"
            title="Ir al instante de reposo e inversión"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Saltar a Inversión (0.25 s)</span>
          </button>

          <button
            onClick={() => setShowHud(!showHud)}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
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

      {/* Canvas Container: ALTURA FIJA GARANTIZADA */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Técnica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                Telemetría Dinámica Atwood
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                m₁=60kg | m₂=40kg
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-1.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
                <span className="text-[9.5px] text-blue-600 dark:text-blue-400 font-bold block">Aceleración</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">a = 4,00 m/s²</span>
                <span className="text-[9.5px] text-slate-500 block">hacia la derecha</span>
              </div>
              <div className="p-1.5 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40">
                <span className="text-[9.5px] text-amber-600 dark:text-amber-400 font-bold block">Tensión Soga</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">T = 240,0 N</span>
                <span className="text-[9.5px] text-slate-500 block">m₁·a = 60·4 = 240 N</span>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-slate-50 dark:bg-[#201d1a] border border-slate-200 dark:border-[#373432] text-xs font-mono space-y-0.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Velocidad v(t):</span>
                <span className={`font-bold ${currentVelMs < 0 ? 'text-red-500' : 'text-blue-500'}`}>
                  {currentVelMs.toFixed(2)} m/s
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Posición Δx(t):</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  {(currentDispM * 100).toFixed(1)} cm
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-amber-600 dark:text-amber-400 font-semibold pt-0.5 border-t border-slate-200 dark:border-[#2c2a27]">
                <span>Fase:</span>
                <span>{currentPhase}</span>
              </div>
            </div>

            <div className="text-[9px] text-slate-600 dark:text-slate-400 font-mono">
              v₀ = -1 m/s (izq) frena hasta detenerse a t = 0,25 s (Δx = -12,5 cm) y luego acelera a la derecha.
            </div>
          </div>
        )}

      {/* Controles de Simulación y Barra de Tiempo */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-2 flex-1 min-w-[200px] max-w-md">
          <span className="text-xs font-mono text-slate-500 shrink-0">t:</span>
          <input
            type="range"
            min={0}
            max={maxSimTime}
            step={0.01}
            value={simTime}
            onChange={(e) => {
              setIsPlaying(false);
              setSimTime(parseFloat(e.target.value));
            }}
            className="w-full accent-blue-600 dark:accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100 shrink-0 w-16">
            {simTime.toFixed(2)} s
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all cursor-pointer shadow-xs"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
            title="Reiniciar a t = 0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
