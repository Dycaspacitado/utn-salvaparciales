import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RainTrainRelativeAngleSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, CloudRain, Sparkles, Train } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface RainTrainRelativeAngleCanvasProps {
  config?: RainTrainRelativeAngleSimulationConfig;
}

export const RainTrainRelativeAngleCanvas: React.FC<RainTrainRelativeAngleCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const baseTrainSpeed = config?.trainSpeedKmh ?? 50; // 50 km/h
  const baseRainAngle = config?.rainAngleDeg ?? 40; // 40°

  // Velocidad vertical de la lluvia canónica:
  // tan(40°) = 50 / v_rain => v_rain = 50 / tan(40°) ≈ 59.587 km/h ≈ 59.6 km/h
  const vRainVertical = baseTrainSpeed / Math.tan((baseRainAngle * Math.PI) / 180); // 59.587 km/h

  const [trainSpeed, setTrainSpeed] = useState<number>(50); // slider interactivo de 0 a 100 km/h
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'window' | 'angle-speed-graph'>('window');

  // Cálculos reactivos según trainSpeed
  const angleRad = Math.atan2(trainSpeed, vRainVertical);
  const angleDeg = (angleRad * 180) / Math.PI;
  const vImpactRel = Math.sqrt(trainSpeed * trainSpeed + vRainVertical * vRainVertical);

  // Gotas de lluvia persistentes
  const dropsRef = useRef<{ x: number; y: number; len: number; speed: number }[]>([]);

  useEffect(() => {
    // Inicializar 120 gotas
    dropsRef.current = Array.from({ length: 120 }, () => ({
      x: Math.random() * 800,
      y: Math.random() * 500,
      len: 12 + Math.random() * 16,
      speed: 3 + Math.random() * 2,
    }));
  }, []);

  // Dibujo y animación continua de lluvia (sin bucle rAF cuando está congelada)
  useEffect(() => {
    if (activeTab !== 'window') return;
    let animId = 0;

    const renderFrame = () => {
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
      const isCompact = width < 440;

      ctx.clearRect(0, 0, width, height);

      // Fondo exterior: cielo nocturno / día nublado
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, isDark ? '#0c1524' : '#cbd5e1');
      bgGrad.addColorStop(0.7, isDark ? '#1e293b' : '#e2e8f0');
      bgGrad.addColorStop(1, isDark ? '#0f172a' : '#f1f5f9');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Vidrio de la ventanilla con marco
      const margin = isCompact ? 14 : 24;
      const winW = width - margin * 2;
      const winH = height - margin * 2;

      // Marco del vagón (metal oscuro)
      ctx.strokeStyle = isDark ? '#334155' : '#475569';
      ctx.lineWidth = margin;
      ctx.strokeRect(margin / 2, margin / 2, width - margin, height - margin);

      // Reflejo sutil del vidrio
      const glassGrad = ctx.createLinearGradient(margin, margin, width - margin, height - margin);
      glassGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
      glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
      glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.06)');
      ctx.fillStyle = glassGrad;
      ctx.fillRect(margin, margin, winW, winH);

      // Horizonte y suelo exterior acotados dentro del vidrio de la ventanilla
      const horizonY = height * 0.68;
      ctx.fillStyle = isDark ? '#0f172a' : '#94a3b8';
      ctx.fillRect(margin + 1, horizonY, winW - 2, height - margin - horizonY - 1);

      // Trazas de lluvia sobre el vidrio
      const sinA = Math.sin(angleRad);
      const cosA = Math.cos(angleRad);

      ctx.strokeStyle = isDark ? 'rgba(186, 230, 253, 0.78)' : 'rgba(2, 132, 199, 0.75)';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';

      if (isPlaying) {
        dropsRef.current.forEach((drop) => {
          drop.x -= drop.speed * 4 * sinA;
          drop.y += drop.speed * 4 * cosA;

          if (drop.y > height - margin) {
            drop.y = margin;
            drop.x = margin + Math.random() * winW;
          }
          if (drop.x < margin) {
            drop.x = width - margin;
          }
          if (drop.x > width - margin) {
            drop.x = margin;
          }
        });
      }

      dropsRef.current.forEach((drop) => {
        const clampedX = Math.max(margin + 4, Math.min(width - margin - 4, drop.x));
        const clampedY = Math.max(margin + 4, Math.min(height - margin - 4, drop.y));
        const tailX = clampedX + drop.len * sinA;
        const tailY = clampedY - drop.len * cosA;

        ctx.beginPath();
        ctx.moveTo(clampedX, clampedY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      });

      // Línea indicadora del ángulo completamente acotada dentro del vidrio
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11.5px monospace';
      ctx.textAlign = 'left';
      const statusText = isCompact
        ? trainSpeed === 0
          ? '🚄 Detenido: trazas a 0°'
          : `🚄 En marcha: trazas a ${angleDeg.toFixed(1)}°`
        : trainSpeed === 0
        ? '🚄 Tren detenido: Trazas 100% verticales (0°)'
        : `🚄 Tren en movimiento: Trazas a ${angleDeg.toFixed(1)}° con vertical`;
      ctx.fillText(statusText, margin + 10, margin + 20);

      // HUD VECTORIAL COMPLETAMENTE DENTRO DEL VIDRIO (sin cruzar texto ni marcos)
      const hudW = Math.min(188, winW - 20);
      const hudH = 132;
      const hudLeft = Math.max(margin + 10, width - margin - hudW - 10);
      const hudTop = Math.max(margin + 34, Math.round(height * 0.22));
      const hudX = hudLeft + hudW - 18;
      const hudY = hudTop + 68;
      const arrowScale = Math.min(0.85, (hudW - 34) / 100);

      // Fondo HUD
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#334155' : '#64748b';
      ctx.lineWidth = 1;
      ctx.fillRect(hudLeft, hudTop, hudW, hudH);
      ctx.strokeRect(hudLeft, hudTop, hudW, hudH);

      // Rótulos en la mitad superior del HUD (despejados de los vectores abajo)
      ctx.textAlign = 'left';
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 10.5px monospace';
      ctx.fillText(`θ = ${angleDeg.toFixed(1)}°`, hudLeft + 10, hudTop + 17);
      ctx.font = '9.5px monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillText('v (lluvia): 59,6 km/h', hudLeft + 10, hudTop + 31);
      ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
      ctx.fillText(`v (tren): ${trainSpeed.toFixed(0)} km/h`, hudLeft + 10, hudTop + 44);
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillText(`v (rel): ${vImpactRel.toFixed(1)} km/h`, hudLeft + 10, hudTop + 57);

      // Eje vertical de referencia
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(15, 23, 42, 0.25)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(hudX, hudY);
      ctx.lineTo(hudX, hudY + vRainVertical * arrowScale);
      ctx.stroke();
      ctx.setLineDash([]);

      // Vector v lluvia (vertical hacia abajo, 59.6 km/h)
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(hudX, hudY);
      ctx.lineTo(hudX, hudY + vRainVertical * arrowScale);
      ctx.stroke();

      // Vector -v tren (hacia la izquierda)
      const vRelEndX = hudX - trainSpeed * arrowScale;
      const vRelEndY = hudY + vRainVertical * arrowScale;
      ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hudX, vRelEndY);
      ctx.lineTo(vRelEndX, vRelEndY);
      ctx.stroke();

      // Vector resultante de impacto relativo
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(hudX, hudY);
      ctx.lineTo(vRelEndX, vRelEndY);
      ctx.stroke();

      // Arco del ángulo θ con la vertical
      if (trainSpeed > 5) {
        ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(hudX, hudY, 20, Math.PI / 2, Math.PI / 2 + angleRad);
        ctx.stroke();
      }
    };

    if (!isPlaying) {
      renderFrame();
      return;
    }

    const loop = () => {
      renderFrame();
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [trainSpeed, angleRad, angleDeg, vImpactRel, isPlaying, activeTab, vRainVertical, isDark, resizeTick]);
  return (
    <div className="w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 text-slate-900 dark:text-slate-100 shadow-xl space-y-5">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
              <CloudRain className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Gotas de Lluvia sobre Ventanilla de Tren
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Tren detenido: gotas verticales • Tren a 50 km/h: trazas a 40° • v<sub>lluvia</sub> = 59,6 km/h
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('window')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'window'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Ventanilla 1:1
          </button>
          <button
            onClick={() => setActiveTab('angle-speed-graph')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'angle-speed-graph'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Ángulo θ vs Rapidez del Tren
          </button>
        </div>
      </div>

      {/* Visualización */}
      {activeTab === 'window' ? (
        <div className="space-y-3">
          {/* Badges arriba del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-sky-500/40 font-mono text-xs text-sky-700 dark:text-sky-400">
              v<sub>tren</sub>: {trainSpeed} km/h
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-500/40 font-mono text-xs text-amber-700 dark:text-amber-400">
              Ángulo con la vertical: {angleDeg.toFixed(1)}°
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-500/40 font-mono text-xs text-emerald-700 dark:text-emerald-400">
              v<sub>caída</sub> lluvia: 59,6 km/h
            </span>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      ) : (
        <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Inclinación de las Trazas: θ(v tren) = arctan(v tren / 59,6)',
              xLabel: 'Velocidad del Tren v (km/h)',
              yLabel: 'Ángulo con la Vertical θ (°)',
              tMin: 0,
              tMax: 100,
              yMin: 0,
              yMax: 70,
              curves: [
                {
                  id: 'angle-curve',
                  name: 'θ = arctan(v tren / 59,6)',
                  color: '#fbbf24',
                  fn: (vT) => (Math.atan(vT / vRainVertical) * 180) / Math.PI,
                  katexFormula: '\\theta(v) = \\arctan\\left(\\frac{v}{59{,}6}\\right)',
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: 'Tren Detenido: 0°', color: '#38bdf8' },
                { t: 50, val: 40, label: '🚩 Enunciado: 50 km/h -> 40°', color: '#10b981' },
                { t: 59.59, val: 45, label: 'v tren = v lluvia -> 45°', color: '#f59e0b' },
              ],
            }}
          />
        </div>
      )}

      {/* Selector Rápido y Slider de Velocidad del Tren */}
      <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Congelar Gotas' : 'Lluvia Animada'}</span>
            </button>

            <button
              onClick={() => setTrainSpeed(0)}
              className={`px-3 py-2 rounded-xl font-medium text-xs transition-all flex items-center gap-1.5 ${
                trainSpeed === 0
                  ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/40'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Tren Detenido (0 km/h)</span>
            </button>

            <button
              onClick={() => setTrainSpeed(50)}
              className={`px-3 py-2 rounded-xl font-medium text-xs transition-all flex items-center gap-1.5 ${
                trainSpeed === 50
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tren a 50 km/h (40°)</span>
            </button>
          </div>

          <span className="text-xs text-slate-600 dark:text-slate-400 font-mono">
            {trainSpeed === 0
              ? 'Trazas perfectamente verticales paralelas al vidrio.'
              : trainSpeed === 50
              ? 'Condición exacta del enunciado: ángulo = 40°.'
              : `Velocidad personalizada: ${trainSpeed} km/h.`}
          </span>
        </div>

        {/* Slider de Velocidad del Tren */}
        <div className="space-y-1">
          <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>0 km/h (Parado)</span>
            <span className="text-amber-700 dark:text-amber-400 font-bold">
              v<sub>tren</sub> = {trainSpeed} km/h • Inclinación θ = {angleDeg.toFixed(1)}°
            </span>
            <span>100 km/h (Rápido)</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={trainSpeed}
            onChange={(e) => setTrainSpeed(parseInt(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Telemetría Canónica */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Caída Lluvia (|vL|)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            59,6 km/h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            50 / tan(40°) = 59,59 km/h
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad del Tren (vT)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            50 km/h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Horizontal constante
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Ángulo con la Vertical (θ)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            40,0°
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            tan(θ) = v<sub>tren</sub> / v<sub>lluvia</sub>
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Impacto Ventanilla
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-300">
            77,8 km/h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            |v<sub>rel</sub>| = 50 / sin(40°)
          </span>
        </div>
      </div>
    </div>
  );
};
