import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DescendingPipeBernoulliSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: DescendingPipeBernoulliSimulationConfig;
}

export const DescendingPipeBernoulliCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultV1 = config?.v1Ms ?? 5;
  const a1Cm2 = config?.area1Cm2 ?? 4;
  const a2Cm2 = config?.area2Cm2 ?? 8;
  const defaultDropM = config?.dropHeightM ?? 10;
  const p1Pa = config?.p1Pa ?? 150000;
  const rho = 1000;

  const [v1Ms, setV1Ms] = useState<number>(defaultV1);
  const [dropM, setDropM] = useState<number>(defaultDropM);
  const [gMode, setGMode] = useState<10 | 9.8>(10);
  const [flowOffset, setFlowOffset] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setV1Ms(defaultV1);
    setDropM(defaultDropM);
    setGMode(10);
    setFlowOffset(0);
    setIsPlaying(false);
  }, [defaultV1, defaultDropM]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setFlowOffset((p) => (p + dt * 0.45) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setV1Ms(defaultV1);
    setDropM(defaultDropM);
    setGMode(10);
    setFlowOffset(0);
  };

  const qM3S = (a1Cm2 * 1e-4) * v1Ms;
  const v2Ms = v1Ms * (a1Cm2 / a2Cm2);
  const p2Pa = p1Pa + rho * gMode * dropM + 0.5 * rho * (v1Ms * v1Ms - v2Ms * v2Ms);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w <= 0 || h <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, w, h, 32, isDark);

    const isCompact = w < 620;
    const sceneW = isCompact ? w : w * 0.62;

    const x0 = 28;
    const x1 = sceneW * 0.34;
    const x2 = sceneW * 0.62;
    const x3 = sceneW - 28;
    const yTop = isCompact ? 115 : 105;
    const dropPx = Math.max(70, Math.min(180, (dropM / 15) * 180));
    const yBot = yTop + dropPx;
    const r1 = 13;
    const r2 = 22;

    ctx.save();

    // Trazado del conducto descendente que se ensancha
    ctx.beginPath();
    ctx.moveTo(x0, yTop - r1);
    ctx.lineTo(x1, yTop - r1);
    ctx.lineTo(x2, yBot - r2);
    ctx.lineTo(x3, yBot - r2);
    ctx.lineTo(x3, yBot + r2);
    ctx.lineTo(x2, yBot + r2);
    ctx.lineTo(x1, yTop + r1);
    ctx.lineTo(x0, yTop + r1);
    ctx.closePath();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(14, 165, 233, 0.42)';
    ctx.fill();
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Partículas de flujo a lo largo de la línea media
    const pipePathY = (t: number) => {
      const px = x0 + t * (x3 - x0);
      if (px <= x1) return yTop;
      if (px >= x2) return yBot;
      const u = (px - x1) / (x2 - x1);
      return yTop + u * (yBot - yTop);
    };

    for (let i = 0; i < 7; i++) {
      const t = ((i / 7) + flowOffset) % 1;
      const px = x0 + 8 + t * (x3 - x0 - 16);
      const py = pipePathY(t);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Vectores de velocidad v₁ (arriba izq) y v₂ (abajo der)
    drawVectorArrow(ctx, x0 + 16, yTop - r1 - 24, x0 + 84, yTop - r1 - 24, '#10b981', `v₁ = ${v1Ms.toFixed(1)} m/s`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, x2 + 12, yBot - r2 - 24, x2 + 64, yBot - r2 - 24, '#f59e0b', `v₂ = ${v2Ms.toFixed(2)} m/s`, {
      labelPosition: 'above',
      labelOffset: 8,
    });

    // Cota vertical de descenso Δh = 10 m en la derecha (lejos del tubo y p₁)
    const dimX = x3 - 14;
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(x1, yTop);
    ctx.lineTo(x3, yTop);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(dimX, yTop);
    ctx.lineTo(dimX, yBot - r2 - 8);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`Δh = ${dropM.toFixed(1)} m`, dimX - 6, (yTop + (yBot - r2)) * 0.5);

    // Manómetros p₁ y p₂ en zonas despejadas bajo cada tramo horizontal
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'left';
    ctx.fillText(`A₁=${a1Cm2} cm²`, x0, yTop + r1 + 18);
    ctx.fillText(`p₁=${(p1Pa / 1e5).toFixed(2)}×10⁵ Pa`, x0, yTop + r1 + 34);
    ctx.fillStyle = '#f43f5e';
    ctx.textAlign = 'right';
    ctx.fillText(`A₂=${a2Cm2} cm²`, x3, yBot + r2 + 18);
    ctx.fillText(`p₂=${(p2Pa / 1e5).toFixed(2)}×10⁵ Pa`, x3, yBot + r2 + 34);

    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 20;
      const panelH = h - 40;
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Tubería Descendente (Bernoulli)', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Caudal (Q = A₁ v₁)', v: `${(qM3S * 1000).toFixed(2)}×10⁻³ m³/s`, c: '#38bdf8' },
        { k: 'Velocidad salida (v₂)', v: `${v2Ms.toFixed(2)} m/s`, c: '#f59e0b' },
        { k: 'Gravedad activa (g)', v: `${gMode} m/s²`, c: '#10b981' },
        { k: 'Presión inferior (p₂)', v: `${(p2Pa / 1e5).toFixed(2)}×10⁵ Pa`, c: '#f43f5e' },
      ];
      rows.forEach((row, idx) => {
        const ry = panelY + 68 + idx * 82;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.k, panelX + 14, ry);
        ctx.fillStyle = row.c;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(row.v, panelX + 14, ry + 20);
      });
    }
    ctx.restore();
  }, [isDark, resizeTick, v1Ms, dropM, gMode, flowOffset, a1Cm2, a2Cm2, p1Pa, p2Pa, qM3S, v2Ms]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Caudal (Q)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(qM3S * 1000).toFixed(2)}×10⁻³ m³/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v₂</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{v2Ms.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Presión p₂ (g={gMode})</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{(p2Pa / 1e5).toFixed(2)}×10⁵ Pa</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Desnivel Δh</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{dropM.toFixed(1)} m</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button type="button" onClick={() => setIsPlaying((p) => !p)} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors">
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Fluir'}
          </button>
          <button type="button" onClick={handleReset} className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button type="button" onClick={() => setGMode((g) => (g === 10 ? 9.8 : 10))} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
            g = {gMode} m/s²
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₁={v1Ms.toFixed(1)} m/s</span>
            <input type="range" min={2} max={8} step={0.5} value={v1Ms} onChange={(e) => setV1Ms(Number(e.target.value))} className="w-20 accent-emerald-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Δh={dropM} m</span>
            <input type="range" min={4} max={14} step={2} value={dropM} onChange={(e) => setDropM(Number(e.target.value))} className="w-20 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
