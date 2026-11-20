import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ClockHandsEncounterSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Clock, Sparkles } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface ClockHandsEncounterCanvasProps {
  config?: ClockHandsEncounterSimulationConfig;
}

export const ClockHandsEncounterCanvas: React.FC<ClockHandsEncounterCanvasProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // t en minutos desde las 12:00:00 (t=0)
  // Tiempo de encuentro exacto: t_e = (12/11) * 60 min ≈ 65.4545 min (1h 05m 27.27s)
  const tEncounterMin = (12 / 11) * 60; // 65.454545 min
  const maxTimeMin = 75; // 1h 15m

  const [tMin, setTMin] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(5); // minutos de simulación por segundo real
  const [activeTab, setActiveTab] = useState<'clock' | 'angle-graph'>('clock');

  // Cálculos angulares desde las 12 (0° en la vertical superior, sentido horario)
  // Minutero: 360° en 60 min -> 6°/min
  const thetaMinDeg = (tMin * 6) % 360;
  // Horario: 360° en 720 min (12 h) -> 0.5°/min
  const thetaHourDeg = (tMin * 0.5) % 360;

  // Desfase angular absoluto acumulado
  const diffAngleDeg = Math.abs((tMin * 6) - (tMin * 0.5));
  const isEncounterNear = Math.abs(tMin - tEncounterMin) < 0.15;

  // Formatear hora: parte de las 12:00:00
  const totalSeconds = tMin * 60;
  const hours = 12 + Math.floor(tMin / 60);
  const displayHours = hours > 12 ? hours - 12 : hours;
  const display24Hours = hours;
  const minutes = Math.floor(tMin % 60);
  const seconds = Math.floor(totalSeconds % 60);
  const timeFormatted = `${display24Hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // Loop de animación
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dtSec = (now - lastStamp) / 1000;
      lastStamp = now;

      setTMin((prev) => {
        const next = prev + dtSec * speedMultiplier;
        if (next >= maxTimeMin) {
          setIsPlaying(false);
          return maxTimeMin;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, speedMultiplier]);

  // Dibujado del Reloj en Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'clock') return;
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

    const cx = width / 2;
    const cy = height / 2;
    const clockRadius = Math.min(width, height) * 0.40;

    // Resplandor si está en el instante del encuentro
    if (isEncounterNear) {
      const goldGlow = ctx.createRadialGradient(cx, cy, clockRadius * 0.7, cx, cy, clockRadius * 1.25);
      goldGlow.addColorStop(0, 'rgba(245, 158, 11, 0.25)');
      goldGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = goldGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, clockRadius * 1.25, 0, 2 * Math.PI);
      ctx.fill();
    }

    // 1. Bisel exterior del reloj
    const bezelGrad = ctx.createRadialGradient(cx, cy, clockRadius * 0.85, cx, cy, clockRadius);
    bezelGrad.addColorStop(0, isDark ? '#1e293b' : '#e2e8f0');
    bezelGrad.addColorStop(0.9, isDark ? '#0f172a' : '#f8fafc');
    bezelGrad.addColorStop(1, isDark ? '#334155' : '#94a3b8');
    ctx.fillStyle = bezelGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, clockRadius, 0, 2 * Math.PI);
    ctx.fill();

    ctx.strokeStyle = isEncounterNear ? '#fbbf24' : '#475569';
    ctx.lineWidth = isEncounterNear ? 3 : 2;
    ctx.stroke();

    // 2. Esfera interior
    const faceGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, clockRadius * 0.94);
    faceGrad.addColorStop(0, isDark ? '#0f172a' : '#ffffff');
    faceGrad.addColorStop(1, isDark ? '#020617' : '#f1f5f9');
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, clockRadius * 0.94, 0, 2 * Math.PI);
    ctx.fill();

    // 3. Marcas de minutos y horas
    for (let i = 0; i < 60; i++) {
      const angle = (i * 6 * Math.PI) / 180 - Math.PI / 2;
      const isHourTick = i % 5 === 0;
      const tickLen = isHourTick ? 12 : 5;
      const rInner = clockRadius * 0.90 - tickLen;
      const rOuter = clockRadius * 0.90;

      const x1 = cx + rInner * Math.cos(angle);
      const y1 = cy + rInner * Math.sin(angle);
      const x2 = cx + rOuter * Math.cos(angle);
      const y2 = cy + rOuter * Math.sin(angle);

      ctx.strokeStyle = isHourTick ? (isDark ? '#f8fafc' : '#0f172a') : '#64748b';
      ctx.lineWidth = isHourTick ? 2.5 : 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // 4. Números del reloj (1 al 12)
    ctx.fillStyle = isDark ? '#cbd5e1' : '#1e293b';
    ctx.font = `bold ${Math.round(clockRadius * 0.12)}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let h = 1; h <= 12; h++) {
      const numAngle = (h * 30 * Math.PI) / 180 - Math.PI / 2;
      const rNum = clockRadius * 0.72;
      const nx = cx + rNum * Math.cos(numAngle);
      const ny = cy + rNum * Math.sin(numAngle);
      ctx.fillText(h.toString(), nx, ny);
    }

    // 5. Arco angular entre agujas si no están superpuestas
    const hourRad = (thetaHourDeg * Math.PI) / 180 - Math.PI / 2;
    const minRad = (thetaMinDeg * Math.PI) / 180 - Math.PI / 2;

    if (!isEncounterNear) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, clockRadius * 0.45, Math.min(hourRad, minRad), Math.max(hourRad, minRad));
      ctx.stroke();
    }

    // 6. Aguja Horaria (corta, gruesa, color ámbar/dorado)
    const hourHandLen = clockRadius * 0.52;
    const hx = cx + hourHandLen * Math.cos(hourRad);
    const hy = cy + hourHandLen * Math.sin(hourRad);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    // 7. Aguja Minutera (larga, estilizada, celeste cielo)
    const minHandLen = clockRadius * 0.80;
    const mx = cx + minHandLen * Math.cos(minRad);
    const my = cy + minHandLen * Math.sin(minRad);
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(mx, my);
    ctx.stroke();

    // 8. Eje central del reloj
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, 2 * Math.PI);
    ctx.fill();

    // 9. Marca visual especial de superposición a 32.73° (justo después del 1)
    if (isEncounterNear) {
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('¡SUPERPOSICIÓN CANÓNICA!', cx, cy + clockRadius * 0.40);
      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = '11px monospace';
      ctx.fillText('θ = 32,73° respecto a las 12', cx, cy + clockRadius * 0.52);
    }
  }, [tMin, thetaMinDeg, thetaHourDeg, isEncounterNear, activeTab, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setTMin(0);
  };

  const handleJumpToEncounter = () => {
    setIsPlaying(false);
    setTMin(tEncounterMin);
  };
  return (
    <div className="w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 text-slate-900 dark:text-slate-100 shadow-xl space-y-5">
      {/* Cabecera y Selector de Vistas */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
              <Clock className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Encuentro Angular de Agujas de Reloj
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Minutero (ωm = 360°/h) vs Horario (ωh = 30°/h) • Superposición analítica en t = 12/11 h
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('clock')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'clock'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Esfera Analógica 1:1
          </button>
          <button
            onClick={() => setActiveTab('angle-graph')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'angle-graph'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            θm(t) y θh(t) vs t
          </button>
        </div>
      </div>

      {/* Contenido Visual */}
      {activeTab === 'clock' ? (
        <div className="space-y-3">
          {/* Reloj Digital, Telemetría y Encuentro arriba del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-amber-500/15 dark:bg-slate-900 border border-amber-500/40 font-mono text-sm font-bold text-amber-800 dark:text-amber-400">
                ⏰ {timeFormatted}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/60 font-mono text-xs text-sky-700 dark:text-sky-400">
                Minutero: {thetaMinDeg.toFixed(1)}°
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/60 font-mono text-xs text-amber-700 dark:text-amber-400">
                Horario: {thetaHourDeg.toFixed(1)}°
              </span>
            </div>

            <div>
              {isEncounterNear ? (
                <span className="px-3 py-1 rounded-xl bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 text-xs font-bold font-mono">
                  ✓ SUPERPUESTAS EN 13h 05m 27s
                </span>
              ) : (
                <span className="px-3 py-1 rounded-xl bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700 text-xs font-mono">
                  Δθ = {Math.abs(thetaMinDeg - thetaHourDeg).toFixed(1)}°
                </span>
              )}
            </div>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      ) : (
        <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Cruce Angular: θm(t) = 360°·t vs θh(t) = 30°·t + 360° (t en horas)',
              xLabel: 'Tiempo t (horas)',
              yLabel: 'Ángulo Acumulado θ (grados)',
              tMin: 0,
              tMax: 1.3,
              yMin: 0,
              yMax: 450,
              curves: [
                {
                  id: 'min-hand',
                  name: 'Minutero θm(t) = 360° · t',
                  color: '#38bdf8',
                  fn: (timeH) => 360 * timeH,
                  katexFormula: '\\theta_m(t) = 360^\\circ \\cdot t',
                },
                {
                  id: 'hour-hand',
                  name: 'Horario + 1 vuelta: θh(t) = 360° + 30° · t',
                  color: '#f59e0b',
                  fn: (timeH) => 360 + 30 * timeH,
                  katexFormula: '\\theta_h(t) = 360^\\circ + 30^\\circ \\cdot t',
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: '12:00 hs (0h, 0°)', color: '#38bdf8' },
                {
                  t: 12 / 11,
                  val: 360 * (12 / 11),
                  label: '🚩 Cruce: t = 12/11 h (13h 05m 27s)',
                  color: '#10b981',
                },
              ],
            }}
          />
        </div>
      )}

      {/* Controles y Scrubber */}
      <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Avanzar Tiempo'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1 text-xs"
              title="Reiniciar a las 12:00 hs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>12:00 hs</span>
            </button>

            <button
              onClick={handleJumpToEncounter}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-amber-700 dark:text-amber-400 border border-amber-500/30 font-medium text-xs transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Saltar al Encuentro (13h 05m 27s)</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-600 dark:text-slate-400">Velocidad:</span>
            {[2, 5, 15].map((spd) => (
              <button
                key={spd}
                onClick={() => setSpeedMultiplier(spd)}
                className={`px-2 py-1 rounded-lg font-mono transition-all ${
                  speedMultiplier === spd
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {spd} min/s
              </button>
            ))}
          </div>
        </div>

        {/* Scrubber temporal en minutos */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>12:00:00 (t = 0 min)</span>
            <span className="text-amber-700 dark:text-amber-400 font-bold">
              t = {tMin.toFixed(2)} min ({display24Hours}h {minutes}m {seconds}s)
            </span>
            <span>13:15:00 (t = 75 min)</span>
          </div>
          <input
            type="range"
            min={0}
            max={maxTimeMin}
            step={0.05}
            value={tMin}
            onChange={(e) => {
              setIsPlaying(false);
              setTMin(parseFloat(e.target.value));
            }}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Telemetría Canónica */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Minutero (ωm)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            360°/h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 6°/min = 2π rad/h
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Horario (ωh)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            30°/h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 0,5°/min = π/6 rad/h
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Tiempo de Encuentro (te)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            12/11 h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 1,0909 h = 65,45 min
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Hora Oficial de Cátedra
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-300">
            13h 05m 27s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Ángulo θ = 32,73°
          </span>
        </div>
      </div>
    </div>
  );
};
