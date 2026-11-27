import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InvertedKinematicsStaticLockSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Clock, Lock, ArrowLeftRight, CheckCircle2 } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface InvertedKinematicsStaticLockCanvasProps {
  config?: InvertedKinematicsStaticLockSimulationConfig;
}

export const InvertedKinematicsStaticLockCanvas: React.FC<InvertedKinematicsStaticLockCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos del Problema 49
  const m1Kg = config?.m1Kg ?? 60;
  const m2Kg = config?.m2Kg ?? 40;
  const v0Ms = config?.v0Ms ?? 2; // Rapidez inicial hacia la izquierda
  const muC = config?.muC ?? 0.2;
  const muE = config?.muE ?? 0.7;
  const g = 10;

  // Dinámica en movimiento hacia la izquierda:
  // N1 = 600 N, fr_c = 0.2 * 600 = 120 N (apunta a la derecha)
  // P2 = 400 N (tira hacia abajo, transmitiendo fuerza hacia la derecha en la cuerda)
  // a = (P2 + fr_c) / (m1 + m2) = (400 + 120) / 100 = 5.2 m/s² (frena)
  const p1N = m1Kg * g; // 600 N
  const p2N = m2Kg * g; // 400 N
  const n1N = p1N; // 600 N
  const frKineticN = muC * n1N; // 120 N
  const accelMs2 = (p2N + frKineticN) / (m1Kg + m2Kg); // 5.2 m/s²
  const tensionBrakingN = p2N - m2Kg * accelMs2; // 400 - 208 = 192 N

  // Cinemática del frenado:
  // t_detencion = v0 / a = 2 / 5.2 = 0.3846 s ~ 0.385 s
  const tStopS = v0Ms / accelMs2; // ~ 0.3846 s
  // h_ascenso = v0² / (2a) = 4 / 10.4 = 0.3846 m ~ 0.39 m
  const hMaxM = (v0Ms * v0Ms) / (2 * accelMs2); // ~ 0.3846 m

  // Condición estática en reposo:
  // fe_max = mu_e * N1 = 0.7 * 600 = 420 N
  // Como fe_max (420 N) > P2 (400 N) => ¡BLOQUEO ESTÁTICO, NO VUELVE!
  const feMaxN = muE * n1N; // 420 N
  const isLocked = feMaxN > p2N; // true

  // Estado del simulador
  const maxSimTime = 0.8; // Escala visual de 0.8 s
  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  const isStopped = simTime >= tStopS;

  // Cinemática en función del tiempo
  let currentPosM = 0; // Desplazamiento hacia la izquierda
  let currentSpeedMs = 0;
  let currentTensionN = tensionBrakingN;
  let currentFrN = frKineticN;

  if (!isStopped) {
    const t = simTime;
    currentSpeedMs = Math.max(0, v0Ms - accelMs2 * t);
    currentPosM = v0Ms * t - 0.5 * accelMs2 * t * t;
    currentTensionN = tensionBrakingN; // 192 N
    currentFrN = frKineticN; // 120 N
  } else {
    currentSpeedMs = 0;
    currentPosM = hMaxM;
    // En reposo estático trabado: la tensión equilibra al peso de m2 (T = 400 N), y el rozamiento estático equilibra a T (fe = 400 N <= 420 N)
    currentTensionN = p2N; // 400 N
    currentFrN = p2N; // 400 N estática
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
          if (nextT >= maxSimTime) {
            setIsPlaying(false);
            return maxSimTime;
          }
          return nextT;
        });

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleJumpToStop = () => {
    setIsPlaying(false);
    setSimTime(tStopS);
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
      const tableY = height * 0.58;
      const cornerBX = isCompact ? width * 0.68 : width * 0.72;
      const tableAX = isCompact ? 12 : width * 0.08;

      // Mesa AB con rayado inferior
      drawSurfaceWithHatching(ctx, tableAX, tableY, cornerBX, isDark, 'Superficie AB (rugosa)');

      // Vértice B de la polea
      const pulleyRadius = 14;
      const pulleyCenterX = cornerBX;
      const pulleyCenterY = tableY;

      ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Desplazamiento visual en pantalla (escala amplificada para 0.39 m)
      const visualScalePxPerM = isCompact ? 130 : 220;
      const currentDisplacementPx = currentPosM * visualScalePxPerM;

      // Bloque m1 en la mesa: parte de baseInitX y se mueve hacia la IZQUIERDA
      const baseInitX = isCompact ? cornerBX - 72 : cornerBX - 130;
      const b1X = baseInitX - currentDisplacementPx;
      const b1W = isCompact ? 56 : 64;
      const b1H = 44;

      // Bloque m2 colgante: parte de initH y SUBE hacia la polea
      const hangingX = cornerBX + pulleyRadius;
      const b2InitY = tableY + 90;
      const b2Y = b2InitY - currentDisplacementPx;
      const b2W = 46;
      const b2H = 46;

      // Cuerda horizontal (desde m1 hasta borde superior de la polea)
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(b1X + b1W / 2, tableY - b1H / 2);
      ctx.lineTo(pulleyCenterX, tableY - pulleyRadius);
      ctx.stroke();

      // Arco sobre la polea
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, -Math.PI / 2, 0);
      ctx.stroke();

      // Cuerda vertical (desde la polea hacia m2)
      ctx.beginPath();
      ctx.moveTo(hangingX, tableY);
      ctx.lineTo(hangingX, b2Y);
      ctx.stroke();

      // Bloque m1 (60 kg)
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(b1X - b1W / 2, tableY - b1H, b1W, b1H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁ = 60 kg', b1X, tableY - b1H / 2);

      // Bloque m2 (40 kg)
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(hangingX - b2W / 2, b2Y, b2W, b2H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂ = 40 kg', hangingX, b2Y + b2H / 2);

      // Fuerzas sobre m1
      const m1CenterY = tableY - b1H / 2;
      // Peso P1 = 600 N vertical abajo
      drawVectorArrow(ctx, b1X, m1CenterY, b1X, m1CenterY + 54, '#ef4444', 'P₁ = 600 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // Normal N1 = 600 N vertical arriba
      drawVectorArrow(ctx, b1X, m1CenterY, b1X, m1CenterY - 54, '#3b82f6', 'N₁ = 600 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      if (!isStopped) {
        // Tensión T = 192 N hacia la derecha
        drawVectorArrow(ctx, b1X + b1W / 2, m1CenterY - 6, b1X + b1W / 2 + 56, m1CenterY - 6, '#10b981', 'T = 192 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Fricción dinámica fr = 120 N hacia la derecha
        drawVectorArrow(ctx, b1X + b1W / 2, tableY - 4, b1X + b1W / 2 + 40, tableY - 4, '#f59e0b', 'f_{rc} = 120 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });

        // Carril exterior cinemático m1: v0 hacia la izquierda, a hacia la derecha
        const laneY = tableY - b1H - 35;
        drawVectorArrow(ctx, b1X, laneY, b1X - 38, laneY, '#06b6d4', `v = ${currentSpeedMs.toFixed(1)} m/s`, {
          labelPosition: 'end',
          labelOffset: 14,
        });
        drawVectorArrow(ctx, b1X, laneY - 24, b1X + 46, laneY - 24, '#8b5cf6', 'a = 5,2 m/s²', {
          labelPosition: 'end',
          labelOffset: 14,
        });
      } else {
        // En reposo estático
        drawVectorArrow(ctx, b1X + b1W / 2, m1CenterY - 6, b1X + b1W / 2 + (isCompact ? 42 : 75), m1CenterY - 6, '#10b981', 'T = 400 N', {
          labelPosition: isCompact ? 'above' : 'end',
          labelOffset: isCompact ? 10 : 16,
        });
        drawVectorArrow(
          ctx,
          b1X - b1W / 2,
          tableY - 4,
          b1X - b1W / 2 - (isCompact ? 34 : 75),
          tableY - 4,
          '#ef4444',
          isCompact ? 'f_e = 400 N' : 'f_e = 400 N (≤ 420 N)',
          {
            labelPosition: isCompact ? 'above' : 'end',
            labelOffset: isCompact ? 10 : 16,
          }
        );
      }

      // Fuerzas sobre m2
      const b2CenterY = b2Y + b2H / 2;
      if (!isStopped) {
        // Tensión T = 192 N arriba
        drawVectorArrow(ctx, hangingX, b2Y, hangingX, b2Y - 50, '#10b981', 'T = 192 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Peso P2 = 400 N abajo
        drawVectorArrow(ctx, hangingX, b2Y + b2H, hangingX, b2Y + b2H + 68, '#ef4444', 'P₂ = 400 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Carril cinemático m2
        drawVectorArrow(ctx, hangingX + 38, b2CenterY, hangingX + 38, b2CenterY - 35, '#06b6d4', 'v', {
          labelPosition: 'end',
          labelOffset: 14,
        });
        drawVectorArrow(ctx, hangingX + 38, b2CenterY, hangingX + 38, b2CenterY + 42, '#8b5cf6', 'a = 5,2 m/s²', {
          labelPosition: isCompact ? 'left' : 'end',
          labelOffset: isCompact ? 10 : 14,
        });
      } else {
        // En reposo: T = 400 N equilibra a P2 = 400 N
        drawVectorArrow(ctx, hangingX, b2Y, hangingX, b2Y - 70, '#10b981', 'T = 400 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        drawVectorArrow(ctx, hangingX, b2Y + b2H, hangingX, b2Y + b2H + 70, '#ef4444', 'P₂ = 400 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
      }

      // Banner destacado de Bloqueo Estático si se detuvo
      if (isStopped) {
        ctx.save();
        const bannerW = Math.min(340, width - 20);
        const bannerH = 46;
        const bannerX = width * 0.5 - bannerW / 2;
        const bannerY = 40;

        ctx.fillStyle = 'rgba(239, 68, 68, 0.95)';
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bannerX, bannerY, bannerW, bannerH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${isCompact ? 11 : 12}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(isCompact ? '🔒 BLOQUEO: ¡NO VUELVE!' : '🔒 BLOQUEO ESTÁTICO: ¡NO VUELVE!', width * 0.5, bannerY + 16);
        ctx.font = `${isCompact ? 9.5 : 10}px ui-monospace, monospace`;
        ctx.fillText(
          isCompact ? 'f(e,máx) = 420 N > P₂ = 400 N' : 'f(e,máx) = 420 N > P₂ = 400 N  ⟹  Reposo Permanente',
          width * 0.5,
          bannerY + 32
        );
        ctx.restore();
      }
    } else {
      // =======================================================================
      // MODO DCL: CUERPOS AISLADOS DESACOPLADOS
      // =======================================================================
      const dcl1X = isCompact ? width * 0.50 : width * 0.28;
      const dcl1Y = isCompact ? height * 0.27 : height * 0.52;
      const dcl2X = isCompact ? width * 0.50 : width * 0.72;
      const dcl2Y = isCompact ? height * 0.73 : height * 0.52;
      const axH = isCompact ? 104 : 110;
      const axV = isCompact ? 78 : 110;

      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Ejes m1
      ctx.beginPath();
      ctx.moveTo(dcl1X - axH, dcl1Y);
      ctx.lineTo(dcl1X + axH, dcl1Y);
      ctx.moveTo(dcl1X, dcl1Y - axV);
      ctx.lineTo(dcl1X, dcl1Y + axV);
      // Ejes m2
      ctx.moveTo(dcl2X - axH, dcl2Y);
      ctx.lineTo(dcl2X + axH, dcl2Y);
      ctx.moveTo(dcl2X, dcl2Y - axV);
      ctx.lineTo(dcl2X, dcl2Y + axV);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(isCompact ? '+X' : '+X (derecha)', dcl1X + axH + 4, dcl1Y);
      ctx.fillText(isCompact ? '+Y' : '+Y (arriba)', dcl1X + (isCompact ? 8 : 0), dcl1Y - axV - 6);
      ctx.fillText(isCompact ? '+Y' : '+Y (arriba)', dcl2X + (isCompact ? 8 : 0), dcl2Y - axV - 6);

      // Bloque 1 aislado
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dcl1X - 30, dcl1Y - 30, 60, 60, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁ = 60 kg', dcl1X, dcl1Y);

      // Fuerzas m1
      // N1 = 600 N
      drawVectorArrow(ctx, dcl1X, dcl1Y - 30, dcl1X, dcl1Y - (isCompact ? 68 : 95), '#3b82f6', 'N₁ = 600 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });
      // P1 = 600 N
      drawVectorArrow(ctx, dcl1X, dcl1Y + 30, dcl1X, dcl1Y + (isCompact ? 68 : 95), '#ef4444', 'P₁ = 600 N', {
        labelPosition: 'end',
        labelOffset: 16,
      });

      if (!isStopped) {
        // T = 192 N
        drawVectorArrow(ctx, dcl1X + 30, dcl1Y - 10, dcl1X + (isCompact ? 76 : 90), dcl1Y - 10, '#10b981', 'T = 192 N', {
          labelPosition: isCompact ? 'above' : 'end',
          labelOffset: isCompact ? 10 : 16,
        });
        // fr = 120 N
        drawVectorArrow(ctx, dcl1X + 30, dcl1Y + 10, dcl1X + (isCompact ? 66 : 75), dcl1Y + 10, '#f59e0b', 'f_{rc} = 120 N', {
          labelPosition: isCompact ? 'below' : 'end',
          labelOffset: isCompact ? 12 : 16,
        });
      } else {
        // T = 400 N a la derecha
        drawVectorArrow(ctx, dcl1X + 30, dcl1Y, dcl1X + (isCompact ? 76 : 105), dcl1Y, '#10b981', 'T = 400 N', {
          labelPosition: isCompact ? 'above' : 'end',
          labelOffset: isCompact ? 10 : 16,
        });
        // Rozamiento estático hacia la izquierda fe = 400 N
        drawVectorArrow(ctx, dcl1X - 30, dcl1Y, dcl1X - (isCompact ? 76 : 105), dcl1Y, '#ef4444', 'f_e = 400 N', {
          labelPosition: isCompact ? 'above' : 'end',
          labelOffset: isCompact ? 10 : 16,
        });
      }

      // Bloque 2 aislado
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dcl2X - 26, dcl2Y - 26, 52, 52, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂ = 40 kg', dcl2X, dcl2Y);

      if (!isStopped) {
        // T = 192 N arriba
        drawVectorArrow(ctx, dcl2X, dcl2Y - 26, dcl2X, dcl2Y - (isCompact ? 64 : 80), '#10b981', 'T = 192 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // P2 = 400 N abajo
        drawVectorArrow(ctx, dcl2X, dcl2Y + 26, dcl2X, dcl2Y + (isCompact ? 76 : 110), '#ef4444', 'P₂ = 400 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
      } else {
        // T = 400 N
        drawVectorArrow(ctx, dcl2X, dcl2Y - 26, dcl2X, dcl2Y - (isCompact ? 74 : 105), '#10b981', 'T = 400 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // P2 = 400 N
        drawVectorArrow(ctx, dcl2X, dcl2Y + 26, dcl2X, dcl2Y + (isCompact ? 74 : 105), '#ef4444', 'P₂ = 400 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
      }

      ctx.restore();
    }
  }, [simTime, viewMode, isStopped, currentPosM, currentSpeedMs, isDark, resizeTick]);

  return (
    <div className="space-y-3">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            Frenado y Condición de Retorno:
          </span>
          {isStopped ? (
            <span className="flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 font-bold border border-red-300 dark:border-red-800">
              <Lock className="w-3.5 h-3.5" /> ¡BLOQUEO ESTÁTICO (NO VUELVE)!
            </span>
          ) : (
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-800">
              Frenando: a = 5,2 m/s²
            </span>
          )}
        </div>

        {/* Botones de acción */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleJumpToStop}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 hover:bg-amber-100 transition"
            title="Saltar a t = 0,385 s"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>t = 0,385 s</span>
          </button>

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
        <span className="text-slate-600 dark:text-slate-400">Tiempo de evolución:</span>
        <input
          type="range"
          min="0"
          max={maxSimTime}
          step="0.01"
          value={simTime}
          onChange={(e) => {
            setIsPlaying(false);
            setSimTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-sky-500 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {simTime.toFixed(3)} s / {maxSimTime.toFixed(2)} s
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
                <Activity className="w-3.5 h-3.5" /> Cinemática Invertida & Traba
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">Problema 49</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Estado:</span>
              <span className={`font-bold ${isStopped ? 'text-red-600 dark:text-red-400' : 'text-amber-700 dark:text-amber-300'}`}>
                {isStopped ? 'Detenido / Bloqueado' : 'Frenando a Izquierda'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Desplazamiento Δx / h:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{currentPosM.toFixed(3)} m (máx 0,39 m)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Velocidad Instantánea:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{currentSpeedMs.toFixed(2)} m/s</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">a) Aceleración frenado a:</span>
              <span className="font-bold text-purple-700 dark:text-purple-400">5,20 m/s²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">b) Tensión al frenar T:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">{tensionBrakingN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">c) Tiempo detención t:</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">{tStopS.toFixed(3)} s (≈ 0,385 s)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">c) Altura ascendida h:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">{hMaxM.toFixed(2)} m (≈ 0,39 m)</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800 text-red-600 dark:text-red-400">
              <span className="font-bold">d) ¿Vuelve al origen?:</span>
              <span className="font-bold">¡NO VUELVE!</span>
            </div>
            <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
              <span>fe_máx vs P₂:</span>
              <span className="text-emerald-700 dark:text-emerald-400">420 N &gt; 400 N (Traba)</span>
            </div>
          </div>
        )}
    </div>
  );
};
