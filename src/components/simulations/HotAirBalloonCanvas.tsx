import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Play, Pause, RotateCcw, Cloud, Flame, ArrowUp } from 'lucide-react';

export interface HotAirBalloonSimulationConfig {
  type: 'hot-air-balloon';
  balloonHeightInitial?: number; // 240 m
  balloonAscentSpeed?: number; // 6 m/s
  gravity?: number; // 10 m/s^2 (o 9.8)
}

interface HotAirBalloonCanvasProps {
  config?: HotAirBalloonSimulationConfig;
}

export const HotAirBalloonCanvas: React.FC<HotAirBalloonCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const y0 = config?.balloonHeightInitial || 240.0; // 240 m
  const v0 = config?.balloonAscentSpeed || 6.0; // 6 m/s
  const g = config?.gravity || 10.0; // 10 m/s^2 (en UTN: t_sub = 6/10 = 0.6s; h = 240 + 6*0.6 - 5*0.36 = 241.8 m)

  // Altura máxima del objeto soltado
  const tPeak = v0 / g; // 0.6 s
  const hMaxObject = y0 + (v0 * v0) / (2 * g); // 241.8 m
  const yBalloonAtPeak = y0 + v0 * tPeak; // 243.6 m

  // Tiempo hasta chocar contra el suelo: y(t) = 240 + 6t - 5t^2 = 0 => 5t^2 - 6t - 240 = 0 => t = 7.55 s
  const tGround = (v0 + Math.sqrt(v0 * v0 + 4 * (g / 2) * y0)) / g; // ~ 7.55 s
  const tMax = 8.0;

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Animación
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastTime: number | null = null;

    const loop = (timestamp: number) => {
      if (lastTime === null) lastTime = timestamp;
      const dt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;

      setCurrentTime((prev) => {
        const next = prev + dt * playbackSpeed;
        if (next >= tGround) {
          setIsPlaying(false);
          return tGround;
        }
        return next;
      });
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, tGround]);

  // Posiciones instantáneas
  const yBalloon = y0 + v0 * currentTime;
  let yObject = y0 + v0 * currentTime - 0.5 * g * currentTime * currentTime;
  if (yObject < 0) yObject = 0;

  const vObject = v0 - g * currentTime;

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

    // Fondo degradado cielo a tierra
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, isDark ? '#020617' : '#f8fafc');
    skyGrad.addColorStop(0.4, isDark ? '#0f172a' : '#f8fafc');
    skyGrad.addColorStop(0.8, '#1e293b');
    skyGrad.addColorStop(1, '#064e3b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Sistema de coordenadas vertical
    // Altura va de 0 m a 290 m
    const paddingBottom = 40;
    const paddingTop = 30;
    const paddingLeft = 65;
    const paddingRight = 40;

    const plotH = height - paddingTop - paddingBottom;
    const maxMeters = 290;

    const toPxY = (m: number) => height - paddingBottom - (m / maxMeters) * plotH;
    const groundY = toPxY(0);

    // Suelo
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, groundY, width, height - groundY);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Regla de altitudes cada 40 m
    for (let m = 0; m <= 280; m += 40) {
      const py = toPxY(m);
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(paddingLeft, py);
      ctx.lineTo(width - paddingRight, py);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${m}m`, paddingLeft - 8, py + 3);
    }

    // Marca de altura inicial (240 m)
    const y0Px = toPxY(y0);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y0Px);
    ctx.lineTo(width - paddingRight, y0Px);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Desprendimiento (240m)', width - paddingRight, y0Px - 5);

    // Marca de Altura Máxima del objeto (241.8 m)
    const peakPxY = toPxY(hMaxObject);
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(paddingLeft + 100, peakPxY);
    ctx.lineTo(width - paddingRight - 80, peakPxY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    const hMaxTxt = 'h máx = 241,8 m (t = 0,6 s)';
    const hMaxTw = ctx.measureText(hMaxTxt).width;
    ctx.fillText(hMaxTxt, Math.max(8, Math.min(width - hMaxTw - 8, width * 0.42)), peakPxY - 6);

    // 1. DIBUJAR GLOBO AEROSTÁTICO (columna izquierda a 35% del ancho)
    const balloonX = width * 0.32;
    const balloonY = toPxY(yBalloon);

    ctx.save();
    ctx.translate(balloonX, balloonY);

    // Envoltura aerodinámica del globo (forma de gota invertida clásica de aerostato)
    const envelopeGrad = ctx.createRadialGradient(-8, -42, 6, 0, -36, 32);
    envelopeGrad.addColorStop(0, '#fde047');
    envelopeGrad.addColorStop(0.3, '#f97316');
    envelopeGrad.addColorStop(0.7, '#ea580c');
    envelopeGrad.addColorStop(1, '#991b1b');

    // Cuerpo en forma de pera invertida
    ctx.save();
    ctx.fillStyle = envelopeGrad;
    ctx.beginPath();
    ctx.moveTo(0, -66); // Cúspide
    ctx.bezierCurveTo(28, -66, 32, -45, 24, -26); // Curvatura superior derecha
    ctx.bezierCurveTo(18, -12, 10, -8, 8, -6);    // Cuello inferior derecho
    ctx.lineTo(-8, -6);                            // Garganta del quemador
    ctx.bezierCurveTo(-10, -8, -18, -12, -24, -26); // Cuello inferior izquierdo
    ctx.bezierCurveTo(-32, -45, -28, -66, 0, -66);  // Curvatura superior izquierda
    ctx.closePath();
    ctx.fill();

    // Paneles verticales (gores) de colores para volumen esférico 3D
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, -38, 10, 26, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(254, 240, 138, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, -38, 20, 27, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Franjas decorativas horizontales
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, -36, 27, 8, 0, 0, Math.PI);
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#fef08a' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, -46, 23, 6, 0, 0, Math.PI);
    ctx.stroke();

    // Quemador de propano con llama titilante
    const flameFlicker = Math.sin(currentTime * 30) * 3;
    const flameGrad = ctx.createLinearGradient(0, -6, 0, 1);
    flameGrad.addColorStop(0, '#ffffff');
    flameGrad.addColorStop(0.3, '#fef08a');
    flameGrad.addColorStop(0.7, '#f97316');
    flameGrad.addColorStop(1, '#ef4444');

    ctx.fillStyle = flameGrad;
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(-5, -6);
    ctx.quadraticCurveTo(0, 2 + flameFlicker, 5, -6);
    ctx.lineTo(0, -4);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // Cables de suspensión de acero (shroud lines)
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-7, -5);
    ctx.lineTo(-7, 7);
    ctx.moveTo(-3, -5);
    ctx.lineTo(-4, 7);
    ctx.moveTo(3, -5);
    ctx.lineTo(4, 7);
    ctx.moveTo(7, -5);
    ctx.lineTo(7, 7);
    ctx.stroke();

    // Canastilla de mimbre tejida
    const basketGrad = ctx.createLinearGradient(-8, 7, 8, 19);
    basketGrad.addColorStop(0, '#78350f');
    basketGrad.addColorStop(0.5, '#92400e');
    basketGrad.addColorStop(1, '#451a03');

    ctx.fillStyle = basketGrad;
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-8, 7, 16, 12, 2.5);
    ctx.fill();
    ctx.stroke();

    // Trama de mimbre
    ctx.strokeStyle = 'rgba(254, 215, 170, 0.4)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-8, 11);
    ctx.lineTo(8, 11);
    ctx.moveTo(-8, 15);
    ctx.lineTo(8, 15);
    ctx.stroke();

    ctx.restore();

    // Vector velocidad de ascenso del globo con glow neón
    ctx.save();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(0, -72);
    ctx.lineTo(0, -96);
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(0, -101);
    ctx.lineTo(-4.5, -93);
    ctx.lineTo(4.5, -93);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('v = 6 m/s', 0, -88);

    ctx.restore();

    // 2. DIBUJAR OBJETO SOLTADO (columna derecha a 68% del ancho)
    const objX = width * 0.65;
    const objY = toPxY(yObject);

    // Trayectoria vertical punteada del objeto
    ctx.save();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.4)';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(objX, toPxY(y0));
    ctx.lineTo(objX, toPxY(hMaxObject));
    ctx.lineTo(objX, groundY);
    ctx.stroke();
    ctx.restore();

    // Objeto (paquete metálico o piedra con resplandor)
    ctx.save();
    ctx.shadowColor = '#34d399';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(objX, objY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Vector velocidad instantánea del objeto
    const vLen = (vObject / 15) * 35; // positivo sube, negativo baja
    ctx.strokeStyle = vObject >= 0 ? '#34d399' : '#f43f5e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(objX, objY);
    ctx.lineTo(objX, objY - vLen);
    ctx.stroke();

    ctx.fillStyle = vObject >= 0 ? '#34d399' : '#f43f5e';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`v = ${vObject.toFixed(1)} m/s`, objX + 12, objY - vLen);
    ctx.restore();
  }, [currentTime, y0, v0, g, yBalloon, yObject, vObject, hMaxObject, isDark, resizeTick]);
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Ascenso de Globo Aerostático y Objeto Soltado
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/30">
                Inercia Inicial v0 = 6 m/s
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              A 240 m se suelta el objeto: hereda 6 m/s, asciende hasta 241,8 m (t = 0,6s) y luego cae al suelo.
            </p>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-[#020617] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controles */}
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
              setIsPlaying(false);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold transition-colors"
            title="Reiniciar a t = 0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>

          <button
            onClick={() => {
              setCurrentTime(tPeak);
              setIsPlaying(false);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-mono font-semibold transition-all"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Saltar a Cúspide (t = 0,6s)</span>
          </button>
        </div>

        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = 0s</span>
          <input
            type="range"
            min="0"
            max={tGround}
            step="0.05"
            value={currentTime}
            onChange={(e) => {
              setCurrentTime(parseFloat(e.target.value));
              setIsPlaying(false);
            }}
            className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-400"
          />
          <span className="text-xs font-mono text-orange-300 font-bold w-14 text-right">
            {currentTime.toFixed(2)}s
          </span>
        </div>
      </div>

      {/* Telemetría */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Tiempo</span>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{currentTime.toFixed(2)} s</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-orange-400 uppercase tracking-wider">Globo (yG)</span>
          <span className="text-sm font-bold text-orange-400">{yBalloon.toFixed(1)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Objeto (y)</span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{yObject.toFixed(1)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-sky-700 dark:text-sky-400 uppercase tracking-wider">Velocidad Objeto</span>
          <span className="text-sm font-bold text-sky-700 dark:text-sky-400">{vObject.toFixed(1)} m/s</span>
        </div>
      </div>
    </div>
  );
};
