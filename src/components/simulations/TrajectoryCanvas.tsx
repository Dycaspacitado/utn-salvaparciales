import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { KinematicsSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';

interface TrajectoryCanvasProps {
  config: KinematicsSimulationConfig;
}

export const TrajectoryCanvas: React.FC<TrajectoryCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos
  const v0 = config.v0;
  const angleDeg = config.angleDeg || 45;
  const angleRad = (angleDeg * Math.PI) / 180;
  const g = 9.8; // m/s^2

  // Componentes de velocidad inicial
  const v0x = v0 * Math.cos(angleRad);
  const v0y = v0 * Math.sin(angleRad);

  // Tiempo total de vuelo hasta y = 0
  const tFlight = (2 * v0y) / g;
  const xMax = v0x * tFlight;
  const yMax = (v0y * v0y) / (2 * g);

  // Estado de reproducción y tiempo
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Loop de animación
  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp: number | null = null;

    const animate = (timestamp: number) => {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const deltaTime = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      if (isPlaying) {
        setCurrentTime((prevTime) => {
          const nextTime = prevTime + deltaTime * playbackSpeed;
          if (nextTime >= tFlight) {
            return tFlight; // Llega al suelo
          }
          return nextTime;
        });
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, playbackSpeed, tFlight]);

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

    // Fondo oscuro
    ctx.fillStyle = isDark ? '#060a12' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Margen y origen
    const paddingLeft = 50;
    const paddingBottom = 45;
    const paddingTop = 30;
    const paddingRight = 40;

    const originX = paddingLeft;
    const originY = height - paddingBottom;

    // Escala dinámica píxeles / metros
    const scaleX = (width - paddingLeft - paddingRight) / Math.max(10, xMax * 1.15);
    const scaleY = (height - paddingBottom - paddingTop) / Math.max(5, yMax * 1.35);

    // Cuadrícula cartesiana
    ctx.strokeStyle = isDark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    const stepMeters = Math.ceil(xMax / 8) || 10;

    for (let x = 0; x <= xMax * 1.2; x += stepMeters) {
      const px = originX + x * scaleX;
      ctx.beginPath();
      ctx.moveTo(px, paddingTop);
      ctx.lineTo(px, originY);
      ctx.stroke();

      ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${x}m`, px, originY + 16);
    }

    for (let y = 0; y <= yMax * 1.3; y += stepMeters / 2) {
      const py = originY - y * scaleY;
      ctx.beginPath();
      ctx.moveTo(originX, py);
      ctx.lineTo(width - paddingRight, py);
      ctx.stroke();

      ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${y.toFixed(0)}m`, originX - 8, py + 3);
    }

    // Ejes X e Y
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(originX, paddingTop);
    ctx.lineTo(originX, originY);
    ctx.lineTo(width - paddingRight, originY);
    ctx.stroke();

    // 1. Trayectoria teórica completa (Línea punteada cian)
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let t = 0; t <= tFlight; t += 0.05) {
      const tx = v0x * t;
      const ty = v0y * t - 0.5 * g * t * t;
      const px = originX + tx * scaleX;
      const py = originY - ty * scaleY;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // 2. Trayectoria recorrida hasta currentTime (Línea sólida cian con glow)
    ctx.save();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.shadowColor = '#0284c7';
    ctx.shadowBlur = 10;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let t = 0; t <= currentTime; t += 0.02) {
      const tx = v0x * t;
      const ty = Math.max(0, v0y * t - 0.5 * g * t * t);
      const px = originX + tx * scaleX;
      const py = originY - ty * scaleY;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // 3. Posición actual de la partícula
    const currentX = v0x * currentTime;
    const currentY = Math.max(0, v0y * currentTime - 0.5 * g * currentTime * currentTime);
    const particlePx = originX + currentX * scaleX;
    const particlePy = originY - currentY * scaleY;

    // Partícula con brillo
    ctx.beginPath();
    ctx.arc(particlePx, particlePy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;

    // 4. Vector Velocidad Instantánea v(t) (Verde Esmeralda)
    const currentVx = v0x;
    const currentVy = v0y - g * currentTime;
    const vMag = Math.sqrt(currentVx * currentVx + currentVy * currentVy);
    const vectorScale = 2.2;

    const drawVector = (fromX: number, fromY: number, dx: number, dy: number, color: string, label: string) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;

      const toX = fromX + dx;
      const toY = fromY - dy; // Invertir Y para canvas

      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.stroke();

      // Flecha
      const headlen = 8;
      const angle = Math.atan2(toY - fromY, toX - fromX);
      ctx.beginPath();
      ctx.moveTo(toX, toY);
      ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      // Texto de etiqueta
      ctx.shadowBlur = 0;
      ctx.font = 'bold 10px monospace';
      ctx.fillText(label, toX + 6, toY - 4);
      ctx.restore();
    };

    // Dibujar vector velocidad total
    drawVector(
      particlePx,
      particlePy,
      currentVx * vectorScale,
      currentVy * vectorScale,
      '#34d399',
      `v = ${vMag.toFixed(1)} m/s`
    );

    // Dibujar vector aceleración de la gravedad g (Rojo Coral vertical hacia abajo)
    drawVector(
      particlePx,
      particlePy,
      0,
      -g * 3.5,
      '#f87171',
      `g = 9.8 m/s²`
    );
  }, [currentTime, v0x, v0y, g, tFlight, xMax, yMax, isDark, resizeTick]);

  // Valores instantáneos para telemetría
  const currentX = v0x * currentTime;
  const currentY = Math.max(0, v0y * currentTime - 0.5 * g * currentTime * currentTime);
  const currentVx = v0x;
  const currentVy = v0y - g * currentTime;
  const currentV = Math.sqrt(currentVx * currentVx + currentVy * currentVy);
  return (
    <div className="my-6 rounded-2xl bg-white dark:bg-[#060a12] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              Simulador Cinemático: Trayectoria Parabólica y Vectores Dinámicos
            </h4>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Observa la descomposición de la velocidad <span className="text-emerald-700 dark:text-emerald-400 font-mono">v(t)</span> y el vector gravedad constante <span className="text-red-400 font-mono">g</span>.
            </p>
          </div>
        </div>

        {/* Controles de reproducción */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-md shadow-cyan-600/30 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </button>

          <button
            onClick={() => {
              setCurrentTime(0);
              setIsPlaying(true);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
            title="Reiniciar tiro"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => {
              setCurrentTime(tFlight / 2);
              setIsPlaying(false);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 text-xs font-semibold transition-all"
            title="Saltar a altura máxima (vértice parabólico)"
          >
            Saltar al Vértice ({ (tFlight/2).toFixed(2) }s)
          </button>

          <button
            onClick={() => {
              setCurrentTime(tFlight);
              setIsPlaying(false);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-700 dark:text-rose-300 border border-rose-500/40 text-xs font-semibold transition-all"
            title="Saltar al impacto en el suelo"
          >
            Saltar al Impacto ({ tFlight.toFixed(2) }s)
          </button>

          <button
            onClick={() => setPlaybackSpeed((s) => (s === 1 ? 0.3 : 1))}
            className={`px-2 py-1 rounded text-[11px] font-mono font-medium border transition-colors ${
              playbackSpeed < 1
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            {playbackSpeed < 1 ? '0.3x (Lento)' : '1x (Normal)'}
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-black transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Slider de tiempo */}
      <div className="mt-4 flex items-center gap-3">
        <span className="text-xs font-mono text-slate-600 dark:text-slate-400 min-w-[55px]">
          t = {currentTime.toFixed(2)}s
        </span>
        <input
          type="range"
          min="0"
          max={tFlight}
          step="0.01"
          value={currentTime}
          onChange={(e) => {
            setCurrentTime(parseFloat(e.target.value));
            setIsPlaying(false);
          }}
          className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />
        <span className="text-xs font-mono text-slate-600 dark:text-slate-400 min-w-[55px] text-right">
          {tFlight.toFixed(2)}s max
        </span>
      </div>

      {/* Telemetría en tiempo real */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs font-mono">
        <div>
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Posición X:</span>
          <span className="text-sky-700 dark:text-cyan-400 font-bold text-sm">{currentX.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Altura Y:</span>
          <span className="text-sky-700 dark:text-cyan-400 font-bold text-sm">{currentY.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Velocidad |v|:</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-bold text-sm">{currentV.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Componentes (vx, vy):</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium text-xs">
            ({currentVx.toFixed(1)}, {currentVy.toFixed(1)}) m/s
          </span>
        </div>
      </div>
    </div>
  );
};
