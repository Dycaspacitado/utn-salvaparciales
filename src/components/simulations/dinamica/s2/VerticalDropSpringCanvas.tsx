import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { VerticalDropSpringSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: VerticalDropSpringSimulationConfig;
}

export const VerticalDropSpringCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 2;
  const h0 = config?.dropHeightM ?? 0.5;
  const k = config?.springKNm ?? 2400;
  const g = config?.gravity ?? 10;

  // Máximo acortamiento: 0.5 k dx^2 - m g dx - m g h0 = 0
  const dxMax = (m * g + Math.sqrt((m * g) ** 2 + 2 * k * m * g * h0)) / k; // 0.10 m = 10 cm
  const vContact = Math.sqrt(2 * g * h0);
  const tFall = Math.sqrt((2 * h0) / g);
  const tCompApprox = 0.08;
  const tTotal = tFall + tCompApprox;

  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.025, (now - last) / 1000);
      last = now;
      setSimTime((prev) => {
        const next = prev + dt * 0.25;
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

  let dropY = 0; // metros desde posición inicial hacia abajo
  let dx = 0;
  let speed = 0;
  if (simTime <= tFall) {
    dropY = 0.5 * g * simTime * simTime;
    speed = g * simTime;
  } else {
    const f = Math.min(1, (simTime - tFall) / tCompApprox);
    const phase = Math.sin((f * Math.PI) / 2);
    dx = dxMax * phase;
    dropY = h0 + dx;
    speed = vContact * Math.cos((f * Math.PI) / 2);
  }

  const ePg = m * g * Math.max(0, h0 + dxMax - dropY);
  const eC = 0.5 * m * speed * speed;
  const ePe = 0.5 * k * dx * dx;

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
    const springNatLenPx = H * 0.34;
    const springTopNatY = floorY - springNatLenPx;
    const blockStartY = H * 0.14;
    const pxPerM = (springTopNatY - blockStartY) / h0;
    const compressPx = Math.min(springNatLenPx * 0.55, dx * pxPerM * 2.2);
    const springTopCurY = springTopNatY + compressPx;

    const cx = W * 0.38;
    const blockH = 34;
    const blockW = 48;
    const blockBottomY =
      simTime <= tFall ? blockStartY + dropY * pxPerM : springTopCurY;

    ctx.save();
    // Piso
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W * 0.12, floorY);
    ctx.lineTo(W * 0.65, floorY);
    ctx.stroke();

    // Cota h0 y Δx
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - 56, blockStartY);
    ctx.lineTo(cx + 50, blockStartY);
    ctx.moveTo(cx - 56, springTopNatY);
    ctx.lineTo(cx + 50, springTopNatY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('h₀ = 0,50 m', cx - 60, (blockStartY + springTopNatY) / 2);

    // Resorte vertical
    const coils = 10;
    const step = (floorY - springTopCurY) / (coils * 2);
    ctx.strokeStyle = dx > 0 ? '#f59e0b' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, floorY);
    for (let i = 0; i < coils * 2; i++) {
      const sy = floorY - (i + 0.5) * step;
      const sx = i % 2 === 0 ? cx - 14 : cx + 14;
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(cx, springTopCurY);
    ctx.stroke();

    // Bloque 2 kg
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - blockW / 2, blockBottomY - blockH, blockW, blockH, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m} kg`, cx, blockBottomY - blockH / 2);

    // Barras de Energía a la derecha
    const barBaseY = floorY;
    const barMaxH = H * 0.58;
    const eTotal = m * g * (h0 + dxMax);
    const barW = W < 440 ? 22 : 30;
    const barX0 = W * 0.68;
    const bars = [
      { label: 'Epg', val: ePg, color: '#38bdf8' },
      { label: 'Ec', val: eC, color: '#10b981' },
      { label: 'Epe', val: ePe, color: '#f59e0b' },
    ];
    bars.forEach((b, idx) => {
      const bx = barX0 + idx * (barW + 14);
      const bh = Math.max(2, (b.val / eTotal) * barMaxH);
      ctx.fillStyle = b.color;
      ctx.fillRect(bx, barBaseY - bh, barW, bh);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, bx + barW / 2, barBaseY + 14);
    });
    ctx.restore();

    drawVectorArrow(ctx, cx, blockBottomY, cx, blockBottomY + 34, '#ef4444', 'P = 20 N', {
      labelPosition: 'right',
      labelOffset: 10,
    });
  }, [simTime, isDark, resizeTick, dropY, dx, m, g, h0, dxMax, ePg, eC, ePe, tFall]);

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
              setSimTime(tFall);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Contacto
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSimTime(tTotal);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            Acortamiento máx (10 cm)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (simTime >= tTotal - 1e-4) setSimTime(0);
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
              setSimTime(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Acortamiento Δx
          </span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(dx * 100).toFixed(1)} cm</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Δx máximo</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(dxMax * 100).toFixed(1)} cm</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Epe resorte</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{ePe.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Energía total</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(m * g * (h0 + dxMax)).toFixed(1)} J</span>
        </div>
      </div>
    </div>
  );
};
