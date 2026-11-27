import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { TrapezoidTrackSpringSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: TrapezoidTrackSpringSimulationConfig;
}

export const TrapezoidTrackSpringCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 2;
  const vA = config?.vAMs ?? 12;
  const k = config?.springKNm ?? 216;
  const muC = config?.muC ?? 0.1;
  const hPlat = config?.plateauHeightM ?? 4;
  const g = config?.gravity ?? 10;

  // Geometría en metros (movimiento derecha -> izquierda desde A hacia F)
  // F(0,0) -- EF(2m) -- E(2,0) -- DE(5m, dx=3, dy=4) -- D(5,4) -- CD(8m) -- C(13,4) -- BC(5m, dx=3, dy=-4) -- B(16,0) -- AB(2m) -- A(18,0)
  const ptsM = [
    { x: 18, y: 0, s: 0, label: 'A' },
    { x: 16, y: 0, s: 2, label: 'B' },
    { x: 13, y: 4, s: 7, label: 'C' },
    { x: 5, y: 4, s: 15, label: 'D' },
    { x: 2, y: 0, s: 20, label: 'E' },
    { x: 0, y: 0, s: 22, label: 'F' },
  ];
  const sMax = 23; // +1 m de compresión del resorte más allá de F

  const [s, setS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setS((prev) => {
        const next = prev + dt * 5.2;
        if (next >= sMax) {
          setIsPlaying(false);
          return sMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  // Calcular posición (x, y) y pérdidas por rozamiento hasta s
  let curX = 18;
  let curY = 0;
  let lFr = 0;
  if (s <= 2) {
    curX = 18 - s;
    curY = 0;
    lFr = -muC * m * g * s;
  } else if (s <= 7) {
    const f = (s - 2) / 5;
    curX = 16 - 3 * f;
    curY = 4 * f;
    lFr = -4 - muC * m * g * 0.6 * (s - 2);
  } else if (s <= 15) {
    const d = s - 7;
    curX = 13 - d;
    curY = 4;
    lFr = -10 - muC * m * g * d;
  } else if (s <= 20) {
    const f = (s - 15) / 5;
    curX = 5 - 3 * f;
    curY = 4 - 4 * f;
    lFr = -26 - muC * m * g * 0.6 * (s - 15);
  } else if (s <= 22) {
    const d = s - 20;
    curX = 2 - d;
    curY = 0;
    lFr = -32 - muC * m * g * d;
  } else {
    const dx = s - 22;
    curX = -dx;
    curY = 0;
    lFr = -36; // fuera de ABCDEF no hay roce
  }

  const dxSpring = Math.max(0, s - 22);
  const eInit = 0.5 * m * vA * vA; // 144 J
  const ePg = m * g * curY;
  const ePe = 0.5 * k * dxSpring * dxSpring;
  const eC = Math.max(0, eInit + lFr - ePg - ePe);
  const vNow = Math.sqrt((2 * eC) / m);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (W <= 0 || H <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, W, H, 32, isDark);

    const padL = W * 0.14;
    const padR = W * 0.08;
    const baseY = H * 0.76;
    const spanW = W - padL - padR;
    const pxPerXM = spanW / 20; // x in [-1.5 .. 18.5]
    const pxPerYM = Math.min(H * 0.42 / hPlat, pxPerXM * 1.4);

    const toPx = (mx: number, my: number) => ({
      x: padL + (mx + 1.5) * pxPerXM,
      y: baseY - my * pxPerYM,
    });

    ctx.save();
    // Pista ABCDEF + extensión F->pared
    const wallP = toPx(-1.6, 0);
    const fP = toPx(0, 0);
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wallP.x, wallP.y - 36);
    ctx.lineTo(wallP.x, wallP.y);
    ctx.lineTo(fP.x, fP.y);
    for (let i = ptsM.length - 2; i >= 0; i--) {
      const p = toPx(ptsM[i].x, ptsM[i].y);
      ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // Resorte en pared izquierda hasta F (o bloque comprimido)
    const springRightX = curX < 0 ? toPx(curX, 0).x : fP.x;
    const springY = baseY - 12;
    ctx.strokeStyle = dxSpring > 0 ? '#f59e0b' : '#0284c7';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(wallP.x, springY);
    const coils = 7;
    for (let i = 0; i < coils * 2; i++) {
      const sx = wallP.x + ((i + 0.5) / (coils * 2)) * (springRightX - wallP.x);
      const sy = springY + (i % 2 === 0 ? -7 : 7);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(springRightX, springY);
    ctx.stroke();

    // Etiquetas de puntos A..F
    ptsM.forEach((pt) => {
      const p = toPx(pt.x, pt.y);
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const dy = pt.y > 0 ? -12 : 16;
      ctx.fillText(pt.label, p.x, p.y + dy);
    });

    // Bloque 2 kg
    const bp = toPx(curX, curY);
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.fillRect(bp.x - 13, bp.y - 22, 26, 22);
    ctx.strokeRect(bp.x - 13, bp.y - 22, 26, 22);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m}kg`, bp.x, bp.y - 11);
    ctx.restore();

    if (vNow > 0.2) {
      drawVectorArrow(ctx, bp.x, bp.y - 26, bp.x - 36, bp.y - 26, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
  }, [s, curX, curY, dxSpring, vNow, isDark, resizeTick, hPlat, m]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {ptsM.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setS(p.s);
              }}
              className="px-2 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setS(sMax);
            }}
            className="px-2 py-1 rounded-lg text-xs font-mono font-semibold bg-amber-500 text-white cursor-pointer"
          >
            Máx Δx (1 m)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (s >= sMax - 0.05) setS(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Lanzar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setS(0);
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] font-mono text-xs grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
            <Activity className="w-3 h-3 text-sky-500" /> Velocidad
          </span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Trabajo roce Lfr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{lFr.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Compresión Δx</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{dxSpring.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Epe / Ec</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {ePe.toFixed(0)} / {eC.toFixed(0)} J
          </span>
        </div>
      </div>
    </div>
  );
};
