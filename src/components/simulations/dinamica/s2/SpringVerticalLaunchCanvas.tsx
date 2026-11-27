import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { SpringVerticalLaunchSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: SpringVerticalLaunchSimulationConfig;
}

export const SpringVerticalLaunchCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 0.05; // 50 g
  const ePeInit = config?.springEnergyJ ?? 2500;
  const g = config?.gravity ?? 10;

  const hMax = ePeInit / (m * g); // 5000 m
  const v0 = Math.sqrt((2 * ePeInit) / m); // sqrt(100000) ~ 316.23 m/s
  const tAscent = v0 / g; // ~ 31.62 s

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setT((prev) => {
        const next = prev + dt * 7.5; // acelerado 7.5x para ver ascenso de 31.6 s en ~4 s
        if (next >= tAscent) {
          setIsPlaying(false);
          return tAscent;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tAscent]);

  const y = Math.min(hMax, v0 * t - 0.5 * g * t * t);
  const vNow = Math.max(0, v0 - g * t);
  const ePg = m * g * y;
  const eC = ePeInit - ePg;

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

    const floorY = H * 0.86;
    const topY = H * 0.12;
    const cx = W * 0.36;
    const springH = 38;
    const launchY = floorY - springH;
    const pxPerM = (launchY - topY) / hMax;
    const projY = launchY - y * pxPerM;

    ctx.save();
    // Piso y escala vertical
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.12, floorY);
    ctx.lineTo(W * 0.62, floorY);
    ctx.stroke();

    // Regla vertical de altura (0 a 5000 m)
    const ruleX = W * 0.16;
    ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ruleX, launchY);
    ctx.lineTo(ruleX, topY);
    ctx.stroke();

    for (let km = 0; km <= 5; km++) {
      const my = launchY - km * 1000 * pxPerM;
      ctx.beginPath();
      ctx.moveTo(ruleX - 6, my);
      ctx.lineTo(ruleX + 6, my);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${km * 1000} m`, ruleX - 10, my + 3);
    }

    // Resorte vertical abajo
    ctx.strokeStyle = t === 0 ? '#f59e0b' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, floorY);
    const curSpringH = t === 0 ? springH * 0.6 : springH;
    for (let i = 0; i < 8; i++) {
      const sy = floorY - ((i + 0.5) / 8) * curSpringH;
      const sx = i % 2 === 0 ? cx - 12 : cx + 12;
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(cx, floorY - curSpringH);
    ctx.stroke();

    // Proyectil 50 g
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, projY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Barras de Energía derecha
    const barBaseY = floorY;
    const barMaxH = H * 0.6;
    const barW = W < 440 ? 28 : 36;
    const bx0 = W * 0.68;
    const eBars = [
      { label: 'Ec', val: eC, color: '#10b981' },
      { label: 'Epg', val: ePg, color: '#38bdf8' },
    ];
    eBars.forEach((b, idx) => {
      const bx = bx0 + idx * (barW + 18);
      const bh = Math.max(2, (b.val / ePeInit) * barMaxH);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, barBaseY - bh, barW, bh);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + barW / 2, barBaseY + 14);
    });
    ctx.restore();

    if (vNow > 5) {
      const vLen = Math.min(54, (vNow / v0) * 54);
      drawVectorArrow(ctx, cx, projY, cx, projY - vLen, '#10b981', `v = ${vNow.toFixed(0)} m/s`, {
        labelPosition: 'right',
        labelOffset: 12,
      });
    }
  }, [t, y, vNow, eC, ePg, isDark, resizeTick, hMax, v0, ePeInit]);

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
              setT(tAscent);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Altura máxima (5000 m)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (t >= tAscent - 0.1) setT(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Disparar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Altura y
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{y.toFixed(0)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">h máx teórica</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{hMax.toFixed(0)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Ec / Epg</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {eC.toFixed(0)} / {ePg.toFixed(0)} J
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">v disparo / actual</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {v0.toFixed(1)} / {vNow.toFixed(1)} m/s
          </span>
        </div>
      </div>
    </div>
  );
};
