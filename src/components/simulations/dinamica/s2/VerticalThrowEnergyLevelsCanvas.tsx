import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { VerticalThrowEnergyLevelsSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: VerticalThrowEnergyLevelsSimulationConfig;
}

export const VerticalThrowEnergyLevelsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 10;
  const v0 = config?.v0Ms ?? 20;
  const targetV = config?.targetSpeedMs ?? 10;
  const g = config?.gravity ?? 10;

  const tAscent = v0 / g; // 2 s
  const hMax = (v0 * v0) / (2 * g); // 20 m
  const eTotal = 0.5 * m * v0 * v0; // 2000 J = 2 kJ
  const tAtTarget = (v0 - targetV) / g; // 1 s (x = 15 m)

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
        const next = prev + dt * 0.8;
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
  const eC = eTotal - ePg;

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
    const topY = H * 0.14;
    const pxPerM = (floorY - topY) / hMax;
    const cx = W * 0.36;
    const ruleX = W * 0.18;
    const bodyY = floorY - y * pxPerM;

    ctx.save();
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.12, floorY);
    ctx.lineTo(W * 0.58, floorY);
    ctx.stroke();

    // Regla vertical 0..20 m
    ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ruleX, floorY);
    ctx.lineTo(ruleX, topY);
    ctx.stroke();

    [0, 5, 10, 15, 20].forEach((hm) => {
      const my = floorY - hm * pxPerM;
      ctx.beginPath();
      ctx.moveTo(ruleX - 6, my);
      ctx.lineTo(ruleX + 6, my);
      ctx.stroke();
      ctx.fillStyle = hm === 15 ? '#f59e0b' : isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${hm} m`, ruleX - 10, my + 3);
    });

    // Línea de nivel x = 15 m
    const y15 = floorY - 15 * pxPerM;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(ruleX, y15);
    ctx.lineTo(cx + 45, y15);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cuerpo 10 kg
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, bodyY, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Barras de energía derecha
    const barBase = floorY;
    const barMaxH = H * 0.6;
    const barW = W < 440 ? 28 : 36;
    const bx0 = W * 0.66;
    const bars = [
      { label: 'Ec', val: eC, color: '#10b981' },
      { label: 'Epg', val: ePg, color: '#38bdf8' },
    ];
    bars.forEach((b, i) => {
      const bx = bx0 + i * (barW + 18);
      const bh = Math.max(2, (b.val / eTotal) * barMaxH);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, barBase - bh, barW, bh);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + barW / 2, barBase + 14);
    });
    ctx.restore();

    if (vNow > 0.3) {
      const vLen = (vNow / v0) * 54;
      drawVectorArrow(ctx, cx, bodyY, cx, bodyY - vLen, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'right',
        labelOffset: 12,
      });
    }
  }, [t, y, vNow, eC, ePg, isDark, resizeTick, hMax, v0, eTotal]);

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
              setT(tAtTarget);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            v = 10 m/s (x = 15 m)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(tAscent);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Cima (Ep = 2 kJ)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (t >= tAscent - 0.05) setT(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Altura x
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{y.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Velocidad v</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Ep actual / máx</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(ePg / 1000).toFixed(2)} / 2,00 kJ</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Ec actual</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{(eC / 1000).toFixed(2)} kJ</span>
        </div>
      </div>
    </div>
  );
};
