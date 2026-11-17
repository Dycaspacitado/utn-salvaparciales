import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclinedPullTakeoffSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle2, Sliders, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface InclinedPullTakeoffCanvasProps {
  config?: InclinedPullTakeoffSimulationConfig;
}

export const InclinedPullTakeoffCanvas: React.FC<InclinedPullTakeoffCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const weightP = config?.weightN ?? 50; // 50 N
  const massKg = weightP / 10; // 5 kg
  const angleDeg = config?.angleDeg ?? 37; // 37°
  const angleRad = (angleDeg * Math.PI) / 180;

  // Fuerza aplicada interactiva (por defecto 40 N)
  const [forcePull, setForcePull] = useState<number>(config?.forcePullN ?? 40);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);

  // Componentes de la fuerza F, con los valores de la guía: cos 37° = 0,8 y sen 37° = 0,6
  const Fx = forcePull * 0.8;
  const Fy = forcePull * 0.6;

  // Umbral crítico de despegue: F_y = P => F_crit = P / sin(37°) = 50 / 0.6 = 83.33 N
  const isTakeoff = Fy > weightP;

  // Fuerza de vínculo normal (vínculo unilateral: N >= 0)
  const normalN = isTakeoff ? 0 : weightP - Fy;

  // Aceleraciones
  const ax = Fx / massKg;
  const ay = isTakeoff ? (Fy - weightP) / massKg : 0;
  const totalAcc = Math.sqrt(ax * ax + ay * ay);
  const angleAccDeg = (Math.atan2(ay, ax) * 180) / Math.PI;

  // Animación loop
  useEffect(() => {
    let animId: number;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setTime((prev) => {
          const next = prev + dt;
          if (next >= 3.0) {
            setIsPlaying(false);
            return 3.0;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Dibujado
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

    // Suelo horizontal
    const groundY = height - 90;
    drawSurfaceWithHatching(ctx, 30, groundY, width - 30, isDark);

    // Desplazamiento dinámico en base al tiempo
    const scalePx = 14;
    const dispX = Math.min(width - 180, 0.5 * ax * time * time * scalePx);
    const dispY = Math.min(height - 180, 0.5 * ay * time * time * scalePx);

    const blockW = 60;
    const blockH = 50;
    const baseBlockX = 120 + dispX;
    const baseBlockY = groundY - blockH - dispY;

    // =========================================================================
    // DIBUJO DEL BLOQUE Y CABLE
    // =========================================================================
    ctx.save();

    // Sombra si despega
    if (isTakeoff && dispY > 2) {
      ctx.fillStyle = isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.15)';
      ctx.beginPath();
      ctx.ellipse(baseBlockX + blockW / 2, groundY + 3, blockW * 0.45, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bloque
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = isTakeoff ? '#f59e0b' : '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(baseBlockX, baseBlockY, blockW, blockH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('P = 50 N', baseBlockX + blockW / 2, baseBlockY + 22);
    ctx.font = '9px ui-monospace, monospace';
    ctx.fillText('(m = 5 kg)', baseBlockX + blockW / 2, baseBlockY + 36);

    // Cable tirando en la esquina superior derecha del bloque
    const attachX = baseBlockX + blockW;
    const attachY = baseBlockY + blockH / 2;
    const cableLen = 95;
    const cableEndX = attachX + cableLen * Math.cos(angleRad);
    const cableEndY = attachY - cableLen * Math.sin(angleRad);

    // Línea horizontal de referencia para ángulo 37°
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(attachX, attachY);
    ctx.lineTo(attachX + 50, attachY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arco de 37°
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(attachX, attachY, 28, 0, -angleRad, true);
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillText('37°', attachX + 34, attachY - 8);

    // Cable tensor
    ctx.strokeStyle = '#7c3aed';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(attachX, attachY);
    ctx.lineTo(cableEndX, cableEndY);
    ctx.stroke();

    // =========================================================================
    // DIBUJO DE VECTORES DCL
    // =========================================================================
    const centerBx = baseBlockX + blockW / 2;
    const centerBy = baseBlockY + blockH / 2;

    // 1. Vector Fuerza F Aplicada
    drawVectorArrow(ctx, attachX, attachY, cableEndX, cableEndY, '#7c3aed', 'F', {
      lineWidth: 3,
      subLabel: `${forcePull.toFixed(0)} N`,
      labelPosition: 'above',
    });

    // 2. Vector Peso P (Vertical hacia abajo)
    drawVectorArrow(ctx, centerBx, baseBlockY + blockH, centerBx, baseBlockY + blockH + 55, '#dc2626', 'P (Peso)', {
      lineWidth: 3,
      subLabel: `${weightP} N`,
      labelPosition: 'below',
    });

    // 3. Vector Normal del Piso (Sólo si NO despegó)
    if (!isTakeoff) {
      drawVectorArrow(ctx, centerBx, baseBlockY, centerBx, baseBlockY - (normalN / weightP) * 55, '#2563eb', 'N (Normal)', {
        lineWidth: 3,
        subLabel: `${normalN.toFixed(1)} N`,
        labelPosition: 'above',
      });
    } else {
      // Cartel explícito de DESPEGUE
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('¡N = 0! (Despegue del piso)', centerBx, baseBlockY - 15);
    }

    // 4. Vector Aceleración Resultante Total
    const accVectorLen = Math.min(85, totalAcc * 4.5);
    const accEndX = centerBx + accVectorLen * Math.cos((angleAccDeg * Math.PI) / 180);
    const accEndY = centerBy - accVectorLen * Math.sin((angleAccDeg * Math.PI) / 180);

    drawVectorArrow(ctx, centerBx, centerBy, accEndX, accEndY, '#10b981', 'a', {
      lineWidth: 3,
      subLabel: `${totalAcc.toFixed(2)} m/s² (${angleAccDeg.toFixed(1)}°)`,
      labelPosition: 'above',
    });

    ctx.restore();

    // =========================================================================
    // HUD TELEMETRÍA ESTACIONARIO
    // =========================================================================
    if (showHud) {
      const hudW = Math.min(270, width - 24);
      const hudH = 138;
      let hudX = 18;
      if (width >= 640 && !isTakeoff) {
        hudX = width - hudW - 20;
      } else if (width >= 640 && isTakeoff) {
        hudX = baseBlockX > width / 2 ? 18 : width - hudW - 20;
      } else {
        hudX = Math.max(12, width - hudW - 12);
      }
      const hudY = 16;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.textAlign = 'left';
      ctx.fillText('TELEMETRÍA · DESPEGUE DE VÍNCULO', hudX + 12, hudY + 20);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Fuerza Vertical F_y:', hudX + 12, hudY + 38);
      ctx.fillStyle = isTakeoff ? '#ef4444' : '#7c3aed';
      ctx.fillText(`${Fy.toFixed(1)} N ${isTakeoff ? '> P (Supera peso)' : '< P'}`, hudX + 145, hudY + 38);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Reacción Normal N:', hudX + 12, hudY + 56);
      ctx.fillStyle = isTakeoff ? '#ef4444' : '#2563eb';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText(isTakeoff ? '0 N (¡NO EXISTE N!)' : `${normalN.toFixed(1)} N j`, hudX + 145, hudY + 56);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Aceleración a_x:', hudX + 12, hudY + 74);
      ctx.fillStyle = '#10b981';
      ctx.fillText(`${ax.toFixed(2)} m/s² i`, hudX + 145, hudY + 74);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Aceleración a_y:', hudX + 12, hudY + 92);
      ctx.fillStyle = isTakeoff ? '#10b981' : '#64748b';
      ctx.fillText(isTakeoff ? `${ay.toFixed(2)} m/s² j` : '0 m/s²', hudX + 145, hudY + 92);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Dirección de a vs F:', hudX + 12, hudY + 114);
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10.5px ui-monospace, monospace';
      ctx.fillText(
        isTakeoff ? `θ_a = ${angleAccDeg.toFixed(1)}° ≠ 37°` : `θ_a = 0° (Horizontal)`,
        hudX + 145,
        hudY + 114
      );

      ctx.restore();
    }
  }, [forcePull, normalN, isTakeoff, ax, ay, totalAcc, angleAccDeg, time, angleRad, weightP, massKg, showHud, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setTime(0);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <button
          onClick={() => setShowHud(!showHud)}
          className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-white/90 dark:bg-slate-900/90 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-xs border border-slate-200 dark:border-slate-700 backdrop-blur-xs transition-all cursor-pointer"
          title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
        >
          {showHud ? <EyeOff className="w-3.5 h-3.5 text-slate-500" /> : <Eye className="w-3.5 h-3.5 text-blue-500" />}
          <span>{showHud ? 'Ocultar HUD' : 'Ver HUD'}</span>
        </button>
      </div>

      {/* Barra de Presets y Slider Continuo */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Presets Canónicos Oficiales */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => {
              setForcePull(40);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
              forcePull === 40
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Caso A: F = 40 N (N = 26 N)
          </button>
          <button
            onClick={() => {
              setForcePull(100);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
              forcePull === 100
                ? 'bg-purple-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Caso B: F = 100 N (¡Despegue!)
          </button>
          <button
            onClick={() => {
              setForcePull(83.33);
              handleReset();
            }}
            className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all ${
              Math.abs(forcePull - 83.33) < 0.1
                ? 'bg-amber-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
            title="Umbral crítico donde N = 0 exactamente"
          >
            F_crítico = 83,33 N
          </button>
        </div>

        {/* Slider Continuo de Fuerza y Acciones */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <input
              type="range"
              min="0"
              max="140"
              step="1"
              value={forcePull}
              onChange={(e) => {
                setForcePull(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-24 sm:w-32 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {forcePull.toFixed(0)} N
            </span>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border ${
              showHud
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
                : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
          </button>

          {/* Reproducción y Reset */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
