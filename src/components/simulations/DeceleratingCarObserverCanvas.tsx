import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DeceleratingCarObserverSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, Flag, Eye, LineChart } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface DeceleratingCarObserverCanvasProps {
  config?: DeceleratingCarObserverSimulationConfig;
}

export const DeceleratingCarObserverCanvas: React.FC<DeceleratingCarObserverCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const v0 = config?.initialSpeed || 100; // 100 m/s
  const a = -(config?.deceleration || 10); // -10 m/s²
  const xObs = config?.observerPosition || 480; // 480 m

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graph'>('scenario');

  // Funciones cinemáticas
  const getX = (time: number) => Math.max(0, v0 * time + 0.5 * a * time * time);
  const getV = (time: number) => v0 + a * time;

  const currentX = getX(t);
  const currentV = getV(t);

  // Animación continua
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      if (isPlaying) {
        setT((prev) => {
          const next = prev + dt * 1.5; // Escala de tiempo razonable
          if (next >= 14) {
            setIsPlaying(false);
            return 14;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Dibujo en el canvas
  useEffect(() => {
    if (activeTab !== 'scenario') return;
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

    // Fondo cielo nocturno / horizonte
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.5);
    skyGrad.addColorStop(0, isDark ? '#040711' : '#f8fafc');
    skyGrad.addColorStop(1, isDark ? '#091326' : '#f8fafc');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height * 0.5);

    // Carretera de Asfalto (de 50% de altura a la base)
    const roadY = height * 0.5;
    const roadHeight = height * 0.5;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, roadY, width, roadHeight);

    // Mapeo horizontal: X de 0 a 540 metros
    const paddingX = 40;
    const maxTrackX = 530;
    const availableWidth = width - paddingX * 2;
    const toPx = (m: number) => paddingX + (m / maxTrackX) * availableWidth;

    // Líneas de carril discontinuas
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(paddingX, roadY + roadHeight * 0.45);
    ctx.lineTo(width - paddingX, roadY + roadHeight * 0.45);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([16, 12]);
    ctx.beginPath();
    ctx.moveTo(paddingX, roadY + roadHeight * 0.45);
    ctx.lineTo(width - paddingX, roadY + roadHeight * 0.45);
    ctx.stroke();
    ctx.setLineDash([]);

    // Mojones kilométricos en la banquina (evitar colisión 480m vs 500m)
    const markers = [0, 100, 200, 300, 400, 480, 500];
    markers.forEach((m) => {
      const px = toPx(m);
      const isKey = m === 480 || m === 500;

      // Poste de mojón
      ctx.fillStyle = isKey ? (m === 480 ? '#38bdf8' : '#f43f5e') : '#475569';
      ctx.fillRect(px - 1.5, roadY - 14, 3, 14);

      // En anchuras reducidas o cerca del vértice, separar 480m (izquierda/abajo) y 500m (arriba/derecha)
      ctx.font = isKey ? 'bold 10px monospace' : '9px monospace';
      ctx.fillStyle = isKey ? (m === 480 ? (isDark ? '#38bdf8' : '#0284c7') : '#f43f5e') : '#64748b';
      if (m === 480) {
        ctx.textAlign = 'right';
        ctx.fillText('480m', px - 5, roadY - 17);
      } else if (m === 500) {
        ctx.textAlign = 'left';
        ctx.fillText('500m', Math.min(width - 34, px + 5), roadY - 17);
      } else {
        ctx.textAlign = 'center';
        ctx.fillText(`${m}m`, px, roadY - 18);
      }
    });

    // Observador en x = 480 m (Banquina superior)
    const obsPx = toPx(xObs);
    const obsY = roadY - 2;
    drawHumanObserver(ctx, obsPx, obsY, currentX > xObs ? 1 : -1);

    // Cartel del Observador (clamped para no salirse por derecha)
    const obsPillW = 108;
    const obsPillX = Math.max(8, Math.min(width - obsPillW - 8, obsPx - obsPillW / 2));
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(240, 249, 255, 0.94)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(obsPillX, obsY - 58, obsPillW, 20, 6);
    ctx.fill();
    ctx.stroke();
    ctx.font = 'bold 9px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.textAlign = 'center';
    ctx.fillText('👤 Observador (480m)', obsPillX + obsPillW / 2, obsY - 45);

    // Meta / Punto de Retorno en x = 500 m
    const turnPx = toPx(500);
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(turnPx, roadY);
    ctx.lineTo(turnPx, roadY + roadHeight);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = 'bold 9.5px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#fb7185' : '#e11d48';
    ctx.textAlign = 'right';
    ctx.fillText('🛑 Vértice x_max = 500m (v=0)', Math.min(width - 10, turnPx), roadY + roadHeight + 16);
    ctx.textAlign = 'center';

    // Automóvil en la posición actual
    const carPx = toPx(currentX);
    const carY = roadY + roadHeight * 0.28;
    const isMovingForward = currentV >= 0;
    drawRealisticSportsCar(ctx, carPx, carY, isMovingForward, currentV, t);

    // Vector Aceleración (rojo apuntando hacia la izquierda SIEMPRE)
    ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
    ctx.fillStyle = '#f87171';
    ctx.lineWidth = 2.5;
    const accelLen = 35;
    ctx.beginPath();
    ctx.moveTo(carPx, carY - 28);
    ctx.lineTo(carPx - accelLen, carY - 28);
    ctx.stroke();
    drawArrowHead(ctx, carPx, carY - 28, carPx - accelLen, carY - 28, '#f87171');
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('a = -10 m/s²', carPx - accelLen - 6, carY - 25);

    // Vector Velocidad (verde, cambia de sentido)
    if (Math.abs(currentV) > 0.5) {
      const vDir = currentV > 0 ? 1 : -1;
      const vLen = Math.min(60, Math.abs(currentV) * 0.65) * vDir;
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.fillStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(carPx, carY - 14);
      ctx.lineTo(carPx + vLen, carY - 14);
      ctx.stroke();
      drawArrowHead(ctx, carPx, carY - 14, carPx + vLen, carY - 14, '#34d399');
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = vDir > 0 ? 'left' : 'right';
      ctx.fillText(`v = ${currentV.toFixed(1)} m/s`, carPx + vLen + (vDir > 0 ? 6 : -6), carY - 11);
    }
  }, [t, currentX, currentV, activeTab, isDark, resizeTick]);

  const drawHumanObserver = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    facing: number
  ) => {
    ctx.save();
    // Cabeza
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(x, y - 24, 5, 0, Math.PI * 2);
    ctx.fill();

    // Tronco
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y - 19);
    ctx.lineTo(x, y - 8);
    ctx.stroke();

    // Piernas
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x - 3, y);
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 3, y);
    ctx.stroke();

    // Línea de visión punteada hacia la pista
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(x, y - 24);
    ctx.lineTo(x + facing * 25, y + 15);
    ctx.stroke();
    ctx.restore();
  };

  const drawRealisticSportsCar = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    forward: boolean,
    speed: number,
    time: number
  ) => {
    ctx.save();
    const carLen = 50;
    const carH = 18;

    // Haz de faros hacia adelante o atrás
    if (forward && speed > 2) {
      const coneGrad = ctx.createLinearGradient(x + carLen / 2, y, x + carLen / 2 + 80, y);
      coneGrad.addColorStop(0, 'rgba(254, 240, 138, 0.4)');
      coneGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(x + carLen / 2, y + 2);
      ctx.lineTo(x + carLen / 2 + 80, y - 8);
      ctx.lineTo(x + carLen / 2 + 80, y + 14);
      ctx.closePath();
      ctx.fill();
    } else if (!forward && speed < -2) {
      // Luces de marcha atrás (blancas / rojas hacia la izquierda)
      const revGrad = ctx.createLinearGradient(x - carLen / 2, y, x - carLen / 2 - 60, y);
      revGrad.addColorStop(0, 'rgba(244, 63, 94, 0.5)');
      revGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
      ctx.fillStyle = revGrad;
      ctx.beginPath();
      ctx.moveTo(x - carLen / 2, y + 2);
      ctx.lineTo(x - carLen / 2 - 60, y - 8);
      ctx.lineTo(x - carLen / 2 - 60, y + 14);
      ctx.closePath();
      ctx.fill();
    }

    // Chasis aerodinámico
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.roundRect(x - carLen / 2, y, carLen, carH, [4, 8, 3, 3]);
    ctx.fill();

    // Cabina / Parabrisas
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(x - 14, y);
    ctx.lineTo(x - 6, y - 10);
    ctx.lineTo(x + 12, y - 10);
    ctx.lineTo(x + 18, y);
    ctx.closePath();
    ctx.fill();

    // Cristales
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 1);
    ctx.lineTo(x - 3, y - 8);
    ctx.lineTo(x + 10, y - 8);
    ctx.lineTo(x + 15, y - 1);
    ctx.closePath();
    ctx.fill();

    // Ruedas con rotación real proporcional a la velocidad
    const wheelR = 6;
    const wheelAngle = (speed * time * 2) / wheelR;
    drawWheel(ctx, x - 16, y + carH, wheelR, wheelAngle);
    drawWheel(ctx, x + 16, y + carH, wheelR, wheelAngle);

    ctx.restore();
  };

  const drawWheel = (
    ctx: CanvasRenderingContext2D,
    wx: number,
    wy: number,
    r: number,
    angle: number
  ) => {
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(angle);

    // Neumático de caucho
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Llanta de aleación con rayos
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos((i * Math.PI) / 2) * (r - 1), Math.sin((i * Math.PI) / 2) * (r - 1));
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawArrowHead = (
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: string
  ) => {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - 8 * Math.cos(angle - Math.PI / 6), toY - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - 8 * Math.cos(angle + Math.PI / 6), toY - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  };
  return (
    <div className="w-full bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
      {/* Header con tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Móvil con Desaceleración y Doble Pasaje ante Observador
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            v0 = 100 m/s, a = -10 m/s² | Observador en x = 480 m
          </p>
        </div>

        {/* Selector de Pestañas */}
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('scenario')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'scenario'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              🛣️ Escenario 1:1
            </button>
            <button
              onClick={() => setActiveTab('graph')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graph'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              📈 Gráfica x(t)
            </button>
          </div>

          <button
            onClick={() => {
              setT(0);
              setIsPlaying(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Contenido según la pestaña */}
      {activeTab === 'scenario' ? (
        <div className="space-y-4">
          {/* Canvas High-DPI */}
          <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Telemetría Flotante Superior */}
            <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl shadow-lg text-xs space-y-1.5 font-mono pointer-events-none">
              <div className="flex items-center justify-between gap-4">
                <span className="text-amber-700 dark:text-amber-400">Tiempo transcurrido:</span>
                <span className="text-white font-extrabold text-sm">{t.toFixed(2)} s</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sky-700 dark:text-cyan-400">Posición del móvil x(t):</span>
                <span className="text-sky-700 dark:text-cyan-300 font-bold">{currentX.toFixed(1)} m</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-emerald-700 dark:text-emerald-400">Velocidad instantánea v(t):</span>
                <span className="text-emerald-700 dark:text-emerald-300 font-bold">{currentV.toFixed(1)} m/s</span>
              </div>
              <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px]">
                {t < 8 ? (
                  <span className="text-slate-600 dark:text-slate-400">Aproximándose al observador hacia la derecha</span>
                ) : t >= 7.9 && t <= 8.2 ? (
                  <span className="text-sky-700 dark:text-cyan-300 font-bold">🚩 1er Pasaje por x = 480m (t = 8s)</span>
                ) : t < 10 ? (
                  <span className="text-amber-700 dark:text-amber-300 font-bold">Frenando hacia el vértice</span>
                ) : t >= 9.8 && t <= 10.2 ? (
                  <span className="text-rose-700 dark:text-rose-400 font-bold">🛑 Detención instantánea en x = 500m (v = 0)</span>
                ) : t < 12 ? (
                  <span className="text-amber-700 dark:text-amber-300 font-bold">Acelerando en reversa hacia el observador</span>
                ) : t >= 11.8 && t <= 12.2 ? (
                  <span className="text-sky-700 dark:text-cyan-300 font-bold">🚩 2do Pasaje por x = 480m (t = 12s, Δt = 4s)</span>
                ) : (
                  <span className="text-slate-600 dark:text-slate-400">Continuando hacia la izquierda</span>
                )}
              </div>
            </div>
          </div>

          {/* Barra de tiempo y controles de reproducción */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                  isPlaying
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                    : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
              </button>

              <div className="flex-1 flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="14"
                  step="0.05"
                  value={t}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setT(parseFloat(e.target.value));
                  }}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="font-mono text-xs text-sky-700 dark:text-cyan-400 font-bold w-12 text-right">
                  {t.toFixed(1)}s
                </span>
              </div>
            </div>

            {/* Botones de salto a eventos clave */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Saltar a Puntos Notables:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    setT(0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
                >
                  t = 0s (v0 = 100 m/s)
                </button>
                <button
                  onClick={() => {
                    setT(8.0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900 border border-cyan-500/40 text-sky-700 dark:text-cyan-300 text-xs font-bold transition-colors"
                >
                  🚩 1er Pasaje (8s, 480m)
                </button>
                <button
                  onClick={() => {
                    setT(10.0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs font-bold transition-colors"
                >
                  🛑 Vértice (10s, 500m)
                </button>
                <button
                  onClick={() => {
                    setT(12.0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900 border border-cyan-500/40 text-sky-700 dark:text-cyan-300 text-xs font-bold transition-colors"
                >
                  🚩 2do Pasaje (12s, 480m)
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Gráfica x(t) interactiva */
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Cartesiano de Posición x(t) y Secante del Observador',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 14,
              yMin: 0,
              yMax: 550,
              curves: [
                {
                  id: 'trajectory',
                  name: 'Trayectoria del Móvil x(t) = 100t - 5t²',
                  color: '#38bdf8',
                  katexFormula: 'x(t) = 100t - 5t^2',
                  fn: (time: number) => 100 * time - 5 * time * time,
                },
                {
                  id: 'observer',
                  name: 'Posición Fija del Observador x = 480 m',
                  color: '#fbbf24',
                  katexFormula: 'x_{\\text{obs}} = 480\\text{ m}',
                  dashed: true,
                  fn: () => 480,
                },
              ],
              keyPoints: [
                {
                  t: 8,
                  val: 480,
                  label: '🚩 1er Pasaje (8s, 480m)',
                  color: '#38bdf8',
                },
                {
                  t: 10,
                  val: 500,
                  label: '🛑 Vértice Alcance Máx (10s, 500m)',
                  color: '#f43f5e',
                },
                {
                  t: 12,
                  val: 480,
                  label: '🚩 2do Pasaje (12s, 480m)',
                  color: '#34d399',
                },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
