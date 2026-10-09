import React, { useRef, useEffect, useState } from 'react';
import { WalkerMotionSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, LineChart } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface WalkerMotionCanvasProps {
  config?: WalkerMotionSimulationConfig;
}

export const WalkerMotionCanvas: React.FC<WalkerMotionCanvasProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graphX' | 'graphV'>('scenario');

  // Funciones cinemáticas por tramos
  const getX = (time: number): number => {
    if (time <= 10) {
      return 2 * time;
    } else if (time <= 30) {
      return 20 + 1 * (time - 10);
    } else if (time <= 40) {
      return 40;
    } else {
      return Math.max(10, 40 - 3 * (time - 40));
    }
  };

  const getV = (time: number): number => {
    if (time < 10) return 2;
    if (time >= 10 && time < 30) return 1;
    if (time >= 30 && time < 40) return 0;
    return -3;
  };

  const getTramo = (time: number): string => {
    if (time < 10) return 'Tramo A (0 < t < 10 s): MRU con v = +2 m/s';
    if (time < 30) return 'Tramo B (10 < t < 30 s): MRU con v = +1 m/s';
    if (time < 40) return 'Tramo C (30 < t < 40 s): En Reposo (v = 0 m/s)';
    return 'Tramo D (40 < t < 50 s): MRU en Retroceso con v = -3 m/s';
  };

  const getDistanceL = (time: number): number => {
    if (time <= 10) return 2 * time;
    if (time <= 30) return 20 + 1 * (time - 10);
    if (time <= 40) return 40;
    return 40 + 3 * (time - 40);
  };

  const currentX = getX(t);
  const currentV = getV(t);
  const currentL = getDistanceL(t);
  const currentDeltaX = currentX - 0;

  // Loop de reproducción temporal
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      if (isPlaying) {
        setT((prev) => {
          const next = prev + dt * 2.5; // Velocidad de animación
          if (next >= 50) {
            setIsPlaying(false);
            return 50;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Dibujo en el Canvas
  useEffect(() => {
    if (activeTab !== 'scenario') return;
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

    // Fondo cielo de parque al atardecer
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.55);
    skyGrad.addColorStop(0, '#040817');
    skyGrad.addColorStop(1, '#0c1a30');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height * 0.55);

    // Suelo / Sendero de caminata
    const groundY = height * 0.55;
    const pathGrad = ctx.createLinearGradient(0, groundY, 0, height);
    pathGrad.addColorStop(0, '#1e293b');
    pathGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = pathGrad;
    ctx.fillRect(0, groundY, width, height * 0.45);

    // Escala métrica: 0 a 45 metros
    const paddingX = 40;
    const availableW = width - paddingX * 2;
    const maxMeters = 44;
    const toPx = (m: number) => paddingX + (m / maxMeters) * availableW;

    // Sendero adoquinado
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(paddingX - 10, groundY + 45);
    ctx.lineTo(width - paddingX + 10, groundY + 45);
    ctx.stroke();

    // Mojones métricos (0, 10, 20, 30, 40 m)
    [0, 10, 20, 30, 40].forEach((m) => {
      const px = toPx(m);
      const isEndpoint = m === 10 || m === 40;

      // Poste
      ctx.fillStyle = isEndpoint ? '#38bdf8' : '#475569';
      ctx.fillRect(px - 1.5, groundY + 30, 3, 15);

      // Marca en el suelo
      ctx.strokeStyle = isEndpoint ? 'rgba(56, 189, 248, 0.4)' : '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, groundY);
      ctx.lineTo(px, groundY + 45);
      ctx.stroke();

      // Etiqueta de posición
      ctx.font = isEndpoint ? 'bold 10px monospace' : '9px monospace';
      ctx.fillStyle = isEndpoint ? '#38bdf8' : '#64748b';
      ctx.textAlign = 'center';
      ctx.fillText(`${m}m`, px, groundY + 60);
    });

    // Banco de descanso en x = 40 m
    const benchX = toPx(40);
    drawParkBench(ctx, benchX + 10, groundY + 12);

    // Farola en x = 20 m
    drawLampPost(ctx, toPx(20), groundY);

    // Caminante animado
    const walkerPx = toPx(currentX);
    const walkerY = groundY + 14;
    const isWalkingForward = currentV > 0;
    const isWalkingBack = currentV < 0;
    const isResting = currentV === 0;

    drawPedestrian(
      ctx,
      walkerPx,
      walkerY,
      isWalkingForward ? 1 : isWalkingBack ? -1 : 1,
      isResting,
      t * 6
    );

    // Vector velocidad sobre el caminante
    if (Math.abs(currentV) > 0) {
      const dir = currentV > 0 ? 1 : -1;
      const vLen = Math.abs(currentV) * 20 * dir;
      ctx.strokeStyle = '#34d399';
      ctx.fillStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(walkerPx, walkerY - 50);
      ctx.lineTo(walkerPx + vLen, walkerY - 50);
      ctx.stroke();

      // Flecha
      ctx.beginPath();
      ctx.moveTo(walkerPx + vLen, walkerY - 50);
      ctx.lineTo(walkerPx + vLen - 6 * dir, walkerY - 54);
      ctx.lineTo(walkerPx + vLen - 6 * dir, walkerY - 46);
      ctx.fill();

      ctx.font = 'bold 10px monospace';
      ctx.textAlign = dir > 0 ? 'left' : 'right';
      ctx.fillText(`v = ${currentV > 0 ? '+' : ''}${currentV} m/s`, walkerPx + vLen + 6 * dir, walkerY - 47);
    }
  }, [t, currentX, currentV, activeTab]);

  const drawParkBench = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.save();
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x - 14, y - 10, 28, 4);
    ctx.fillRect(x - 14, y - 5, 28, 4);

    // Patas de hierro
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 12, y - 10);
    ctx.lineTo(x - 12, y + 10);
    ctx.moveTo(x + 12, y - 10);
    ctx.lineTo(x + 12, y + 10);
    ctx.stroke();

    ctx.font = '8px Inter, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    ctx.fillText('Reposo (40m)', x, y + 20);
    ctx.restore();
  };

  const drawLampPost = (ctx: CanvasRenderingContext2D, x: number, groundY: number) => {
    ctx.save();
    // Poste
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, groundY + 10);
    ctx.lineTo(x, groundY - 60);
    ctx.stroke();

    // Farol
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(x, groundY - 60, 5, 0, Math.PI * 2);
    ctx.fill();

    // Halo suave
    const lampGrad = ctx.createRadialGradient(x, groundY - 60, 2, x, groundY - 60, 30);
    lampGrad.addColorStop(0, 'rgba(254, 240, 138, 0.25)');
    lampGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = lampGrad;
    ctx.beginPath();
    ctx.arc(x, groundY - 60, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const drawPedestrian = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    facing: number,
    resting: boolean,
    walkCycle: number
  ) => {
    ctx.save();
    // Cabeza
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(x, y - 36, 6, 0, Math.PI * 2);
    ctx.fill();

    // Torso con campera celeste
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y - 30);
    ctx.lineTo(x, y - 14);
    ctx.stroke();

    // Piernas (si camina, alternan; si descansa, sentadas o rectas)
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.5;
    if (resting) {
      // Sentado descansando
      ctx.beginPath();
      ctx.moveTo(x, y - 14);
      ctx.lineTo(x + 8, y - 8);
      ctx.lineTo(x + 8, y + 6);
      ctx.stroke();
    } else {
      // Marcha oscilante
      const legSwing = Math.sin(walkCycle) * 7;
      ctx.beginPath();
      ctx.moveTo(x, y - 14);
      ctx.lineTo(x - legSwing * facing, y + 4);
      ctx.moveTo(x, y - 14);
      ctx.lineTo(x + legSwing * facing, y + 4);
      ctx.stroke();
    }

    ctx.restore();
  };

  return (
    <div className="w-full bg-[#080d1a] border border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
      {/* Header con tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
              Movimiento de un Caminante por Tramos
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            MRU por Tramos A, B, C y D | Distancia total L = 70 m vs Desplazamiento Δx = 10 m
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('scenario')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'scenario'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🚶‍♂️ Escenario 1:1
            </button>
            <button
              onClick={() => setActiveTab('graphX')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graphX'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📈 Gráfica x(t)
            </button>
            <button
              onClick={() => setActiveTab('graphV')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graphV'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📉 Gráfica v(t)
            </button>
          </div>

          <button
            onClick={() => {
              setT(0);
              setIsPlaying(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Contenido según pestaña */}
      {activeTab === 'scenario' && (
        <div className="space-y-4">
          {/* Canvas */}
          <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 bg-[#050a14]">
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Telemetría Flotante */}
            <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-3.5 rounded-xl shadow-lg text-xs space-y-1.5 font-mono pointer-events-none">
              <div className="flex items-center justify-between gap-4">
                <span className="text-amber-400">Tiempo t:</span>
                <span className="text-white font-extrabold text-sm">{t.toFixed(1)} s / 50 s</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-cyan-400">Posición actual x(t):</span>
                <span className="text-cyan-300 font-bold">{currentX.toFixed(1)} m</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-emerald-400">Velocidad instantánea v(t):</span>
                <span className="text-emerald-300 font-bold">{currentV > 0 ? '+' : ''}{currentV} m/s</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-purple-400">Distancia recorrida L:</span>
                <span className="text-purple-300 font-bold">{currentL.toFixed(1)} m</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-rose-400">Desplazamiento neto Δx:</span>
                <span className="text-rose-300 font-bold">{currentDeltaX.toFixed(1)} m</span>
              </div>
              <div className="pt-1.5 border-t border-slate-800 text-[11px] text-amber-300 font-semibold">
                {getTramo(t)}
              </div>
            </div>
          </div>

          {/* Controles de reproducción */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                  isPlaying
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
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
                  max="50"
                  step="0.5"
                  value={t}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setT(parseFloat(e.target.value));
                  }}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="font-mono text-xs text-cyan-400 font-bold w-12 text-right">
                  {t.toFixed(1)}s
                </span>
              </div>
            </div>

            {/* Presets de salto por tramo */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Saltar a Tramos del Enunciado:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    setT(0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                >
                  t = 0s (Inicio)
                </button>
                <button
                  onClick={() => {
                    setT(10);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 text-xs font-bold transition-colors"
                >
                  Tramo A (10s, 20m)
                </button>
                <button
                  onClick={() => {
                    setT(30);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-colors"
                >
                  Tramo B (30s, 40m)
                </button>
                <button
                  onClick={() => {
                    setT(40);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-950/60 hover:bg-amber-900 border border-amber-500/40 text-amber-300 text-xs font-bold transition-colors"
                >
                  Tramo C: Fin Reposo (40s)
                </button>
                <button
                  onClick={() => {
                    setT(50);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-purple-950/60 hover:bg-purple-900 border border-purple-500/40 text-purple-300 text-xs font-bold transition-colors"
                >
                  Tramo D: Final (50s, 10m)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gráfica x(t) */}
      {activeTab === 'graphX' && (
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Cartesiano de Posición x(t) del Caminante',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 50,
              yMin: 0,
              yMax: 45,
              curves: [
                {
                  id: 'walkerX',
                  name: 'Posición x(t) del caminante',
                  color: '#38bdf8',
                  katexFormula: 'x(t)',
                  fn: (time: number) => getX(time),
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: 'Origen (0s, 0m)', color: '#38bdf8' },
                { t: 10, val: 20, label: 'Fin Tramo A (10s, 20m)', color: '#38bdf8' },
                { t: 30, val: 40, label: 'Fin Tramo B (30s, 40m)', color: '#34d399' },
                { t: 40, val: 40, label: 'Fin Tramo C Reposo (40s, 40m)', color: '#fbbf24' },
                { t: 50, val: 10, label: 'Llegada Final (50s, 10m)', color: '#c084fc' },
              ],
            }}
          />
        </div>
      )}

      {/* Gráfica v(t) */}
      {activeTab === 'graphV' && (
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Cartesiano de Velocidad v(t) por Tramos',
              xLabel: 't (s)',
              yLabel: 'v (m/s)',
              tMin: 0,
              tMax: 50,
              yMin: -4,
              yMax: 3,
              curves: [
                {
                  id: 'walkerV',
                  name: 'Velocidad v(t)',
                  color: '#34d399',
                  katexFormula: 'v(t)',
                  fn: (time: number) => getV(time),
                },
              ],
              keyPoints: [
                { t: 5, val: 2, label: 'vA = +2 m/s', color: '#34d399' },
                { t: 20, val: 1, label: 'vB = +1 m/s', color: '#34d399' },
                { t: 35, val: 0, label: 'vC = 0 m/s', color: '#fbbf24' },
                { t: 45, val: -3, label: 'vD = -3 m/s', color: '#f87171' },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
