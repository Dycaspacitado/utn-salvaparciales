import React, { useRef, useEffect, useState } from 'react';
import { InclineUpwardLaunchFrictionSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Play, Pause, Activity, Clock, ShieldCheck, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclineUpwardLaunchFrictionCanvasProps {
  config?: InclineUpwardLaunchFrictionSimulationConfig;
}

export const InclineUpwardLaunchFrictionCanvas: React.FC<InclineUpwardLaunchFrictionCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Parámetros canónicos del Problema 45
  const defaultMass = config?.massKg ?? 2;
  const angleDeg = config?.angleDeg ?? 30;
  const v0Ms = config?.v0Ms ?? 22;
  const muC = config?.muC ?? 0.3;
  const g = 10;

  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad); // 0.5
  const cosTheta = Math.cos(thetaRad); // 0.866025

  // Cálculos físicos teóricos (INVARIANTES frente a la masa)
  // Subida: ambos P_x y f_r frenan => a_subida = g*(sen 30° + mu_c*cos 30°) = 10*(0.5 + 0.3*0.8660) = 7.60 m/s²
  const aSubida = g * (sinTheta + muC * cosTheta); // 7.598 m/s² ~ 7.60
  const tSubida = v0Ms / aSubida; // 22 / 7.60 ~ 2.895 s ~ 2.9 s
  const dMax = (v0Ms * v0Ms) / (2 * aSubida); // 484 / 15.20 ~ 31.84 m ~ 31.8 m

  // Bajada: P_x tira hacia abajo, f_r frena hacia arriba => a_bajada = g*(sen 30° - mu_c*cos 30°) = 10*(0.5 - 0.2598) = 2.40 m/s²
  const aBajada = g * (sinTheta - muC * cosTheta); // 2.402 m/s² ~ 2.40
  const tBajada = Math.sqrt((2 * dMax) / aBajada); // sqrt(63.68 / 2.40) ~ 5.15 s ~ 5.16 s
  const vRegreso = aBajada * tBajada; // ~ 12.36 m/s ~ 12.3 m/s

  // Estado interactivo
  const [selectedMass, setSelectedMass] = useState<number>(defaultMass); // 2 kg o 5 kg
  const [phase, setPhase] = useState<'subida' | 'bajada'>(config?.phase ?? 'subida');
  const [tPhase, setTPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Fuerzas dependientes de la masa seleccionada
  const currentWeightN = selectedMass * g;
  const currentNormalN = currentWeightN * cosTheta;
  const currentPxN = currentWeightN * sinTheta;
  const currentFrN = muC * currentNormalN;

  // Cinemática en función del tiempo de la fase actual
  const maxPhaseTime = phase === 'subida' ? tSubida : tBajada;

  let currentDistM = 0;
  let currentSpeedMs = 0;

  if (phase === 'subida') {
    // Sube desde d=0 hasta dMax
    const t = Math.min(tPhase, tSubida);
    currentDistM = v0Ms * t - 0.5 * aSubida * t * t;
    currentSpeedMs = Math.max(0, v0Ms - aSubida * t);
  } else {
    // Baja desde dMax de regreso a d=0
    const t = Math.min(tPhase, tBajada);
    currentDistM = dMax - 0.5 * aBajada * t * t;
    currentSpeedMs = aBajada * t;
  }

  // Loop de animación
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        setTPhase((prevT) => {
          const nextT = prevT + dt;
          if (nextT >= maxPhaseTime) {
            setIsPlaying(false);
            return maxPhaseTime;
          }
          return nextT;
        });

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, maxPhaseTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setTPhase(0);
  };

  const handleTogglePhase = (newPhase: 'subida' | 'bajada') => {
    setPhase(newPhase);
    setTPhase(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const isDark = document.documentElement.classList.contains('dark');

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO MONTAJE 1:1 REAL: RAMPA A 30° CON FASE DE SUBIDA / BAJADA
      // =======================================================================
      const rampBaseX = width * 0.12;
      const rampBaseY = height * 0.78;
      const rampLengthPx = Math.min(width * 0.72, 430);
      const rampTopX = rampBaseX + rampLengthPx * Math.cos(thetaRad);
      const rampTopY = rampBaseY - rampLengthPx * Math.sin(thetaRad);

      // 1. Plano inclinado
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(226, 232, 240, 0.7)';
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rampBaseX, rampBaseY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX, rampBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Arco de 30°
      ctx.beginPath();
      ctx.arc(rampBaseX, rampBaseY, 44, -thetaRad, 0);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('30°', rampBaseX + 52, rampBaseY - 10);

      // 2. Marcas de distancia: Base (0 m) y Cúspide (31,8 m)
      const uX = Math.cos(thetaRad); // Hacia arriba de la rampa
      const uY = -Math.sin(thetaRad);
      const nX = Math.sin(thetaRad); // Normal hacia afuera
      const nY = Math.cos(thetaRad);

      // Regla métrica simplificada
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';

      // Marca en la cúspide (d_max)
      ctx.beginPath();
      ctx.moveTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX - nX * 12, rampTopY - nY * 12);
      ctx.stroke();
      ctx.fillText('d_max = 31,8 m', rampTopX - nX * 22, rampTopY - nY * 22);

      // Marca en la base
      ctx.beginPath();
      ctx.moveTo(rampBaseX, rampBaseY);
      ctx.lineTo(rampBaseX - nX * 12, rampBaseY - nY * 12);
      ctx.stroke();
      ctx.fillText('0 m', rampBaseX - nX * 20, rampBaseY - nY * 20);

      // 3. Bloque
      const fracDist = Math.max(0, Math.min(1, currentDistM / dMax));
      const bCenterRampX = rampBaseX + fracDist * (rampTopX - rampBaseX);
      const bCenterRampY = rampBaseY + fracDist * (rampTopY - rampBaseY);

      const blockW = selectedMass === 2 ? 50 : 64;
      const blockH = selectedMass === 2 ? 34 : 44;
      const blockCenterX = bCenterRampX - nX * (blockH / 2);
      const blockCenterY = bCenterRampY - nY * (blockH / 2);

      ctx.save();
      ctx.translate(blockCenterX, blockCenterY);
      ctx.rotate(-thetaRad);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(14, 165, 233, 0.22)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-blockW / 2, -blockH / 2, blockW, blockH, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${selectedMass} kg`, 0, 0);
      ctx.restore();

      // 4. Carril cinemático exterior dedicado (REGLA DE ORO #5)
      const offsetTrack = 72;
      const trackStartX = rampBaseX - nX * offsetTrack;
      const trackStartY = rampBaseY - nY * offsetTrack;
      const trackEndX = rampTopX - nX * offsetTrack;
      const trackEndY = rampTopY - nY * offsetTrack;

      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(trackStartX, trackStartY);
      ctx.lineTo(trackEndX, trackEndY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        `CARRIL CINEMÁTICO (${phase.toUpperCase()}: ${
          phase === 'subida' ? 'FRENADO a = 7,60 m/s²' : 'ACELERACIÓN a = 2,40 m/s²'
        })`,
        trackStartX,
        trackStartY - 12
      );

      // Vector de aceleración en carril (SIEMPRE apunta hacia ABAJO de la rampa)
      const aLen = phase === 'subida' ? 85 : 55;
      const aVal = phase === 'subida' ? '7,60 m/s²' : '2,40 m/s²';
      drawVectorArrow(
        ctx,
        trackStartX + 120 * uX,
        trackStartY + 120 * uY,
        trackStartX + (120 - aLen) * uX,
        trackStartY + (120 - aLen) * uY,
        '#ef4444',
        `a⃗ = ${aVal} (hacia abajo)`,
        { labelPosition: 'above', labelOffset: 12 }
      );

      // Vector velocidad instantánea
      if (currentSpeedMs > 0.1) {
        const vLen = Math.min(80, currentSpeedMs * 3.5);
        const vDirX = phase === 'subida' ? uX : -uX;
        const vDirY = phase === 'subida' ? uY : -uY;

        drawVectorArrow(
          ctx,
          blockCenterX,
          blockCenterY,
          blockCenterX + vDirX * vLen,
          blockCenterY + vDirY * vLen,
          '#10b981',
          `v = ${currentSpeedMs.toFixed(1)} m/s`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO DCL DINÁMICO: DESACOPLADO CON INVERSIÓN SEGÚN SUBIDA / BAJADA
      // =======================================================================
      const dclCenterX = width * 0.48;
      const dclCenterY = height * 0.52;

      ctx.save();
      ctx.translate(dclCenterX, dclCenterY);
      ctx.rotate(-thetaRad);

      // Ejes coordenados rotados X' e Y'
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Eje X' (- = hacia abajo rampa, + = hacia arriba rampa)
      ctx.beginPath();
      ctx.moveTo(-160, 0);
      ctx.lineTo(160, 0);
      ctx.stroke();

      // Eje Y' (+ = normal hacia arriba, - = hacia piso)
      ctx.beginPath();
      ctx.moveTo(0, -140);
      ctx.lineTo(0, 140);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText("+X' (Arriba rampa)", 125, -8);
      ctx.fillText("-X' (Abajo rampa)", -165, -8);
      ctx.textAlign = 'center';
      ctx.fillText("+Y' (Normal)", 0, -145);
      ctx.fillText("-Y'", 0, 150);

      // Bloque aislado
      const bw = selectedMass === 2 ? 64 : 76;
      const bh = selectedMass === 2 ? 44 : 52;
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`m = ${selectedMass} kg`, 0, 0);

      // 1. Normal N en +Y' (hacia -y en canvas rotado)
      drawVectorArrow(
        ctx,
        0,
        -bh / 2,
        0,
        -120,
        '#10b981',
        `N = ${currentNormalN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 2. Componente tangencial del peso Px en -X' (hacia abajo de la rampa)
      drawVectorArrow(
        ctx,
        -bw / 2,
        -8,
        -115,
        -8,
        '#38bdf8',
        `P_x = ${currentPxN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 3. Componente normal del peso Py en -Y'
      drawVectorArrow(
        ctx,
        0,
        bh / 2,
        0,
        120,
        '#a855f7',
        `P_y = ${currentNormalN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 4. Peso total P
      const pLen = 135;
      const pTipX = -pLen * Math.sin(thetaRad);
      const pTipY = pLen * Math.cos(thetaRad);
      drawVectorArrow(
        ctx,
        0,
        0,
        pTipX,
        pTipY,
        '#ef4444',
        `P = ${currentWeightN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 5. Rozamiento f_r: INVERSIÓN DINÁMICA SEGÚN FASE (REGLA DE ORO #5)
      if (phase === 'subida') {
        // En subida: bloque va hacia +X', luego f_r se opone y apunta a -X' (abajo rampa)
        drawVectorArrow(
          ctx,
          -bw / 2,
          10,
          -95,
          10,
          '#f59e0b',
          `f_r = ${currentFrN.toFixed(1)} N (frena)`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      } else {
        // En bajada: bloque desciende hacia -X', luego f_r se opone y apunta a +X' (arriba rampa)
        drawVectorArrow(
          ctx,
          bw / 2,
          0,
          95,
          0,
          '#f59e0b',
          `f_r = ${currentFrN.toFixed(1)} N (frena)`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }
      ctx.restore();

      // Carril exterior con la aceleración neta de la fase
      const carrilX = width * 0.82;
      const carrilY = 55;
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`FASE ${phase.toUpperCase()}`, carrilX, carrilY);
      drawVectorArrow(
        ctx,
        carrilX + 35,
        carrilY + 20,
        carrilX - 35,
        carrilY + 20,
        '#ef4444',
        phase === 'subida' ? 'a⃗ = 7,60 m/s² ↓' : 'a⃗ = 2,40 m/s² ↓',
        { labelPosition: 'end', labelOffset: 16 }
      );
    }
  }, [viewMode, phase, selectedMass, tPhase, currentDistM, currentSpeedMs, isPlaying, thetaRad, currentNormalN, currentPxN, currentFrN, currentWeightN]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        {/* Selector de Fase: Subida vs Bajada */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleTogglePhase('subida')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              phase === 'subida'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d]'
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            a) Subida (a = 7,60 m/s²)
          </button>
          <button
            type="button"
            onClick={() => handleTogglePhase('bajada')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              phase === 'bajada'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d]'
            }`}
          >
            <ArrowDownRight className="w-3.5 h-3.5" />
            b) Bajada (a = 2,40 m/s²)
          </button>
        </div>

        {/* Selector de Masa para demostrar invarianza */}
        <div className="flex items-center gap-1.5 bg-slate-200 dark:bg-[#21262d] p-0.5 rounded-lg text-xs font-mono">
          <span className="px-2 text-slate-600 dark:text-slate-400 font-bold">Masa:</span>
          <button
            type="button"
            onClick={() => setSelectedMass(2)}
            className={`px-2 py-0.5 rounded-md font-bold transition-all cursor-pointer ${
              selectedMass === 2
                ? 'bg-white dark:bg-[#30363d] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            2 kg (Oficial)
          </button>
          <button
            type="button"
            onClick={() => setSelectedMass(5)}
            className={`px-2 py-0.5 rounded-md font-bold transition-all cursor-pointer ${
              selectedMass === 5
                ? 'bg-white dark:bg-[#30363d] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            5 kg (Invarianza)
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
            {viewMode === 'real' ? 'Ver DCL Dinámico' : 'Ver Montaje 1:1'}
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

      {/* Scrubber de tiempo interactivo */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Clock className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">
          Tiempo {phase === 'subida' ? 'de Subida' : 'de Bajada'}:
        </span>
        <input
          type="range"
          min="0"
          max={maxPhaseTime}
          step="0.05"
          value={tPhase}
          onChange={(e) => {
            setIsPlaying(false);
            setTPhase(parseFloat(e.target.value));
          }}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {tPhase.toFixed(2)} s / {maxPhaseTime.toFixed(2)} s
        </span>
      </div>

      {/* Alerta de invarianza de masa */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs font-mono text-emerald-800 dark:text-emerald-300">
        <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
        <span>
          <strong>c) Invarianza de Masa Demostrada:</strong> Al cambiar la masa entre 2 kg y 5 kg, compruebe que d_max ({dMax.toFixed(1)} m), t_subida ({tSubida.toFixed(1)} s), a_bajada ({aBajada.toFixed(1)} m/s²) y v_regreso ({vRegreso.toFixed(1)} m/s) permanecen idénticos.
        </span>
      </div>

      {/* Canvas con altura garantizada estricta */}
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-900 shadow-inner">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría HUD Flotante */}
        {showHud && (
          <div className="absolute top-3 left-3 p-3 rounded-xl bg-slate-900/90 dark:bg-black/90 backdrop-blur-md border border-slate-700 text-white font-mono text-xs space-y-1.5 shadow-xl max-w-xs pointer-events-none">
            <div className="flex items-center justify-between border-b border-slate-700 pb-1">
              <span className="font-bold text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Lanzamiento Inclinado 30°
              </span>
              <span className="text-[10px] text-amber-400 uppercase">Problema 45</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Fase Activa:</span>
              <span className="font-bold text-amber-300">
                {phase === 'subida' ? 'Subida (Vrena)' : 'Bajada (Acelera)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Posición sobre plano:</span>
              <span className="font-bold text-emerald-400">{currentDistM.toFixed(1)} m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Velocidad Instantánea:</span>
              <span className="font-bold text-sky-400">{currentSpeedMs.toFixed(1)} m/s</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-slate-800">
              <span className="text-slate-400">a) d_máx (hasta frenar):</span>
              <span className="font-bold text-emerald-300">31,8 m (t = 2,9 s)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">a_subida:</span>
              <span className="font-bold text-slate-200">7,60 m/s² (frena)</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-800">
              <span className="text-slate-400">b) ¿Desciende?:</span>
              <span className="font-bold text-emerald-400">Sí (P_x &gt; f_r)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">a_bajada:</span>
              <span className="font-bold text-sky-300">2,40 m/s²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">v_regreso:</span>
              <span className="font-bold text-amber-300">12,3 m/s (t = 5,16 s)</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-800">
              <span className="text-emerald-300 font-bold">c) Dependencia masa:</span>
              <span className="font-bold text-emerald-300">Independiente (0%)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
