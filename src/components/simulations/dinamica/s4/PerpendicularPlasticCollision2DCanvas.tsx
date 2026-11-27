import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { PerpendicularPlasticCollision2DSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: PerpendicularPlasticCollision2DSimulationConfig;
}

function drawVec(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  label: string,
  isDark: boolean,
  offsetY = -12
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 4) return;
  const ang = Math.atan2(dy, dx);
  const head = 8;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = 'bold 11px ui-monospace, monospace';
    const tw = ctx.measureText(label).width;
    const pw = tw + 10;
    const ph = 18;
    const w = ctx.canvas.clientWidth || 800;
    const h = ctx.canvas.clientHeight || 360;
    const px = Math.max(6, Math.min(w - pw - 6, x2 - pw / 2));
    const py = Math.max(6, Math.min(h - ph - 6, y2 + offsetY - ph / 2));
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px + pw / 2, py + ph / 2);
  }
  ctx.restore();
}

export const PerpendicularPlasticCollision2DCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mA = config?.massAKg ?? 2;
  const mB = config?.massBKg ?? 18;
  const vAx = config?.vAMs ?? 12;
  const targetX = config?.targetX ?? 8;
  const targetY = config?.targetY ?? -6;

  const mTot = mA + mB; // 20 kg
  const vfx = (mA * vAx) / mTot; // 1.2 m/s
  const vfy = vfx * (targetY / targetX); // -0.9 m/s
  const vBy = (mTot * vfy) / mB; // -1 m/s
  const vfMag = Math.hypot(vfx, vfy); // 1.5 m/s

  // Choque en t = 1 s (A parte de x = -12, B parte de y = +1), pasa por (8, -6) en t = 1 + 8/1.2 = 7.67 s
  const tCol = 1.0;
  const tPass = tCol + targetX / vfx; // 7.667 s
  const tMax = tPass + 1.0;

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 1.6;
          if (next >= tMax) {
            setIsPlaying(false);
            return tMax;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tMax]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth || 800;
    const h = canvas.clientHeight || 360;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isCompact = w < 480;
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Plano cartesiano: x in [-13, 11], y in [-8, 5]
    const xMin = -13;
    const xMax = 11;
    const yMin = -8;
    const yMax = 5;
    const padX = isCompact ? 22 : 42;
    const padY = 26;
    const scale = Math.min((w - padX * 2) / (xMax - xMin), (h - padY * 2) / (yMax - yMin));
    const ox = w / 2 - ((xMin + xMax) / 2) * scale;
    const oy = h / 2 + ((yMin + yMax) / 2) * scale;

    const toPx = (wx: number, wy: number) => ({ x: ox + wx * scale, y: oy - wy * scale });

    // Grilla cada 2 m
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.07)';
    ctx.lineWidth = 1;
    for (let gx = -12; gx <= 10; gx += 2) {
      const p1 = toPx(gx, yMin);
      const p2 = toPx(gx, yMax);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    for (let gy = -8; gy <= 4; gy += 2) {
      const p1 = toPx(xMin, gy);
      const p2 = toPx(xMax, gy);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Ejes X e Y
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.6;
    const axisX1 = toPx(xMin, 0);
    const axisX2 = toPx(xMax, 0);
    const axisY1 = toPx(0, yMin);
    const axisY2 = toPx(0, yMax);
    ctx.beginPath();
    ctx.moveTo(axisX1.x, axisX1.y);
    ctx.lineTo(axisX2.x, axisX2.y);
    ctx.moveTo(axisY1.x, axisY1.y);
    ctx.lineTo(axisY2.x, axisY2.y);
    ctx.stroke();

    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'right';
    ctx.fillText('+x (m)', axisX2.x - 4, axisX2.y - 8);
    ctx.textAlign = 'left';
    ctx.fillText('+y (m)', axisY2.x + 6, axisY2.y + 12);

    // Trayectorias punteadas
    const origin = toPx(0, 0);
    const ptTarget = toPx(targetX, targetY);
    const ptA0 = toPx(-vAx * tCol, 0);
    const ptB0 = toPx(0, -vBy * tCol * 2.5); // escala visual clara para B

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.45)' : 'rgba(2,132,199,0.45)';
    ctx.beginPath();
    ctx.moveTo(ptA0.x, ptA0.y);
    ctx.lineTo(origin.x, origin.y);
    ctx.stroke();

    ctx.strokeStyle = isDark ? 'rgba(251,191,36,0.45)' : 'rgba(217,119,6,0.45)';
    ctx.beginPath();
    ctx.moveTo(ptB0.x, ptB0.y);
    ctx.lineTo(origin.x, origin.y);
    ctx.stroke();

    ctx.strokeStyle = isDark ? 'rgba(52,211,153,0.65)' : 'rgba(5,150,105,0.65)';
    ctx.beginPath();
    ctx.moveTo(origin.x, origin.y);
    ctx.lineTo(ptTarget.x, ptTarget.y);
    ctx.stroke();
    ctx.restore();

    // Punto objetivo (8; -6) m
    ctx.fillStyle = isDark ? '#34d399' : '#059669';
    ctx.beginPath();
    ctx.arc(ptTarget.x, ptTarget.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('P(8; -6) m', Math.min(w - 86, ptTarget.x + 8), ptTarget.y + 4);

    // Posiciones en instante actual
    if (time < tCol) {
      const xA = -vAx * (tCol - time);
      const yB = -vBy * (tCol - time) * 2.5;
      const pA = toPx(xA, 0);
      const pB = toPx(0, yB);

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(pA.x, pA.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('A (2 kg)', pA.x, pA.y - 14);

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(pB.x, pB.y, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('B (18 kg)', pB.x + 42, pB.y);

      drawVec(ctx, pA.x, pA.y, pA.x + 44, pA.y, '#38bdf8', 'vA = 12i m/s', isDark, -16);
      drawVec(ctx, pB.x, pB.y, pB.x, pB.y + 34, '#f59e0b', 'vB = -1j m/s', isDark, 16);
    } else {
      const dtPost = time - tCol;
      const xc = vfx * dtPost;
      const yc = vfy * dtPost;
      const pC = toPx(xc, yc);

      ctx.fillStyle = '#10b981';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pC.x, pC.y, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('20kg', pC.x, pC.y);

      const dirX = vfx / vfMag;
      const dirY = -vfy / vfMag;
      drawVec(
        ctx,
        pC.x,
        pC.y,
        pC.x + dirX * 52,
        pC.y + dirY * 52,
        isDark ? '#34d399' : '#059669',
        'vf = 1.2i - 0.9j m/s',
        isDark,
        -16
      );
    }

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Choque plástico en (0; 0) y trayectoria por (8; -6) m', 14, 12);
  }, [time, isDark, resizeTick, targetX, targetY, vAx, vBy, vfx, vfy, vfMag]);

  const isPost = time >= tCol;
  const cx = isPost ? vfx * (time - tCol) : 0;
  const cy = isPost ? vfy * (time - tCol) : 0;

  return (
    <div data-sim-container="true" className="w-full flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">vB inicial</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">-1,0 j m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v final conjunto</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">1,2 i - 0,9 j m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Módulo |vf|</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vfMag.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Posición conjunto</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {isPost ? `(${cx.toFixed(1)}; ${cy.toFixed(1)}) m` : 'Previo al choque'}
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (time >= tMax) setTime(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = {time.toFixed(2)} s</span>
          <input
            type="range"
            min={0}
            max={tMax}
            step={0.05}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer"
          />
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(tPass);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 whitespace-nowrap"
          >
            P(8;-6)
          </button>
        </div>
      </div>
    </div>
  );
};
