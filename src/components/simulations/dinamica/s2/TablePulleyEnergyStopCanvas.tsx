import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { TablePulleyEnergyStopSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawSurfaceWithHatching, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: TablePulleyEnergyStopSimulationConfig;
}

export const TablePulleyEnergyStopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 60;
  const m2 = config?.m2Kg ?? 40;
  const v0 = config?.v0Ms ?? 2;
  const muC = config?.muC ?? 0.2;
  const g = config?.gravity ?? 10;

  const eCi = 0.5 * (m1 + m2) * v0 * v0; // 200 J
  const fr = muC * m1 * g; // 120 N
  const hStop = eCi / (m2 * g + fr); // 200 / 520 = 5/13 ~ 0.3846 m
  const aBrake = (m2 * g + fr) / (m1 + m2); // 5.2 m/s^2
  const tStop = v0 / aBrake; // 0.3846 s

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
        const next = prev + dt * 0.28;
        if (next >= tStop) {
          setIsPlaying(false);
          return tStop;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tStop]);

  const hNow = Math.min(hStop, v0 * t - 0.5 * aBrake * t * t);
  const vNow = Math.max(0, v0 - aBrake * t);
  const eCNow = 0.5 * (m1 + m2) * vNow * vNow;
  const deltaEpg2 = m2 * g * hNow;
  const lFr = -fr * hNow;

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

    const tableY = H * 0.52;
    const isNarrow = W < 440;
    const edgeX = isNarrow ? W * 0.55 : W * 0.62;
    const startX = isNarrow ? 12 : W * 0.1;
    const b1W = isNarrow ? 46 : 54;
    const b1H = 38;
    const initOffset = isNarrow ? 42 : 115;
    const maxShift = Math.max(18, edgeX - initOffset - (startX + b1W / 2 + 8));
    const shiftPx = (hNow / hStop) * (isNarrow ? maxShift : 90);

    drawSurfaceWithHatching(ctx, startX, tableY, edgeX, isDark, isNarrow ? 'Mesa (μc = 0,2)' : 'Mesa rugosa (μc = 0,2)');

    const pulleyR = 13;
    const b1X = edgeX - initOffset - shiftPx;
    const hangX = edgeX + pulleyR;
    const b2Y = tableY + 86 - shiftPx;
    const b2W = 40;
    const b2H = 40;

    ctx.save();
    // Cuerda
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(b1X + b1W / 2, tableY - b1H / 2);
    ctx.lineTo(edgeX, tableY - pulleyR);
    ctx.arc(edgeX, tableY, pulleyR, -Math.PI / 2, 0);
    ctx.lineTo(hangX, b2Y);
    ctx.stroke();

    // Polea
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(edgeX, tableY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // m1
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.fillRect(b1X - b1W / 2, tableY - b1H, b1W, b1H);
    ctx.strokeRect(b1X - b1W / 2, tableY - b1H, b1W, b1H);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m₁ 60kg', b1X, tableY - b1H / 2);

    // m2
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 2.5;
    ctx.fillRect(hangX - b2W / 2, b2Y, b2W, b2H);
    ctx.strokeRect(hangX - b2W / 2, b2Y, b2W, b2H);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('40kg', hangX, b2Y + b2H / 2);

    // Barras energía derecha
    const barBase = H * 0.86;
    const barMaxH = H * 0.56;
    const bx0 = W * 0.76;
    const barW = W < 440 ? 18 : 24;
    const bars = [
      { label: 'Ec', val: eCNow, color: '#10b981' },
      { label: 'ΔEpg', val: deltaEpg2, color: '#38bdf8' },
      { label: '|Lfr|', val: Math.abs(lFr), color: '#ef4444' },
    ];
    bars.forEach((b, i) => {
      const bx = bx0 + i * (barW + 8);
      const bh = Math.max(2, (b.val / eCi) * barMaxH);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, barBase - bh, barW, bh);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + barW / 2, barBase + 14);
    });
    ctx.restore();

    if (vNow > 0.08) {
      drawVectorArrow(ctx, b1X, tableY - b1H - 18, b1X - 36, tableY - b1H - 18, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }
  }, [hNow, vNow, eCNow, deltaEpg2, lFr, isDark, resizeTick, hStop, eCi]);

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
              setT(tStop);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Detención (h ≈ 0,385 m)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (t >= tStop - 0.005) setT(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Simular'}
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
            <Activity className="w-3 h-3 text-sky-500" /> Altura subida h
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{hNow.toFixed(3)} m (máx 0,385)</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Ec sistema</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{eCNow.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">ΔEpg de m₂</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">+{deltaEpg2.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Trabajo roce Lfr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{lFr.toFixed(1)} J</span>
        </div>
      </div>
    </div>
  );
};
