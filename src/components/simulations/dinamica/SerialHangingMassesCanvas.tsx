import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SerialHangingMassesSimulationConfig } from '@/types/exercise';
import { Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface SerialHangingMassesCanvasProps {
  config?: SerialHangingMassesSimulationConfig;
}

type SerialStateKey = 'a' | 'b' | 'c' | 'd';

interface SerialStateData {
  id: SerialStateKey;
  label: string;
  badge: string;
  accelY: number; // m/s^2 (+ arriba, - abajo)
  t1: number; // N
  t2: number; // N
  desc: string;
}

const SERIAL_STATES: Record<SerialStateKey, SerialStateData> = {
  a: {
    id: 'a',
    label: 'a) En Reposo',
    badge: 'a = 0 | T₁=3N, T₂=2N',
    accelY: 0,
    t1: 3.0,
    t2: 2.0,
    desc: 'Equilibrio estático: T₂ = P₂ = 2 N; T₁ = P₁ + P₂ = 3 N.',
  },
  b: {
    id: 'b',
    label: 'b) Ascenso acelerado (a = 1 m/s²)',
    badge: 'ay = +1 | T₁=3.3N, T₂=2.2N',
    accelY: 1.0,
    t1: 3.3,
    t2: 2.2,
    desc: 'Sube acelerando: T₂ = m₂(g + a) = 2,2 N; T₁ = (m₁+m₂)(g + a) = 3,3 N.',
  },
  c: {
    id: 'c',
    label: 'c) Ascenso desacelerado (a = 1 m/s²)',
    badge: 'ay = -1 | T₁=2.7N, T₂=1.8N',
    accelY: -1.0,
    t1: 2.7,
    t2: 1.8,
    desc: 'Sube frenando: T₂ = m₂(g - a) = 1,8 N; T₁ = (m₁+m₂)(g - a) = 2,7 N.',
  },
  d: {
    id: 'd',
    label: 'd) Caída libre',
    badge: 'ay = -g | T₁=0N, T₂=0N',
    accelY: -10.0,
    t1: 0.0,
    t2: 0.0,
    desc: 'Caída libre (ay = -g): T₁ = T₂ = 0 N (hilos flojos / ingravidez).',
  },
};

export const SerialHangingMassesCanvas: React.FC<SerialHangingMassesCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 0.1; // 100 g = 0.1 kg
  const m2 = config?.m2Kg ?? 0.2; // 200 g = 0.2 kg
  const g = 10; // m/s^2
  const p1 = m1 * g; // 1.0 N
  const p2 = m2 * g; // 2.0 N

  const [activeState, setActiveState] = useState<SerialStateKey>(config?.activeState ?? 'a');
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  const stateInfo = SERIAL_STATES[activeState];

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
    const isCompact = width < 500;

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 CON MEDIDORES DIGITALES EN LOS HILOS
      // =======================================================================
      const systemCenterX = isCompact ? width * 0.34 : width * 0.44;
      const ceilingY = isCompact ? 82 : 40;
      const ceilingW = isCompact ? 150 : 200;

      // Techo con rayado técnico
      drawSurfaceWithHatching(
        ctx,
        systemCenterX - ceilingW / 2,
        ceilingY,
        systemCenterX + ceilingW / 2,
        isDark,
        'Techo Fijo Inercial'
      );

      // Argolla en el techo
      ctx.save();
      ctx.fillStyle = isDark ? '#64748b' : '#475569';
      ctx.beginPath();
      ctx.arc(systemCenterX, ceilingY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // HILO 1: Desde techo hasta m1
      const m1W = isCompact ? 76 : 86;
      const m1H = isCompact ? 46 : 50;
      const m1Y = ceilingY + (isCompact ? 96 : 120);
      const m1TopY = m1Y - m1H / 2;
      const m1BottomY = m1Y + m1H / 2;

      // Cuerda 1
      ctx.save();
      ctx.strokeStyle = stateInfo.t1 > 0 ? (isDark ? '#f59e0b' : '#d97706') : '#94a3b8';
      ctx.lineWidth = 2.5;
      if (stateInfo.t1 === 0) {
        // Cuerda floja con onda
        ctx.setLineDash([4, 4]);
      }
      ctx.beginPath();
      ctx.moveTo(systemCenterX, ceilingY);
      ctx.lineTo(systemCenterX, m1TopY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Sensor digital en Hilo 1
      const sensor1Y = ceilingY + (isCompact ? 44 : 55);
      const sensorW = isCompact ? 80 : 90;
      const sensorH = 26;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(systemCenterX + 16, sensor1Y - sensorH / 2, sensorW, sensorH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`T₁ = ${stateInfo.t1.toFixed(1)} N`, systemCenterX + 16 + sensorW / 2, sensor1Y + 4);
      ctx.restore();

      // BLOQUE 1 (m1 = 100 g)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(systemCenterX - m1W / 2, m1TopY, m1W, m1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 100 g', systemCenterX, m1Y - 4);
      ctx.font = '10px monospace';
      ctx.fillText('(P₁ = 1,0 N)', systemCenterX, m1Y + 12);
      ctx.restore();

      // HILO 2: Desde fondo de m1 hasta m2
      const m2W = 96;
      const m2H = 58;
      const m2Y = m1BottomY + 110;
      const m2TopY = m2Y - m2H / 2;
      const m2BottomY = m2Y + m2H / 2;

      // Cuerda 2
      ctx.save();
      ctx.strokeStyle = stateInfo.t2 > 0 ? (isDark ? '#10b981' : '#059669') : '#94a3b8';
      ctx.lineWidth = 2.5;
      if (stateInfo.t2 === 0) {
        ctx.setLineDash([4, 4]);
      }
      ctx.beginPath();
      ctx.moveTo(systemCenterX, m1BottomY);
      ctx.lineTo(systemCenterX, m2TopY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Sensor digital en Hilo 2
      const sensor2Y = m1BottomY + 50;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#10b981' : '#059669';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(systemCenterX + 16, sensor2Y - sensorH / 2, sensorW, sensorH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`T₂ = ${stateInfo.t2.toFixed(1)} N`, systemCenterX + 16 + sensorW / 2, sensor2Y + 4);
      ctx.restore();

      // BLOQUE 2 (m2 = 200 g)
      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(systemCenterX - m2W / 2, m2TopY, m2W, m2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₂ = 200 g', systemCenterX, m2Y - 4);
      ctx.font = '10px monospace';
      ctx.fillText('(P₂ = 2,0 N)', systemCenterX, m2Y + 12);
      ctx.restore();

      // =======================================================================
      // CARRIL CINEMÁTICO EXTERIOR LATERAL (O SUPERIOR EN MÓVIL)
      // =======================================================================
      if (isCompact) {
        const laneW = width - 20;
        const laneH = 44;
        const laneX = width / 2;
        const laneY = 32;
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(laneX - laneW / 2, laneY - laneH / 2, laneW, laneH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CARRIL CINEMÁTICO:', laneX - laneW / 2 + 10, laneY + 3);
        ctx.fillStyle =
          Math.abs(stateInfo.accelY) > 0.05
            ? stateInfo.accelY > 0
              ? '#10b981'
              : '#ef4444'
            : '#64748b';
        ctx.font = 'bold 10.5px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(
          `ay = ${stateInfo.accelY > 0 ? '+' : ''}${stateInfo.accelY} m/s² ${
            stateInfo.accelY > 0 ? '↑' : stateInfo.accelY < 0 ? '↓' : ''
          }`,
          laneX + laneW / 2 - 10,
          laneY + 3
        );
        ctx.restore();
      } else {
        const laneX = width * 0.82;
        const laneY = height * 0.50;
        const laneW = 88;
        const laneH = 260;

        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(laneX - laneW / 2, laneY - laneH / 2, laneW, laneH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CARRIL', laneX, laneY - laneH / 2 + 18);
        ctx.fillText('CINEMÁTICO', laneX, laneY - laneH / 2 + 30);

        // Eje vertical +Y
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(laneX, laneY - laneH / 2 + 42);
        ctx.lineTo(laneX, laneY + laneH / 2 - 15);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        if (Math.abs(stateInfo.accelY) > 0.05) {
          const aLen = stateInfo.accelY > 0 ? -50 : 50;
          const aColor = stateInfo.accelY > 0 ? '#10b981' : '#ef4444';
          const aLabel = `ay = ${stateInfo.accelY > 0 ? '+' : ''}${stateInfo.accelY} m/s²`;
          drawVectorArrow(ctx, laneX, laneY, laneX, laneY + aLen, aColor, aLabel, {
            lineWidth: 2.4,
            labelPosition: 'right',
            labelOffset: 12,
          });
        } else {
          ctx.fillStyle = '#64748b';
          ctx.font = 'bold 11px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('ay = 0 m/s²', laneX, laneY);
        }
      }
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS (REGLA DE ORO #5)
      // =======================================================================
      const dcl1X = width * 0.32;
      const dcl2X = width * 0.72;
      const dclCenterY = height * 0.50;

      // --- DCL CUERPO 1 (m1 = 100 g) ---
      const b1W = 80;
      const b1H = 55;

      // Ejes canónicos para m1
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(dcl1X, dclCenterY - 110);
      ctx.lineTo(dcl1X, dclCenterY + 110);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Bloque 1 centrado
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(dcl1X - b1W / 2, dclCenterY - b1H / 2, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 0,1 kg', dcl1X, dclCenterY + 4);
      ctx.restore();

      // Fuerzas sobre m1:
      // T1 hacia arriba
      if (stateInfo.t1 > 0) {
        const len1 = (stateInfo.t1 / 3.3) * 65;
        drawVectorArrow(
          ctx,
          dcl1X,
          dclCenterY - b1H / 2,
          dcl1X,
          dclCenterY - b1H / 2 - len1,
          '#f59e0b',
          `T₁ = ${stateInfo.t1.toFixed(1)} N`,
          { lineWidth: 2.6, labelPosition: 'end', labelOffset: 16 }
        );
      }
      // T2 hacia abajo (hilo inferior tira de 1 hacia abajo)
      if (stateInfo.t2 > 0) {
        const len2 = (stateInfo.t2 / 3.3) * 45;
        drawVectorArrow(
          ctx,
          dcl1X - 14,
          dclCenterY + b1H / 2,
          dcl1X - 14,
          dclCenterY + b1H / 2 + len2,
          '#10b981',
          `T₂ = ${stateInfo.t2.toFixed(1)} N`,
          { lineWidth: 2.2, labelPosition: 'end', labelOffset: 16 }
        );
      }
      // Peso P1 = 1 N hacia abajo
      drawVectorArrow(
        ctx,
        dcl1X + 14,
        dclCenterY + b1H / 2,
        dcl1X + 14,
        dclCenterY + b1H / 2 + 40,
        '#ef4444',
        'P₁ = 1,0 N',
        { lineWidth: 2.2, labelPosition: 'end', labelOffset: 16 }
      );

      // Título DCL 1
      ctx.save();
      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.font = 'bold 12.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Bloque 1 (Superior)', dcl1X, dclCenterY - 160);
      ctx.font = '10px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText('Σ Fy = T₁ - T₂ - P₁ = m₁·ay', dcl1X, height - 32);
      ctx.restore();

      // --- DCL CUERPO 2 (m2 = 200 g) ---
      const b2W = 85;
      const b2H = 60;

      // Ejes canónicos para m2
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(dcl2X, dclCenterY - 110);
      ctx.lineTo(dcl2X, dclCenterY + 110);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Bloque 2 centrado
      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(dcl2X - b2W / 2, dclCenterY - b2H / 2, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₂ = 0,2 kg', dcl2X, dclCenterY + 4);
      ctx.restore();

      // Fuerzas sobre m2:
      // T2 hacia arriba
      if (stateInfo.t2 > 0) {
        const len2 = (stateInfo.t2 / 3.3) * 55;
        drawVectorArrow(
          ctx,
          dcl2X,
          dclCenterY - b2H / 2,
          dcl2X,
          dclCenterY - b2H / 2 - len2,
          '#10b981',
          `T₂ = ${stateInfo.t2.toFixed(1)} N`,
          { lineWidth: 2.6, labelPosition: 'end', labelOffset: 16 }
        );
      }
      // Peso P2 = 2 N hacia abajo
      drawVectorArrow(
        ctx,
        dcl2X,
        dclCenterY + b2H / 2,
        dcl2X,
        dclCenterY + b2H / 2 + 55,
        '#ef4444',
        'P₂ = 2,0 N',
        { lineWidth: 2.6, labelPosition: 'end', labelOffset: 16 }
      );

      // Título DCL 2
      ctx.save();
      ctx.fillStyle = isDark ? '#6ee7b7' : '#047857';
      ctx.font = 'bold 12.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Bloque 2 (Inferior)', dcl2X, dclCenterY - 160);
      ctx.font = '10px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText('Σ Fy = T₂ - P₂ = m₂·ay', dcl2X, height - 32);
      ctx.restore();
    }
  }, [viewMode, activeState, stateInfo, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector de los 4 estados de cátedra en pastillas */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        {(['a', 'b', 'c', 'd'] as SerialStateKey[]).map((key) => {
          const item = SERIAL_STATES[key];
          const isSelected = activeState === key;
          return (
            <button
              key={key}
              onClick={() => setActiveState(key)}
              className={`flex-1 min-w-[130px] px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer text-center ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#383532]'
              }`}
            >
              <div className="truncate">{item.label}</div>
              <div
                className={`text-[10px] font-normal ${
                  isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Barra de conmutador de vistas y telemetría */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#2c2a27] p-1 rounded-xl">
          <button
            onClick={() => setViewMode('real')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            Montaje Físico 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            DCL Cuerpos Aislados
          </button>
        </div>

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

      {/* Canvas Container: ALTURA FIJA GARANTIZADA */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Técnica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                Tensiones en Masas en Serie
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                m₁=100g | m₂=200g
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40">
                <span className="text-[9.5px] text-amber-600 dark:text-amber-400 font-bold block">Hilo 1 (Superior)</span>
                <span className="text-base font-bold text-slate-800 dark:text-slate-100">
                  T₁ = {stateInfo.t1.toFixed(1)} N
                </span>
                <span className="text-[9px] text-slate-500 block">Soporta ambas masas</span>
              </div>
              <div className="p-2 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40">
                <span className="text-[9.5px] text-emerald-600 dark:text-emerald-400 font-bold block">Hilo 2 (Inferior)</span>
                <span className="text-base font-bold text-slate-800 dark:text-slate-100">
                  T₂ = {stateInfo.t2.toFixed(1)} N
                </span>
                <span className="text-[9px] text-slate-500 block">Soporta solo a m₂</span>
              </div>
            </div>

            <div className="text-[9.5px] text-slate-600 dark:text-slate-300 font-mono pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
              {stateInfo.desc}
            </div>
          </div>
        )}
    </div>
  );
};
