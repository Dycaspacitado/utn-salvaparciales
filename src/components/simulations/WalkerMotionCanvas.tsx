import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { WalkerMotionSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, LineChart } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

type GraphId = 'I' | 'II';
interface Tramo {
  name: string;
  t0: number;
  t1: number;
  x0: number;
  v: number;
}
interface WalkerGraph {
  tramos: Tramo[];
  maxMeters: number;
  marks: number[];
  keyMarks: number[];
  lampAt: number;
}

// Tramos leídos de los dos gráficos x(t) de la guía (Problema 3)
const GRAPHS: Record<GraphId, WalkerGraph> = {
  I: {
    tramos: [
      { name: 'A', t0: 0, t1: 10, x0: 0, v: 2 },
      { name: 'B', t0: 10, t1: 30, x0: 20, v: 1 },
      { name: 'C', t0: 30, t1: 40, x0: 40, v: 0 },
      { name: 'D', t0: 40, t1: 50, x0: 40, v: -3 },
    ],
    maxMeters: 44,
    marks: [0, 10, 20, 30, 40],
    keyMarks: [10, 40],
    lampAt: 20,
  },
  II: {
    tramos: [
      { name: 'A', t0: 0, t1: 40, x0: 4, v: 0.1 },
      { name: 'B', t0: 40, t1: 60, x0: 8, v: -0.15 },
      { name: 'C', t0: 60, t1: 120, x0: 5, v: 0 },
      { name: 'D', t0: 120, t1: 140, x0: 5, v: -0.2 },
    ],
    maxMeters: 8.8,
    marks: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    keyMarks: [1, 4, 5, 8],
    lampAt: 2,
  },
};

const PRESET_STYLES = [
  'bg-cyan-950/60 hover:bg-cyan-900 border-cyan-500/40 text-cyan-300',
  'bg-emerald-950/60 hover:bg-emerald-900 border-emerald-500/40 text-emerald-300',
  'bg-amber-950/60 hover:bg-amber-900 border-amber-500/40 text-amber-300',
  'bg-purple-950/60 hover:bg-purple-900 border-purple-500/40 text-purple-300',
];
const CURVE_COLORS = ['#38bdf8', '#34d399', '#fbbf24', '#c084fc'];

interface WalkerMotionCanvasProps {
  config?: WalkerMotionSimulationConfig;
}

export const WalkerMotionCanvas: React.FC<WalkerMotionCanvasProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [graph, setGraph] = useState<GraphId>('I');
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graphX' | 'graphV'>('scenario');

  const g = GRAPHS[graph];
  const tEnd = g.tramos[g.tramos.length - 1].t1;
  const tramoAt = (time: number): Tramo =>
    g.tramos.find((tr) => time < tr.t1) ?? g.tramos[g.tramos.length - 1];

  // Funciones cinemáticas por tramos (MRU en cada tramo: x = x0 + v (t - t0))
  const getX = (time: number): number => {
    const tc = Math.min(time, tEnd);
    const tr = tramoAt(tc);
    return tr.x0 + tr.v * (tc - tr.t0);
  };
  const getV = (time: number): number => tramoAt(time).v;
  const getDistanceL = (time: number): number =>
    g.tramos.reduce((L, tr) => L + Math.abs(tr.v) * Math.max(0, Math.min(time, tr.t1) - tr.t0), 0);
  const fmt = (n: number, d: number) => n.toFixed(d).replace('.', ',');
  const getTramo = (time: number): string => {
    const tr = tramoAt(time);
    const mov = tr.v === 0 ? 'En reposo (v = 0 m/s)' : `MRU con v = ${tr.v > 0 ? '+' : ''}${fmt(tr.v, 2)} m/s`;
    return `Tramo ${tr.name} (${tr.t0} < t < ${tr.t1} s): ${mov}`;
  };

  const currentX = getX(t);
  const currentV = getV(t);
  const currentL = getDistanceL(t);
  const currentDeltaX = currentX - g.tramos[0].x0;
  const vMaxAbs = Math.max(...g.tramos.map((tr) => Math.abs(tr.v)));
  const totalL = getDistanceL(tEnd);
  const totalDeltaX = getX(tEnd) - g.tramos[0].x0;

  const selectGraph = (id: GraphId) => {
    setGraph(id);
    setT(0);
    setIsPlaying(false);
  };

  // Loop de reproducción temporal
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      if (isPlaying) {
        setT((prev) => {
          const next = prev + dt * (tEnd / 20); // ~20 s de animación
          if (next >= tEnd) {
            setIsPlaying(false);
            return tEnd;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tEnd]);

  // Dibujo en el Canvas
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

    // Fondo cielo de parque al atardecer
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.55);
    skyGrad.addColorStop(0, isDark ? '#040817' : '#f8fafc');
    skyGrad.addColorStop(1, isDark ? '#0c1a30' : '#f8fafc');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height * 0.55);

    // Suelo / Sendero de caminata
    const groundY = height * 0.55;
    const pathGrad = ctx.createLinearGradient(0, groundY, 0, height);
    pathGrad.addColorStop(0, '#1e293b');
    pathGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');
    ctx.fillStyle = pathGrad;
    ctx.fillRect(0, groundY, width, height * 0.45);

    // Escala métrica según el gráfico (I: 0–44 m, II: 0–8,8 m)
    const paddingX = 40;
    const availableW = width - paddingX * 2;
    const maxMeters = g.maxMeters;
    const toPx = (m: number) => paddingX + (m / maxMeters) * availableW;

    // Sendero adoquinado
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(paddingX - 10, groundY + 45);
    ctx.lineTo(width - paddingX + 10, groundY + 45);
    ctx.stroke();

    // Mojones métricos
    g.marks.forEach((m) => {
      const px = toPx(m);
      const isEndpoint = g.keyMarks.includes(m);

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

    // Banco de descanso en la posición del tramo de reposo
    const rest = g.tramos.find((tr) => tr.v === 0);
    if (rest) drawParkBench(ctx, toPx(rest.x0) + 10, groundY + 12, `Reposo (${fmt(rest.x0, 0)}m)`);

    // Farola de ambientación
    drawLampPost(ctx, toPx(g.lampAt), groundY);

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
      const vLen = (Math.abs(currentV) / vMaxAbs) * 60 * dir;
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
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
      ctx.fillText(`v = ${currentV > 0 ? '+' : ''}${fmt(currentV, 2)} m/s`, walkerPx + vLen + 6 * dir, walkerY - 47);
    }
  }, [t, currentX, currentV, activeTab, graph, isDark, resizeTick]);

  const drawParkBench = (ctx: CanvasRenderingContext2D, x: number, y: number, label: string) => {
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
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 20);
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
    <div className="w-full bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
      {/* Header con tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Movimiento de un Caminante por Tramos
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Gráfico {graph}: MRU por tramos A, B, C y D | Distancia total L = {fmt(totalL, 0)} m vs Desplazamiento Δx = {fmt(totalDeltaX, 0)} m
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1">
            {(['I', 'II'] as GraphId[]).map((id) => (
              <button
                key={id}
                onClick={() => selectGraph(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  graph === id
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Gráfico {id}
              </button>
            ))}
          </div>
          <div className="p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('scenario')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'scenario'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              🚶‍♂️ Escenario 1:1
            </button>
            <button
              onClick={() => setActiveTab('graphX')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graphX'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              📈 Gráfica x(t)
            </button>
            <button
              onClick={() => setActiveTab('graphV')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graphV'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Contenido según pestaña */}
      {activeTab === 'scenario' && (
        <div className="space-y-4">
          {/* Canvas */}
          <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Telemetría Flotante */}
            <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl shadow-lg text-xs space-y-1.5 font-mono pointer-events-none">
              <div className="flex items-center justify-between gap-4">
                <span className="text-amber-700 dark:text-amber-400">Tiempo t:</span>
                <span className="text-white font-extrabold text-sm">{t.toFixed(1)} s / {tEnd} s</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sky-700 dark:text-cyan-400">Posición actual x(t):</span>
                <span className="text-sky-700 dark:text-cyan-300 font-bold">{fmt(currentX, 2)} m</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-emerald-700 dark:text-emerald-400">Velocidad instantánea v(t):</span>
                <span className="text-emerald-700 dark:text-emerald-300 font-bold">{currentV > 0 ? '+' : ''}{fmt(currentV, 2)} m/s</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-purple-700 dark:text-purple-400">Distancia recorrida L:</span>
                <span className="text-purple-700 dark:text-purple-300 font-bold">{fmt(currentL, 2)} m</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-rose-700 dark:text-rose-400">Desplazamiento neto Δx:</span>
                <span className="text-rose-700 dark:text-rose-300 font-bold">{fmt(currentDeltaX, 2)} m</span>
              </div>
              <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px] text-amber-700 dark:text-amber-300 font-semibold">
                {getTramo(t)}
              </div>
            </div>
          </div>

          {/* Controles de reproducción */}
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
                  max={tEnd}
                  step={tEnd / 100}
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

            {/* Presets de salto por tramo */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Saltar a Tramos del Enunciado:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    setT(0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
                >
                  t = 0s (Inicio)
                </button>
                {g.tramos.map((tr, i) => (
                  <button
                    key={tr.name}
                    onClick={() => {
                      setT(tr.t1);
                      setIsPlaying(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-xs font-bold transition-colors ${PRESET_STYLES[i % PRESET_STYLES.length]}`}
                  >
                    Fin tramo {tr.name} ({tr.t1}s, {fmt(getX(tr.t1), 0)}m)
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gráfica x(t) */}
      {activeTab === 'graphX' && (
        <div className="my-2">
          <KinematicGraphPlot
            key={`x-${graph}`}
            config={{
              title: `Gráfico ${graph}: posición x(t) del caminante`,
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: tEnd,
              yMin: 0,
              yMax: g.maxMeters,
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
                { t: 0, val: g.tramos[0].x0, label: `Inicio (0s, ${fmt(g.tramos[0].x0, 0)}m)`, color: '#38bdf8' },
                ...g.tramos.map((tr, i) => ({
                  t: tr.t1,
                  val: getX(tr.t1),
                  label: `Fin tramo ${tr.name} (${tr.t1}s, ${fmt(getX(tr.t1), 0)}m)`,
                  color: CURVE_COLORS[i % CURVE_COLORS.length],
                })),
              ],
            }}
          />
        </div>
      )}

      {/* Gráfica v(t) */}
      {activeTab === 'graphV' && (
        <div className="my-2">
          <KinematicGraphPlot
            key={`v-${graph}`}
            config={{
              title: `Gráfico ${graph}: velocidad v(t) por tramos`,
              xLabel: 't (s)',
              yLabel: 'v (m/s)',
              tMin: 0,
              tMax: tEnd,
              yMin: -vMaxAbs * 1.3,
              yMax: vMaxAbs * 1.3,
              curves: [
                {
                  id: 'walkerV',
                  name: 'Velocidad v(t)',
                  color: '#34d399',
                  katexFormula: 'v(t)',
                  fn: (time: number) => getV(time),
                },
              ],
              keyPoints: g.tramos.map((tr, i) => ({
                t: (tr.t0 + tr.t1) / 2,
                val: tr.v,
                label: `v${tr.name} = ${tr.v > 0 ? '+' : ''}${fmt(tr.v, 2)} m/s`,
                color: CURVE_COLORS[i % CURVE_COLORS.length],
              })),
            }}
          />
        </div>
      )}
    </div>
  );
};
