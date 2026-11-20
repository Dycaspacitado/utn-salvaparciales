import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CarEncounterSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Zap, Compass, Car, Flag } from 'lucide-react';

interface CarEncounterCanvasProps {
  config?: CarEncounterSimulationConfig;
}

export const CarEncounterCanvas: React.FC<CarEncounterCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Modo: 'opposite' (sentido contrario, inciso a) o 'same' (mismo sentido, inciso b)
  const [directionMode, setDirectionMode] = useState<'opposite' | 'same'>('opposite');

  // Constantes físicas del problema
  const v1 = 30; // 108 km/h = 30 m/s
  const v2 = 20; // 72 km/h = 20 m/s
  const dInitial = 5400; // 5.4 km = 5400 m
  const delaySec = 30; // medio minuto = 30 s

  // Tiempos finales según el modo
  // Modo a: te = 120 s (2 min), rango hasta 150 s
  // Modo b: te = 480 s (8 min), rango hasta 540 s
  const tMax = directionMode === 'opposite' ? 140 : 520;
  const tEncounter = directionMode === 'opposite' ? 120 : 480;
  const xEncounter = directionMode === 'opposite' ? 3600 : 14400;

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1); // 1x, 2x, 5x

  // Reset al cambiar modo
  const handleModeChange = (mode: 'opposite' | 'same') => {
    setDirectionMode(mode);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  // Loop de animación
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastTime: number | null = null;

    const loop = (timestamp: number) => {
      if (lastTime === null) lastTime = timestamp;
      const dt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;

      setCurrentTime((prev) => {
        // Escala de tiempo acelerada para que 120s / 480s se vean didácticos
        const multiplier = directionMode === 'opposite' ? 4 : 12;
        const next = prev + dt * playbackSpeed * multiplier;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, tMax, directionMode]);

  // Cálculos físicos instantáneos
  // Auto 1: x1(t) = 30 * t
  const x1 = v1 * currentTime;

  // Auto 2:
  // Si t < 30s: está detenido o esperando en Mojón B (x = 5400m)
  // Si t >= 30s:
  //   Modo opuesto: x2(t) = 5400 - 20 * (t - 30)
  //   Mismo sentido: x2(t) = 5400 + 20 * (t - 30)
  let x2: number;
  if (currentTime < delaySec) {
    x2 = dInitial;
  } else {
    if (directionMode === 'opposite') {
      x2 = dInitial - v2 * (currentTime - delaySec);
    } else {
      x2 = dInitial + v2 * (currentTime - delaySec);
    }
  }

  const dist1 = x1;
  const dist2 = currentTime >= delaySec ? v2 * (currentTime - delaySec) : 0;
  const separation = Math.abs(x2 - x1);
  const isEncountered = Math.abs(currentTime - tEncounter) < (directionMode === 'opposite' ? 2 : 6);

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

    // Fondo cielo / paisaje
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, isDark ? '#040814' : '#f8fafc');
    skyGrad.addColorStop(0.45, isDark ? '#0a1329' : '#f8fafc');
    skyGrad.addColorStop(0.65, isDark ? '#132142' : '#f1f5f9');
    skyGrad.addColorStop(1, isDark ? '#080d1a' : '#f8fafc');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Margen y sistema de coordenadas de la ruta
    const roadY = height * 0.58;
    const roadHeight = 76;
    const paddingX = 60;
    const roadWidth = width - paddingX * 2;

    // Rango horizontal de la ruta visible en pantalla
    // Modo opposite: 0 m a 5400 m (+ margen a 5800 m)
    // Modo same: 0 m a 15000 m
    const maxRoadMeters = directionMode === 'opposite' ? 5600 : 15500;
    const toPx = (m: number) => paddingX + (m / maxRoadMeters) * roadWidth;

    // 1. Césped a los costados
    ctx.fillStyle = '#061a12';
    ctx.fillRect(0, roadY - 35, width, 35);
    ctx.fillStyle = '#04130d';
    ctx.fillRect(0, roadY + roadHeight, width, height - (roadY + roadHeight));

    // 2. Asfalto de la ruta
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(paddingX - 20, roadY, roadWidth + 40, roadHeight);

    // Banquinas de tierra/grava
    ctx.fillStyle = '#334155';
    ctx.fillRect(paddingX - 20, roadY, roadWidth + 40, 4);
    ctx.fillRect(paddingX - 20, roadY + roadHeight - 4, roadWidth + 40, 4);

    // Línea divisoria central discontinua
    ctx.strokeStyle = isDark ? '#facc15' : '#b45309';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([14, 14]);
    ctx.beginPath();
    ctx.moveTo(paddingX - 20, roadY + roadHeight / 2);
    ctx.lineTo(paddingX + roadWidth + 20, roadY + roadHeight / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. Postes de kilometraje y mojones A y B
    const drawMilestone = (xMeters: number, label: string, sublabel: string, color: string) => {
      const px = toPx(xMeters);
      const postY = roadY - 32;

      // Base poste
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(px - 14, postY, 28, 30);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(px - 14, postY, 28, 30);

      // Cabecera redondeada
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, postY, 14, Math.PI, 0);
      ctx.fill();

      // Letra del mojón
      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, px, postY + 2);

      // Distancia
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '9px monospace';
      ctx.fillText(sublabel, px, postY + 16);

      // Línea proyectiva a la ruta
      ctx.strokeStyle = `${color}66`;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(px, postY + 30);
      ctx.lineTo(px, roadY);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    drawMilestone(0, 'A', '0 km', '#38bdf8');
    drawMilestone(dInitial, 'B', '5.4 km', '#f43f5e');

    // Si está en modo same, dibujar mojón de 14.4 km
    if (directionMode === 'same') {
      drawMilestone(14400, 'E', '14.4 km', '#34d399');
    }

    // Marca de encuentro
    const encPx = toPx(xEncounter);
    ctx.save();
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(encPx, roadY - 45);
    ctx.lineTo(encPx, roadY + roadHeight + 20);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`🚩 Encuentro: ${xEncounter >= 1000 ? `${(xEncounter / 1000).toFixed(1)} km` : `${xEncounter} m`}`, encPx, roadY + roadHeight + 15);

    // 4. Dibujar Automóvil 1 (Rojo Deportivo - Carril Superior)
    const car1PxX = toPx(x1);
    const car1PxY = roadY + 18;

    const drawCar1 = (x: number, y: number) => {
      ctx.save();
      ctx.translate(x, y);

      // Sombra
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.ellipse(0, 10, 24, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Chasis deportivo rojo
      const carGrad = ctx.createLinearGradient(-22, -10, 22, 10);
      carGrad.addColorStop(0, '#ef4444');
      carGrad.addColorStop(0.5, '#dc2626');
      carGrad.addColorStop(1, '#991b1b');
      ctx.fillStyle = carGrad;
      ctx.beginPath();
      ctx.roundRect(-22, -9, 44, 18, [4, 8, 4, 3]);
      ctx.fill();

      // Techo y cabina
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(-10, -14, 20, 8, [3, 4, 0, 0]);
      ctx.fill();

      // Ventanilla
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-8, -12, 16, 6);

      // Luces delanteras (apuntan hacia la derecha +X)
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(21, -3, 2.5, 0, Math.PI * 2);
      ctx.arc(21, 3, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Cono de luz
      const lightGrad = ctx.createLinearGradient(22, 0, 65, 0);
      lightGrad.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
      lightGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = lightGrad;
      ctx.beginPath();
      ctx.moveTo(22, -4);
      ctx.lineTo(65, -12);
      ctx.lineTo(65, 12);
      ctx.lineTo(22, 4);
      ctx.closePath();
      ctx.fill();

      // Luces traseras rojas
      ctx.fillStyle = '#f87171';
      ctx.fillRect(-22, -4, 2, 8);

      // Ruedas
      ctx.fillStyle = '#020617';
      ctx.fillRect(-15, 7, 8, 4);
      ctx.fillRect(10, 7, 8, 4);
      ctx.fillRect(-15, -11, 8, 4);
      ctx.fillRect(10, -11, 8, 4);

      // Vector velocidad v1 (flecha verde sobre el auto)
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(35, -22);
      ctx.stroke();

      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.moveTo(38, -22);
      ctx.lineTo(31, -26);
      ctx.lineTo(31, -18);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 10px monospace';
      ctx.fillText('v₁=108 km/h', 0, -28);

      ctx.restore();
    };

    drawCar1(car1PxX, car1PxY);

    // 5. Dibujar Automóvil 2 (Azul Sedán - Carril Inferior)
    const car2PxX = toPx(x2);
    const car2PxY = roadY + 54;
    const isHeadingLeft = directionMode === 'opposite';

    const drawCar2 = (x: number, y: number, isWaiting: boolean) => {
      ctx.save();
      ctx.translate(x, y);

      // Si espera en el mojón B porque t < 30s
      if (isWaiting) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(-30, -38, 60, 16, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#fca5a5' : '#dc2626';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`Espera (${(delaySec - currentTime).toFixed(0)}s)`, 0, -26);
      }

      if (isHeadingLeft) {
        ctx.scale(-1, 1); // orientar hacia la izquierda
      }

      // Sombra
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.ellipse(0, 10, 25, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Chasis azul
      const carGrad = ctx.createLinearGradient(-23, -10, 23, 10);
      carGrad.addColorStop(0, '#38bdf8');
      carGrad.addColorStop(0.5, '#0284c7');
      carGrad.addColorStop(1, '#0369a1');
      ctx.fillStyle = carGrad;
      ctx.beginPath();
      ctx.roundRect(-23, -9, 46, 18, [5, 6, 5, 4]);
      ctx.fill();

      // Techo
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(-12, -14, 24, 8, [3, 3, 0, 0]);
      ctx.fill();

      // Ventanillas
      ctx.fillStyle = '#93c5fd';
      ctx.fillRect(-10, -12, 20, 6);

      // Luces delanteras
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(22, -3, 2.5, 0, Math.PI * 2);
      ctx.arc(22, 3, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Cono de luz
      if (!isWaiting) {
        const lightGrad = ctx.createLinearGradient(23, 0, 60, 0);
        lightGrad.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
        lightGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = lightGrad;
        ctx.beginPath();
        ctx.moveTo(23, -4);
        ctx.lineTo(60, -11);
        ctx.lineTo(60, 11);
        ctx.lineTo(23, 4);
        ctx.closePath();
        ctx.fill();
      }

      // Luces traseras
      ctx.fillStyle = '#f87171';
      ctx.fillRect(-23, -4, 2, 8);

      // Ruedas
      ctx.fillStyle = '#020617';
      ctx.fillRect(-16, 7, 8, 4);
      ctx.fillRect(11, 7, 8, 4);
      ctx.fillRect(-16, -11, 8, 4);
      ctx.fillRect(11, -11, 8, 4);

      // Vector velocidad v2
      if (!isWaiting) {
        ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 22);
        ctx.lineTo(30, 22);
        ctx.stroke();

        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(33, 22);
        ctx.lineTo(26, 18);
        ctx.lineTo(26, 26);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 10px monospace';
        // Des-invertir escala para texto legible si está espejado
        if (isHeadingLeft) {
          ctx.scale(-1, 1);
          ctx.fillText('v₂=72 km/h', 0, 32);
        } else {
          ctx.fillText('v₂=72 km/h', 0, 32);
        }
      }

      ctx.restore();
    };

    drawCar2(car2PxX, car2PxY, currentTime < delaySec);

    // 6. Efecto de cruce/encuentro animado cuando coinciden
    if (isEncountered) {
      ctx.save();
      ctx.fillStyle = 'rgba(52, 211, 153, 0.2)';
      ctx.beginPath();
      ctx.arc((car1PxX + car2PxX) / 2, roadY + roadHeight / 2, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }, [currentTime, directionMode, x1, x2, isEncountered, tEncounter, xEncounter, isDark, resizeTick]);

  const formatMinSec = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}m ${s.toString().padStart(2, '0')}s`;
  };
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden">
      {/* Header con selección de Inciso A / B */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-400">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Encuentro de Automóviles en Ruta
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                Simulación Vehicular 1:1
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Auto 1 (108 km/h en A) y Auto 2 (72 km/h en B con 30s de retraso) a lo largo de 5,4 km.
            </p>
          </div>
        </div>

        {/* Pestañas para alternar entre Inciso a) y Inciso b) */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
          <button
            onClick={() => handleModeChange('opposite')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              directionMode === 'opposite'
                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-900/40'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            a) Sentido Contrario
          </button>
          <button
            onClick={() => handleModeChange('same')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              directionMode === 'same'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-900/40'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            b) Mismo Sentido
          </button>
        </div>
      </div>

      {/* Banner de estado de encuentro fuera del canvas */}
      {isEncountered && (
        <div
          data-audit-card="sim-status"
          className="mb-3 px-4 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/90 border border-emerald-300 dark:border-emerald-500 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-bold flex items-center justify-center gap-2"
        >
          <Flag className="w-3.5 h-3.5 shrink-0" />
          <span>¡Punto de Encuentro! te = {formatMinSec(tEncounter)} | xe = {(xEncounter / 1000).toFixed(1)} km</span>
        </div>
      )}

      {/* Canvas principal */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#060a14] transition-colors duration-300">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
      </div>

      {/* Barra de controles interactivos */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-lg shadow-cyan-900/30 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pausar' : 'Reanudar'}</span>
          </button>
          <button
            onClick={() => {
              setCurrentTime(0);
              setIsPlaying(true);
            }}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 transition-colors"
            title="Reiniciar a t = 0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setCurrentTime(tEncounter);
              setIsPlaying(false);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-mono font-semibold transition-all"
            title="Saltar directamente al instante del encuentro"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Saltar al Cruce ({formatMinSec(tEncounter)})</span>
          </button>

          {/* Velocidad */}
          <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 p-0.5 text-xs font-mono">
            {[1, 2, 5].map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-2 py-0.5 rounded ${
                  playbackSpeed === spd
                    ? 'bg-cyan-600 text-white font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Slider */}
        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = 0</span>
          <input
            type="range"
            min="0"
            max={tMax}
            step="1"
            value={currentTime}
            onChange={(e) => {
              setCurrentTime(parseFloat(e.target.value));
              setIsPlaying(false);
            }}
            className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-xs font-mono text-sky-700 dark:text-cyan-300 font-bold w-16 text-right">
            {formatMinSec(currentTime)}
          </span>
        </div>
      </div>

      {/* Telemetría física en tiempo real */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Cronómetro</span>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{formatMinSec(currentTime)}</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-red-400 uppercase tracking-wider">Auto 1 (30 m/s)</span>
          <span className="text-sm font-bold text-red-400">{(x1 / 1000).toFixed(2)} km</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-sky-700 dark:text-sky-400 uppercase tracking-wider">Auto 2 (20 m/s)</span>
          <span className="text-sm font-bold text-sky-700 dark:text-sky-400">{(x2 / 1000).toFixed(2)} km</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Separación</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{(separation / 1000).toFixed(2)} km</span>
        </div>
        <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Recorrido 1 / 2</span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
            {(dist1 / 1000).toFixed(1)}k / {(dist2 / 1000).toFixed(1)}k
          </span>
        </div>
      </div>
    </div>
  );
};
