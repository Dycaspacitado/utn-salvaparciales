import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TrainEncounterSimulationConfig } from '@/types/exercise';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Flag,
  Gauge,
  FastForward,
} from 'lucide-react';

interface TrainEncounterCanvasProps {
  config: TrainEncounterSimulationConfig;
}

export const TrainEncounterCanvas: React.FC<TrainEncounterCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos
  const d = config.stationDistance; // 1200 m
  const a1 = config.train1Acceleration; // 1.5 m/s^2
  const v2 = config.train2Velocity; // 25 m/s

  // Encuentro: ½ a1 te² + v2 te - d = 0 => te = 80/3 s ≈ 26,67 s, xe = 1600/3 m ≈ 533,33 m
  const tEncounter = (-v2 + Math.sqrt(v2 * v2 + 2 * a1 * d)) / a1;
  const xEncounter = 0.5 * a1 * tEncounter * tEncounter;
  const tMax = 35; // Tiempo máximo de animación

  // Estados de animación
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Posiciones instantáneas
  const x1 = Math.min(d, 0.5 * a1 * currentTime * currentTime);
  const v1 = a1 * currentTime;
  const x2 = Math.max(0, d - v2 * currentTime);
  const distanceBetween = Math.abs(x2 - x1);
  const isMet = Math.abs(currentTime - tEncounter) < 0.35;

  // Loop de animación
  useEffect(() => {
    let animId: number;
    let lastTime: number | null = null;

    const loop = (timestamp: number) => {
      if (lastTime === null) lastTime = timestamp;
      const dt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt * playbackSpeed;
          if (next >= tMax) {
            setIsPlaying(false);
            return tMax;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed]);

  // Dibujo en Canvas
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

    // Fondo nocturno/laboratorio
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Margen lateral para las estaciones
    const marginX = 70;
    const trackWidth = width - marginX * 2;
    const trackY = height * 0.62;

    // Función conversora: de metros (0 a 1200) a píxeles
    const metersToPx = (m: number) => marginX + (m / d) * trackWidth;

    // 1. Cielo estrellado y cuadrícula sutil de fondo
    ctx.strokeStyle = isDark ? 'rgba(30, 41, 59, 0.3)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // 2. Balasto y Vías de Tren (Durmientes y Rieles de Acero)
    // Cama de balasto
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(marginX - 20, trackY - 14, trackWidth + 40, 28);

    // Durmientes de madera (ties)
    ctx.fillStyle = '#334155';
    for (let px = marginX - 15; px <= marginX + trackWidth + 15; px += 14) {
      ctx.fillRect(px, trackY - 10, 5, 20);
    }

    // Riel superior e inferior de acero reluciente
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 4;
    // Riel 1
    ctx.beginPath();
    ctx.moveTo(marginX - 30, trackY - 6);
    ctx.lineTo(marginX + trackWidth + 30, trackY - 6);
    ctx.stroke();
    // Riel 2
    ctx.beginPath();
    ctx.moveTo(marginX - 30, trackY + 6);
    ctx.lineTo(marginX + trackWidth + 30, trackY + 6);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Graduaciones métricas cada 200 metros
    ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    for (let m = 0; m <= d; m += 200) {
      const px = metersToPx(m);
      ctx.beginPath();
      ctx.moveTo(px, trackY + 12);
      ctx.lineTo(px, trackY + 20);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillText(`${m}m`, px, trackY + 32);
    }

    // 3. Estación A (Origen x = 0 m)
    const stAX = metersToPx(0);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    // Edificio
    ctx.fillRect(stAX - 50, trackY - 65, 45, 50);
    ctx.strokeRect(stAX - 50, trackY - 65, 45, 50);
    // Techo
    ctx.fillStyle = '#0369a1';
    ctx.beginPath();
    ctx.moveTo(stAX - 55, trackY - 65);
    ctx.lineTo(stAX - 27, trackY - 80);
    ctx.lineTo(stAX, trackY - 65);
    ctx.closePath();
    ctx.fill();
    // Cartel Estación A
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('ESTACIÓN A', stAX - 27, trackY - 45);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '9px monospace';
    ctx.fillText('(x = 0 m)', stAX - 27, trackY - 32);

    // 4. Estación B (Extremo x = 1200 m)
    const stBX = metersToPx(d);
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2;
    // Edificio
    ctx.fillRect(stBX + 5, trackY - 65, 45, 50);
    ctx.strokeRect(stBX + 5, trackY - 65, 45, 50);
    // Techo
    ctx.fillStyle = '#047857';
    ctx.beginPath();
    ctx.moveTo(stBX, trackY - 65);
    ctx.lineTo(stBX + 27, trackY - 80);
    ctx.lineTo(stBX + 55, trackY - 65);
    ctx.closePath();
    ctx.fill();
    // Cartel Estación B
    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('ESTACIÓN B', stBX + 27, trackY - 45);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '9px monospace';
    ctx.fillText('(1200 m)', stBX + 27, trackY - 32);

    // 5. Marcador del Punto de Encuentro xe = 533,33 m
    const encPx = metersToPx(xEncounter);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isMet ? '#38bdf8' : 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(encPx, trackY - 75);
    ctx.lineTo(encPx, trackY + 25);
    ctx.stroke();
    ctx.setLineDash([]);

    // Banderín de encuentro
    ctx.fillStyle = isMet ? '#38bdf8' : '#0284c7';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = isMet ? 14 : 0;
    ctx.beginPath();
    ctx.moveTo(encPx, trackY - 75);
    ctx.lineTo(encPx + 14, trackY - 68);
    ctx.lineTo(encPx, trackY - 61);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = isMet ? '#38bdf8' : '#94a3b8';
    ctx.font = 'bold 9px monospace';
    ctx.fillText(`Encuentro`, encPx, trackY - 82);
    ctx.fillText(`${xEncounter.toFixed(1)}m`, encPx, trackY + 45);

    // 6. DIBUJAR TREN 1 (Locomotora acelerando hacia la derecha)
    const t1Px = metersToPx(x1);
    const drawTrain1 = (x: number, y: number) => {
      ctx.save();
      // Haz del faro hacia la derecha
      const grad = ctx.createLinearGradient(x + 25, y, x + 90, y);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.7)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x + 25, y - 6);
      ctx.lineTo(x + 90, y - 18);
      ctx.lineTo(x + 90, y + 18);
      ctx.lineTo(x + 25, y + 6);
      ctx.closePath();
      ctx.fill();

      // Humo animado de la chimenea
      if (v1 > 1) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
        for (let i = 1; i <= 3; i++) {
          const puffX = x - i * 14 - ((currentTime * 10) % 10);
          const puffY = y - 22 - i * 5;
          const puffR = 4 + i * 2.5;
          ctx.beginPath();
          ctx.arc(puffX, puffY, puffR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Vagón de carga / ténder
      ctx.fillStyle = '#0369a1';
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 1.5;
      ctx.fillRect(x - 52, y - 14, 24, 16);
      ctx.strokeRect(x - 52, y - 14, 24, 16);

      // Conexión
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 28, y - 4);
      ctx.lineTo(x - 22, y - 4);
      ctx.stroke();

      // Cabina de la Locomotora
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(x - 22, y - 18, 44, 20);
      ctx.strokeRect(x - 22, y - 18, 44, 20);

      // Ventana de cabina iluminada
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(x - 18, y - 15, 10, 8);

      // Chimenea
      ctx.fillStyle = '#075985';
      ctx.fillRect(x + 8, y - 24, 6, 6);

      // Nariz de la locomotora (frontal)
      ctx.fillStyle = '#0c4a6e';
      ctx.beginPath();
      ctx.moveTo(x + 22, y - 18);
      ctx.lineTo(x + 27, y - 8);
      ctx.lineTo(x + 27, y + 2);
      ctx.lineTo(x + 22, y + 2);
      ctx.closePath();
      ctx.fill();

      // Faro delantero encendido
      ctx.fillStyle = '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x + 26, y - 5, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Ruedas giratorias
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 1.5;
      [-42, -32, -14, 0, 14].forEach((wx) => {
        ctx.beginPath();
        ctx.arc(x + wx, y + 4, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Vector Velocidad encima del tren
      if (v1 > 0.5) {
        const arrowLen = Math.min(v1 * 1.5, 60);
        ctx.strokeStyle = isDark ? '#34d399' : '#047857';
        ctx.fillStyle = '#34d399';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y - 26);
        ctx.lineTo(x + arrowLen, y - 26);
        ctx.stroke();
        // Cabeza flecha
        ctx.beginPath();
        ctx.moveTo(x + arrowLen, y - 26);
        ctx.lineTo(x + arrowLen - 6, y - 29);
        ctx.lineTo(x + arrowLen - 6, y - 23);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 9px monospace';
        ctx.fillText(`v₁ = ${v1.toFixed(1)} m/s`, x + arrowLen / 2, y - 31);
      }

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TREN 1 (MRUV)', x - 10, y - 40);
      ctx.restore();
    };

    drawTrain1(t1Px, trackY - 6);

    // 7. DIBUJAR TREN 2 (Tren de pasajeros moderno viajando hacia la izquierda)
    const t2Px = metersToPx(x2);
    const drawTrain2 = (x: number, y: number) => {
      ctx.save();
      // Haz del faro hacia la izquierda
      const grad = ctx.createLinearGradient(x - 25, y, x - 90, y);
      grad.addColorStop(0, 'rgba(251, 191, 36, 0.7)');
      grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x - 25, y - 6);
      ctx.lineTo(x - 90, y - 18);
      ctx.lineTo(x - 90, y + 18);
      ctx.lineTo(x - 25, y + 6);
      ctx.closePath();
      ctx.fill();

      // Vagón posterior
      ctx.fillStyle = '#047857';
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 1.5;
      ctx.fillRect(x + 28, y - 16, 26, 18);
      ctx.strokeRect(x + 28, y - 16, 26, 18);
      // Ventanitas iluminadas
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x + 32, y - 12, 7, 6);
      ctx.fillRect(x + 43, y - 12, 7, 6);

      // Conexión
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 22, y - 4);
      ctx.lineTo(x + 28, y - 4);
      ctx.stroke();

      // Locomotora aerodinámica
      ctx.fillStyle = '#059669';
      ctx.fillRect(x - 22, y - 16, 44, 18);
      ctx.strokeRect(x - 22, y - 16, 44, 18);

      // Frente aerodinámico apuntando a la izquierda
      ctx.fillStyle = '#065f46';
      ctx.beginPath();
      ctx.moveTo(x - 22, y - 16);
      ctx.lineTo(x - 30, y - 6);
      ctx.lineTo(x - 30, y + 2);
      ctx.lineTo(x - 22, y + 2);
      ctx.closePath();
      ctx.fill();

      // Ventanillas iluminadas cabina
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x - 20, y - 12, 9, 6);
      ctx.fillRect(x - 7, y - 12, 9, 6);
      ctx.fillRect(x + 6, y - 12, 9, 6);

      // Faro amarillo encendido
      ctx.fillStyle = '#fbbf24';
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x - 29, y - 5, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Ruedas
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 1.5;
      [-16, -4, 8, 34, 46].forEach((wx) => {
        ctx.beginPath();
        ctx.arc(x + wx, y + 4, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Vector Velocidad hacia la izquierda
      const arrowLen = 38;
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y - 26);
      ctx.lineTo(x - arrowLen, y - 26);
      ctx.stroke();
      // Cabeza
      ctx.beginPath();
      ctx.moveTo(x - arrowLen, y - 26);
      ctx.lineTo(x - arrowLen + 6, y - 29);
      ctx.lineTo(x - arrowLen + 6, y - 23);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`v₂ = -25 m/s`, x - arrowLen / 2, y - 31);

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('TREN 2 (MRU)', x + 10, y - 40);
      ctx.restore();
    };

    drawTrain2(t2Px, trackY - 6);
  }, [currentTime, d, a1, v2, x1, v1, x2, isMet, isDark, resizeTick]);
  return (
    <div className="my-6 rounded-3xl bg-white dark:bg-[#060a14] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xl">
      {/* Header del simulador */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-sky-700 dark:text-cyan-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Simulador Cinemático: Encuentro Ferroviario de Trenes
            </h4>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Observa el movimiento de la locomotora (MRUV) y el tren de pasajeros (MRU) sobre las vías hasta el cruce exacto.
            </p>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setCurrentTime(tEncounter);
              setIsPlaying(false);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-sky-700 dark:text-cyan-300 text-xs font-semibold transition-colors"
            title="Saltar directamente al instante exacto del cruce"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Ir al Encuentro ({tEncounter}s)</span>
          </button>

          <button
            onClick={() => {
              setCurrentTime(0);
              setIsPlaying(true);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors"
            title="Reiniciar desde t = 0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Canvas interactivo */}
      <div className="relative w-full h-[240px] sm:h-[280px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060a14] shadow-inner">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Notificación flotante de Encuentro */}
        {isMet && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/80 text-cyan-200 text-xs font-bold backdrop-blur-md shadow-lg shadow-cyan-500/30 animate-bounce flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-700 dark:text-cyan-300" />
            <span>¡Cruce en te = {tEncounter.toFixed(2).replace('.', ',')} s a xe = {xEncounter.toFixed(2).replace('.', ',')} m de Estación A!</span>
          </div>
        )}
      </div>

      {/* Controles de reproducción interactiva */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Botones Play/Pause y velocidad */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
            </button>

            {/* Selector de velocidad */}
            <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-0.5 text-xs">
              {[0.5, 1, 2].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-1 rounded-md font-mono text-[11px] font-bold transition-colors ${
                    playbackSpeed === spd
                      ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          {/* Deslizador temporal */}
          <div className="flex-1 flex items-center gap-3 max-w-md">
            <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t:</span>
            <input
              type="range"
              min="0"
              max={tMax}
              step="0.1"
              value={currentTime}
              onChange={(e) => {
                setCurrentTime(parseFloat(e.target.value));
                setIsPlaying(false);
              }}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <span className="text-xs font-mono font-bold text-sky-700 dark:text-cyan-300 min-w-[50px]">
              {currentTime.toFixed(1)} s
            </span>
          </div>
        </div>

        {/* Telemetría física en tiempo real */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Posición Tren 1 (MRUV):</span>
            <span className="font-bold text-sm text-sky-700 dark:text-cyan-400">{x1.toFixed(1)} m</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Velocidad Tren 1:</span>
            <span className="font-bold text-sm text-sky-700 dark:text-cyan-300">{v1.toFixed(1)} m/s</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Posición Tren 2 (MRU):</span>
            <span className="font-bold text-sm text-emerald-700 dark:text-emerald-400">{x2.toFixed(1)} m</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Distancia de Cruce:</span>
            <span
              className={`font-bold text-sm ${
                distanceBetween < 15 ? 'text-sky-700 dark:text-cyan-300 animate-pulse' : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {distanceBetween < 1 ? '¡CRUCE 0 m!' : `${distanceBetween.toFixed(1)} m`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
