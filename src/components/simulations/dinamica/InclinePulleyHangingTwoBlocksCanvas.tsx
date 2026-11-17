import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclinePulleyHangingTwoBlocksSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Clock, ShieldCheck } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclinePulleyHangingTwoBlocksCanvasProps {
  config?: InclinePulleyHangingTwoBlocksSimulationConfig;
}

export const InclinePulleyHangingTwoBlocksCanvas: React.FC<InclinePulleyHangingTwoBlocksCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos del Problema 47
  const m1Kg = config?.m1Kg ?? 5;
  const m2Kg = config?.m2Kg ?? 10;
  const angleDeg = config?.angleDeg ?? 37;
  const heightM = config?.heightM ?? 8;
  const timeS = config?.timeS ?? 2;
  const g = 10;

  // Cinemática: h = 0.5 * a * t^2 => 8 = 0.5 * a * 4 => a = 4 m/s²
  const accelMs2 = (2 * heightM) / (timeS * timeS); // 4 m/s²
  // Dinámica m2: P2 - T = m2 * a => 100 - T = 40 => T = 60 N
  const p2N = m2Kg * g; // 100 N
  const tensionN = p2N - m2Kg * accelMs2; // 60 N
  // Dinámica m1: T - P1x - fr = m1 * a => 60 - 30 - fr = 20 => fr = 10 N
  const sinTheta = 0.6;
  const cosTheta = 0.8;
  const thetaRad = (angleDeg * Math.PI) / 180;
  const p1N = m1Kg * g; // 50 N
  const p1xN = p1N * sinTheta; // 30 N
  const p1yN = p1N * cosTheta; // 40 N
  const normal1N = p1yN; // 40 N
  const frictionN = tensionN - p1xN - m1Kg * accelMs2; // 10 N

  // Estado del simulador
  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Posición instantánea recorrida s(t) = 0.5 * a * t²
  const currentDistM = 0.5 * accelMs2 * simTime * simTime;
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
          if (nextT >= timeS) {
            setIsPlaying(false);
            return timeS;
          }
          return nextT;
        });

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, timeS]);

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

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MONTAJE FÍSICO 1:1 REAL
      // =======================================================================
      const rampBaseX = width * 0.1;
      const rampBaseY = height * 0.78;
      const rampW = Math.min(width * 0.55, 360);
      const rampH = rampW * Math.tan(thetaRad); // Altura de cúspide
      const rampTopX = rampBaseX + rampW;
      const rampTopY = rampBaseY - rampH;
      const rampHypot = Math.hypot(rampW, rampH);

      // 1. Cuña de la rampa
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

      // Suelo rayado
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      for (let x = rampBaseX; x <= width * 0.95; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, rampBaseY);
        ctx.lineTo(x - 8, rampBaseY + 8);
        ctx.stroke();
      }

      // Ángulo de inclinación 37°
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rampBaseX, rampBaseY, 36, -thetaRad, 0);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('α = 37°', rampBaseX + 44, rampBaseY - 10);

      // 2. Polea en la cúspide
      const pulleyRadius = 14;
      const pulleyCenterX = rampTopX;
      const pulleyCenterY = rampTopY;

      ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eje de polea
      ctx.fillStyle = isDark ? '#0ea5e9' : '#0284c7';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // 3. Bloque m1 en la rampa
      // Posición sobre la rampa (recorre de s=0.1*hypot a s=0.7*hypot)
      const startFrac = 0.2;
      const travelFrac = (currentDistM / heightM) * 0.45;
      const block1Frac = startFrac + travelFrac;
      const b1X = rampBaseX + block1Frac * rampW;
      const b1Y = rampBaseY - block1Frac * rampH;
      const b1W = 50;
      const b1H = 32;

      ctx.save();
      ctx.translate(b1X, b1Y);
      ctx.rotate(-thetaRad);

      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-b1W / 2, -b1H, b1W, b1H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁ = 5 kg', 0, -b1H / 2);
      ctx.restore();

      // 4. Bloque m2 suspendido verticalmente
      const hangingX = rampTopX + pulleyRadius;
      // Desciende desde hTop a hBottom
      const hangStartY = rampTopY + 35;
      const hangMaxTravelPx = Math.min(height * 0.45, 170);
      const hangTravelPx = (currentDistM / heightM) * hangMaxTravelPx;
      const b2Y = hangStartY + hangTravelPx;
      const b2W = 44;
      const b2H = 44;

      // Dibujar bloque m2
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(hangingX - b2W / 2, b2Y, b2W, b2H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂ = 10 kg', hangingX, b2Y + b2H / 2);

      // 5. Cuerda conectora
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Segmento sobre la rampa: desde m1 hasta borde superior de la polea
      const b1AttachX = b1X + (b1W / 2) * cosTheta - (b1H / 2) * sinTheta;
      const b1AttachY = b1Y - (b1W / 2) * sinTheta - (b1H / 2) * cosTheta;
      ctx.moveTo(b1AttachX, b1AttachY);
      ctx.lineTo(pulleyCenterX - pulleyRadius * sinTheta, pulleyCenterY - pulleyRadius * cosTheta);
      // Arco sobre la polea
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, -Math.PI / 2 - thetaRad, 0);
      ctx.stroke();

      // Segmento vertical colgante: desde la polea hasta m2
      ctx.beginPath();
      ctx.moveTo(hangingX, pulleyCenterY);
      ctx.lineTo(hangingX, b2Y);
      ctx.stroke();

      // 6. Regla de cota para los 8 m de descenso
      const rulerX = hangingX + 46;
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(rulerX, hangStartY);
      ctx.lineTo(rulerX, hangStartY + hangMaxTravelPx);
      ctx.stroke();
      ctx.setLineDash([]);

      // Topes de cota
      ctx.beginPath();
      ctx.moveTo(rulerX - 5, hangStartY);
      ctx.lineTo(rulerX + 5, hangStartY);
      ctx.moveTo(rulerX - 5, hangStartY + hangMaxTravelPx);
      ctx.lineTo(rulerX + 5, hangStartY + hangMaxTravelPx);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('h = 8 m', rulerX + 8, hangStartY + hangMaxTravelPx / 2);

      // 7. Fuerzas y Carriles Cinemáticos Exteriores (Regla de Oro #5)
      // En m1:
      const anchor1X = b1X - (b1H / 2) * sinTheta;
      const anchor1Y = b1Y - (b1H / 2) * cosTheta;

      // Tensión T = 60 N tira hacia arriba de la rampa
      drawVectorArrow(
        ctx,
        anchor1X,
        anchor1Y,
        anchor1X + 52 * cosTheta,
        anchor1Y - 52 * sinTheta,
        '#10b981',
        'T = 60 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Peso P1 = 50 N vertical
      drawVectorArrow(ctx, anchor1X, anchor1Y, anchor1X, anchor1Y + 54, '#ef4444', 'P₁ = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Normal N1 = 40 N
      drawVectorArrow(
        ctx,
        anchor1X,
        anchor1Y,
        anchor1X - 44 * sinTheta,
        anchor1Y - 44 * cosTheta,
        '#3b82f6',
        'N₁ = 40 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Fricción fr = 10 N opuesta al movimiento (hacia abajo de la rampa)
      drawVectorArrow(
        ctx,
        anchor1X,
        anchor1Y,
        anchor1X - 28 * cosTheta,
        anchor1Y + 28 * sinTheta,
        '#f59e0b',
        'f_r = 10 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Carril exterior cinemático m1: a1 = 4 m/s² hacia arriba
      const lane1X = b1X - 44 * sinTheta;
      const lane1Y = b1Y - 44 * cosTheta;
      drawVectorArrow(
        ctx,
        lane1X,
        lane1Y,
        lane1X + 44 * cosTheta,
        lane1Y - 44 * sinTheta,
        '#8b5cf6',
        'a₁ = 4 m/s²',
        { labelPosition: 'end', labelOffset: 14 }
      );

      // En m2:
      const anchor2X = hangingX;
      const anchor2Y = b2Y + b2H / 2;

      // Tensión T = 60 N hacia arriba
      drawVectorArrow(ctx, anchor2X, b2Y, anchor2X, b2Y - 52, '#10b981', 'T = 60 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Peso P2 = 100 N hacia abajo
      drawVectorArrow(ctx, anchor2X, b2Y + b2H, anchor2X, b2Y + b2H + 72, '#ef4444', 'P₂ = 100 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Carril exterior cinemático m2: a2 = 4 m/s² hacia abajo
      const lane2X = hangingX - 38;
      drawVectorArrow(ctx, lane2X, anchor2Y, lane2X, anchor2Y + 44, '#8b5cf6', 'a₂ = 4 m/s²', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      ctx.restore();
    } else {
      // =======================================================================
      // MODO DCL: CUERPOS AISLADOS DESACOPLADOS (m1 Y m2)
      // =======================================================================
      const dcl1X = width * 0.3;
      const dcl1Y = height * 0.52;
      const dcl2X = width * 0.75;
      const dcl2Y = height * 0.52;

      // --- DCL CUERPO 1 (Rampa rotada 37°) ---
      ctx.save();
      // Ejes X'-Y'
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);

      const axis1Len = 130;
      ctx.beginPath();
      ctx.moveTo(dcl1X - axis1Len * cosTheta, dcl1Y + axis1Len * sinTheta);
      ctx.lineTo(dcl1X + axis1Len * cosTheta, dcl1Y - axis1Len * sinTheta);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(dcl1X + axis1Len * sinTheta, dcl1Y + axis1Len * cosTheta);
      ctx.lineTo(dcl1X - axis1Len * sinTheta, dcl1Y - axis1Len * cosTheta);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('+X\' (mov)', dcl1X + (axis1Len + 15) * cosTheta, dcl1Y - (axis1Len + 15) * sinTheta);
      ctx.fillText('+Y\'', dcl1X - (axis1Len + 15) * sinTheta, dcl1Y - (axis1Len + 15) * cosTheta);

      // Bloque 1
      ctx.translate(dcl1X, dcl1Y);
      ctx.rotate(-thetaRad);
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-28, -28, 56, 56, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁ = 5 kg', 0, 0);
      ctx.restore();

      // Vectores en Bloque 1:
      // Tensión T = 60 N
      drawVectorArrow(
        ctx,
        dcl1X,
        dcl1Y,
        dcl1X + 80 * cosTheta,
        dcl1Y - 80 * sinTheta,
        '#10b981',
        'T = 60 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Normal N1 = 40 N
      drawVectorArrow(
        ctx,
        dcl1X,
        dcl1Y,
        dcl1X - 65 * sinTheta,
        dcl1Y - 65 * cosTheta,
        '#3b82f6',
        'N₁ = 40 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // P1x = 30 N sobre -X'
      drawVectorArrow(
        ctx,
        dcl1X,
        dcl1Y,
        dcl1X - 52 * cosTheta,
        dcl1Y + 52 * sinTheta,
        '#ef4444',
        'P_{1x} = 30 N',
        { labelPosition: 'end', labelOffset: 16, dashed: true }
      );

      // fr = 10 N sobre -X' (offset perpendicular para Cero Superposición)
      const offPerp = 14;
      const fr1X = dcl1X + offPerp * sinTheta;
      const fr1Y = dcl1Y + offPerp * cosTheta;
      drawVectorArrow(
        ctx,
        fr1X,
        fr1Y,
        fr1X - 32 * cosTheta,
        fr1Y + 32 * sinTheta,
        '#f59e0b',
        'f_r = 10 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Peso completo P1 vertical
      drawVectorArrow(ctx, dcl1X, dcl1Y, dcl1X, dcl1Y + 85, '#dc2626', 'P₁ = 50 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // --- DCL CUERPO 2 (Eje Vertical) ---
      ctx.save();
      // Eje vertical Y
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(dcl2X, dcl2Y - 120);
      ctx.lineTo(dcl2X, dcl2Y + 120);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('+Y (arriba)', dcl2X + 10, dcl2Y - 110);
      ctx.fillText('a₂ (abajo)', dcl2X + 10, dcl2Y + 110);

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
      ctx.fillText('m₂ = 10 kg', dcl2X, dcl2Y);

      // Vectores en Bloque 2:
      // Tensión hacia arriba T = 60 N
      drawVectorArrow(ctx, dcl2X, dcl2Y - 28, dcl2X, dcl2Y - 95, '#10b981', 'T = 60 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Peso hacia abajo P2 = 100 N
      drawVectorArrow(ctx, dcl2X, dcl2Y + 28, dcl2X, dcl2Y + 115, '#ef4444', 'P₂ = 100 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Aceleración exterior en DCL m2
      drawVectorArrow(ctx, dcl2X - 44, dcl2Y, dcl2X - 44, dcl2Y + 50, '#8b5cf6', 'a = 4 m/s²', {
        labelPosition: 'end',
        labelOffset: 14,
      });

      ctx.restore();
    }
  }, [currentDistM, viewMode, angleDeg, heightM, timeS, isDark, resizeTick]);

  return (
    <div className="space-y-3">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            Sistema Vinculado Inclinado + Colgante:
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-bold border border-sky-300 dark:border-sky-800">
            a = 4 m/s²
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
        <span className="text-slate-600 dark:text-slate-400">Tiempo de descenso m₂:</span>
        <input
          type="range"
          min="0"
          max={timeS}
          step="0.05"
          value={simTime}
          onChange={(e) => {
            setIsPlaying(false);
            setSimTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-sky-500 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {simTime.toFixed(2)} s / {timeS.toFixed(2)} s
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
                <Activity className="w-3.5 h-3.5" /> Dinámica Máquina de Atwood Inclinada
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">Problema 47</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Descenso m₂ (h):</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{currentDistM.toFixed(2)} m / 8,00 m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Velocidad Instantánea:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{currentSpeedMs.toFixed(2)} m/s</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">a) Aceleración común a:</span>
              <span className="font-bold text-purple-700 dark:text-purple-400">{accelMs2.toFixed(2)} m/s²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">b) Tensión de la cuerda T:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">{tensionN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">c) Rozamiento en rampa f_r:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{frictionN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Peso m₂ (P₂):</span>
              <span className="font-bold text-red-600 dark:text-red-400">100 N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Componente P₁x:</span>
              <span className="font-bold text-red-300">30 N</span>
            </div>
          </div>
        )}
    </div>
  );
};
