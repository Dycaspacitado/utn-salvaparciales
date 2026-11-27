import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { CurvedValleySpringFrictionSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: CurvedValleySpringFrictionSimulationConfig;
}

export const CurvedValleySpringFrictionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 0.1;
  const hA = config?.hAM ?? 2;
  const hC = config?.hCM ?? 0.44;
  const sAB = config?.sABM ?? 2.5;
  const sBD = config?.sBDM ?? 1.5;
  const k = config?.springKNm ?? 200;
  const dxMax = config?.compressionM ?? 0.06;
  const g = config?.gravity ?? 10;

  const sTotal = sAB + sBD; // 4.0 m
  const eMA = m * g * hA; // 2.0 J
  const ePeMax = 0.5 * k * dxMax * dxMax; // 0.36 J
  const eMD = m * g * hC + ePeMax; // 0.44 + 0.36 = 0.80 J
  const fr = (eMA - eMD) / sTotal; // 1.20 / 4.0 = 0.3 N
  const vB = Math.sqrt((2 * (eMA - fr * sAB)) / m); // 5 m/s
  const lFe = -ePeMax; // -0.36 J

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
        const next = prev + dt * 1.4;
        if (next >= sTotal) {
          setIsPlaying(false);
          return sTotal;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, sTotal]);

  const evalTrack = (sVal: number) => {
    if (sVal <= sAB) {
      const u = sVal / sAB; // 0..1 A->B
      const x = 0.2 + u * 2.0;
      const y = hA * (1 - u) * (1 - u);
      return { x, y };
    }
    const u = (sVal - sAB) / sBD; // 0..1 B->D
    if (u <= 0.72) {
      const v = u / 0.72;
      return { x: 2.2 + v * 1.0, y: hC * (1 - Math.cos(v * Math.PI)) * 0.5 };
    }
    const v = (u - 0.72) / 0.28;
    return { x: 3.2 + v * 0.6, y: hC };
  };

  const pt = evalTrack(s);
  const compRatio = s > sAB + sBD * 0.72 ? (s - (sAB + sBD * 0.72)) / (sBD * 0.28) : 0;
  const curDx = compRatio * dxMax;
  const ePeNow = 0.5 * k * curDx * curDx;
  const eCNow = Math.max(0, eMA - fr * s - m * g * pt.y - ePeNow);
  const vNow = Math.sqrt((2 * eCNow) / m);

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

    const baseY = H * 0.82;
    const leftX = W * 0.1;
    const pxPerX = (W * 0.8) / 4.2;
    const pxPerY = (H * 0.64) / hA;

    const toPx = (x: number, y: number) => ({
      x: leftX + x * pxPerX,
      y: baseY - y * pxPerY,
    });

    ctx.save();
    // Pista curva A - B - C - D
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const pM = evalTrack((i / 50) * sTotal);
      const p = toPx(pM.x, pM.y);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // Pared en D y resorte entre C (x=3.2) y D (x=3.8)
    const pC = toPx(3.2, hC);
    const pD = toPx(3.8, hC);
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(pD.x, pD.y - 28);
    ctx.lineTo(pD.x, pD.y);
    ctx.stroke();

    const springLeftX = Math.max(pC.x, toPx(pt.x, pt.y).x + 8);
    const springY = pD.y - 10;
    ctx.strokeStyle = curDx > 0 ? '#f59e0b' : '#0284c7';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(pD.x, springY);
    for (let i = 0; i < 10; i++) {
      const sx = pD.x - ((i + 0.5) / 10) * (pD.x - springLeftX);
      const sy = springY + (i % 2 === 0 ? -6 : 6);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(springLeftX, springY);
    ctx.stroke();

    // Marcadores A, B, C, D
    const marks = [
      { ...toPx(0.2, hA), lbl: 'A (2 m)', dy: -14 },
      { ...toPx(2.2, 0), lbl: 'B (0 m)', dy: 16 },
      { ...pC, lbl: 'C (44 cm)', dy: 16 },
      { ...pD, lbl: 'D', dy: 16 },
    ];
    marks.forEach((mk) => {
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(mk.x, mk.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(mk.lbl, mk.x, mk.y + mk.dy);
    });

    // Partícula
    const curPx = toPx(pt.x, pt.y);
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(curPx.x, curPx.y - 7, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (vNow > 0.2) {
      drawVectorArrow(ctx, curPx.x, curPx.y - 7, curPx.x + 32, curPx.y - 7, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
  }, [s, pt.x, pt.y, curDx, vNow, isDark, resizeTick, hA, hC, sTotal]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setS(sAB);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Valle B (5 m/s)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setS(sTotal);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Compresión D (6 cm)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (s >= sTotal - 0.02) setS(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Soltar'}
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
            <Activity className="w-3 h-3 text-sky-500" /> a) |fr| constante
          </span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{fr.toFixed(1)} N</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">b) vB / v actual</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vB.toFixed(1)} / {vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">c) Trabajo Lfe</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{lFe.toFixed(2)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Recorrido s</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{s.toFixed(2)} m / {sTotal} m</span>
        </div>
      </div>
    </div>
  );
};
