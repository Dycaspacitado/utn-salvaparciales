import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Play, Pause, RotateCcw, Compass, Eye, Sparkles, Navigation } from 'lucide-react';
import { VectorKinematicsSimulationConfig } from '@/types/exercise';

interface VectorKinematicsCanvasProps {
  config?: VectorKinematicsSimulationConfig;
}

export const VectorKinematicsCanvas: React.FC<VectorKinematicsCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Initial parameters
  const ax = config?.pointAX ?? 2;
  const ay = config?.pointAY ?? 4;
  const bx = config?.pointBX ?? 10;
  const by = config?.pointBY ?? 14;
  const totalTime = config?.deltaT ?? 10; // 10 s

  // Interactive states
  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showPositionVectors, setShowPositionVectors] = useState<boolean>(false);
  const [showDisplacement, setShowDisplacement] = useState<boolean>(true);
  const [showVelocityVectors, setShowVelocityVectors] = useState<boolean>(true);
  const [showAcceleration, setShowAcceleration] = useState<boolean>(true);
  const [showComponents, setShowComponents] = useState<boolean>(true);

  // Animation loop
  useEffect(() => {
    let animId: number;
    let lastStamp: number | null = null;

    const animate = (timestamp: number) => {
      if (lastStamp !== null && isPlaying) {
        const dt = (timestamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 1.5; // Slightly accelerated for smooth playback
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

  // Cubic Hermite Spline calculation between A(2,4) with vA(0,3) and B(10,14) with vB(3,0)
  // Scale tangents to match time span T = 10 s
  const getSplinePoint = (tSec: number) => {
    const s = Math.max(0, Math.min(1, tSec / totalTime));
    const s2 = s * s;
    const s3 = s2 * s;

    // Hermite basis functions
    const h00 = 2 * s3 - 3 * s2 + 1;
    const h10 = s3 - 2 * s2 + s;
    const h01 = -2 * s3 + 3 * s2;
    const h11 = s3 - s2;

    // Tangent vectors scaled by deltaT
    const txA = 0 * totalTime; // vA_x = 0
    const tyA = 3 * totalTime; // vA_y = 30
    const txB = 3 * totalTime; // vB_x = 30
    const tyB = 0 * totalTime; // vB_y = 0

    const x = h00 * ax + h10 * txA + h01 * bx + h11 * txB;
    const y = h00 * ay + h10 * tyA + h01 * by + h11 * tyB;

    // Derivatives for instantaneous tangent velocity
    const dh00 = 6 * s2 - 6 * s;
    const dh10 = 3 * s2 - 4 * s + 1;
    const dh01 = -6 * s2 + 6 * s;
    const dh11 = 3 * s2 - 2 * s;

    const vx = (dh00 * ax + dh10 * txA + dh01 * bx + dh11 * txB) / totalTime;
    const vy = (dh00 * ay + dh10 * tyA + dh01 * by + dh11 * tyB) / totalTime;

    return { x, y, vx, vy };
  };

  // Canvas render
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

    // Coordinate mapping: Physical world (x: -1 to 13 m, y: -1 to 16 m)
    const worldMinX = -1.5;
    const worldMaxX = 13.5;
    const worldMinY = -1.5;
    const worldMaxY = 16.5;

    const padding = 55;
    const scaleX = (width - padding * 2) / (worldMaxX - worldMinX);
    const scaleY = (height - padding * 2) / (worldMaxY - worldMinY);
    const scale = Math.min(scaleX, scaleY);

    const originPxX = padding + (0 - worldMinX) * scale;
    const originPxY = height - padding - (0 - worldMinY) * scale;

    const toPxX = (xM: number) => originPxX + xM * scale;
    const toPxY = (yM: number) => originPxY - yM * scale;

    // Background
    ctx.fillStyle = isDark ? '#090d16' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Subtle Cartesian Grid
    ctx.lineWidth = 1;
    for (let x = 0; x <= 13; x += 1) {
      const px = toPxX(x);
      ctx.strokeStyle = x % 2 === 0 ? 'rgba(51, 65, 85, 0.45)' : 'rgba(51, 65, 85, 0.18)';
      ctx.beginPath();
      ctx.moveTo(px, toPxY(worldMinY));
      ctx.lineTo(px, toPxY(worldMaxY));
      ctx.stroke();

      if (x % 2 === 0 && x >= 0) {
        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${x}m`, px, originPxY + 16);
      }
    }

    for (let y = 0; y <= 16; y += 1) {
      const py = toPxY(y);
      ctx.strokeStyle = y % 2 === 0 ? 'rgba(51, 65, 85, 0.45)' : 'rgba(51, 65, 85, 0.18)';
      ctx.beginPath();
      ctx.moveTo(toPxX(worldMinX), py);
      ctx.lineTo(toPxX(worldMaxX), py);
      ctx.stroke();

      if (y % 2 === 0 && y > 0) {
        ctx.fillStyle = '#64748b';
        ctx.font = '10px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${y}m`, originPxX - 8, py + 3);
      }
    }

    // Coordinate Axes (X and Y) with glowing arrows
    const drawAxis = (x1: number, y1: number, x2: number, y2: number, label: string) => {
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Arrowhead
      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 10 * Math.cos(angle - Math.PI / 6), y2 - 10 * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - 10 * Math.cos(angle + Math.PI / 6), y2 - 10 * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 12px monospace';
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.textAlign = 'center';
      ctx.fillText(label, x2 + (angle === 0 ? 14 : 0), y2 - (angle === -Math.PI / 2 ? 10 : 0));
    };

    drawAxis(originPxX, originPxY, toPxX(13), originPxY, 'X (m)');
    drawAxis(originPxX, originPxY, originPxX, toPxY(16), 'Y (m)');

    // Origin label (0,0)
    ctx.fillStyle = '#64748b';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('(0,0)', originPxX - 6, originPxY + 14);

    // Helper: draw arrow vector
    const drawVector = (
      fromX: number,
      fromY: number,
      toX: number,
      toY: number,
      color: string,
      label: string,
      dash: number[] = [],
      widthLine: number = 2.5
    ) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = widthLine;
      if (dash.length > 0) ctx.setLineDash(dash);

      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.stroke();
      ctx.setLineDash([]);

      const angle = Math.atan2(toY - fromY, toX - fromX);
      const headLen = 10;
      ctx.beginPath();
      ctx.moveTo(toX, toY);
      ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      // Label with soft background badge
      const midX = (fromX + toX) / 2;
      const midY = (fromY + toY) / 2;
      const normalAngle = angle + Math.PI / 2;
      const offsetX = Math.cos(normalAngle) * 16;
      const offsetY = Math.sin(normalAngle) * 16;

      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const textWidth = ctx.measureText(label).width;

      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.94)';
      ctx.fillRect(midX + offsetX - textWidth / 2 - 4, midY + offsetY - 8, textWidth + 8, 16);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.strokeRect(midX + offsetX - textWidth / 2 - 4, midY + offsetY - 8, textWidth + 8, 16);

      ctx.fillStyle = color;
      ctx.fillText(label, midX + offsetX, midY + offsetY);
      ctx.restore();
    };

    // 1. Position vectors r_A and r_B from origin (if enabled)
    if (showPositionVectors) {
      drawVector(originPxX, originPxY, toPxX(ax), toPxY(ay), '#38bdf8', 'r_A (2î + 4ĵ) m', [4, 4], 1.8);
      drawVector(originPxX, originPxY, toPxX(bx), toPxY(by), '#818cf8', 'r_B (10î + 14ĵ) m', [4, 4], 1.8);
    }

    // 2. Trajectory curve (spline)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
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

    // El enunciado no define la trayectoria entre A y B: se rotula como ilustrativa
    {
      const lbl = getSplinePoint(totalTime * 0.3);
      ctx.save();
      ctx.font = 'italic 10px Inter, sans-serif';
      ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.9)' : '#475569';
      ctx.textAlign = 'right';
      ctx.fillText('Trayectoria ilustrativa (el enunciado no la define)', toPxX(lbl.x) - 10, toPxY(lbl.y));
      ctx.restore();
    }

    // 3. Displacement Vector Δr = r_B - r_A = (8î + 10ĵ) m
    if (showDisplacement) {
      // Component triangle projections
      if (showComponents) {
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);

        // Horizontal component: A(2,4) to (10,4)
        ctx.beginPath();
        ctx.moveTo(toPxX(ax), toPxY(ay));
        ctx.lineTo(toPxX(bx), toPxY(ay));
        ctx.lineTo(toPxX(bx), toPxY(by));
        ctx.stroke();
        ctx.setLineDash([]);

        // Component labels
        ctx.fillStyle = isDark ? '#34d399' : '#047857';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Δx = +8 m', (toPxX(ax) + toPxX(bx)) / 2, toPxY(ay) + 14);

        ctx.textAlign = 'left';
        ctx.fillText('Δy = +10 m', toPxX(bx) + 6, (toPxY(ay) + toPxY(by)) / 2);
      }

      drawVector(
        toPxX(ax),
        toPxY(ay),
        toPxX(bx),
        toPxY(by),
        '#34d399',
        'Δr = (8î + 10ĵ) m  (|Δr| = 12,81 m)',
        [],
        3
      );
    }

    // 4. Initial Velocity v_A = 3 m/s j (at point A)
    if (showVelocityVectors) {
      // Scale: 1 m/s = 1.5 m on canvas
      const vScale = 1.2;
      drawVector(
        toPxX(ax),
        toPxY(ay),
        toPxX(ax + 0 * vScale),
        toPxY(ay + 3 * vScale),
        '#fbbf24',
        'v_A = 3 m/s ĵ',
        [],
        2.5
      );

      // Final Velocity v_B = 3 m/s i (at point B)
      drawVector(
        toPxX(bx),
        toPxY(by),
        toPxX(bx + 3 * vScale),
        toPxY(by + 0 * vScale),
        '#fbbf24',
        'v_B = 3 m/s î',
        [],
        2.5
      );
    }

    // 5. Average acceleration a_m = (0.3î - 0.3ĵ) m/s²
    if (showAcceleration) {
      // Draw a dedicated acceleration representation starting from mid-curve
      const midPt = getSplinePoint(5);
      const aScale = 8; // scaled for visibility
      drawVector(
        toPxX(midPt.x),
        toPxY(midPt.y),
        toPxX(midPt.x + 0.3 * aScale),
        toPxY(midPt.y - 0.3 * aScale),
        '#f87171',
        'a_m = (0,3î - 0,3ĵ) m/s²',
        [],
        2.5
      );
    }

    // 6. Key points A and B badges
    const drawPointBadge = (xM: number, yM: number, label: string, coords: string, color: string) => {
      const px = toPxX(xM);
      const py = toPxY(yM);

      // Glow halo
      const grad = ctx.createRadialGradient(px, py, 2, px, py, 14);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, 14, 0, Math.PI * 2);
      ctx.fill();

      // Center point
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Text Badge
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.94)';
      ctx.fillRect(px - 40, py - 36, 80, 24);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.strokeRect(px - 40, py - 36, 80, 24);

      ctx.fillStyle = color;
      ctx.font = 'bold 11px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(`${label} ${coords}`, px, py - 20);
    };

    drawPointBadge(ax, ay, 'Punto A', '(2, 4) m', '#38bdf8');
    drawPointBadge(bx, by, 'Punto B', '(10, 14) m', '#818cf8');

    // 7. Animated particle / probe
    const cur = getSplinePoint(time);
    const curPx = toPxX(cur.x);
    const curPy = toPxY(cur.y);

    // Particle Trail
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

    // Instantaneous velocity vector v(t)
    if (showVelocityVectors) {
      const curVmag = Math.sqrt(cur.vx * cur.vx + cur.vy * cur.vy);
      if (curVmag > 0.05) {
        const vScaleCur = 1.0;
        drawVector(
          curPx,
          curPy,
          toPxX(cur.x + (cur.vx / curVmag) * 2.5 * vScaleCur),
          toPxY(cur.y + (cur.vy / curVmag) * 2.5 * vScaleCur),
          '#facc15',
          `v(t) = (${cur.vx.toFixed(1)}î + ${cur.vy.toFixed(1)}ĵ) m/s`,
          [],
          2.5
        );
      }
    }

    // Moving Probe Graphic (Glowing drone / particle)
    const probeGrad = ctx.createRadialGradient(curPx, curPy, 2, curPx, curPy, 18);
    probeGrad.addColorStop(0, '#38bdf8');
    probeGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.4)');
    probeGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = probeGrad;
    ctx.beginPath();
    ctx.arc(curPx, curPy, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(curPx, curPy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Target callout on probe
    ctx.fillStyle = isDark ? 'rgba(2, 6, 23, 0.9)' : 'rgba(255, 255, 255, 0.94)';
    ctx.fillRect(curPx + 10, curPy + 10, 122, 30);
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1;
    ctx.strokeRect(curPx + 10, curPy + 10, 122, 30);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.font = '10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`t = ${time.toFixed(1)}s`, curPx + 16, curPy + 22);
    ctx.fillText(`r = (${cur.x.toFixed(1)}, ${cur.y.toFixed(1)})m`, curPx + 16, curPy + 35);
  }, [time, ax, ay, bx, by, totalTime, showPositionVectors, showDisplacement, showVelocityVectors, showAcceleration, showComponents, isDark, resizeTick]);

  const currentPt = getSplinePoint(time);
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
      {/* Simulation Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-sky-700 dark:text-cyan-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Plano Cartesiano X-Y: Desplazamiento, Velocidad y Aceleración Media
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-sky-700 dark:text-cyan-300 border border-cyan-500/30">
                1:1 Vectorial
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Evolución temporal continua entre A(2 m, 4 m) y B(10 m, 14 m) con vectores cinemáticos rigurosos.
            </p>
          </div>
        </div>

        {/* Action Toggles */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setShowDisplacement(!showDisplacement)}
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              showDisplacement
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            Δr⃗ Desplazamiento
          </button>
          <button
            onClick={() => setShowVelocityVectors(!showVelocityVectors)}
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              showVelocityVectors
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            v⃗ Velocidades
          </button>
          <button
            onClick={() => setShowAcceleration(!showAcceleration)}
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              showAcceleration
                ? 'bg-rose-500/15 border-rose-500/30 text-rose-700 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            a⃗m Aceleración Media
          </button>
          <button
            onClick={() => setShowPositionVectors(!showPositionVectors)}
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              showPositionVectors
                ? 'bg-cyan-500/15 border-cyan-500/30 text-sky-700 dark:text-cyan-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            r⃗A / r⃗B Posición
          </button>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[560px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Real-time Telemetry HUD Overlay */}
        <div className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3 rounded-2xl text-xs space-y-1.5 shadow-xl pointer-events-none">
          <div className="font-mono text-[11px] text-sky-700 dark:text-cyan-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Telemetría Instantánea
          </div>
          <div className="font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
            <div>Tiempo: <span className="text-sky-700 dark:text-cyan-300 font-semibold">{time.toFixed(2)} s</span> / {totalTime} s</div>
            <div>Posición r⃗(t): <span className="text-emerald-700 dark:text-emerald-300 font-semibold">({currentPt.x.toFixed(2)} î + {currentPt.y.toFixed(2)} ĵ) m</span></div>
            <div>Velocidad v⃗(t): <span className="text-amber-700 dark:text-amber-300 font-semibold">({currentPt.vx.toFixed(2)} î + {currentPt.vy.toFixed(2)} ĵ) m/s</span></div>
            <div>Rapidez |v⃗|: <span className="text-amber-200 font-semibold">{Math.sqrt(currentPt.vx ** 2 + currentPt.vy ** 2).toFixed(2)} m/s</span></div>
          </div>
        </div>

        {/* Key Official Results HUD Overlay */}
        <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3 rounded-2xl text-xs space-y-1 shadow-xl max-w-[280px]">
          <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
            <Navigation className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" /> Resultados Oficiales
          </div>
          <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
            Δr⃗ = 8 î + 10 ĵ (m)
          </div>
          <div className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
            v⃗m = 0,8 î + 1 ĵ (m/s)
          </div>
          <div className="font-mono text-[11px] text-rose-700 dark:text-rose-400">
            a⃗m = 0,3 î - 0,3 ĵ (m/s²)
          </div>
        </div>
      </div>

      {/* Interactive Controls & Playback */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50/90 dark:bg-slate-950/70 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2.5 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all shadow-md ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold'
                : 'bg-cyan-600 hover:bg-cyan-500 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5 transition-colors"
            title="Reiniciar a t = 0 s"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* Time Slider */}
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
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
            {totalTime} s
          </span>
        </div>

        {/* Instant Jump Keypoints */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-800 text-sky-700 dark:text-cyan-300 hover:bg-cyan-900 transition-colors"
          >
            Punto A (t=0)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(5);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Medio (t=5s)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(10);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-indigo-950 border border-indigo-800 text-indigo-300 hover:bg-indigo-900 transition-colors"
          >
            Punto B (t=10s)
          </button>
        </div>
      </div>
    </div>
  );
};
