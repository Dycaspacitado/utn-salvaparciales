import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { AscendingNozzleBernoulliSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: AscendingNozzleBernoulliSimulationConfig;
}

export const AscendingNozzleBernoulliCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const d1Cm = config?.d1Cm ?? 2.5;
  const defaultV1 = config?.v1Ms ?? 1.0;
  const defaultP1Kgf = config?.p1KgfCm2 ?? 2.0;
  const defaultRiseM = config?.riseHeightM ?? 8.0;
  const d2Cm = config?.d2Cm ?? 1.0;

  const [v1Ms, setV1Ms] = useState<number>(defaultV1);
  const [riseM, setRiseM] = useState<number>(defaultRiseM);
  const [flowOffset, setFlowOffset] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setV1Ms(defaultV1);
    setRiseM(defaultRiseM);
    setFlowOffset(0);
    setIsPlaying(false);
  }, [defaultV1, defaultRiseM]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setFlowOffset((p) => (p + dt * 0.5) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setV1Ms(defaultV1);
    setRiseM(defaultRiseM);
    setFlowOffset(0);
  };

  const rho = 1000;
  const g = 10;
  const p1Pa = defaultP1Kgf * 1e5; // convención guía: 1 kgf/cm² = 10⁵ Pa
  const v2Ms = v1Ms * Math.pow(d1Cm / d2Cm, 2);
  const p2Pa = p1Pa - rho * g * riseM + 0.5 * rho * (v1Ms * v1Ms - v2Ms * v2Ms);
  const p2Kgf = p2Pa / 1e5;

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
    const x2 = sceneW * 0.64;
    const x3 = sceneW - 28;
    const yBot = h - 98;
    const risePx = Math.max(70, Math.min(180, (riseM / 12) * 180));
    const yTop = yBot - risePx;
    const r1 = 22;
    const r2 = 10;

    ctx.save();

    // Trazado del conducto ascendente que se estrecha
    ctx.beginPath();
    ctx.moveTo(x0, yBot - r1);
    ctx.lineTo(x1, yBot - r1);
    ctx.lineTo(x2, yTop - r2);
    ctx.lineTo(x3, yTop - r2);
    ctx.lineTo(x3, yTop + r2);
    ctx.lineTo(x2, yTop + r2);
    ctx.lineTo(x1, yBot + r1);
    ctx.lineTo(x0, yBot + r1);
    ctx.closePath();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(14, 165, 233, 0.42)';
    ctx.fill();
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    const pipePathY = (px: number) => {
      if (px <= x1) return yBot;
      if (px >= x2) return yTop;
      const u = (px - x1) / (x2 - x1);
      return yBot + u * (yTop - yBot);
    };

    for (let i = 0; i < 7; i++) {
      const t = ((i / 7) + flowOffset) % 1;
      const px = x0 + 8 + t * (x3 - x0 - 16);
      const py = pipePathY(px);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    drawVectorArrow(ctx, x0 + 10, yBot - r1 - 24, x0 + 62, yBot - r1 - 24, '#10b981', `v₁ = ${v1Ms.toFixed(2)} m/s`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, x2 + 6, yTop - r2 - 24, x2 + 78, yTop - r2 - 24, '#f59e0b', `v₂ = ${v2Ms.toFixed(2)} m/s`, {
      labelPosition: 'above',
      labelOffset: 8,
    });

    // Cota de elevación h = 8 m a la izquierda (despejada)
    const dimX = x0 + 14;
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(x0, yTop);
    ctx.lineTo(x2, yTop);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(dimX, yTop);
    ctx.lineTo(dimX, yBot - r1 - 8);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h = ${riseM.toFixed(1)} m`, dimX + 6, (yTop + (yBot - r1)) * 0.5);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`D₁=${d1Cm} cm`, x0, yBot + r1 + 18);
    ctx.fillText(`p₁=${defaultP1Kgf.toFixed(1)} kgf/cm²`, x0, yBot + r1 + 34);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f43f5e';
    ctx.fillText(`D₂=${d2Cm} cm`, x3, yTop + r2 + 18);
    ctx.fillText(`p₂=${p2Kgf.toFixed(2)} kgf/cm²`, x3, yTop + r2 + 34);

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
      ctx.fillText('Tubería Ascendente (Bernoulli)', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Velocidad boquilla (v₂)', v: `${v2Ms.toFixed(2)} m/s`, c: '#f59e0b' },
        { k: 'Presión entrada (p₁)', v: `${defaultP1Kgf.toFixed(1)} kgf/cm² (2×10⁵ Pa)`, c: '#38bdf8' },
        { k: 'Presión salida (p₂)', v: `${(p2Pa / 1e5).toFixed(2)}×10⁵ Pa`, c: p2Pa > 0 ? '#10b981' : '#f43f5e' },
        { k: 'Equivalencia cátedra', v: '1 kgf/cm² = 10⁵ Pa (g=10)', c: isDark ? '#94a3b8' : '#64748b' },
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
  }, [isDark, resizeTick, v1Ms, riseM, flowOffset, d1Cm, d2Cm, defaultP1Kgf, v2Ms, p2Pa, p2Kgf]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad entrada</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{v1Ms.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad boquilla (v₂)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{v2Ms.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Presión salida (Pa)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(p2Pa / 1e5).toFixed(2)}×10⁵ Pa</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Presión salida (kgf/cm²)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{p2Kgf.toFixed(2)} kgf/cm²</span>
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
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₁={v1Ms.toFixed(1)} m/s</span>
            <input type="range" min={0.5} max={1.5} step={0.1} value={v1Ms} onChange={(e) => setV1Ms(Number(e.target.value))} className="w-20 accent-emerald-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>h={riseM} m</span>
            <input type="range" min={2} max={12} step={1} value={riseM} onChange={(e) => setRiseM(Number(e.target.value))} className="w-20 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
