import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { TrapezoidTrackShortLaunchSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: TrapezoidTrackShortLaunchSimulationConfig;
}

export const TrapezoidTrackShortLaunchCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 2;
  const vA = config?.vAMs ?? 6;
  const muC = config?.muC ?? 0.1;
  const cdLen = config?.cdLengthM ?? 9;
  const hPlat = config?.plateauHeightM ?? 4;
  const g = config?.gravity ?? 10;

  // EcA = 36 J; en AB pierde 4 J -> EB = 32 J; sobre BC (sinA = 0.8, cosA = 0.6):
  // (m g sinA + muC m g cosA) s_BC = (16 + 1.2) s_BC = 32 => s_BC_max = 32 / 17.2 = 1.8605 m
  const eInit = 0.5 * m * vA * vA; // 36 J
  const sMaxClimb = 2 + (eInit - 4) / (m * g * 0.8 + muC * m * g * 0.6); // ~3.86 m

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
        const next = prev + dt * 2.0;
        if (next >= sMaxClimb) {
          setIsPlaying(false);
          return sMaxClimb;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, sMaxClimb]);

  // Coordenadas pista (CD = 9 m)
  const ptsM = [
    { x: 19, y: 0, label: 'A' },
    { x: 17, y: 0, label: 'B' },
    { x: 14, y: 4, label: 'C' },
    { x: 14 - cdLen, y: 4, label: 'D' },
    { x: 11 - cdLen, y: 0, label: 'E' },
    { x: 9 - cdLen, y: 0, label: 'F' },
  ];

  let curX = 19;
  let curY = 0;
  let lFr = 0;
  if (s <= 2) {
    curX = 19 - s;
    curY = 0;
    lFr = -muC * m * g * s;
  } else {
    const sSlope = s - 2;
    const f = sSlope / 5;
    curX = 17 - 3 * f;
    curY = 4 * f;
    lFr = -4 - muC * m * g * 0.6 * sSlope;
  }

  const ePg = m * g * curY;
  const eC = Math.max(0, eInit + lFr - ePg);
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

    const padL = W * 0.12;
    const padR = W * 0.08;
    const baseY = H * 0.76;
    const spanW = W - padL - padR;
    const pxPerXM = spanW / 21;
    const pxPerYM = Math.min((H * 0.42) / hPlat, pxPerXM * 1.4);

    const toPx = (mx: number, my: number) => ({
      x: padL + (mx + 1.5) * pxPerXM,
      y: baseY - my * pxPerYM,
    });

    ctx.save();
    const wallP = toPx(-1.5, 0);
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

    // Resorte en reposo en F
    const springY = baseY - 12;
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(wallP.x, springY);
    for (let i = 0; i < 12; i++) {
      const sx = wallP.x + ((i + 0.5) / 12) * (fP.x - wallP.x);
      const sy = springY + (i % 2 === 0 ? -7 : 7);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(fP.x, springY);
    ctx.stroke();

    ptsM.forEach((pt) => {
      const p = toPx(pt.x, pt.y);
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(pt.label, p.x, p.y + (pt.y > 0 ? -12 : 16));
    });

    // Bloque
    const bp = toPx(curX, curY);
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.fillRect(bp.x - 13, bp.y - 22, 26, 22);
    ctx.strokeRect(bp.x - 13, bp.y - 22, 26, 22);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m}kg`, bp.x, bp.y - 11);

    // Banner cuando se detiene en BC
    if (s >= sMaxClimb - 0.02) {
      const bw = Math.min(310, W - 24);
      const bx = (W - bw) / 2;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.92)';
      ctx.beginPath();
      ctx.roundRect(bx, 18, bw, 38, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('NO LLEGA AL RESORTE (para en rampa BC)', W / 2, 37);
    }
    ctx.restore();

    if (vNow > 0.2) {
      drawVectorArrow(ctx, bp.x, bp.y - 26, bp.x - 30, bp.y - 26, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
  }, [s, curX, curY, vNow, isDark, resizeTick, hPlat, m, sMaxClimb]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setS(sMaxClimb);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Punto de detención (BC)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (s >= sMaxClimb - 0.02) setS(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Lanzar (6 m/s)'}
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
            <Activity className="w-3 h-3 text-sky-500" /> Energía inicial EcA
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{eInit.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Barrera cima C</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">90 J (Epg=80 + fr=10)</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Altura alcanzada</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{curY.toFixed(2)} m / 4 m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Conclusión</span>
          <span className="font-bold text-red-600 dark:text-red-400">No llega al resorte</span>
        </div>
      </div>
    </div>
  );
};
