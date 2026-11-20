import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';
import { StepGraphConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, TrendingUp, Sparkles } from 'lucide-react';
import { KaTeXMath } from './KaTeXMath';
import { useTheme } from '@/context/ThemeContext';

const adaptCurveColorForTheme = (hex: string, isDark: boolean): string => {
  if (isDark) return hex;
  const low = hex.toLowerCase();
  if (low === '#facc15' || low === '#fde047' || low === '#fbbf24' || low === '#fef08a') return '#b45309';
  if (low === '#34d399' || low === '#4ade80') return '#047857';
  if (low === '#38bdf8' || low === '#22d3ee' || low === '#60a5fa') return '#0369a1';
  if (low === '#f87171' || low === '#fb7185') return '#be123c';
  if (low === '#ffffff' || low === '#f8fafc' || low === '#e2e8f0') return '#0f172a';
  return hex;
};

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

function getPlotPads(canvasWidth: number): { padLeft: number; padRight: number } {
  return canvasWidth < 360
    ? { padLeft: 48, padRight: 18 }
    : { padLeft: 60, padRight: 35 };
}

export const KinematicGraphPlot: React.FC<KinematicGraphPlotProps> = ({ config, className = '' }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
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
  const [resizeTick, setResizeTick] = useState<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setResizeTick((t) => t + 1));
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  // Mapea la posición X del cursor (mouse o touch) a tiempo físico t
  const getTimeFromClientX = useCallback(
    (clientX: number): number => {
      const canvas = canvasRef.current;
      if (!canvas) return tMin;
      const rect = canvas.getBoundingClientRect();
      const { padLeft, padRight } = getPlotPads(rect.width);
      const plotW = Math.max(1, rect.width - padLeft - padRight);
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
    if (!isPlaying) return;
    let animId: number;
    let lastTime: number | null = null;

    const animate = (timestamp: number) => {
      if (lastTime === null) lastTime = timestamp;
      const dt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;

      setCurrentTime((prev) => {
        const next = prev + dt * ((tMax - tMin) / 12); // Recorrido completo en ~12 segundos
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });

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
    const { padLeft, padRight } = getPlotPads(width);
    const padTop = 30;
    const padBottom = 45;

    const plotW = Math.max(10, width - padLeft - padRight);
    const plotH = Math.max(10, height - padTop - padBottom);

    // Funciones de proyección (Mapeo Plano Físico -> Píxeles)
    const toPxX = (t: number) => padLeft + ((t - tMin) / Math.max(0.001, tMax - tMin)) * plotW;
    const toPxY = (y: number) => height - padBottom - ((y - yMin) / Math.max(0.001, yMax - yMin)) * plotH;

    // Fondo adaptativo según modo claro/oscuro
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Cuadrícula sutil
    ctx.lineWidth = 1;
    ctx.strokeStyle = isDark ? 'rgba(30, 41, 59, 0.45)' : 'rgba(203, 213, 225, 0.7)';

    // Líneas verticales t adaptativas
    const tSpan = Math.max(0.001, tMax - tMin);
    const targetTTicks = Math.max(3, Math.min(8, Math.floor(plotW / 70)));
    const tStep = getNiceStep(tSpan, targetTTicks);
    let lastTickRightX = -Infinity;
    for (let t = Math.ceil(tMin / tStep) * tStep; t <= tMax + 0.0001; t += tStep) {
      const px = toPxX(t);
      ctx.beginPath();
      ctx.moveTo(px, padTop);
      ctx.lineTo(px, height - padBottom);
      ctx.stroke();

      // Etiqueta eje t (sin solapes en anchos compactos)
      ctx.fillStyle = isDark ? '#64748b' : '#475569';
      ctx.font = width < 360 ? '9px monospace' : '10px monospace';
      ctx.textAlign = 'center';
      const lbl = `${formatTick(t)}s`;
      const tw = ctx.measureText(lbl).width;
      if (px - tw / 2 >= lastTickRightX + 4 && px + tw / 2 <= width - 4) {
        ctx.fillText(lbl, px, height - padBottom + 16);
        lastTickRightX = px + tw / 2;
      }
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
      ctx.fillStyle = isDark ? '#64748b' : '#475569';
      ctx.font = width < 360 ? '9px monospace' : '10px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(formatTick(y), padLeft - 6, py + 3);
    }

    // Ejes Cartesiano Principales
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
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
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.7)' : 'rgba(51, 65, 85, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(padLeft, zeroY);
      ctx.lineTo(width - padRight + 15, zeroY);
      ctx.stroke();
      ctx.restore();
    }

    // Flecha eje Y
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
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
    ctx.fillStyle = isDark ? '#cbd5e1' : '#0f172a';
    ctx.font = width < 360 ? 'bold 10px system-ui, sans-serif' : 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(xLabel, Math.min(width - 6, width - padRight + 8), height - padBottom + 32);

    ctx.save();
    ctx.translate(width < 360 ? 11 : padLeft - 42, padTop + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();

    // Trazar Curvas de Movimiento
    curves.forEach((curve) => {
      const drawColor = adaptCurveColorForTheme(curve.color, isDark);
      ctx.save();
      ctx.strokeStyle = drawColor;
      ctx.lineWidth = 2.5;

      // Resplandor neón solo en modo oscuro
      ctx.shadowColor = isDark ? drawColor : 'transparent';
      ctx.shadowBlur = isDark ? 6 : 0;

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

    // Dibujar Puntos Clave Notables en 2 pasadas: 1) puntos + reserva de área, 2) etiquetas sin pisar puntos ni otras etiquetas
    const placedKeyBoxes: Array<{ x: number; y: number; w: number; h: number }> = [];
    const visibleKps: Array<{ kp: (typeof keyPoints)[number]; px: number; py: number; ptColor: string }> = [];
    keyPoints.forEach((kp) => {
      const px = toPxX(kp.t);
      const py = toPxY(kp.val);

      if (px >= padLeft && px <= width - padRight && py >= padTop && py <= height - padBottom) {
        const ptColor = adaptCurveColorForTheme(kp.color || '#34d399', isDark);

        // Líneas punteadas a los ejes
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(71, 85, 105, 0.35)';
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
        ctx.shadowColor = isDark ? ptColor : 'transparent';
        ctx.shadowBlur = isDark ? 10 : 0;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Zona de exclusión alrededor del punto para que ninguna etiqueta tape otro vértice/cruce
        placedKeyBoxes.push({ x: px - 8, y: py - 8, w: 16, h: 16 });
        visibleKps.push({ kp, px, py, ptColor });
      }
    });

    visibleKps.forEach(({ kp, px, py, ptColor }) => {
        // Etiqueta del punto (anti-colisión respecto a puntos clave y otras etiquetas)
        ctx.save();
        ctx.font = width < 420 ? 'bold 9px monospace' : 'bold 10px monospace';
        let textW = ctx.measureText(kp.label).width;
        if (textW + 10 > plotW - 8) {
          ctx.font = 'bold 8px monospace';
          textW = ctx.measureText(kp.label).width;
        }
        const boxW = Math.min(plotW - 8, textW + 10);
        const boxH = width < 420 ? 15 : 16;
        const preferRight = px <= width * 0.65;
        const candOffsets: Array<[number, number]> = preferRight
          ? [
              [8, -boxH - 4],
              [-boxW - 8, -boxH - 4],
              [8, 6],
              [-boxW - 8, 6],
              [8, -boxH * 2 - 10],
              [8, boxH + 12],
              [-boxW - 8, -boxH * 2 - 10],
              [-boxW - 8, boxH + 12],
            ]
          : [
              [-boxW - 8, -boxH - 4],
              [8, -boxH - 4],
              [-boxW - 8, 6],
              [8, 6],
              [-boxW - 8, -boxH * 2 - 10],
              [-boxW - 8, boxH + 12],
              [8, -boxH * 2 - 10],
              [8, boxH + 12],
            ];

        const minRx = padLeft + 4;
        const maxRx = Math.max(minRx, width - padRight - boxW - 4);
        const minRy = padTop + 4;
        const maxRy = Math.max(minRy, height - padBottom - boxH - 4);

        const hitsPlaced = (cand: { x: number; y: number; w: number; h: number }) =>
          placedKeyBoxes.some(
            (b) =>
              !(
                cand.x + cand.w + 4 <= b.x ||
                b.x + b.w + 4 <= cand.x ||
                cand.y + cand.h + 4 <= b.y ||
                b.y + b.h + 4 <= cand.y
              )
          );

        let chosen = {
          x: Math.max(minRx, Math.min(maxRx, px + candOffsets[0][0])),
          y: Math.max(minRy, Math.min(maxRy, py + candOffsets[0][1])),
          w: boxW,
          h: boxH,
        };
        let foundFree = false;
        for (const [dx, dy] of candOffsets) {
          const rx = Math.max(minRx, Math.min(maxRx, px + dx));
          const ry = Math.max(minRy, Math.min(maxRy, py + dy));
          const cand = { x: rx, y: ry, w: boxW, h: boxH };
          if (!hitsPlaced(cand)) {
            chosen = cand;
            foundFree = true;
            break;
          }
        }
        if (!foundFree) {
          let bestDist = Infinity;
          const xAnchors = [
            Math.max(minRx, Math.min(maxRx, px - boxW / 2)),
            Math.max(minRx, Math.min(maxRx, px + 8)),
            Math.max(minRx, Math.min(maxRx, px - boxW - 8)),
            minRx,
            maxRx,
          ];
          for (let ry = minRy; ry <= maxRy; ry += boxH + 4) {
            for (const rx of xAnchors) {
              const cand = { x: rx, y: ry, w: boxW, h: boxH };
              if (!hitsPlaced(cand)) {
                const dist = Math.hypot(cand.x + boxW / 2 - px, cand.y + boxH / 2 - py);
                if (dist < bestDist) {
                  bestDist = dist;
                  chosen = cand;
                  foundFree = true;
                }
              }
            }
          }
        }
        placedKeyBoxes.push(chosen);

        // Línea guía sutil si el rótulo fue desplazado
        const nearX = Math.max(chosen.x, Math.min(chosen.x + chosen.w, px));
        const nearY = Math.max(chosen.y, Math.min(chosen.y + chosen.h, py));
        if (Math.hypot(nearX - px, nearY - py) > 10) {
          ctx.strokeStyle = ptColor;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 2]);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(nearX, nearY);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.globalAlpha = 1;
        }

        // Fondo compacto para legibilidad sobre curvas/grilla
        ctx.fillStyle = isDark ? 'rgba(13, 17, 23, 0.86)' : 'rgba(255, 255, 255, 0.90)';
        ctx.beginPath();
        ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 4);
        ctx.fill();

        ctx.fillStyle = ptColor;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(kp.label, chosen.x + 5, chosen.y + chosen.h / 2 + 0.5);
        ctx.restore();
    });

    // Línea de hover temporal si el usuario pasa el mouse
    if (hoverTime !== null && hoverTime !== currentTime) {
      const hPxX = toPxX(hoverTime);
      if (hPxX >= padLeft && hPxX <= width - padRight) {
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(15, 23, 42, 0.25)';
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
    ctx.strokeStyle = isDark ? '#facc15' : '#d97706';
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
      const dotColor = adaptCurveColorForTheme(curve.color, isDark);

      if (py >= padTop && py <= height - padBottom) {
        ctx.save();
        ctx.fillStyle = dotColor;
        ctx.shadowColor = isDark ? dotColor : 'transparent';
        ctx.shadowBlur = isDark ? 8 : 0;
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
  }, [config, currentTime, hoverTime, tMin, tMax, yMin, yMax, curves, keyPoints, xLabel, yLabel, isDark, resizeTick]);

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
    <div className={`rounded-2xl bg-white dark:bg-[#030712] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-md dark:shadow-xl my-4 transition-colors ${className}`}>
      {/* Header del Gráfico */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-2.5 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-cyan-500/10 border border-sky-200 dark:border-cyan-500/30 flex items-center justify-center text-sky-600 dark:text-cyan-400">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
              {title || `Gráfico Cinemático ${yLabel.split(' ')[0]}(${xLabel.split(' ')[0]})`}
              <span className="text-[10px] font-mono text-sky-700 dark:text-cyan-400 bg-sky-50 dark:bg-cyan-950 px-2 py-0.5 rounded border border-sky-200 dark:border-cyan-800/60">
                Interactivo (Arrastra sobre la gráfica)
              </span>
            </h5>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 font-mono">
              Haz clic o arrastra horizontalmente directamente sobre la gráfica para mover el cursor temporal.
            </p>
          </div>
        </div>

        {/* Leyenda de Curvas */}
        <div className="flex flex-wrap items-center gap-3">
          {curves.map((curve) => {
            const swatchColor = adaptCurveColorForTheme(curve.color, isDark);
            return (
              <div key={curve.id} className="flex items-center gap-1.5 text-xs font-mono">
                <span className="w-3 h-1 rounded-full" style={{ backgroundColor: swatchColor }} />
                <span className="text-slate-800 dark:text-slate-300 font-semibold">{curve.name}</span>
                {curve.katexFormula && (
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">
                    (<KaTeXMath math={curve.katexFormula} />)
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Canvas del Gráfico con Soporte para Arrastrar y Tocar */}
      <div
        className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-[#060a14] cursor-ew-resize select-none touch-none transition-colors duration-300"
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
      </div>

      {/* Accesos directos a Puntos Notables (si existen) */}
      {keyPoints.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-sky-600 dark:text-cyan-400" /> Puntos clave:
          </span>
          {keyPoints.map((kp, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsPlaying(false);
                setCurrentTime(kp.t);
              }}
              className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-cyan-300 transition-colors"
            >
              {kp.label} ({kp.t}s)
            </button>
          ))}
        </div>
      )}

      {/* Barra de Controles y Telemetría Temporal */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-slate-200 dark:border-slate-800/60">
        {/* Controles Play / Pausa / Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 px-3 rounded-lg bg-sky-50 dark:bg-cyan-500/20 hover:bg-sky-100 dark:hover:bg-cyan-500/30 border border-sky-300 dark:border-cyan-500/40 text-sky-700 dark:text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pausar' : 'Animar Curvas'}</span>
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentTime(tMin);
            }}
            className="p-1.5 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Reiniciar a valores iniciales (t = 0)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* Slider interactivo de tiempo */}
        <div className="flex-1 min-w-[180px] max-w-xs flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">t:</span>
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
            className="w-full accent-sky-600 dark:accent-cyan-400 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 min-w-[48px] text-right">
            {currentTime.toFixed(2)}s
          </span>
        </div>

        {/* Telemetría Instantánea de los móviles en t */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {currentReadouts.map((rd, i) => (
            <div
              key={i}
              className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: adaptCurveColorForTheme(rd.color, isDark) }} />
              <span className="text-slate-600 dark:text-slate-400">{rd.name}:</span>
              <span className="font-bold text-slate-900 dark:text-slate-200">
                {isNaN(rd.val) ? '—' : `${rd.val.toFixed(1)}${yUnit}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
