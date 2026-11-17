import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BasketPullFrictionAnglesSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Clock, Sliders, ShieldCheck } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface BasketPullFrictionAnglesCanvasProps {
  config?: BasketPullFrictionAnglesSimulationConfig;
}

export const BasketPullFrictionAnglesCanvas: React.FC<BasketPullFrictionAnglesCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos del Problema 50
  const massKg = config?.massKg ?? 18;
  const nominalForceN = config?.forceN ?? 100;
  const angleDeg = config?.angleDeg ?? 37;
  const nominalAccelMs2 = config?.accelMs2 ?? 2.5;
  const g = 10;

  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = 0.6; // Canónico 37°
  const cosTheta = 0.8; // Canónico 37°

  // Estado interactivo
  const [appliedForceN, setAppliedForceN] = useState<number>(nominalForceN);
  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cálculos físicos dependientes de la fuerza F
  const weightN = massKg * g; // 180 N
  const fyN = appliedForceN * sinTheta; // 60 N para 100 N
  const fxN = appliedForceN * cosTheta; // 80 N para 100 N
  // Normal aliviada: N = P - Fy (siempre que N > 0)
  const normalN = Math.max(0, weightN - fyN); // 120 N para 100 N

  // Coeficientes canónicos
  // a) Inicio de movimiento en 100 N => fe_max = Fx = 80 N => mu_e = 80 / 120 = 0.666 ~ 0.66
  const muE = 80 / 120; // ~ 0.666
  // b) En movimiento acelera con 2.5 m/s² => Fx - fc = m * a => 80 - fc = 45 => fc = 35 N => mu_c = 35 / 120 = 0.291 ~ 0.29
  const muC = 35 / 120; // ~ 0.291

  const feThresholdN = muE * normalN; // 80 N cuando F = 100 N
  const isMoving = appliedForceN >= nominalForceN;

  let currentAccelMs2 = 0;
  let currentFrictionN = 0;

  if (isMoving) {
    currentFrictionN = muC * normalN; // 35 N para 100 N
    currentAccelMs2 = (fxN - currentFrictionN) / massKg; // 2.5 m/s² para 100 N
  } else {
    // Reposo estático: el rozamiento equilibra exactamente a Fx
    currentFrictionN = fxN;
    currentAccelMs2 = 0;
  }

  const maxTime = 3; // 3 segundos de animación
  const currentDistM = 0.5 * currentAccelMs2 * simTime * simTime;
  const currentSpeedMs = currentAccelMs2 * simTime;

  // Animación loop
  useEffect(() => {
    let animId: number;
    if (isPlaying && isMoving) {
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
  }, [isPlaying, isMoving, maxTime]);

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
      const floorY = height * 0.72;
      drawSurfaceWithHatching(ctx, 30, floorY, width - 30, isDark, 'Piso Horizontal');

      // Escala de movimiento horizontal
      const maxDispPx = Math.min(width * 0.35, 200);
      const travelFrac = currentDistM / (0.5 * nominalAccelMs2 * maxTime * maxTime || 1);
      const travelPx = isMoving ? travelFrac * maxDispPx : 0;

      const basketX = width * 0.28 + travelPx;
      const basketW = 68;
      const basketH = 52;
      const basketCenterY = floorY - basketH / 2;

      // 1. Canasto (dibujado como caja con rejilla/divisiones como el diagrama oficial)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(basketX - basketW / 2, floorY - basketH, basketW, basketH, 4);
      ctx.fill();
      ctx.stroke();

      // Cruz central del canasto (figura 50 original)
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(basketX - basketW / 2, floorY - basketH / 2);
      ctx.lineTo(basketX + basketW / 2, floorY - basketH / 2);
      ctx.moveTo(basketX, floorY - basketH);
      ctx.lineTo(basketX, floorY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('18 kg', basketX, floorY - basketH / 2);
      ctx.restore();

      // 2. Fuerzas sobre el canasto
      // Punto de enganche de la cuerda: centro del canasto o borde frontal
      const attachX = basketX + basketW / 2;
      const attachY = floorY - basketH / 2;

      // Línea horizontal de referencia para el ángulo
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(attachX, attachY);
      ctx.lineTo(attachX + 50, attachY);
      ctx.stroke();

      // Arco del ángulo 37°
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(attachX, attachY, 28, -thetaRad, 0);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText('37°', attachX + 34, attachY - 8);
      ctx.restore();

      // Vector Fuerza F aplicada a 37°
      const fVisualLen = (appliedForceN / 100) * 85;
      drawVectorArrow(
        ctx,
        attachX,
        attachY,
        attachX + fVisualLen * cosTheta,
        attachY - fVisualLen * sinTheta,
        '#8b5cf6',
        `F = ${appliedForceN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Peso P = 180 N vertical hacia abajo
      drawVectorArrow(
        ctx,
        basketX,
        basketCenterY,
        basketX,
        basketCenterY + 75,
        '#ef4444',
        'P = 180 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Normal aliviada N = 120 N vertical hacia arriba
      const nVisualLen = (normalN / 180) * 75;
      drawVectorArrow(
        ctx,
        basketX,
        basketCenterY,
        basketX,
        basketCenterY - nVisualLen,
        '#3b82f6',
        `N = ${normalN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Fuerza de rozamiento hacia la izquierda
      const frVisualLen = (currentFrictionN / 80) * 55;
      drawVectorArrow(
        ctx,
        basketX - basketW / 2,
        floorY - 4,
        basketX - basketW / 2 - frVisualLen,
        floorY - 4,
        '#f59e0b',
        `${isMoving ? 'f_c' : 'f_e'} = ${currentFrictionN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 3. Carril exterior cinemático (Regla de Oro #5)
      if (isMoving && currentAccelMs2 > 0) {
        const laneY = floorY - basketH - 35;
        drawVectorArrow(
          ctx,
          basketX - 25,
          laneY,
          basketX + 35,
          laneY,
          '#ec4899',
          `a = ${currentAccelMs2.toFixed(2)} m/s²`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
    } else {
      // =======================================================================
      // MODO DCL: CUERPO AISLADO CON DESCOMPOSICIÓN DE FUERZAS
      // =======================================================================
      const dclCenterX = width * 0.5;
      const dclCenterY = height * 0.52;

      // Ejes Canónicos X e Y
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(dclCenterX - 140, dclCenterY);
      ctx.lineTo(dclCenterX + 140, dclCenterY);
      ctx.moveTo(dclCenterX, dclCenterY - 140);
      ctx.lineTo(dclCenterX, dclCenterY + 140);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('+X', dclCenterX + 150, dclCenterY);
      ctx.fillText('+Y', dclCenterX, dclCenterY - 150);

      // Canasto aislado
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dclCenterX - 32, dclCenterY - 32, 64, 64, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('18 kg', dclCenterX, dclCenterY);

      // 1. Fuerza completa F a 37°
      const fLen = (appliedForceN / 100) * 110;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX + fLen * cosTheta,
        dclCenterY - fLen * sinTheta,
        '#8b5cf6',
        `F = ${appliedForceN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Componentes rectangulares de F:
      // Fx = F * cos(37°) = 80 N sobre +X
      const fxLen = (fxN / 100) * 105;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX + fxLen,
        dclCenterY,
        '#a855f7',
        `F_x = ${fxN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16, dashed: true }
      );

      // Fy = F * sin(37°) = 60 N sobre +Y (desplazado 12px a la derecha para no solapar con Normal!)
      const fyLen = (fyN / 100) * 90;
      drawVectorArrow(
        ctx,
        dclCenterX + 12,
        dclCenterY,
        dclCenterX + 12,
        dclCenterY - fyLen,
        '#a855f7',
        `F_y = ${fyN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16, dashed: true }
      );

      // Normal N = 120 N sobre +Y (desplazada -12px a la izquierda para evitar solapamiento estricto - Regla #5!)
      const nLen = (normalN / 180) * 120;
      drawVectorArrow(
        ctx,
        dclCenterX - 12,
        dclCenterY,
        dclCenterX - 12,
        dclCenterY - nLen,
        '#3b82f6',
        `N = ${normalN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Peso P = 180 N sobre -Y
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX,
        dclCenterY + 120,
        '#ef4444',
        'P = 180 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Fricción sobre -X
      const frLen = (currentFrictionN / 80) * 85;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX - frLen,
        dclCenterY,
        '#f59e0b',
        `${isMoving ? 'f_c' : 'f_e'} = ${currentFrictionN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      ctx.restore();
    }
  }, [appliedForceN, currentDistM, viewMode, isMoving, normalN, currentFrictionN, fxN, fyN, isDark, resizeTick]);

  return (
    <div className="space-y-3">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            Tracción con Ángulo (F a 37°):
          </span>
          {isMoving ? (
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-800">
              Movimiento: a = {currentAccelMs2.toFixed(2)} m/s² (μ_c = 0,29)
            </span>
          ) : (
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold border border-amber-300 dark:border-amber-800">
              Reposo Estático (F &lt; 100 N)
            </span>
          )}
        </div>

        {/* Botones de acción */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <Layers className="w-3.5 h-3.5 text-sky-500" />
            <span>{viewMode === 'real' ? 'Ver DCL Descompuesto' : 'Ver Montaje 1:1'}</span>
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
            disabled={!isMoving}
            className={`p-1.5 rounded-lg border text-xs font-mono transition ${
              !isMoving
                ? 'opacity-40 cursor-not-allowed bg-slate-200 text-slate-400'
                : isPlaying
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

      {/* Control deslizante de fuerza aplicada */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Sliders className="w-3.5 h-3.5 text-purple-500 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Fuerza Aplicada F:</span>
        <input
          type="range"
          min="40"
          max="140"
          step="5"
          value={appliedForceN}
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            setAppliedForceN(val);
            if (val < nominalForceN) {
              setIsPlaying(false);
              setSimTime(0);
            }
          }}
          className="flex-1 accent-purple-500 cursor-pointer"
        />
        <span className="font-bold text-purple-600 dark:text-purple-300 min-w-16 text-right">
          {appliedForceN} N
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
                <Activity className="w-3.5 h-3.5" /> Canasto Tirado a 37°
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">Problema 50</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza aplicada F:</span>
              <span className="font-bold text-purple-700 dark:text-purple-300">{appliedForceN} N a 37°</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Componente F_x:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{fxN.toFixed(0)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Componente F_y:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{fyN.toFixed(0)} N (alivia N)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Normal efectiva N:</span>
              <span className="font-bold text-blue-400">{normalN.toFixed(0)} N (180 - 60)</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">a) Coef. Estático μ_e:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">0,66 (80 / 120)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">b) Coef. Cinético μ_c:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">0,29 (35 / 120)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza roce f_c:</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{currentFrictionN.toFixed(0)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Aceleración a:</span>
              <span className="font-bold text-purple-700 dark:text-purple-400">{currentAccelMs2.toFixed(2)} m/s²</span>
            </div>
          </div>
        )}
    </div>
  );
};
