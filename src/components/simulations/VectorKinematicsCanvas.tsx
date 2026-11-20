import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Play, Pause, RotateCcw, Compass, Sparkles, Navigation } from 'lucide-react';
import { VectorKinematicsSimulationConfig } from '@/types/exercise';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { drawVectorArrow } from '@/components/simulations/dinamica/VectorUtils';

interface VectorKinematicsCanvasProps {
  config?: VectorKinematicsSimulationConfig;
}

export const VectorKinematicsCanvas: React.FC<VectorKinematicsCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const ax = config?.pointAX ?? 2;
  const ay = config?.pointAY ?? 4;
  const bx = config?.pointBX ?? 10;
  const by = config?.pointBY ?? 14;
  const totalTime = config?.deltaT ?? 10;

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showPositionVectors, setShowPositionVectors] = useState<boolean>(false);
  const [showDisplacement, setShowDisplacement] = useState<boolean>(true);
  const [showVelocityVectors, setShowVelocityVectors] = useState<boolean>(true);
  const [showAcceleration, setShowAcceleration] = useState<boolean>(true);
  const [showComponents] = useState<boolean>(true);

  useEffect(() => {
    let animId: number;
    let lastStamp: number | null = null;

    const animate = (timestamp: number) => {
      if (lastStamp !== null && isPlaying) {
        const dt = (timestamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 1.5;
          if (next >= totalTime) {
            setIsPlaying(false);
            return totalTime;
          }
          return next;
        });
      }
      lastStamp = timestamp;
      if (isPlaying) {
        animId = requestAnimationFrame(animate);
      }
    };

    if (isPlaying) {
      animId = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, totalTime]);

  const getSplinePoint = (tSec: number) => {
    const s = Math.max(0, Math.min(1, tSec / totalTime));
    const s2 = s * s;
    const s3 = s2 * s;

    const h00 = 2 * s3 - 3 * s2 + 1;
    const h10 = s3 - 2 * s2 + s;
    const h01 = -2 * s3 + 3 * s2;
    const h11 = s3 - s2;

    const txA = 0 * totalTime;
    const tyA = 3 * totalTime;
    const txB = 3 * totalTime;
    const tyB = 0 * totalTime;

    const x = h00 * ax + h10 * txA + h01 * bx + h11 * txB;
    const y = h00 * ay + h10 * tyA + h01 * by + h11 * tyB;

    const dh00 = 6 * s2 - 6 * s;
    const dh10 = 3 * s2 - 4 * s + 1;
    const dh01 = -6 * s2 + 6 * s;
    const dh11 = 3 * s2 - 2 * s;

    const vx = (dh00 * ax + dh10 * txA + dh01 * bx + dh11 * txB) / totalTime;
    const vy = (dh00 * ay + dh10 * tyA + dh01 * by + dh11 * tyB) / totalTime;

    return { x, y, vx, vy };
  };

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
    const isCompact = width < 440;
    (ctx as unknown as { __isDark?: boolean }).__isDark = isDark;

    // Sistema de mundo con margen extra arriba y a la derecha para v_B y rótulos
    const worldMinX = -1.5;
    const worldMaxX = 14.8;
    const worldMinY = -1.5;
    const worldMaxY = 17.2;

    const padLeft = isCompact ? 34 : 52;
    const padRight = isCompact ? 24 : 36;
    const padTop = 42;
    const padBottom = 34;

    const scaleX = (width - padLeft - padRight) / (worldMaxX - worldMinX);
    const scaleY = (height - padTop - padBottom) / (worldMaxY - worldMinY);
    const scale = Math.min(scaleX, scaleY);

    const usedW = (worldMaxX - worldMinX) * scale;
    const usedH = (worldMaxY - worldMinY) * scale;
    const leftEdge = padLeft + Math.max(0, (width - padLeft - padRight - usedW) / 2);
    const topEdge = padTop + Math.max(0, (height - padTop - padBottom - usedH) / 2);

    const originPxX = leftEdge + (0 - worldMinX) * scale;
    const originPxY = topEdge + (worldMaxY - 0) * scale;

    const toPxX = (xM: number) => originPxX + xM * scale;
    const toPxY = (yM: number) => originPxY - yM * scale;

    // Fondo completo (reinicia estado frame de canvasLayoutGuard y check_canvas.js)
    ctx.fillStyle = isDark ? '#090d16' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Nota superior derecha totalmente despejada
    ctx.save();
    ctx.font = 'italic 10px Inter, sans-serif';
    ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.85)' : '#475569';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      width >= 520 ? 'Trayectoria ilustrativa (no definida por la guía)' : 'Trayectoria ilustrativa',
      width - 12,
      16
    );
    ctx.restore();

    // Grilla cartesiana adaptativa
    const tickStep = isCompact ? 4 : 2;
    ctx.lineWidth = 1;
    for (let x = 0; x <= 14; x += 1) {
      const px = toPxX(x);
      ctx.strokeStyle =
        x % tickStep === 0
          ? isDark
            ? 'rgba(51, 65, 85, 0.5)'
            : 'rgba(148, 163, 184, 0.45)'
          : isDark
          ? 'rgba(51, 65, 85, 0.2)'
          : 'rgba(203, 213, 225, 0.45)';
      ctx.beginPath();
      ctx.moveTo(px, toPxY(worldMinY));
      ctx.lineTo(px, toPxY(worldMaxY));
      ctx.stroke();

      if (x > 0 && x <= 12 && x % tickStep === 0) {
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(`${x}m`, px, originPxY + 6);
      }
    }

    for (let y = 0; y <= 16; y += 1) {
      const py = toPxY(y);
      ctx.strokeStyle =
        y % tickStep === 0
          ? isDark
            ? 'rgba(51, 65, 85, 0.5)'
            : 'rgba(148, 163, 184, 0.45)'
          : isDark
          ? 'rgba(51, 65, 85, 0.2)'
          : 'rgba(203, 213, 225, 0.45)';
      ctx.beginPath();
      ctx.moveTo(toPxX(worldMinX), py);
      ctx.lineTo(toPxX(worldMaxX), py);
      ctx.stroke();

      if (y > 0 && y <= 16 && y % tickStep === 0) {
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = '10px monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${y}m`, originPxX - 7, py);
      }
    }

    // Ejes X e Y con puntas de flecha
    const drawAxis = (x1: number, y1: number, x2: number, y2: number) => {
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 9 * Math.cos(angle - Math.PI / 6), y2 - 9 * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - 9 * Math.cos(angle + Math.PI / 6), y2 - 9 * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
    };

    const xTip = toPxX(13.8);
    const yTip = toPxY(16.6);
    drawAxis(originPxX, originPxY, xTip, originPxY);
    drawAxis(originPxX, originPxY, originPxX, yTip);

    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('X (m)', Math.min(width - 6, xTip), originPxY - 7);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('Y (m)', originPxX, Math.max(16, yTip - 6));

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('(0,0)', originPxX - 5, originPxY + 6);

    // Curva de trayectoria suave ilustrativa
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let step = 0; step <= 100; step++) {
      const tSample = (step / 100) * totalTime;
      const pt = getSplinePoint(tSample);
      const px = toPxX(pt.x);
      const py = toPxY(pt.y);
      if (step === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Catetos Δx y Δy del desplazamiento
    if (showDisplacement && showComponents) {
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(52, 211, 153, 0.4)' : 'rgba(5, 150, 105, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(toPxX(ax), toPxY(ay));
      ctx.lineTo(toPxX(bx), toPxY(ay));
      ctx.lineTo(toPxX(bx), toPxY(by));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('Δx = +8 m', toPxX((ax + bx) / 2), toPxY(ay) + 8);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('Δy = +10 m', toPxX(bx) + 8, toPxY((ay + by) / 2));
      ctx.restore();
    }

    // Puntos clave A y B con etiqueta nítida sin cajas intrusivas
    const drawPointMarker = (
      xM: number,
      yM: number,
      text: string,
      color: string,
      align: CanvasTextAlign,
      baseline: CanvasTextBaseline,
      ox: number,
      oy: number
    ) => {
      const px = toPxX(xM);
      const py = toPxY(yM);

      const grad = ctx.createRadialGradient(px, py, 2, px, py, 13);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.font = 'bold 11px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = isDark ? color : color === '#38bdf8' ? '#0369a1' : '#4338ca';
      ctx.textAlign = align;
      ctx.textBaseline = baseline;
      ctx.fillText(text, px + ox, py + oy);
      ctx.restore();
    };

    drawPointMarker(ax, ay, 'A(2, 4)', '#38bdf8', 'right', 'bottom', -8, -10);
    drawPointMarker(bx, by, 'B(10, 14)', '#818cf8', 'center', 'bottom', 0, -10);

    // Partícula animada + estela
    const cur = getSplinePoint(time);
    const curPx = toPxX(cur.x);
    const curPy = toPxY(cur.y);

    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    const trailSteps = 25;
    for (let i = 0; i <= trailSteps; i++) {
      const tSample = (i / trailSteps) * time;
      const pt = getSplinePoint(tSample);
      const px = toPxX(pt.x);
      const py = toPxY(pt.y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const probeGrad = ctx.createRadialGradient(curPx, curPy, 2, curPx, curPy, 16);
    probeGrad.addColorStop(0, '#38bdf8');
    probeGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.4)');
    probeGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = probeGrad;
    ctx.beginPath();
    ctx.arc(curPx, curPy, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(curPx, curPy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Vectores físicos con motor de cero superposición en 2 pasadas + subíndices tipográficos
    if (showPositionVectors) {
      drawVectorArrow(ctx, originPxX, originPxY, toPxX(ax), toPxY(ay), isDark ? '#38bdf8' : '#0284c7', 'r_A', {
        dashed: true,
        lineWidth: 2,
        labelPosition: 'below',
        labelOffset: 12,
        subLabel: isCompact ? undefined : '(2î + 4ĵ) m',
      });
      drawVectorArrow(ctx, originPxX, originPxY, toPxX(bx), toPxY(by), isDark ? '#818cf8' : '#4f46e5', 'r_B', {
        dashed: true,
        lineWidth: 2,
        labelPosition: 'left',
        labelOffset: 14,
        subLabel: isCompact ? undefined : '(10î + 14ĵ) m',
      });
    }

    if (showDisplacement) {
      drawVectorArrow(ctx, toPxX(ax), toPxY(ay), toPxX(bx), toPxY(by), isDark ? '#34d399' : '#059669', 'Δr', {
        lineWidth: 3,
        labelPosition: 'right',
        labelOffset: 14,
        subLabel: isCompact ? '12,81 m' : '(8î + 10ĵ) m',
      });
    }

    if (showVelocityVectors) {
      const vScale = 1.15;
      drawVectorArrow(
        ctx,
        toPxX(ax),
        toPxY(ay),
        toPxX(ax),
        toPxY(ay + 3 * vScale),
        isDark ? '#fbbf24' : '#d97706',
        'v_A',
        {
          lineWidth: 2.5,
          labelPosition: 'left',
          labelOffset: 12,
          subLabel: isCompact ? undefined : '3ĵ m/s',
        }
      );

      drawVectorArrow(
        ctx,
        toPxX(bx),
        toPxY(by),
        toPxX(bx + 3 * vScale),
        toPxY(by),
        isDark ? '#fbbf24' : '#d97706',
        'v_B',
        {
          lineWidth: 2.5,
          labelPosition: 'below',
          labelOffset: 14,
          subLabel: isCompact ? undefined : '3î m/s',
        }
      );

      if (time > 0.25 && time < totalTime - 0.25) {
        const curVmag = Math.hypot(cur.vx, cur.vy);
        if (curVmag > 0.05) {
          drawVectorArrow(
            ctx,
            curPx,
            curPy,
            toPxX(cur.x + (cur.vx / curVmag) * 2.5),
            toPxY(cur.y + (cur.vy / curVmag) * 2.5),
            isDark ? '#facc15' : '#ca8a04',
            'v(t)',
            {
              lineWidth: 2.5,
              labelPosition: 'above',
              labelOffset: 12,
              subLabel: isCompact ? undefined : `${curVmag.toFixed(1)} m/s`,
            }
          );
        }
      }
    }

    if (showAcceleration) {
      const midPt = getSplinePoint(5);
      const aScale = 8;
      drawVectorArrow(
        ctx,
        toPxX(midPt.x),
        toPxY(midPt.y),
        toPxX(midPt.x + 0.3 * aScale),
        toPxY(midPt.y - 0.3 * aScale),
        isDark ? '#f87171' : '#e11d48',
        'a_m',
        {
          lineWidth: 2.5,
          labelPosition: 'end',
          labelOffset: 14,
          subLabel: isCompact ? undefined : '(0,3î - 0,3ĵ) m/s²',
        }
      );
    }
  }, [
    time,
    ax,
    ay,
    bx,
    by,
    totalTime,
    showPositionVectors,
    showDisplacement,
    showVelocityVectors,
    showAcceleration,
    showComponents,
    isDark,
    resizeTick,
  ]);

  const currentPt = getSplinePoint(time);
  const speed = Math.hypot(currentPt.vx, currentPt.vy);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-sky-700 dark:text-cyan-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
              <span>Plano Cartesiano X-Y: Desplazamiento, Velocidad y Aceleración Media</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-sky-700 dark:text-cyan-300 border border-cyan-500/30">
                1:1 Vectorial
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Evolución temporal continua entre A(2 m, 4 m) y B(10 m, 14 m) con vectores cinemáticos rigurosos.
            </p>
          </div>
        </div>

        {/* Toggles con tipografía KaTeX sin glifos rotos */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setShowDisplacement(!showDisplacement)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
              showDisplacement
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            <KaTeXMath math="\Delta\vec{r}" />
            <span>Desplazamiento</span>
          </button>
          <button
            type="button"
            onClick={() => setShowVelocityVectors(!showVelocityVectors)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
              showVelocityVectors
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            <KaTeXMath math="\vec{v}" />
            <span>Velocidades</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAcceleration(!showAcceleration)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
              showAcceleration
                ? 'bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            <KaTeXMath math="\vec{a}_m" />
            <span>Aceleración Media</span>
          </button>
          <button
            type="button"
            onClick={() => setShowPositionVectors(!showPositionVectors)}
            className={`px-2.5 py-1 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
              showPositionVectors
                ? 'bg-cyan-500/15 border-cyan-500/30 text-sky-700 dark:text-cyan-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            <KaTeXMath math="\vec{r}_A / \vec{r}_B" />
            <span>Posición</span>
          </button>
        </div>
      </div>

      {/* Lienzo físico limpio sin paneles HTML superpuestos */}
      <div className="relative w-full h-[460px] sm:h-[520px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Tarjetas de Telemetría y Resultados fuera del área gráfica */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          data-audit-card="sim-telemetry"
          className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl text-xs space-y-1.5 overflow-hidden"
        >
          <div className="font-mono text-[11px] text-sky-700 dark:text-cyan-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Telemetría Instantánea</span>
          </div>
          <div className="font-mono text-slate-700 dark:text-slate-300 space-y-1">
            <div>
              Tiempo: <span className="text-sky-700 dark:text-cyan-300 font-semibold">{time.toFixed(2)} s</span> / {totalTime} s
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <span>Posición</span>
              <KaTeXMath math="\vec{r}(t):" />
              <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                ({currentPt.x.toFixed(2)} î + {currentPt.y.toFixed(2)} ĵ) m
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <span>Velocidad</span>
              <KaTeXMath math="\vec{v}(t):" />
              <span className="text-amber-700 dark:text-amber-300 font-semibold">
                ({currentPt.vx.toFixed(2)} î + {currentPt.vy.toFixed(2)} ĵ) m/s
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <span>Rapidez</span>
              <KaTeXMath math="|\vec{v}|:" />
              <span className="text-amber-700 dark:text-amber-200 font-semibold">{speed.toFixed(2)} m/s</span>
            </div>
          </div>
        </div>

        <div
          data-audit-card="sim-results"
          className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl text-xs space-y-1.5 overflow-hidden"
        >
          <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400 shrink-0" />
            <span>Resultados Oficiales (Cátedra UTN)</span>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 max-w-full overflow-x-auto overflow-y-hidden py-0.5">
              <KaTeXMath math="\Delta\vec{r} = 8\,\check{i} + 10\,\check{j}\text{ m}" />
            </div>
            <div className="font-mono text-[11px] text-amber-700 dark:text-amber-400 max-w-full overflow-x-auto overflow-y-hidden py-0.5">
              <KaTeXMath math="\vec{v}_m = 0{,}8\,\check{i} + 1\,\check{j}\text{ m/s}" />
            </div>
            <div className="font-mono text-[11px] text-rose-700 dark:text-rose-400 max-w-full overflow-x-auto overflow-y-hidden py-0.5">
              <KaTeXMath math="\vec{a}_m = 0{,}3\,\check{i} - 0{,}3\,\check{j}\text{ m/s}^2" />
            </div>
          </div>
        </div>
      </div>

      {/* Controles interactivos y línea temporal */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50/90 dark:bg-slate-950/70 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2.5 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold'
                : 'bg-cyan-600 hover:bg-cyan-500 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Reiniciar a t = 0 s"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reiniciar</span>
          </button>
        </div>

        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 min-w-[45px]">
            {time.toFixed(1)} s
          </span>
          <input
            type="range"
            min="0"
            max={totalTime}
            step="0.05"
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-cyan-500 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
          />
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 shrink-0">
            {totalTime} s
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-cyan-50 dark:bg-cyan-950 border border-cyan-200 dark:border-cyan-800 text-sky-700 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900 transition-colors cursor-pointer"
          >
            Punto A (t=0)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTime(5);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Medio (t=5s)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTime(10);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors cursor-pointer"
          >
            Punto B (t=10s)
          </button>
        </div>
      </div>
    </div>
  );
};
