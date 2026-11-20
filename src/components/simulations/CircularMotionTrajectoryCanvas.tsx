import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CircularMotionTrajectorySimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Compass, Sparkles, Activity } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface CircularMotionTrajectoryCanvasProps {
  config?: CircularMotionTrajectorySimulationConfig;
}

export const CircularMotionTrajectoryCanvas: React.FC<CircularMotionTrajectoryCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const R = config?.radius ?? 3; // 3 m
  const sweepAngleDeg = config?.sweepAngleDeg ?? 30; // 30°
  const sweepTime = config?.sweepTime ?? 0.5; // 0.5 s

  // Deducción canónica oficial
  // Delta theta = 30° = pi/6 rad
  // omega = (pi/6) / 0.5 = pi/3 rad/s
  const omega = Math.PI / 3; // rad/s (~1.0472 rad/s)
  const T = (2 * Math.PI) / omega; // 6 s
  const f = 1 / T; // 1/6 Hz
  const vTangential = omega * R; // pi m/s (~3.1416 m/s)
  const aCentripetal = omega * omega * R; // pi^2 / 3 m/s^2 (~3.2899 m/s^2)

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'scenario' | 'angle-time' | 'tangential-speed'>('scenario');

  // Estado instantáneo
  const curAngleRad = omega * t;
  const curAngleDeg = ((curAngleRad * 180) / Math.PI) % 360;
  const sArc = R * (curAngleRad % (2 * Math.PI)); // arco en la vuelta actual
  const totalArc = R * curAngleRad; // arco total

  // Animación continua
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * playbackSpeed;
        // Permitir ciclo continuo o parar al cabo de 2 períodos (12 s)
        if (next >= 2 * T) {
          return 0; // loop
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, T]);

  // Dibujado en Canvas 1:1
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'scenario') return;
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

    ctx.clearRect(0, 0, width, height);

    // Fondo técnico espacial
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#09111e' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Centro del círculo en pantalla
    const cx = width / 2;
    const cy = height / 2;
    // Escala: radio R=3 m debe ocupar aprox 120-140 px
    const scale = Math.min(width, height) * 0.32 / R; // px por metro
    const rPx = R * scale;

    // Cuadrícula métrica milimetrada
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    const gridStep = scale * 1; // cada 1 m
    for (let x = cx % gridStep; x < width; x += gridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = cy % gridStep; y < height; y += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Ejes cartesianos principales X e Y
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(30, cy);
    ctx.lineTo(width - 30, cy);
    ctx.moveTo(cx, 30);
    ctx.lineTo(cx, height - 30);
    ctx.stroke();

    // Flechas de ejes
    ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.7)' : '#475569';
    ctx.font = '11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('X (m)', width - 8, cy - 8);
    ctx.textAlign = 'left';
    ctx.fillText('Y (m)', cx + 8, 18);

    // Sector barrido en el enunciado: Delta theta = 30° = pi/6 desde t=0 a t=0.5 s
    const sweepRad = (sweepAngleDeg * Math.PI) / 180;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rPx, 0, -sweepRad, true); // sentido antihorario (en canvas y es invertido)
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Rótulo del sector de enunciado
    const midSweepAngle = -sweepRad / 2;
    const labelRx = cx + (rPx * 0.6) * Math.cos(midSweepAngle);
    const labelRy = cy + (rPx * 0.6) * Math.sin(midSweepAngle);
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Δθ = 30° (0,5 s)', labelRx + 15, labelRy);

    // Circunferencia de la trayectoria (R = 3 m)
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(15, 23, 42, 0.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, rPx, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.setLineDash([]);

    // Marca del radio R = 3 m
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + rPx, cy);
    ctx.stroke();
    ctx.fillStyle = isDark ? 'rgba(203, 213, 225, 0.8)' : '#334155';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('R = 3 m', cx + rPx / 2, cy + 14);

    // Posición actual de la partícula (sentido antihorario trigonométrico)
    // En trigonometría: X = R cos(theta), Y = R sin(theta)
    // En canvas: canvasX = cx + R px * cos(theta), canvasY = cy - R px * sin(theta)
    const px = cx + rPx * Math.cos(curAngleRad);
    const py = cy - rPx * Math.sin(curAngleRad);

    // Vector posición r(t)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Centro O(0,0)
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = isDark ? 'rgba(203, 213, 225, 0.8)' : '#334155';
    ctx.font = '11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('O', cx - 8, cy - 8);

    if (showVectors) {
      // 1. Vector velocidad tangencial v: perpendicular a r en dirección de avance (+theta)
      // v = (-vMag * sin(theta), vMag * cos(theta)) en coord físicas
      // En canvas: vx_scr = -vLen * sin(curAngleRad), vy_scr = -vLen * cos(curAngleRad)
      const vArrowLen = 50; // px
      const vxScreen = -vArrowLen * Math.sin(curAngleRad);
      const vyScreen = -vArrowLen * Math.cos(curAngleRad);
      const vEndX = px + vxScreen;
      const vEndY = py + vyScreen;

      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(vEndX, vEndY);
      ctx.stroke();

      // Punta de flecha v
      const vHeadAngle = Math.atan2(vyScreen, vxScreen);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(vEndX, vEndY);
      ctx.lineTo(
        vEndX - 10 * Math.cos(vHeadAngle - Math.PI / 6),
        vEndY - 10 * Math.sin(vHeadAngle - Math.PI / 6)
      );
      ctx.lineTo(
        vEndX - 10 * Math.cos(vHeadAngle + Math.PI / 6),
        vEndY - 10 * Math.sin(vHeadAngle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();

      // Etiqueta v
      ctx.fillStyle = isDark ? '#10b981' : '#047857';
      ctx.font = 'bold 11px monospace';
      const vTxt = 'v = π m/s';
      const vTw = ctx.measureText(vTxt).width;
      const vFitsRight = vEndX + 6 + vTw <= width - 8;
      ctx.textAlign = vFitsRight ? 'left' : 'right';
      ctx.fillText(
        vTxt,
        vFitsRight ? Math.max(8, vEndX + 6) : Math.min(width - 8, vEndX - 6),
        Math.max(16, Math.min(height - 10, vEndY))
      );

      // 2. Vector aceleración centrípeta an: apunta directamente hacia el centro O
      const aArrowLen = 42; // px
      const axScreen = -aArrowLen * Math.cos(curAngleRad);
      const ayScreen = aArrowLen * Math.sin(curAngleRad);
      const aEndX = px + axScreen;
      const aEndY = py + ayScreen;

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(aEndX, aEndY);
      ctx.stroke();

      // Punta de flecha an
      const aHeadAngle = Math.atan2(ayScreen, axScreen);
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(aEndX, aEndY);
      ctx.lineTo(
        aEndX - 9 * Math.cos(aHeadAngle - Math.PI / 6),
        aEndY - 9 * Math.sin(aHeadAngle - Math.PI / 6)
      );
      ctx.lineTo(
        aEndX - 9 * Math.cos(aHeadAngle + Math.PI / 6),
        aEndY - 9 * Math.sin(aHeadAngle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();

      // Etiqueta aₙ (despejada verticalmente de 'R = 3 m' cuando apunta sobre el eje X)
      ctx.fillStyle = isDark ? '#f59e0b' : '#b45309';
      ctx.font = 'bold 11px monospace';
      const anTxt = 'aₙ = π²/3 m/s²';
      const anTw = ctx.measureText(anTxt).width;
      const anTargetX = aEndX + (curAngleRad > Math.PI ? 6 : -6);
      const nearHorizontalRadius = Math.abs(aEndY - cy) < 18 && curAngleRad < Math.PI / 2;
      const anLabelY = nearHorizontalRadius ? cy + 28 : Math.max(16, Math.min(height - 10, aEndY + 12));
      ctx.textAlign = 'center';
      ctx.fillText(
        anTxt,
        Math.max(anTw / 2 + 8, Math.min(width - anTw / 2 - 8, anTargetX)),
        anLabelY
      );
    }

    // Partícula en movimiento (cuerpo puntual con halo brillante)
    const glowGrad = ctx.createRadialGradient(px, py, 2, px, py, 12);
    glowGrad.addColorStop(0, '#38bdf8');
    glowGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(px, py, 12, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, 2 * Math.PI);
    ctx.fill();

    // Rótulo de la partícula (siempre dentro de bordes y despejado del sector Δθ)
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 11px monospace';
    const pmTxt = 'Punto Material';
    const pmTw = ctx.measureText(pmTxt).width;
    const pmRight = px + 10 + pmTw <= width - 8;
    const pmY = !pmRight && curAngleDeg < 45 ? Math.min(height - 10, py + 24) : Math.max(18, py - 10);
    ctx.textAlign = pmRight ? 'left' : 'right';
    ctx.fillText(pmTxt, pmRight ? px + 10 : px - 10, pmY);
  }, [t, curAngleRad, showVectors, activeTab, R, sweepAngleDeg, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setT(0);
  };

  const handleJumpToSweep = () => {
    setIsPlaying(false);
    setT(sweepTime);
  };
  return (
    <div className="w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 text-slate-900 dark:text-slate-100 shadow-xl space-y-5">
      {/* Cabecera y Selector de Vistas */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
              <Compass className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Movimiento Circular Uniforme (MCU)
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Radio constante R = 3 m • Rapidez uniforme • Barrido angular de 30° en 0,5 s
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Escenario 1:1
          </button>
          <button
            onClick={() => setActiveTab('angle-time')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'angle-time'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            θ(t) vs t
          </button>
          <button
            onClick={() => setActiveTab('tangential-speed')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'tangential-speed'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            v(t) & an(t)
          </button>
        </div>
      </div>

      {/* Contenido Visual */}
      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Telemetría y toggle Vectores arriba del lienzo */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/60 font-mono text-xs text-sky-700 dark:text-sky-400">
                t: {t.toFixed(2)} s
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/60 font-mono text-xs text-amber-700 dark:text-amber-400">
                θ: {curAngleDeg.toFixed(1)}° ({(curAngleRad % (2 * Math.PI)).toFixed(2)} rad)
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/60 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                v: {vTangential.toFixed(2)} m/s (π)
              </span>
            </div>

            <button
              onClick={() => setShowVectors(!showVectors)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                showVectors
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
              }`}
            >
              {showVectors ? '✓ Vectores Visibles' : 'Ocultar Vectores'}
            </button>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      ) : activeTab === 'angle-time' ? (
        <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Posición Angular θ(t) = ω · t (Radianes vs Segundos)',
              xLabel: 'Tiempo t (s)',
              yLabel: 'Ángulo θ (rad)',
              tMin: 0,
              tMax: 6,
              yMin: 0,
              yMax: 7,
              curves: [
                {
                  id: 'theta-curve',
                  name: 'θ(t) = (π/3) · t',
                  color: '#38bdf8',
                  fn: (time) => omega * time,
                  katexFormula: '\\theta(t) = \\frac{\\pi}{3} t',
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: 'Inicio (0s, 0 rad)', color: '#38bdf8' },
                { t: 0.5, val: Math.PI / 6, label: 'Dato (0.5s, 30° / π/6 rad)', color: '#10b981' },
                { t: 6, val: 2 * Math.PI, label: '1 Período T (6s, 2π rad)', color: '#f59e0b' },
              ],
            }}
          />
        </div>
      ) : (
        <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Módulos Cinemáticos Constantes: v = π m/s y an = π²/3 m/s²',
              xLabel: 'Tiempo t (s)',
              yLabel: 'Magnitud (m/s o m/s²)',
              tMin: 0,
              tMax: 6,
              yMin: 0,
              yMax: 5,
              curves: [
                {
                  id: 'v-const',
                  name: 'Rapidez tangencial |v| = π m/s (3,14 m/s)',
                  color: '#10b981',
                  fn: () => vTangential,
                  katexFormula: '|v| = \\pi\\text{ m/s}',
                },
                {
                  id: 'an-const',
                  name: 'Aceleración centrípeta |an| = π²/3 m/s² (3,29 m/s²)',
                  color: '#f59e0b',
                  fn: () => aCentripetal,
                  katexFormula: '|a_n| = \\frac{\\pi^2}{3}\\text{ m/s}^2',
                },
              ],
              keyPoints: [
                { t: 0.5, val: vTangential, label: 'v = 3.14 m/s', color: '#10b981' },
                { t: 0.5, val: aCentripetal, label: 'an = 3.29 m/s²', color: '#f59e0b' },
              ],
            }}
          />
        </div>
      )}

      {/* Controles de Reproducción y Scrubber */}
      <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1 text-xs"
              title="Reiniciar a t = 0 s"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>

            <button
              onClick={handleJumpToSweep}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sky-700 dark:text-sky-400 border border-sky-500/30 font-medium text-xs transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ver Instante del Enunciado (t = 0,5 s)</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-600 dark:text-slate-400">Velocidad:</span>
            {[0.5, 1, 2].map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-2 py-1 rounded-lg font-mono transition-all ${
                  playbackSpeed === spd
                    ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/40'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Barra Deslizadora Temporal (Scrubber) */}
        <div className="space-y-1">
          <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>t = 0,00 s (Origen)</span>
            <span className="text-sky-700 dark:text-sky-400 font-bold">t = {t.toFixed(2)} s</span>
            <span>T = 6,00 s (1 Vuelta Completa)</span>
          </div>
          <input
            type="range"
            min={0}
            max={6}
            step={0.01}
            value={t > 6 ? t % 6 : t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Panel de Telemetría Detallada de Cátedra */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Angular (ω)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            π/3 rad/s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            ≈ 1,047 rad/s (cte)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Período (T)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            6,00 s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Frecuencia f = 1/6 Hz
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Rapidez Tangencial (|v|)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            π m/s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            ≈ 3,14 m/s (tangente)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Aceleración Centrípeta (|an|)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-rose-700 dark:text-rose-400">
            π²/3 m/s²
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            ≈ 3,29 m/s² (hacia O)
          </span>
        </div>
      </div>
    </div>
  );
};
