import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';
import { StepGraphConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, TrendingUp, Sparkles, Navigation } from 'lucide-react';
import { KaTeXMath } from './KaTeXMath';

interface KinematicGraphPlotProps {
  config: StepGraphConfig;
  className?: string;
}

function getNiceStep(span: number, targetTicks = 6): number {
  if (span <= 0) return 1;
  const rawStep = span / targetTicks;
  const power = Math.floor(Math.log10(rawStep));
  const magnitude = Math.pow(10, power);
  const normalized = rawStep / magnitude;
  let niceNorm = 1;
  if (normalized > 1.5 && normalized <= 3.5) niceNorm = 2;
  else if (normalized > 3.5 && normalized <= 7.5) niceNorm = 5;
  else if (normalized > 7.5) niceNorm = 10;
  return niceNorm * magnitude;
}

function formatTick(val: number): string {
  if (Math.abs(val) >= 10000) {
    const k = val / 1000;
    return Number.isInteger(k) ? `${k}k` : `${k.toFixed(1)}k`;
  }
  return Number.isInteger(val) ? `${val}` : `${val.toFixed(1)}`;
}

export const KinematicGraphPlot: React.FC<KinematicGraphPlotProps> = ({ config, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const {
    title,
    xLabel = 't (s)',
    yLabel = 'x (m)',
    tMin = 0,
    tMax = 30,
    yMin = 0,
    yMax = 800,
    curves = [],
    keyPoints = [],
  } = config;

  const [currentTime, setCurrentTime] = useState<number>(tMin);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoverTime, setHoverTime] = useState<number | null>(null);

  // Mapea la posición X del cursor (mouse o touch) a tiempo físico t
  const getTimeFromClientX = useCallback(
    (clientX: number): number => {
      const canvas = canvasRef.current;
      if (!canvas) return tMin;
      const rect = canvas.getBoundingClientRect();
      const padLeft = 60;
      const padRight = 35;
      const plotW = rect.width - padLeft - padRight;
      const relX = clientX - rect.left - padLeft;
      const fraction = Math.max(0, Math.min(1, relX / plotW));
      return tMin + fraction * (tMax - tMin);
    },
    [tMin, tMax]
  );

  const handlePointerDown = (clientX: number) => {
    setIsDragging(true);
    setIsPlaying(false);
    const newT = getTimeFromClientX(clientX);
    setCurrentTime(newT);
  };

  const handlePointerMove = (clientX: number) => {
    const t = getTimeFromClientX(clientX);
    setHoverTime(t);
    if (isDragging) {
      setCurrentTime(t);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Animación del cursor temporal
  useEffect(() => {
    let animId: number;
    let lastTime: number | null = null;

    const animate = (timestamp: number) => {
      if (lastTime === null) lastTime = timestamp;
      const dt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + dt * ((tMax - tMin) / 12); // Recorrido completo en ~12 segundos
          if (next >= tMax) {
            setIsPlaying(false);
            return tMax;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tMin, tMax]);

  // Dibujo en Canvas con alta resolución Retina/4K
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.resetTransform();
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Márgenes para ejes y etiquetas
    const padLeft = 60;
    const padRight = 35;
    const padTop = 30;
    const padBottom = 45;

    const plotW = Math.max(10, width - padLeft - padRight);
    const plotH = Math.max(10, height - padTop - padBottom);

    // Funciones de proyección (Mapeo Plano Físico -> Píxeles)
    const toPxX = (t: number) => padLeft + ((t - tMin) / Math.max(0.001, tMax - tMin)) * plotW;
    const toPxY = (y: number) => height - padBottom - ((y - yMin) / Math.max(0.001, yMax - yMin)) * plotH;

    // Fondo oscuro técnico blueprint
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, width, height);

    // Cuadrícula sutil
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.45)';

    // Líneas verticales t adaptativas
    const tSpan = Math.max(0.001, tMax - tMin);
    const targetTTicks = Math.max(3, Math.min(8, Math.floor(plotW / 70)));
    const tStep = getNiceStep(tSpan, targetTTicks);
    for (let t = Math.ceil(tMin / tStep) * tStep; t <= tMax + 0.0001; t += tStep) {
      const px = toPxX(t);
      ctx.beginPath();
      ctx.moveTo(px, padTop);
      ctx.lineTo(px, height - padBottom);
      ctx.stroke();

      // Etiqueta eje t
      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${formatTick(t)}s`, px, height - padBottom + 16);
    }

    // Líneas horizontales y adaptativas
    const ySpan = Math.max(0.001, yMax - yMin);
    const targetYTicks = Math.max(3, Math.min(7, Math.floor(plotH / 45)));
    const yStep = getNiceStep(ySpan, targetYTicks);
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + 0.0001; y += yStep) {
      const py = toPxY(y);
      ctx.beginPath();
      ctx.moveTo(padLeft, py);
      ctx.lineTo(width - padRight, py);
      ctx.stroke();

      // Etiqueta eje y
      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(formatTick(y), padLeft - 8, py + 3);
    }

    // Ejes Cartesiano Principales
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padLeft, padTop - 10);
    ctx.lineTo(padLeft, height - padBottom);
    ctx.lineTo(width - padRight + 15, height - padBottom);
    ctx.stroke();

    // Si yMin < 0 y yMax > 0, dibujar eje horizontal en y = 0
    if (yMin < 0 && yMax > 0) {
      const zeroY = toPxY(0);
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(padLeft, zeroY);
      ctx.lineTo(width - padRight + 15, zeroY);
      ctx.stroke();
      ctx.restore();
    }

    // Flecha eje Y
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(padLeft, padTop - 15);
    ctx.lineTo(padLeft - 4, padTop - 7);
    ctx.lineTo(padLeft + 4, padTop - 7);
    ctx.closePath();
    ctx.fill();

    // Flecha eje X
    ctx.beginPath();
    ctx.moveTo(width - padRight + 20, height - padBottom);
    ctx.lineTo(width - padRight + 12, height - padBottom - 4);
    ctx.lineTo(width - padRight + 12, height - padBottom + 4);
    ctx.closePath();
    ctx.fill();

    // Etiquetas de los ejes
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(xLabel, width - padRight - 30, height - padBottom + 32);

    ctx.save();
    ctx.translate(padLeft - 38, padTop + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();

    // Trazar Curvas de Movimiento
    curves.forEach((curve) => {
      ctx.save();
      ctx.strokeStyle = curve.color;
      ctx.lineWidth = 2.5;

      // Resplandor neón
      ctx.shadowColor = curve.color;
      ctx.shadowBlur = 6;

      if (curve.dashed) {
        ctx.setLineDash([4, 4]);
      } else {
        ctx.setLineDash([]);
      }

      ctx.beginPath();
      const numSamples = 200;
      let first = true;

      for (let i = 0; i <= numSamples; i++) {
        const t = tMin + (i / numSamples) * (tMax - tMin);
        const yVal = curve.fn(t);
        const px = toPxX(t);
        const py = toPxY(yVal);

        if (!isNaN(py) && py >= padTop - 5 && py <= height - padBottom + 5) {
          if (first) {
            ctx.moveTo(px, py);
            first = false;
          } else {
            ctx.lineTo(px, py);
          }
        } else {
          first = true;
        }
      }
      ctx.stroke();
      ctx.restore();
    });

    // Dibujar Puntos Clave Notables (tangencias, cruces, vértices)
    keyPoints.forEach((kp) => {
      const px = toPxX(kp.t);
      const py = toPxY(kp.val);

      if (px >= padLeft && px <= width - padRight && py >= padTop && py <= height - padBottom) {
        const ptColor = kp.color || '#34d399';

        // Líneas punteadas a los ejes
        ctx.save();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(px, height - padBottom);
        ctx.lineTo(px, py);
        ctx.lineTo(padLeft, py);
        ctx.stroke();
        ctx.restore();

        // Anillo de resplandor
        ctx.save();
        ctx.fillStyle = ptColor;
        ctx.shadowColor = ptColor;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Etiqueta del punto
        ctx.fillStyle = ptColor;
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = px > width * 0.7 ? 'right' : 'left';
        const labelX = px > width * 0.7 ? px - 8 : px + 8;
        ctx.fillText(kp.label, labelX, py - 6);
      }
    });

    // Línea de hover temporal si el usuario pasa el mouse
    if (hoverTime !== null && hoverTime !== currentTime) {
      const hPxX = toPxX(hoverTime);
      if (hPxX >= padLeft && hPxX <= width - padRight) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(hPxX, padTop);
        ctx.lineTo(hPxX, height - padBottom);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Cursor Vertical Temporal Interactivo Principal
    const curPxX = toPxX(currentTime);
    ctx.save();
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(curPxX, padTop);
    ctx.lineTo(curPxX, height - padBottom);
    ctx.stroke();
    ctx.restore();

    // Cuentas de lectura sobre cada curva en t actual
    curves.forEach((curve) => {
      const yVal = curve.fn(currentTime);
      const py = toPxY(yVal);

      if (py >= padTop && py <= height - padBottom) {
        ctx.save();
        ctx.fillStyle = curve.color;
        ctx.shadowColor = curve.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(curPxX, py, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(curPxX, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });
  }, [config, currentTime, hoverTime, tMin, tMax, yMin, yMax, curves, keyPoints, xLabel, yLabel]);

  // Unidad dinámica extraída de yLabel (e.g. 'v (m/s)' -> ' m/s', 'x (m)' -> ' m')
  const yUnit = useMemo(() => {
    const match = yLabel.match(/\(([^)]+)\)/);
    return match ? ` ${match[1]}` : ' m';
  }, [yLabel]);

  // Valores instantáneos en currentTime para la barra de estado
  const currentReadouts = useMemo(() => {
    return curves.map((c) => ({
      name: c.name,
      color: c.color,
      val: c.fn(currentTime),
    }));
  }, [curves, currentTime]);

  return (
    <div className={`rounded-2xl bg-[#030712] border border-slate-800 p-4 sm:p-5 shadow-xl my-4 ${className}`}>
      {/* Header del Gráfico */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-2.5 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              {title || `Gráfico Cinemático ${yLabel.split(' ')[0]}(${xLabel.split(' ')[0]})`}
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800/60">
                Interactivo (Arrastra sobre la gráfica)
              </span>
            </h5>
            <p className="text-[11px] text-slate-400 font-mono">
              Haz clic o arrastra horizontalmente directamente sobre la gráfica para mover el cursor temporal.
            </p>
          </div>
        </div>

        {/* Leyenda de Curvas */}
        <div className="flex flex-wrap items-center gap-3">
          {curves.map((curve) => (
            <div key={curve.id} className="flex items-center gap-1.5 text-xs font-mono">
              <span className="w-3 h-1 rounded-full" style={{ backgroundColor: curve.color }} />
              <span className="text-slate-300 font-semibold">{curve.name}</span>
              {curve.katexFormula && (
                <span className="text-slate-400 text-[11px]">
                  (<KaTeXMath math={curve.katexFormula} />)
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Canvas del Gráfico con Soporte para Arrastrar y Tocar */}
      <div
        className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden border border-slate-900 bg-[#060a14] cursor-ew-resize select-none touch-none"
        onMouseDown={(e) => handlePointerDown(e.clientX)}
        onMouseMove={(e) => handlePointerMove(e.clientX)}
        onMouseUp={handlePointerUp}
        onMouseLeave={() => {
          handlePointerUp();
          setHoverTime(null);
        }}
        onTouchStart={(e) => {
          if (e.touches[0]) handlePointerDown(e.touches[0].clientX);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
        }}
        onTouchEnd={handlePointerUp}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Hint de Arrastre en la esquina */}
        <div className="absolute top-2.5 right-2.5 bg-slate-950/80 backdrop-blur-sm border border-slate-800/80 px-2 py-1 rounded text-[10px] font-mono text-slate-400 pointer-events-none">
          ↔ Clic / Arrastrar para explorar
        </div>
      </div>

      {/* Accesos directos a Puntos Notables (si existen) */}
      {keyPoints.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-cyan-400" /> Puntos clave:
          </span>
          {keyPoints.map((kp, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsPlaying(false);
                setCurrentTime(kp.t);
              }}
              className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-cyan-300 transition-colors"
            >
              {kp.label} ({kp.t}s)
            </button>
          ))}
        </div>
      )}

      {/* Barra de Controles y Telemetría Temporal */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-slate-800/60">
        {/* Controles Play / Pausa / Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 px-3 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pausar' : 'Animar Curvas'}</span>
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentTime(tMin);
            }}
            className="p-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Reiniciar a valores iniciales (t = 0)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* Slider interactivo de tiempo */}
        <div className="flex-1 min-w-[180px] max-w-xs flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400">t:</span>
          <input
            type="range"
            min={tMin}
            max={tMax}
            step={(tMax - tMin) / 200}
            value={currentTime}
            onChange={(e) => {
              setIsPlaying(false);
              setCurrentTime(parseFloat(e.target.value));
            }}
            className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-300 min-w-[48px] text-right">
            {currentTime.toFixed(2)}s
          </span>
        </div>

        {/* Telemetría Instantánea de los móviles en t */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {currentReadouts.map((rd, i) => (
            <div
              key={i}
              className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: rd.color }} />
              <span className="text-slate-400">{rd.name}:</span>
              <span className="font-bold text-slate-200">
                {isNaN(rd.val) ? '—' : `${rd.val.toFixed(1)}${yUnit}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
