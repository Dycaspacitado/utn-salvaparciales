import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { AtwoodEnergyMethodSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: AtwoodEnergyMethodSimulationConfig;
}

export const AtwoodEnergyMethodCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const M = config?.baseMKg ?? 1;
  const m = config?.addedMKg ?? 2 / 9;
  const dyTotal = config?.distanceM ?? 2;
  const tTotal = config?.timeS ?? 2;
  const g = config?.gravity ?? 10;

  const a = (2 * dyTotal) / (tTotal * tTotal); // 1 m/s^2
  const vFinal = (2 * dyTotal) / tTotal; // 2 m/s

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
        const next = prev + dt;
        if (next >= tTotal) {
          setIsPlaying(false);
          return tTotal;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tTotal]);

  const dy = 0.5 * a * t * t;
  const vNow = a * t;
  const eKinTotal = 0.5 * (2 * M + m) * vNow * vNow;
  const deltaEpgNet = -m * g * dy;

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

    const pulleyX = W * 0.42;
    const pulleyY = H * 0.2;
    const pulleyR = 26;
    const leftX = pulleyX - pulleyR;
    const rightX = pulleyX + pulleyR;

    const midY = H * 0.52;
    const travelPx = H * 0.22;
    const shiftPx = (dy / dyTotal) * travelPx;
    const yLeft = midY - shiftPx;
    const yRight = midY + shiftPx;

    ctx.save();
    // Soporte superior
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pulleyX, 14);
    ctx.lineTo(pulleyX, pulleyY);
    ctx.stroke();

    // Cuerda
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(leftX, pulleyY);
    ctx.lineTo(leftX, yLeft);
    ctx.moveTo(rightX, pulleyY);
    ctx.lineTo(rightX, yRight);
    ctx.stroke();

    // Polea
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bloque izquierdo M = 1 kg
    const bw = 42;
    const bh = 36;
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.fillRect(leftX - bw / 2, yLeft, bw, bh);
    ctx.strokeRect(leftX - bw / 2, yLeft, bw, bh);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M = 1 kg', leftX, yLeft + bh / 2);

    // Bloque derecho M + m
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.fillRect(rightX - bw / 2, yRight, bw, bh);
    ctx.strokeRect(rightX - bw / 2, yRight, bw, bh);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('M', rightX, yRight + bh / 2);

    // Sobrecarga m encima del bloque derecho
    ctx.fillStyle = '#10b981';
    ctx.fillRect(rightX - 16, yRight - 14, 32, 14);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillText('m', rightX, yRight - 7);

    // Panel energético a la derecha
    const barBase = H * 0.84;
    const barMaxH = H * 0.56;
    const eMaxRef = m * g * dyTotal; // 4.444 J
    const bx0 = W * 0.72;
    const barW = W < 440 ? 24 : 32;
    const eBars = [
      { label: 'ΔEc', val: eKinTotal, color: '#10b981' },
      { label: '|ΔEpg|', val: Math.abs(deltaEpgNet), color: '#38bdf8' },
    ];
    eBars.forEach((b, i) => {
      const bx = bx0 + i * (barW + 14);
      const bhBar = Math.max(2, (b.val / eMaxRef) * barMaxH);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, barBase - bhBar, barW, bhBar);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + barW / 2, barBase + 14);
    });
    ctx.restore();

    if (vNow > 0.1) {
      drawVectorArrow(ctx, rightX, yRight + bh, rightX, yRight + bh + 32, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'below',
        labelOffset: 12,
      });
    }
  }, [t, dy, vNow, eKinTotal, deltaEpgNet, isDark, resizeTick, dyTotal, m, g]);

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
              setT(tTotal);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Instante t = 2 s (Δy = 2 m)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (t >= tTotal - 0.02) setT(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Desplazamiento Δy
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{dy.toFixed(2)} m / {dyTotal} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Rapidez v (t=2s: 2 m/s)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">ΔEc total = -ΔEpg</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{eKinTotal.toFixed(2)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Sobrecarga m</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">2/9 kg ≈ {m.toFixed(2)} kg</span>
        </div>
      </div>
    </div>
  );
};
