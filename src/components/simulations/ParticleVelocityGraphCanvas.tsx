import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { ParticleVelocityGraphSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, LineChart } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface ParticleVelocityGraphCanvasProps {
  config?: ParticleVelocityGraphSimulationConfig;
}

export const ParticleVelocityGraphCanvas: React.FC<ParticleVelocityGraphCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const x0 = config?.x0 ?? -5;
  const v0 = config?.v0 ?? -3;
  const a = config?.a ?? 1;

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graphV' | 'graphX'>('scenario');

  // Funciones horarias
  const getX = (time: number): number => x0 + v0 * time + 0.5 * a * time * time;
  const getV = (time: number): number => v0 + a * time;

  const currentX = getX(t);
  const currentV = getV(t);

  // Animación continua (dibuja el estado estático una vez si está en pausa)
  useEffect(() => {
    if (!isPlaying) {
      draw();
      return;
    }
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * 1.5;
        if (next >= 10) {
          setIsPlaying(false);
          return 10;
        }
        return next;
      });

      draw();
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, t, isDark, resizeTick]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 900;
    const height = 380;
    fitLogicalViewport(ctx, canvas, width, height, isDark ? '#090d16' : '#f8fafc');

    // Fondo degradado moderno
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#0f172a' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#020617' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Sistema de coordenadas físicas
    // Rango en x: de -12 m a +16 m (total 28 m)
    const xMin = -12;
    const xMax = 16;
    const paddingX = 60;
    const scaleX = (width - 2 * paddingX) / (xMax - xMin);
    const toCanvasX = (valX: number) => paddingX + (valX - xMin) * scaleX;
    const centerY = height * 0.52;

    // Cuadrícula sutil
    ctx.strokeStyle = isDark ? 'rgba(51, 65, 85, 0.4)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    for (let xM = -10; xM <= 15; xM += 2) {
      const cx = toCanvasX(xM);
      ctx.beginPath();
      ctx.moveTo(cx, 40);
      ctx.lineTo(cx, height - 50);
      ctx.stroke();
    }

    // Eje X principal graduado
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(paddingX - 20, centerY);
    ctx.lineTo(width - paddingX + 25, centerY);
    ctx.stroke();

    // Flecha del eje X (+ hacia la derecha)
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(width - paddingX + 35, centerY);
    ctx.lineTo(width - paddingX + 20, centerY - 6);
    ctx.lineTo(width - paddingX + 20, centerY + 6);
    ctx.closePath();
    ctx.fill();

    // Rótulo del eje
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('+x (m)', width - paddingX + 35, centerY - 14);

    // Marcas métricas en el eje
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    for (let xM = -12; xM <= 15; xM += 1) {
      const cx = toCanvasX(xM);
      const isMajor = xM % 2 === 0;
      const isOrigin = xM === 0;

      ctx.beginPath();
      ctx.strokeStyle = isOrigin ? '#38bdf8' : isMajor ? '#cbd5e1' : '#64748b';
      ctx.lineWidth = isOrigin ? 2.5 : isMajor ? 1.5 : 1;
      ctx.moveTo(cx, centerY - (isOrigin ? 12 : isMajor ? 7 : 4));
      ctx.lineTo(cx, centerY + (isOrigin ? 12 : isMajor ? 7 : 4));
      ctx.stroke();

      if (isMajor) {
        ctx.fillStyle = isOrigin ? '#38bdf8' : '#94a3b8';
        ctx.fillText(`${xM}`, cx, centerY + 24);
      }
    }

    // Resaltado del Origen x = 0
    const originCanvasX = toCanvasX(0);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(originCanvasX, 50);
    ctx.lineTo(originCanvasX, height - 60);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('ORIGEN x = 0', originCanvasX, 42);

    // Puntos notables en la trayectoria:
    // 1. Posición inicial x = -5 m (t = 0 s)
    const initX = toCanvasX(-5);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
    ctx.beginPath();
    ctx.arc(initX, centerY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = '10px sans-serif';
    ctx.fillText('x(0) = -5 m', initX, centerY - 22);

    // 2. Alejamiento máximo a la izquierda x = -9,5 m (t = 3 s)
    const maxLeftX = toCanvasX(-9.5);
    ctx.fillStyle = 'rgba(248, 113, 113, 0.25)';
    ctx.beginPath();
    ctx.arc(maxLeftX, centerY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('v = 0 (t = 3 s)', maxLeftX, centerY - 32);
    ctx.font = '10px sans-serif';
    ctx.fillText('x mín = -9,5 m', maxLeftX, centerY - 18);

    // 3. Pasaje por el origen t = 7,36 s
    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = '10px sans-serif';
    ctx.fillText('Pasa en t = 7,36 s', originCanvasX, centerY - 20);

    // Rastro recorrido por la partícula hasta el instante actual
    const stepCount = 80;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let i = 0; i < stepCount; i++) {
      const timeA = (t * i) / stepCount;
      const timeB = (t * (i + 1)) / stepCount;
      const xA = toCanvasX(getX(timeA));
      const xB = toCanvasX(getX(timeB));

      const alpha = (i / stepCount) * 0.7;
      ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(xA, centerY);
      ctx.lineTo(xB, centerY);
      ctx.stroke();
    }

    // Dibujo de la PARTÍCULA
    const particleCX = toCanvasX(currentX);

    // Sombra en el eje
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.beginPath();
    ctx.ellipse(particleCX, centerY + 18, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Resplandor neón
    const glow = ctx.createRadialGradient(particleCX, centerY, 4, particleCX, centerY, 24);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.8)');
    glow.addColorStop(0.5, 'rgba(56, 189, 248, 0.3)');
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(particleCX, centerY, 24, 0, Math.PI * 2);
    ctx.fill();

    // Esfera metálica cromada 3D
    const sphereGrad = ctx.createRadialGradient(
      particleCX - 5,
      centerY - 5,
      2,
      particleCX,
      centerY,
      14
    );
    sphereGrad.addColorStop(0, '#ffffff');
    sphereGrad.addColorStop(0.3, '#7dd3fc');
    sphereGrad.addColorStop(0.7, '#0284c7');
    sphereGrad.addColorStop(1, '#082f49');
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(particleCX, centerY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // VECTORES DINÁMICOS
    // 1. Vector Aceleración a = +1 m/s² (Constante, verde esmeralda)
    const accelLen = 50; // Longitud en px
    const accelY = centerY + 38;
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.fillStyle = '#34d399';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.moveTo(particleCX, accelY);
    ctx.lineTo(particleCX + accelLen, accelY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(particleCX + accelLen + 6, accelY);
    ctx.lineTo(particleCX + accelLen - 4, accelY - 5);
    ctx.lineTo(particleCX + accelLen - 4, accelY + 5);
    ctx.closePath();
    ctx.fill();

    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('a = +1,0 m/s²', particleCX + accelLen + 10, accelY + 4);

    // 2. Vector Velocidad v(t) (Variable en módulo y sentido, azul cyan)
    if (Math.abs(currentV) > 0.1) {
      const vLen = currentV * 18; // 18 px por m/s
      const velY = centerY - 38;
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillStyle = '#38bdf8';
      ctx.lineWidth = 3;

      ctx.beginPath();
      ctx.moveTo(particleCX, velY);
      ctx.lineTo(particleCX + vLen, velY);
      ctx.stroke();

      const dir = currentV > 0 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(particleCX + vLen + 7 * dir, velY);
      ctx.lineTo(particleCX + vLen - 5 * dir, velY - 5);
      ctx.lineTo(particleCX + vLen - 5 * dir, velY + 5);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = dir > 0 ? 'left' : 'right';
      ctx.fillText(
        `v = ${currentV.toFixed(2)} m/s`,
        particleCX + vLen + 10 * dir,
        velY + 4
      );
    } else {
      // Reposo instantáneo en v = 0
      ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('v = 0 (Reposo instantáneo)', particleCX, centerY - 45);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setT(0);
  };

  const jumpTo = (timeVal: number) => {
    setIsPlaying(false);
    setT(timeVal);
  };
  return (
    <div className="flex flex-col w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl">
      {/* Cabecera con selector de vistas */}
      <div className="flex flex-wrap items-center justify-between px-5 py-3.5 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-700/70 gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-3 w-3 rounded-full bg-cyan-400 animate-pulse" />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
            Simulación 1:1 - Movimiento Lineal con Inversión de Marcha (Problema 5)
          </h3>
        </div>

        <div className="flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/90 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            🔬 Escenario 1:1
          </button>
          <button
            onClick={() => setActiveTab('graphV')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'graphV'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            Gráfica v(t)
          </button>
          <button
            onClick={() => setActiveTab('graphX')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'graphX'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            Gráfica x(t)
          </button>
        </div>
      </div>

      {/* Área Principal */}
      <div className="relative w-full bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
        {activeTab === 'scenario' && (
          <div className="relative w-full max-w-4xl h-[440px] sm:h-[500px] flex items-center justify-center transition-colors duration-300">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner"
            />
          </div>
        )}

        {activeTab === 'graphV' && (
          <div className="w-full max-w-3xl py-2">
            <KinematicGraphPlot
              config={{
                title: 'Gráfica Velocidad vs Tiempo v(t) = -3 + t',
                xLabel: 't (s)',
                yLabel: 'v (m/s)',
                tMin: 0,
                tMax: 10,
                yMin: -4,
                yMax: 8,
                curves: [
                  {
                    id: 'v_curve',
                    name: 'v(t) = -3 + 1·t',
                    color: '#38bdf8',
                    fn: (time) => -3 + 1 * time,
                    katexFormula: 'v(t) = -3\\text{ m/s} + 1\\text{ m/s}^2 \\cdot t'
                  }
                ],
                keyPoints: [
                  { t: 0, val: -3, label: 'v₀ = -3 m/s (Inicio)', color: '#fbbf24', katexCoords: '(0\\text{ s}, -3\\text{ m/s})' },
                  { t: 3, val: 0, label: 'v = 0 (Inversión)', color: '#f87171', katexCoords: '(3\\text{ s}, 0\\text{ m/s})' },
                  { t: 4, val: 1, label: 'v(4s) = 1 m/s (Inciso c)', color: '#34d399', katexCoords: '(4\\text{ s}, 1\\text{ m/s})' },
                  { t: 7.36, val: 4.36, label: 'Pasa por x=0', color: '#c084fc', katexCoords: '(7{,}36\\text{ s}, 4{,}36\\text{ m/s})' }
                ]
              }}
            />
          </div>
        )}

        {activeTab === 'graphX' && (
          <div className="w-full max-w-3xl py-2">
            <KinematicGraphPlot
              config={{
                title: 'Gráfica Posición vs Tiempo x(t) = -5 - 3t + 0,5t²',
                xLabel: 't (s)',
                yLabel: 'x (m)',
                tMin: 0,
                tMax: 10,
                yMin: -11,
                yMax: 16,
                curves: [
                  {
                    id: 'x_curve',
                    name: 'x(t) = -5 - 3t + 0,5t²',
                    color: '#34d399',
                    fn: (time) => -5 - 3 * time + 0.5 * time * time,
                    katexFormula: 'x(t) = -5 - 3t + 0{,}5 t^2'
                  }
                ],
                keyPoints: [
                  { t: 0, val: -5, label: 'x₀ = -5 m (Inicio)', color: '#fbbf24', katexCoords: '(0\\text{ s}, -5\\text{ m})' },
                  { t: 3, val: -9.5, label: 'Vértice x = -9,5 m (Mínimo)', color: '#f87171', katexCoords: '(3\\text{ s}, -9{,}5\\text{ m})' },
                  { t: 4, val: -9, label: 'x(4s) = -9 m', color: '#38bdf8', katexCoords: '(4\\text{ s}, -9\\text{ m})' },
                  { t: 7.36, val: 0, label: 'Pasa por el Origen (x=0)', color: '#c084fc', katexCoords: '(7{,}36\\text{ s}, 0\\text{ m})' }
                ]
              }}
            />
          </div>
        )}
      </div>

      {/* Telemetría en Tiempo Real */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 px-5 py-3.5 bg-slate-50/90 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">⏱️ Tiempo (t)</span>
          <span className="text-slate-900 dark:text-slate-100 font-mono text-base font-semibold">
            {t.toFixed(2)} s
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">📍 Posición x(t)</span>
          <span className="text-sky-700 dark:text-cyan-400 font-mono text-base font-semibold">
            {currentX.toFixed(2)} m
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🚀 Velocidad v(t)</span>
          <span
            className={`font-mono text-base font-semibold ${
              Math.abs(currentV) < 0.05
                ? 'text-rose-700 dark:text-rose-400'
                : currentV < 0
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {currentV.toFixed(2)} m/s
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">⚡ Aceleración a</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-mono text-base font-semibold">
            +{a.toFixed(2)} m/s²
          </span>
        </div>

        <div className="col-span-2 md:col-span-1 flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🚦 Estado Cinemático</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium truncate">
            {t < 2.9
              ? 'Frenando hacia la izquierda'
              : t <= 3.1
              ? '🛑 Inversión (v = 0)'
              : t < 7.36
              ? 'Acelerando hacia x = 0'
              : 'Avanzando a la derecha (x > 0)'}
          </span>
        </div>
      </div>

      {/* Controles de Reproducción y Saltos Rápidos */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-5 py-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold transition-all shadow-md active:scale-95"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" /> Pausar
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Reproducir
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-all active:scale-95 border border-slate-300 dark:border-slate-700"
          >
            <RotateCcw className="w-4 h-4" /> Reiniciar
          </button>
        </div>

        {/* Slider de tiempo */}
        <div className="flex items-center gap-3 w-full md:w-72">
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium">0s</span>
          <input
            type="range"
            min={0}
            max={10}
            step={0.02}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium">10s</span>
        </div>

        {/* Saltos a eventos clave */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => jumpTo(3)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-rose-700 dark:text-rose-300 border border-rose-500/30 rounded-lg text-xs font-medium transition-all"
          >
            🎯 v = 0 (t = 3 s)
          </button>
          <button
            onClick={() => jumpTo(7.36)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 rounded-lg text-xs font-medium transition-all"
          >
            🎯 x = 0 (t = 7,36 s)
          </button>
        </div>
      </div>
    </div>
  );
};
