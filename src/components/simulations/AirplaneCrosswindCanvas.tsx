import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { AirplaneCrosswindSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Compass, Sparkles, Navigation } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface AirplaneCrosswindCanvasProps {
  config?: AirplaneCrosswindSimulationConfig;
}

export const AirplaneCrosswindCanvas: React.FC<AirplaneCrosswindCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const distEastKm = config?.distanceEastKm ?? 780; // 780 km
  const targetTimeH = config?.targetTimeHours ?? 3; // 3 h
  const windKmh = config?.windSpeedKmh ?? 60; // 60 km/h del NW

  // Velocidad de avance respecto de Tierra: 260 km/h al Este
  const vGroundKmh = distEastKm / targetTimeH; // 260 km/h

  // Viento del Noroeste (avanza hacia el Sureste a 45° por debajo del eje horizontal):
  // v_wind = (60 * cos(-45°), 60 * sin(-45°)) = (42.426, -42.426) km/h
  const vWindX = windKmh * Math.cos(-Math.PI / 4); // +42.426 km/h
  const vWindY = windKmh * Math.sin(-Math.PI / 4); // -42.426 km/h

  // Composición de velocidades: v_ground = v_air + v_wind => v_air = v_ground - v_wind
  const vAirX = vGroundKmh - vWindX; // 260 - 42.426 = 217.574 km/h
  const vAirY = 0 - vWindY; // +42.426 km/h (hacia el Norte)

  const vAirMag = Math.sqrt(vAirX * vAirX + vAirY * vAirY); // 221.67 km/h ≈ 221.6 km/h
  const headingRad = Math.atan2(vAirY, vAirX); // 0.1927 rad ≈ 11.04°
  const headingDeg = (headingRad * 180) / Math.PI; // 11.04° al NE

  const [tHours, setTHours] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(0.5); // horas simuladas por segundo real
  const [activeTab, setActiveTab] = useState<'navigation' | 'vector-plot'>('navigation');

  // Estado instantáneo
  const curT = Math.min(tHours, targetTimeH);
  const currentDistKm = vGroundKmh * curT; // avanza estrictamente al Este

  // Animación continua
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dtSec = (now - lastStamp) / 1000;
      lastStamp = now;

      setTHours((prev) => {
        const next = prev + dtSec * speedMultiplier;
        if (next >= targetTimeH) {
          setIsPlaying(false);
          return targetTimeH;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, speedMultiplier, targetTimeH]);

  // Dibujado de la Carta Aeronáutica
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'navigation') return;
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

    // Fondo técnico de carta aeronáutica
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#09111e' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Mapeo métrico
    const isCompact = width < 440;
    const padLeft = isCompact ? 34 : 60;
    const padRight = isCompact ? 34 : 60;
    const padY = Math.round(height * 0.42);
    const trackWidth = width - padLeft - padRight;

    const originScrX = padLeft;
    const destScrX = width - padRight;
    const currentPlaneScrX = padLeft + (currentDistKm / distEastKm) * trackWidth;

    // Cuadrícula y Rosa de los Vientos
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    for (let x = 30; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 30; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Campo de Viento del Noroeste (flechas celestes inclinadas a 45° hacia el Sureste)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
    ctx.lineWidth = 1.5;
    const windShift = (curT * 50) % 40;
    for (let y = 40; y < height - 30; y += 45) {
      for (let x = 30; x < width - 30; x += 60) {
        const arrowX = x + windShift;
        const arrowY = y + windShift;
        ctx.beginPath();
        ctx.moveTo(arrowX, arrowY);
        ctx.lineTo(arrowX + 20, arrowY + 20); // 45° hacia abajo a la derecha
        ctx.lineTo(arrowX + 18, arrowY + 12);
        ctx.moveTo(arrowX + 20, arrowY + 20);
        ctx.lineTo(arrowX + 12, arrowY + 18);
        ctx.stroke();
      }
    }
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.85)' : '#0284c7';
    ctx.font = isCompact ? 'bold 9.5px monospace' : '10px monospace';
    ctx.textAlign = 'left';
    const windCaption = isCompact ? '🌬️ Viento NW (60 km/h SE)' : '🌬️ Viento del NW (60 km/h hacia SE)';
    ctx.fillText(windCaption, 14, 22);

    // Línea de Ruta Planificada hacia el Este (Eje horizontal X)
    ctx.strokeStyle = isDark ? '#334155' : '#94a3b8';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(originScrX, padY);
    ctx.lineTo(destScrX, padY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Trayectoria real recorrida por el avión sobre el suelo
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(originScrX, padY);
    ctx.lineTo(currentPlaneScrX, padY);
    ctx.stroke();

    // Punto Origen
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(originScrX, padY, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.textAlign = 'center';
    const origLbl = 'Origen (0 km)';
    const origTw = ctx.measureText(origLbl).width;
    ctx.fillText(origLbl, Math.max(origTw / 2 + 8, originScrX), padY + 30);

    // Punto Destino (780 km al Este)
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(destScrX, padY, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    const destLbl = isCompact ? 'Destino (780 km)' : 'Destino (780 km Este)';
    const destTw = ctx.measureText(destLbl).width;
    ctx.fillText(destLbl, Math.min(width - destTw / 2 - 8, destScrX), padY + 20);

    // DIBUJAR AVIÓN
    ctx.save();
    ctx.translate(currentPlaneScrX, padY);
    // ¡El morro del avión apunta hacia el NE con ángulo headingRad = -11.04° en coordenadas canvas!
    ctx.rotate(-headingRad);

    // Fuselaje
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 6, 0, 0, 2 * Math.PI);
    ctx.fill();

    // Alas
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.beginPath();
    ctx.moveTo(-4, -18);
    ctx.lineTo(6, 0);
    ctx.lineTo(-4, 18);
    ctx.lineTo(-8, 18);
    ctx.lineTo(2, 0);
    ctx.lineTo(-8, -18);
    ctx.closePath();
    ctx.fill();

    // Cola / timón
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-18, -6, 6, 12);

    ctx.restore();

    // HUD VECTORIAL DE NAVEGACIÓN EN LA ESQUINA INFERIOR (totalmente dentro del lienzo y sin pisar triángulo)
    const hudW = Math.min(204, width - 20);
    const hudH = 114;
    const hudLeft = Math.max(10, width - hudW - 12);
    const hudTop = Math.max(padY + 36, height - hudH - 12);
    const hudX = hudLeft + 14;
    const hudY = hudTop + hudH - 18;
    const vScale = Math.min(0.45, (hudW - 28) / 260); // px por km/h

    // Fondo del HUD
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.95)';
    ctx.strokeStyle = isDark ? '#334155' : '#94a3b8';
    ctx.lineWidth = 1;
    ctx.fillRect(hudLeft, hudTop, hudW, hudH);
    ctx.strokeRect(hudLeft, hudTop, hudW, hudH);

    // Vector v_air (221.6 km/h a 11° NE)
    const vAirScrX = hudX + vAirX * vScale;
    const vAirScrY = hudY - vAirY * vScale; // - en canvas
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(hudX, hudY);
    ctx.lineTo(vAirScrX, vAirScrY);
    ctx.stroke();

    // Vector v_wind (60 km/h al SE)
    const vGroundScrX = hudX + vGroundKmh * vScale;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(vAirScrX, vAirScrY);
    ctx.lineTo(vGroundScrX, hudY);
    ctx.stroke();

    // Vector resultante v_ground (260 km/h al Este)
    ctx.strokeStyle = isDark ? '#10b981' : '#047857';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(hudX, hudY);
    ctx.lineTo(vGroundScrX, hudY);
    ctx.stroke();

    // Rótulos del HUD arriba del triángulo (cero guiones bajos, dentro del cuadro)
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText('v (aire): 221,6 km/h (11° NE)', hudLeft + 10, hudTop + 18);
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.fillText('v (viento): 60 km/h (SE)', hudLeft + 10, hudTop + 32);
    ctx.fillStyle = isDark ? '#10b981' : '#047857';
    ctx.fillText('v (suelo): 260 km/h (Este)', hudLeft + 10, hudTop + 46);
  }, [curT, currentDistKm, headingRad, vAirX, vAirY, vGroundKmh, activeTab, distEastKm, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setTHours(0);
  };

  const handleJumpToEnd = () => {
    setIsPlaying(false);
    setTHours(targetTimeH);
  };
  return (
    <div className="w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 text-slate-900 dark:text-slate-100 shadow-xl space-y-5">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
              <Compass className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Vuelo con Viento Cruzado y Compensación de Deriva
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Ruta 780 km al Este en 3 horas • Viento NW 60 km/h • Triángulo vectorial de Galileo
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('navigation')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'navigation'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Carta Aeronáutica 1:1
          </button>
          <button
            onClick={() => setActiveTab('vector-plot')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'vector-plot'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Distancia vs Tiempo
          </button>
        </div>
      </div>

      {/* Visualización */}
      {activeTab === 'navigation' ? (
        <div className="space-y-3">
          {/* Telemetría arriba del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-sky-500/40 font-mono text-xs text-sky-700 dark:text-sky-400">
              t: {curT.toFixed(2)} h / 3,00 h
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-500/40 font-mono text-xs text-emerald-700 dark:text-emerald-400">
              Avance al Este: {currentDistKm.toFixed(0)} km / 780 km
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-500/40 font-mono text-xs text-amber-700 dark:text-amber-400">
              Rumbo: 11,0° al NE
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
              title: 'Avance Terrestre del Avión hacia el Este: x(t) = 260 km/h · t',
              xLabel: 'Tiempo t (horas)',
              yLabel: 'Distancia al Este x (km)',
              tMin: 0,
              tMax: 3.2,
              yMin: 0,
              yMax: 850,
              curves: [
                {
                  id: 'plane-dist',
                  name: 'Posición x(t) = 260 · t',
                  color: '#10b981',
                  fn: (time) => vGroundKmh * time,
                  katexFormula: 'x(t) = 260\\text{ km/h} \\cdot t',
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: 'Despegue (0h, 0 km)', color: '#38bdf8' },
                { t: 1.5, val: 390, label: 'Mitad de ruta (1.5h, 390 km)', color: '#fbbf24' },
                { t: 3, val: 780, label: 'Llegada puntual (3h, 780 km)', color: '#10b981' },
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
              className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Iniciar Vuelo'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1 text-xs"
              title="Reiniciar a t = 0 h"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>

            <button
              onClick={handleJumpToEnd}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sky-700 dark:text-sky-400 border border-sky-500/30 font-medium text-xs transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Llegada (t = 3 h)</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-600 dark:text-slate-400">Velocidad simulación:</span>
            {[0.25, 0.5, 1].map((spd) => (
              <button
                key={spd}
                onClick={() => setSpeedMultiplier(spd)}
                className={`px-2 py-1 rounded-lg font-mono transition-all ${
                  speedMultiplier === spd
                    ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/40'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {spd} h/s
              </button>
            ))}
          </div>
        </div>

        {/* Scrubber */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>t = 0,00 h (0 km)</span>
            <span className="text-sky-700 dark:text-sky-400 font-bold">
              t = {curT.toFixed(2)} h ({currentDistKm.toFixed(0)} km)
            </span>
            <span>t = 3,00 h (780 km)</span>
          </div>
          <input
            type="range"
            min={0}
            max={targetTimeH}
            step={0.01}
            value={curT}
            onChange={(e) => {
              setIsPlaying(false);
              setTHours(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Telemetría Canónica */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Respecto Tierra
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            260 km/h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            780 km / 3 h (rumbo Este puro)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Anemométrica (|v|)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            221,6 km/h
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Respecto a la masa de aire
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Rumbo del Avión (Dirección)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            11,0° al NE
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Compensa el empuje hacia el SE
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Viento del Noroeste
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-300">
            60 km/h (SE)
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Vx = +42,4; Vy = -42,4 km/h
          </span>
        </div>
      </div>
    </div>
  );
};
