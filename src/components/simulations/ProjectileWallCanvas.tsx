import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ProjectileWallSimulationConfig } from '@/types/exercise';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { Play, Pause, RotateCcw, Target, Sparkles, Compass } from 'lucide-react';

interface ProjectileWallCanvasProps {
  config?: ProjectileWallSimulationConfig;
}

export const ProjectileWallCanvas: React.FC<ProjectileWallCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Datos físicos oficiales del Problema 17
  const vTop = config?.vTop || 30; // vx = 30 m/s
  const angleDeg = config?.angleDeg || 53; // 53°
  const wallDist = config?.wallDistance || 150; // pared a 150 m
  const g = 10; // m/s^2

  const cosA = 0.6; // cos(53°)
  const sinA = 0.8; // sin(53°)
  const v0 = vTop / cosA; // 50 m/s
  const v0x = vTop; // 30 m/s
  const v0y = v0 * sinA; // 40 m/s

  // Tiempo y altura en vértice
  const tPeak = v0y / g; // 4 s
  const xPeak = v0x * tPeak; // 120 m
  const yPeak = (v0y * v0y) / (2 * g); // 80 m

  // Tiempo e impacto en la pared
  const tImpact = wallDist / v0x; // 150 / 30 = 5 s
  const hImpact = v0y * tImpact - 0.5 * g * tImpact * tImpact; // 75 m
  const vyImpact = v0y - g * tImpact; // -10 m/s
  const vModImpact = Math.hypot(v0x, vyImpact); // 31.62 m/s
  const angleImpactDeg = (Math.atan2(vyImpact, v0x) * 180) / Math.PI; // -18.43°

  // Estados interactivos
  const [currentTime, setCurrentTime] = useState<number>(2.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [showGhostTrajectory, setShowGhostTrajectory] = useState<boolean>(true);

  // Animación suave
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastTimestamp: number | null = null;

    const animate = (timestamp: number) => {
      if (lastTimestamp === null) lastTimestamp = timestamp;
      const dt = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;

      setCurrentTime((prev) => {
        const next = prev + dt * playbackSpeed * 1.2;
        if (next >= tImpact) {
          return tImpact; // Se clava en la pared al impactar
        }
        return next;
      });
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, tImpact]);

  // Cálculos físicos en tiempo real
  const currentX = Math.min(wallDist, v0x * currentTime);
  const currentY = Math.max(0, v0y * currentTime - 0.5 * g * currentTime * currentTime);
  const currentVx = v0x;
  const currentVy = v0y - g * currentTime;
  const currentV = Math.hypot(currentVx, currentVy);
  const isImpacted = currentTime >= tImpact - 0.05;

  // Dibujo Canvas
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

    // Fondo cielo de atardecer / nocturno técnico
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#040714' : '#f8fafc');
    bgGrad.addColorStop(0.6, isDark ? '#091326' : '#f1f5f9');
    bgGrad.addColorStop(1, isDark ? '#0e1e38' : '#e2e8f0');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Sistema de coordenadas y dimensiones físicas
    // Rango físico: X de 0 a 190 m (pared en 150m)
    // Rango físico: Y de 0 a 95 m (vértice en 80m, pared de 90m de alto)
    const paddingLeft = 55;
    const paddingRight = 45;
    const paddingTop = 40;
    const paddingBottom = 45;

    const plotWidth = width - paddingLeft - paddingRight;
    const plotHeight = height - paddingTop - paddingBottom;

    const xMaxPhys = 185; // metros
    const yMaxPhys = 95; // metros

    const toPxX = (xMeters: number) => paddingLeft + (xMeters / xMaxPhys) * plotWidth;
    const toPxY = (yMeters: number) => height - paddingBottom - (yMeters / yMaxPhys) * plotHeight;

    const originPxX = toPxX(0);
    const originPxY = toPxY(0);
    const wallPxX = toPxX(wallDist);

    // 1. Suelo horizontal
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, originPxY, width, height - originPxY);
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, originPxY);
    ctx.lineTo(width, originPxY);
    ctx.stroke();

    // 2. Cuadrícula tenue
    ctx.lineWidth = 1;
    ctx.strokeStyle = isDark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(148, 163, 184, 0.25)';
    for (let x = 0; x <= xMaxPhys; x += 25) {
      const px = toPxX(x);
      ctx.beginPath();
      ctx.moveTo(px, paddingTop);
      ctx.lineTo(px, originPxY);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${x}m`, px, originPxY + 16);
    }

    for (let y = 0; y <= yMaxPhys; y += 20) {
      const py = toPxY(y);
      ctx.beginPath();
      ctx.moveTo(paddingLeft, py);
      ctx.lineTo(width - paddingRight, py);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${y}m`, originPxX - 8, py + 3);
    }

    // 3. LA PARED VERTICAL A 150 METROS
    const wallHeightMeters = 88; // altura física de la pared
    const wallTopPxY = toPxY(wallHeightMeters);
    const wallWidthPx = 22;

    // Sombra de la pared
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(wallPxX + wallWidthPx, wallTopPxY, 8, originPxY - wallTopPxY);

    // Estructura de hormigón / ladrillos de la pared
    const wallGrad = ctx.createLinearGradient(wallPxX, 0, wallPxX + wallWidthPx, 0);
    wallGrad.addColorStop(0, '#475569');
    wallGrad.addColorStop(0.5, '#64748b');
    wallGrad.addColorStop(1, '#334155');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(wallPxX, wallTopPxY, wallWidthPx, originPxY - wallTopPxY);

    // Dibujar patrón de ladrillos / juntas de hormigón
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.5)';
    ctx.lineWidth = 1;
    for (let y = 0; y <= wallHeightMeters; y += 4) {
      const py = toPxY(y);
      ctx.beginPath();
      ctx.moveTo(wallPxX, py);
      ctx.lineTo(wallPxX + wallWidthPx, py);
      ctx.stroke();
    }

    // Marco exterior de la pared
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.strokeRect(wallPxX, wallTopPxY, wallWidthPx, originPxY - wallTopPxY);

    // Cartel identificador en la parte superior de la pared
    ctx.save();
    ctx.fillStyle = 'rgba(244, 63, 94, 0.2)';
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(wallPxX - 35, wallTopPxY - 26, 92, 20, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fca5a5' : '#dc2626';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PARED (x=150m)', wallPxX + wallWidthPx / 2, wallTopPxY - 12);
    ctx.restore();

    // 4. Marca de cota de Altura de Impacto (h = 75 m) en la pared
    const impactPxY = toPxY(hImpact);
    ctx.save();
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(originPxX, impactPxY);
    ctx.lineTo(wallPxX, impactPxY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`h = 75 m`, wallPxX - 8, impactPxY - 6);

    // 5. Trayectoria fantasma (si no estuviera la pared)
    if (showGhostTrajectory) {
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let t = tImpact; t <= 8.0; t += 0.05) {
        const x = v0x * t;
        const y = Math.max(0, v0y * t - 0.5 * g * t * t);
        const px = toPxX(x);
        const py = toPxY(y);
        if (t === tImpact) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        if (y <= 0) break;
      }
      ctx.stroke();
      ctx.restore();
    }

    // 6. Trayectoria real recorrida hasta el instante actual
    ctx.save();
    ctx.beginPath();
    const trailGrad = ctx.createLinearGradient(toPxX(0), originPxY, wallPxX, impactPxY);
    trailGrad.addColorStop(0, '#38bdf8');
    trailGrad.addColorStop(0.7, '#818cf8');
    trailGrad.addColorStop(1, '#f43f5e');

    ctx.strokeStyle = trailGrad;
    ctx.lineWidth = 3.5;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;

    for (let t = 0; t <= Math.min(currentTime, tImpact); t += 0.02) {
      const x = v0x * t;
      const y = Math.max(0, v0y * t - 0.5 * g * t * t);
      const px = toPxX(x);
      const py = toPxY(y);
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // 7. Cúspide de la parábola (Vértice a 80m, t = 4s, x = 120m)
    const peakPxX = toPxX(xPeak);
    const peakPxY = toPxY(yPeak);
    ctx.save();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(peakPxX, peakPxY, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fde68a';
    ctx.font = '9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Vértice: ymax=80m (vy=0)', peakPxX, peakPxY - 10);
    ctx.fillText('v=vtop=30 m/s', peakPxX, peakPxY - 21);
    ctx.restore();

    // 8. Cañón / Disparador en el suelo (0,0)
    ctx.save();
    ctx.translate(originPxX, originPxY);
    ctx.rotate((-angleDeg * Math.PI) / 180);

    // Tubo del cañón apuntando a 53°
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, -6, 26, 12);
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0, -6, 26, 12);
    ctx.restore();

    // Base del cañón
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(originPxX, originPxY, 9, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('v₀=50 m/s (53°)', originPxX + 16, originPxY - 14);

    // 9. Proyectil en su posición actual
    const currPxX = toPxX(currentX);
    const currPxY = toPxY(currentY);

    if (isImpacted) {
      // EFECTO DE IMPACTO CONTRA LA PARED
      ctx.save();
      // Destello / chispas de impacto
      ctx.fillStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.beginPath();
      ctx.arc(wallPxX, impactPxY, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(wallPxX, impactPxY, 10, 0, Math.PI * 2);
      ctx.fill();

      // Líneas de choque / chispas
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      for (let angle = Math.PI * 0.7; angle <= Math.PI * 1.3; angle += 0.2) {
        ctx.beginPath();
        ctx.moveTo(wallPxX, impactPxY);
        ctx.lineTo(wallPxX + Math.cos(angle) * 24, impactPxY + Math.sin(angle) * 24);
        ctx.stroke();
      }
      ctx.restore();
    } else {
      // Proyectil en vuelo con resplandor
      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(currPxX, currPxY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(currPxX, currPxY, 8.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 10. Vector velocidad en el impacto (o durante el vuelo)
    if (isImpacted || currentTime > 3.0) {
      const vScale = 1.2;
      const vDrawX = currPxX + currentVx * vScale;
      const vDrawY = currPxY - currentVy * vScale; // vy es negativo (hacia abajo), en px resta (sube) -> -(-10) = +10 px abajo

      ctx.save();
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(currPxX, currPxY);
      ctx.lineTo(vDrawX, vDrawY);
      ctx.stroke();

      const angleV = Math.atan2(vDrawY - currPxY, vDrawX - currPxX);
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.moveTo(vDrawX, vDrawY);
      ctx.lineTo(
        vDrawX - 9 * Math.cos(angleV - Math.PI / 7),
        vDrawY - 9 * Math.sin(angleV - Math.PI / 7)
      );
      ctx.lineTo(
        vDrawX - 9 * Math.cos(angleV + Math.PI / 7),
        vDrawY - 9 * Math.sin(angleV + Math.PI / 7)
      );
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 10px monospace';
      ctx.fillText(
        `v = ${currentV.toFixed(1)} m/s (${((Math.atan2(-currentVy, currentVx) * 180) / Math.PI).toFixed(1)}°)`,
        vDrawX + 8,
        vDrawY + 4
      );
      ctx.restore();
    }
  }, [currentTime, wallDist, v0x, v0y, g, tImpact, hImpact, showGhostTrajectory, isImpacted, isDark, resizeTick]);
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden">
      {/* Header con título y badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-700 dark:text-rose-400">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Tiro Oblicuo con Impacto en Pared Vertical
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30">
                Pared a 150m | h = 75m
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Disparo a 53° con v_top = 30 m/s. El vuelo se interrumpe y colisiona en la pared vertical en t = 5 s.
            </p>
          </div>
        </div>

        {/* Toggle para ver la parábola libre fantasma */}
        <label className="flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showGhostTrajectory}
            onChange={(e) => setShowGhostTrajectory(e.target.checked)}
            className="rounded bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-cyan-500 focus:ring-0"
          />
          <span>Ver parábola sin pared</span>
        </label>
      </div>

      {/* Estado superior fuera del lienzo */}
      <div
        data-audit-card="sim-status"
        className="mb-3 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs font-mono"
      >
        <span className="text-slate-700 dark:text-slate-300">
          Trayectoria parabólica • v₀ = 50 m/s (53°) • Pared a x = 150 m
        </span>
        {isImpacted && (
          <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-700 dark:text-rose-300 font-bold">
            💥 ¡IMPACTO EN LA PARED! x = 150 m | h = 75 m
          </span>
        )}
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#040714] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controles interactivos */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-lg shadow-cyan-900/30 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pausar' : 'Disparar'}</span>
          </button>

          <button
            onClick={() => {
              setCurrentTime(0);
              setIsPlaying(true);
            }}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 transition-colors"
            title="Reiniciar disparo"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setCurrentTime(tImpact);
              setIsPlaying(false);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-700 dark:text-rose-300 border border-rose-500/30 text-xs font-mono font-semibold transition-all"
            title="Saltar directo al momento del choque en la pared"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Saltar al Impacto (t = 5s)</span>
          </button>

          {/* Velocidad */}
          <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 p-0.5 text-xs font-mono">
            {[0.5, 1, 1.5].map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-2 py-0.5 rounded ${
                  playbackSpeed === spd
                    ? 'bg-cyan-600 text-white font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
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
            max={tImpact}
            step="0.05"
            value={currentTime}
            onChange={(e) => {
              setCurrentTime(parseFloat(e.target.value));
              setIsPlaying(false);
            }}
            className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-400"
          />
          <span className="text-xs font-mono text-rose-700 dark:text-rose-300 font-bold w-14 text-right">
            {currentTime.toFixed(2)}s
          </span>
        </div>
      </div>

      {/* Telemetría física */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Tiempo t</span>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{currentTime.toFixed(2)} s</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-sky-700 dark:text-cyan-400 uppercase tracking-wider">Distancia X</span>
          <span className="text-sm font-bold text-sky-700 dark:text-cyan-300">{currentX.toFixed(1)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-sky-700 dark:text-sky-400 uppercase tracking-wider">Altura Y</span>
          <span className="text-sm font-bold text-sky-700 dark:text-sky-300">{currentY.toFixed(1)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Velocidad <KaTeXMath math="|\vec{v}|" /></span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{currentV.toFixed(1)} m/s</span>
        </div>
        <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-rose-700 dark:text-rose-400 uppercase tracking-wider">vy vertical</span>
          <span className="text-sm font-bold text-rose-700 dark:text-rose-400">{currentVy.toFixed(1)} m/s</span>
        </div>
      </div>
    </div>
  );
};
