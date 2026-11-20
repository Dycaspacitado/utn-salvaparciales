import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ParametricCurveSimulationConfig } from '@/types/exercise';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { Play, Pause, RotateCcw, Activity, Sparkles, Compass } from 'lucide-react';

interface ParametricCurveCanvasProps {
  config?: ParametricCurveSimulationConfig;
}

export const ParametricCurveCanvas: React.FC<ParametricCurveCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const tMax = config?.tMax || 3.0; // segundos
  const [currentTime, setCurrentTime] = useState<number>(1.2);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Animación continua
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
          if (next > tMax) return 0; // bucle suave
          return next;
        });
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, tMax]);

  // Funciones físicas: r(t) = 2t^2 î - 2t ĵ
  const getX = (t: number) => 2 * t * t;
  const getY = (t: number) => -2 * t; // en metros (hacia abajo)
  const getVx = (t: number) => 4 * t;
  const getVy = () => -2;
  const getVMod = (t: number) => Math.hypot(getVx(t), getVy());

  const currentX = getX(currentTime);
  const currentY = getY(currentTime);
  const currentVx = getVx(currentTime);
  const currentVy = getVy();
  const currentV = getVMod(currentTime);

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

    // Fondo oscuro con gradiente
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, isDark ? '#060a14' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#0b1120' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Bounding Box físico en metros:
    // x va de 0 a 2 * tMax^2 (para tMax=3, xMax = 18 m)
    // y va de -2 * tMax a 0 (para tMax=3, yMin = -6 m, yMax = 0 m)
    const xMinPhys = -1.0; // margen izquierdo
    const xMaxPhys = getX(tMax) * 1.1; // ej: 18 * 1.1 = 19.8 m
    const yMinPhys = getY(tMax) * 1.25; // ej: -6 * 1.25 = -7.5 m
    const yMaxPhys = 1.0; // margen superior

    const paddingLeft = 70;
    const paddingRight = 40;
    const paddingTop = 45;
    const paddingBottom = 55;

    const plotWidth = width - paddingLeft - paddingRight;
    const plotHeight = height - paddingTop - paddingBottom;

    // Escala auto-ajustable que llena la pantalla por completo
    const scaleX = plotWidth / (xMaxPhys - xMinPhys);
    const scaleY = plotHeight / (yMaxPhys - yMinPhys);

    // Transformación física a píxeles:
    // origen (0,0) físico en px
    const toPxX = (xMeters: number) => paddingLeft + (xMeters - xMinPhys) * scaleX;
    // Y cartesiano estándar (+Y arriba, -Y abajo)
    const toPxY = (yMeters: number) => paddingTop + (yMaxPhys - yMeters) * scaleY;

    const originPxX = toPxX(0);
    const originPxY = toPxY(0);

    // 1. Cuadrícula de coordenadas
    ctx.lineWidth = 1;
    const xStep = 2; // cada 2 metros
    const yStep = 1; // cada 1 metro

    // Líneas verticales (X)
    for (let x = 0; x <= xMaxPhys; x += xStep) {
      const px = toPxX(x);
      ctx.strokeStyle = x === 0 ? 'rgba(56, 189, 248, 0.4)' : 'rgba(30, 41, 59, 0.45)';
      ctx.beginPath();
      ctx.moveTo(px, paddingTop);
      ctx.lineTo(px, height - paddingBottom);
      ctx.stroke();

      // Etiqueta eje X
      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${x}m`, px, originPxY + 16);
    }

    // Líneas horizontales (Y)
    for (let y = 0; y >= yMinPhys; y -= yStep) {
      const py = toPxY(y);
      ctx.strokeStyle = y === 0 ? 'rgba(56, 189, 248, 0.4)' : 'rgba(30, 41, 59, 0.45)';
      ctx.beginPath();
      ctx.moveTo(paddingLeft, py);
      ctx.lineTo(width - paddingRight, py);
      ctx.stroke();

      // Etiqueta eje Y
      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${y}m`, originPxX - 10, py + 3);
    }

    // 2. Ejes coordenados principales con flechas
    ctx.lineWidth = 2;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';

    // Eje +X
    ctx.beginPath();
    ctx.moveTo(originPxX, originPxY);
    ctx.lineTo(width - paddingRight + 15, originPxY);
    ctx.stroke();
    // Flecha +X
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(width - paddingRight + 20, originPxY);
    ctx.lineTo(width - paddingRight + 12, originPxY - 4);
    ctx.lineTo(width - paddingRight + 12, originPxY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.font = 'bold 11px monospace';
    ctx.fillText('+X (î) [m]', width - paddingRight + 10, originPxY - 10);

    // Eje -Y (hacia abajo)
    ctx.beginPath();
    ctx.moveTo(originPxX, originPxY);
    ctx.lineTo(originPxX, height - paddingBottom + 20);
    ctx.stroke();
    // Flecha -Y
    ctx.beginPath();
    ctx.moveTo(originPxX, height - paddingBottom + 25);
    ctx.lineTo(originPxX - 4, height - paddingBottom + 17);
    ctx.lineTo(originPxX + 4, height - paddingBottom + 17);
    ctx.closePath();
    ctx.fill();
    ctx.fillText('-Y (ĵ) [m]', originPxX + 10, height - paddingBottom + 22);

    // Origen (0,0)
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(originPxX, originPxY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('(0,0)', originPxX - 8, originPxY - 8);

    // 3. Dibujar toda la parábola teórica completa x = 1/2 y^2
    ctx.save();
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);

    for (let t = 0; t <= tMax; t += 0.02) {
      const px = toPxX(getX(t));
      const py = toPxY(getY(t));
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // 4. Dibujar la trayectoria recorrida hasta el instante actual con gradiente brillante
    ctx.save();
    ctx.beginPath();
    const trailGrad = ctx.createLinearGradient(
      toPxX(0),
      toPxY(0),
      toPxX(currentX),
      toPxY(currentY)
    );
    trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
    trailGrad.addColorStop(0.7, '#38bdf8');
    trailGrad.addColorStop(1, '#34d399');

    ctx.strokeStyle = trailGrad;
    ctx.lineWidth = 3.5;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 8;

    for (let t = 0; t <= currentTime; t += 0.015) {
      const px = toPxX(getX(t));
      const py = toPxY(getY(t));
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    const currPxX = toPxX(currentX);
    const currPxY = toPxY(currentY);

    // 5. Líneas proyectivas punteadas a los ejes X e Y
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
    ctx.lineWidth = 1;

    // Proyección hacia el eje X
    ctx.beginPath();
    ctx.moveTo(currPxX, currPxY);
    ctx.lineTo(currPxX, originPxY);
    ctx.stroke();

    // Proyección hacia el eje Y
    ctx.beginPath();
    ctx.moveTo(currPxX, currPxY);
    ctx.lineTo(originPxX, currPxY);
    ctx.stroke();
    ctx.restore();

    // Valores proyectados
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`x=${currentX.toFixed(1)}m`, currPxX, originPxY - 6);
    ctx.textAlign = 'right';
    ctx.fillText(`y=${currentY.toFixed(1)}m`, originPxX - 6, currPxY + 3);

    // 6. Vector posición r(t) desde el origen (0,0)
    ctx.save();
    ctx.strokeStyle = '#818cf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(originPxX, originPxY);
    ctx.lineTo(currPxX, currPxY);
    ctx.stroke();

    // Flecha de r(t)
    const angleR = Math.atan2(currPxY - originPxY, currPxX - originPxX);
    ctx.fillStyle = '#818cf8';
    ctx.beginPath();
    ctx.moveTo(currPxX, currPxY);
    ctx.lineTo(
      currPxX - 10 * Math.cos(angleR - Math.PI / 7),
      currPxY - 10 * Math.sin(angleR - Math.PI / 7)
    );
    ctx.lineTo(
      currPxX - 10 * Math.cos(angleR + Math.PI / 7),
      currPxY - 10 * Math.sin(angleR + Math.PI / 7)
    );
    ctx.closePath();
    ctx.fill();

    // Texto vector r(t) en punto medio
    const midX = (originPxX + currPxX) / 2;
    const midY = (originPxY + currPxY) / 2;
    ctx.fillStyle = isDark ? '#c7d2fe' : '#4338ca';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('r(t)', midX - 15, midY - 6);
    ctx.restore();

    // 7. Vector velocidad v(t) tangente (Cian/Verde)
    // Factor de escala visual para vectores
    const vVisualScale = 3.5;
    const vEndPxX = currPxX + currentVx * scaleX * (vVisualScale / 20);
    const vEndPxY = currPxY + -currentVy * scaleY * (vVisualScale / 20); // vy físico es negativo, en canvas screen hacia abajo

    ctx.save();
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(currPxX, currPxY);
    ctx.lineTo(vEndPxX, vEndPxY);
    ctx.stroke();

    const angleV = Math.atan2(vEndPxY - currPxY, vEndPxX - currPxX);
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo(vEndPxX, vEndPxY);
    ctx.lineTo(
      vEndPxX - 10 * Math.cos(angleV - Math.PI / 7),
      vEndPxY - 10 * Math.sin(angleV - Math.PI / 7)
    );
    ctx.lineTo(
      vEndPxX - 10 * Math.cos(angleV + Math.PI / 7),
      vEndPxY - 10 * Math.sin(angleV + Math.PI / 7)
    );
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(`v (${currentV.toFixed(1)} m/s)`, vEndPxX + 6, vEndPxY + 4);
    ctx.restore();

    // 8. Vector aceleración a(t) = 4 î (Puramente horizontal hacia +X)
    const aVisualLength = 4 * scaleX * 0.22;
    const aEndPxX = currPxX + aVisualLength;
    const aEndPxY = currPxY;

    ctx.save();
    ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(currPxX, currPxY);
    ctx.lineTo(aEndPxX, aEndPxY);
    ctx.stroke();

    ctx.fillStyle = '#f87171';
    ctx.beginPath();
    ctx.moveTo(aEndPxX, aEndPxY);
    ctx.lineTo(aEndPxX - 9, aEndPxY - 4);
    ctx.lineTo(aEndPxX - 9, aEndPxY + 4);
    ctx.closePath();
    ctx.fill();

    ctx.font = 'bold 11px monospace';
    ctx.fillText('a = 4 î m/s²', aEndPxX + 4, aEndPxY - 6);
    ctx.restore();

    // 9. Partícula móvil con brillo y resplandor
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(currPxX, currPxY, 6.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(currPxX, currPxY, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 10. Cartel informativo con la ecuación de la trayectoria
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(width - 240, 16, 220, 50, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Ecuación de la Trayectoria:', width - 230, 34);
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '12px monospace';
    ctx.fillText('x = ½ y²  (Parábola horizontal)', width - 230, 52);
    ctx.restore();
  }, [currentTime, tMax, isDark, resizeTick]);
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden">
      {/* Header con título y badges didácticos */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-sky-700 dark:text-cyan-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Trayectoria Paramétrica en el Plano (x, y)
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-sky-700 dark:text-cyan-300 border border-cyan-500/30">
                Escala Auto-Fit 100%
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Visualización a escala completa de la ley horaria <KaTeXMath math="\vec{r}(t) = 2t^2\check{i} - 2t\check{j}" /> y su parábola <KaTeXMath math="x = \tfrac{1}{2}y^2" />.
            </p>
          </div>
        </div>

        {/* Leyenda de vectores */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="flex items-center gap-1 text-indigo-400">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span> <KaTeXMath math="\vec{r}(t)" /> Posición
          </span>
          <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> <KaTeXMath math="\vec{v}(t)" /> Velocidad
          </span>
          <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> <KaTeXMath math="\vec{a}" /> Aceleración
          </span>
        </div>
      </div>

      {/* Canvas principal con altura óptima */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#060a14] transition-colors duration-300">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />
      </div>

      {/* Controles de reproducción interactiva */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        {/* Play/Pause y Reset */}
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
            title="Reiniciar al instante t = 0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setCurrentTime(1.0);
              setIsPlaying(false);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 text-xs font-semibold transition-all"
            title="Saltar a instante clave t = 1,00 s (x = 2 m, y = -2 m)"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Saltar a t = 1 s</span>
          </button>

          {/* Selector de velocidad */}
          <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 p-0.5 text-xs font-mono">
            {[0.5, 1, 1.5].map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-2 py-0.5 rounded ${
                  playbackSpeed === spd
                    ? 'bg-cyan-600 text-white font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Slider */}
        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = 0s</span>
          <input
            type="range"
            min="0"
            max={tMax}
            step="0.02"
            value={currentTime}
            onChange={(e) => {
              setCurrentTime(parseFloat(e.target.value));
              setIsPlaying(false);
            }}
            className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-xs font-mono text-sky-700 dark:text-cyan-300 font-bold w-14 text-right">
            {currentTime.toFixed(2)}s
          </span>
        </div>
      </div>

      {/* Telemetría física en tiempo real */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Tiempo t</span>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{currentTime.toFixed(2)} s</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Posición X (2t²)</span>
          <span className="text-sm font-bold text-sky-700 dark:text-cyan-300">+{currentX.toFixed(2)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Posición Y (-2t)</span>
          <span className="text-sm font-bold text-sky-700 dark:text-sky-400">{currentY.toFixed(2)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Rapidez <KaTeXMath math="|\vec{v}|" /></span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{currentV.toFixed(2)} m/s</span>
        </div>
        <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Aceleración <KaTeXMath math="\vec{a}" /></span>
          <span className="text-sm font-bold text-rose-700 dark:text-rose-400">4.00 î m/s²</span>
        </div>
      </div>
    </div>
  );
};
