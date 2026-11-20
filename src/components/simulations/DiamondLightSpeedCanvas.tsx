import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DiamondLightSpeedSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sparkles, Activity, ShieldCheck, Gauge } from 'lucide-react';

interface DiamondLightSpeedCanvasProps {
  config?: DiamondLightSpeedSimulationConfig;
}

export const DiamondLightSpeedCanvas: React.FC<DiamondLightSpeedCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Estados interactivos
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [nMedium, setNMedium] = useState<number>(config?.refractiveIndex || 2.42);
  const [time, setTime] = useState<number>(0);
  const [showWavefronts, setShowWavefronts] = useState<boolean>(true);

  // Constantes físicas canónicas UTN
  const cVacuum = 3.0e8; // m/s
  const vDiamond = cVacuum / nMedium; // m/s

  // Animación continua (solo activa durante Reproducir)
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastTimestamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      setTime((prev) => prev + dt);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Dibujo en Canvas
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
    const isCompact = width < 480;

    // Fondo técnico adaptativo
    ctx.fillStyle = isDark ? '#060a12' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Grilla técnica milimetrada sutil
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    const gridSize = 25;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Interfaz vertical que separa el Vacío/Aire del Diamante (de extremo a extremo vertical)
    const boundaryX = Math.round(width * 0.42);

    // Zona 1: Vacío / Aire (Izquierda)
    const vacGrad = ctx.createLinearGradient(0, 0, boundaryX, 0);
    vacGrad.addColorStop(0, isDark ? 'rgba(15, 23, 42, 0.7)' : 'rgba(241, 245, 249, 0.85)');
    vacGrad.addColorStop(1, isDark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(226, 232, 240, 0.7)');
    ctx.fillStyle = vacGrad;
    ctx.fillRect(0, 0, boundaryX, height);

    // Zona 2: Diamante Cristalino (Derecha)
    const diamondGrad = ctx.createLinearGradient(boundaryX, 0, width, 0);
    diamondGrad.addColorStop(0, 'rgba(6, 182, 212, 0.22)');
    diamondGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.15)');
    diamondGrad.addColorStop(1, 'rgba(14, 165, 233, 0.28)');
    ctx.fillStyle = diamondGrad;
    ctx.fillRect(boundaryX, 0, width - boundaryX, height);

    // Patrón de facetas de diamante (geometría cristalina)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.lineWidth = 1.5;
    const facetStep = 60;
    for (let fx = boundaryX; fx < width + facetStep; fx += facetStep) {
      ctx.beginPath();
      ctx.moveTo(fx, 0);
      ctx.lineTo(fx - 40, height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(fx, height);
      ctx.lineTo(fx - 40, 0);
      ctx.stroke();
    }

    // Línea de interfaz de separación con brillo
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(boundaryX, 0);
    ctx.lineTo(boundaryX, height);
    ctx.stroke();

    // Resplandor en la interfaz
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(boundaryX, 0);
    ctx.lineTo(boundaryX, height);
    ctx.stroke();

    // Rótulos de medios centrados dentro de sus respectivas zonas (0 cortes en 239 px)
    const leftCenter = boundaryX / 2;
    const rightCenter = boundaryX + (width - boundaryX) / 2;
    const pctC = ((vDiamond / cVacuum) * 100).toFixed(1);

    ctx.textAlign = 'center';
    ctx.font = isCompact ? 'bold 9.5px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillText(isCompact ? 'VACÍO (n₁=1)' : 'VACÍO / AIRE (n₁ = 1,00)', leftCenter, 26);

    ctx.font = isCompact ? '9px monospace' : '11px monospace';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.fillText(isCompact ? '3,00×10⁸ m/s' : 'v₁ = c = 3,00 × 10⁸ m/s (100% c)', leftCenter, 44);

    ctx.font = isCompact ? 'bold 9.5px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.fillText(
      isCompact ? `DIAMANTE n₂=${nMedium.toFixed(2)}` : `DIAMANTE CRISTALINO (n₂ = ${nMedium.toFixed(2)})`,
      rightCenter,
      26
    );
    ctx.font = isCompact ? '9px monospace' : '11px monospace';
    ctx.fillStyle = isDark ? '#a5f3fc' : '#0369a1';
    ctx.fillText(
      isCompact
        ? `v₂ = ${(vDiamond / 1e8).toFixed(2)}×10⁸ (${pctC}%)`
        : `v₂ = c / n = ${(vDiamond / 1e8).toFixed(2)} × 10⁸ m/s (${pctC}% c)`,
      rightCenter,
      44
    );
    ctx.textAlign = 'left';

    // Eje óptico central
    const opticalAxisY = height * 0.56;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(0, opticalAxisY);
    ctx.lineTo(width, opticalAxisY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Simulación de Frentes de Onda y Fotones
    // Velocidad de propagación en píxeles/segundo
    const baseSpeed = 160; // px/s en vacío
    const mediumSpeed = baseSpeed / nMedium; // px/s en diamante
    const wavelength1 = 44; // px en vacío
    const wavelength2 = wavelength1 / nMedium; // px en diamante (compresión de longitud de onda)

    const totalPeriod = wavelength1 / baseSpeed; // periodo constante f = c/lambda

    // Dibujar frentes de onda planos
    if (showWavefronts) {
      const numWaves = 18;
      for (let i = 0; i < numWaves; i++) {
        // Posición de la fase respecto al tiempo
        const phase = (time % totalPeriod) / totalPeriod;
        // Calcular posición x de cada frente
        const waveIndexOffset = i * wavelength1;
        const currentPhaseX = (time * baseSpeed) % wavelength1;
        const xPos = (i * wavelength1 + currentPhaseX) % (width * 1.5) - 50;

        if (xPos < boundaryX) {
          // Onda en el vacío
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(xPos, opticalAxisY - 70);
          ctx.lineTo(xPos, opticalAxisY + 70);
          ctx.stroke();
        }
      }

      // Frentes de onda dentro del diamante (comprimidos espacialmente por factor n)
      const numMediumWaves = 28;
      const currentMediumPhaseX = (time * mediumSpeed) % wavelength2;
      for (let j = 0; j < numMediumWaves; j++) {
        const xInMedium = boundaryX + j * wavelength2 + currentMediumPhaseX;
        if (xInMedium >= boundaryX && xInMedium <= width) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(xInMedium, opticalAxisY - 70);
          ctx.lineTo(xInMedium, opticalAxisY + 70);
          ctx.stroke();
        }
      }
    }

    // Dibujar haz de rayos láser / fotones individuales
    const numRays = 3;
    const raySpacings = [-35, 0, 35];

    raySpacings.forEach((yOffset) => {
      const y = opticalAxisY + yOffset;

      // Rayo incidente en vacío (dorado ámbar)
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(10, y);
      ctx.lineTo(boundaryX, y);
      ctx.stroke();

      // Rayo refractado en diamante (azul cian brillante)
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(boundaryX, y);
      ctx.lineTo(width - 10, y);
      ctx.stroke();

      // Paquete de fotones viajando a lo largo del rayo
      const numPhotons = 4;
      for (let pIdx = 0; pIdx < numPhotons; pIdx++) {
        // Simular trayectoria continua con retardo en x >= boundaryX
        const cycleDist = width + 80;
        const rawDist = (time * baseSpeed * 1.2 + pIdx * (cycleDist / numPhotons)) % cycleDist;

        let photonX: number;
        let isInside: boolean;

        if (rawDist < boundaryX) {
          photonX = rawDist;
          isInside = false;
        } else {
          // Dentro del diamante viaja más lento
          const distPast = rawDist - boundaryX;
          photonX = boundaryX + distPast / nMedium;
          isInside = true;
        }

        if (photonX > 0 && photonX < width) {
          ctx.fillStyle = isInside ? '#ffffff' : '#fbbf24';
          ctx.shadowColor = isInside ? '#38bdf8' : '#f59e0b';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(photonX, y, isInside ? 3.5 : 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Vector velocidad del fotón
          const arrowLen = isInside ? 16 : 38;
          ctx.strokeStyle = isInside ? '#38bdf8' : '#fbbf24';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(photonX + 5, y);
          ctx.lineTo(photonX + 5 + arrowLen, y);
          ctx.stroke();

          // Punta de flecha
          ctx.fillStyle = isInside ? '#38bdf8' : '#fbbf24';
          ctx.beginPath();
          ctx.moveTo(photonX + 5 + arrowLen, y);
          ctx.lineTo(photonX + arrowLen - 2, y - 3);
          ctx.lineTo(photonX + arrowLen - 2, y + 3);
          ctx.fill();
        }
      }
    });

    // Destellos y brillos en el diamante (brillantez óptica característica)
    const sparkles = [
      { x: boundaryX + 60, y: height * 0.25, phase: 0 },
      { x: boundaryX + 150, y: height * 0.78, phase: 2 },
      { x: boundaryX + 220, y: height * 0.35, phase: 4 },
    ];
    sparkles.forEach((sp) => {
      const alpha = 0.3 + 0.4 * Math.sin(time * 3 + sp.phase);
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, alpha)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [time, nMedium, showWavefronts, isPlaying, vDiamond, isDark, resizeTick]);

  const handleReset = () => {
    setTime(0);
    setNMedium(2.42);
    setIsPlaying(true);
  };
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-sky-700 dark:text-cyan-400">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Simulador 1:1 de Propagación y Velocidad de la Luz en Diamante
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-sky-700 dark:text-cyan-300 font-mono font-normal border border-cyan-500/30">
                Canon UTN FRBA
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Observa la desaceleración del frente de ondas y los fotones al penetrar en el medio más refringente (n = 2,42).
            </p>
          </div>
        </div>

        {/* Botones de control primarios */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              isPlaying
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pausar' : 'Reanudar'}</span>
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-300 dark:border-slate-700 transition-colors"
            title="Reiniciar simulación"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Canvas interactivo */}
      <div className="relative w-full h-[340px] sm:h-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060a12]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría canónica debajo del lienzo (cero cortes en móvil) */}
      <div
        data-audit-card="sim-telemetry"
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-950/75 border border-slate-200 dark:border-slate-800 font-mono text-xs"
      >
        <span className="font-sans font-bold text-slate-800 dark:text-slate-100">
          Telemetría Óptica Canónica UTN:
        </span>
        <span className="text-amber-700 dark:text-amber-300 font-semibold">
          c₀ = 3,00 × 10⁸ m/s
        </span>
        <span className="text-slate-600 dark:text-slate-400">v = c / n</span>
        <span className="text-sky-700 dark:text-cyan-300 font-bold">
          v (diamante) = {(vDiamond / 1e8).toFixed(2)} × 10⁸ m/s
        </span>
      </div>

      {/* Controles deslizantes de parámetros físicos */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-700 dark:text-slate-300 font-medium">Índice de refracción (n):</span>
            <span className="font-mono font-bold text-sky-700 dark:text-cyan-300">{nMedium.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="1.00"
            max="3.00"
            step="0.01"
            value={nMedium}
            onChange={(e) => setNMedium(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] text-slate-600 dark:text-slate-400 font-mono">
            <span>Aire (1.00)</span>
            <button
              onClick={() => setNMedium(2.42)}
              className="text-sky-700 dark:text-cyan-400 hover:underline font-bold"
              title="Saltar al índice canónico del diamante (n = 2,42, v = 1,24 × 10⁸ m/s)"
            >
              Saltar a Diamante (2.42)
            </button>
            <span>Máx (3.00)</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/60 space-y-1">
          <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">Velocidad resultante (v):</div>
          <div className="text-lg font-mono font-extrabold text-sky-700 dark:text-cyan-300">
            {(vDiamond / 1e8).toFixed(2)} × 10⁸ <span className="text-xs font-normal text-slate-600 dark:text-slate-400">m/s</span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
            Se reduce a un <strong>{((vDiamond / cVacuum) * 100).toFixed(1)}%</strong> de la velocidad en el vacío.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/60 flex flex-col justify-between">
          <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">Visualización de frentes de onda:</div>
          <button
            onClick={() => setShowWavefronts(!showWavefronts)}
            className={`w-full py-1.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
              showWavefronts
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border-cyan-500/40'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {showWavefronts ? '✓ Frentes de onda visibles' : 'Ocultar frentes de onda'}
          </button>
        </div>
      </div>
    </div>
  );
};
