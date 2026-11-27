import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SprinklerContinuityFlowSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: SprinklerContinuityFlowSimulationConfig;
}

export const SprinklerContinuityFlowCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const d1Cm = config?.hoseDiamCm ?? 2.0;
  const defaultV1 = config?.hoseSpeedMs ?? 1.0;
  const defaultN = config?.nozzleCount ?? 24;
  const d2Cm = config?.nozzleDiamCm ?? 1.0;

  const [v1Ms, setV1Ms] = useState<number>(defaultV1);
  const [nNozzles, setNNozzles] = useState<number>(defaultN);
  const [flowOffset, setFlowOffset] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setV1Ms(defaultV1);
    setNNozzles(defaultN);
    setFlowOffset(0);
    setIsPlaying(false);
  }, [defaultV1, defaultN]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setFlowOffset((p) => (p + dt) % 10);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setV1Ms(defaultV1);
    setNNozzles(defaultN);
    setFlowOffset(0);
  };

  const areaRatio = (d1Cm * d1Cm) / (nNozzles * d2Cm * d2Cm);
  const v2Ms = v1Ms * areaRatio;
  const flowM3S = Math.PI * Math.pow(d1Cm / 200, 2) * v1Ms;
  const flowLMin = flowM3S * 1000 * 60;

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
    const cy = h * 0.52;
    const pipeX1 = 26;
    const pipeX2 = sceneW * 0.48;
    const pipeH = 38;
    const headX = pipeX2;
    const headW = 34;
    const headH = isCompact ? 155 : 190;

    ctx.save();

    // Agua dentro de la manguera y cabezal
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.55)' : 'rgba(14, 165, 233, 0.50)';
    ctx.fillRect(pipeX1, cy - pipeH * 0.5, pipeX2 - pipeX1, pipeH);
    ctx.beginPath();
    ctx.roundRect(headX, cy - headH * 0.5, headW, headH, 10);
    ctx.fill();

    // Contorno manguera y rociador
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(pipeX1, cy - pipeH * 0.5, pipeX2 - pipeX1, pipeH);
    ctx.beginPath();
    ctx.roundRect(headX, cy - headH * 0.5, headW, headH, 10);
    ctx.stroke();

    // Partículas de flujo en manguera (rapidez v₁)
    const nDots = 5;
    for (let i = 0; i < nDots; i++) {
      const t = ((i / nDots) + flowOffset * v1Ms * 0.45) % 1;
      const dx = pipeX1 + 10 + t * (pipeX2 - pipeX1 - 20);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(dx, cy, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Orificios y chorros salientes (mostramos 7 representativos proporcionales)
    const visibleJets = 7;
    const jetSpan = sceneW - (headX + headW) - 42;
    for (let j = 0; j < visibleJets; j++) {
      const jy = cy - headH * 0.38 + (j / (visibleJets - 1)) * (headH * 0.76);
      const t = ((j * 0.14) + flowOffset * Math.max(0.15, v2Ms) * 0.9) % 1;
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.55)' : 'rgba(2, 132, 199, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(headX + headW, jy);
      ctx.lineTo(headX + headW + jetSpan, jy);
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(headX + headW + 8 + t * (jetSpan - 12), jy, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Vectores de velocidad v₁ y v₂
    drawVectorArrow(
      ctx,
      pipeX1 + 24,
      cy - pipeH * 0.5 - 24,
      pipeX1 + 92,
      cy - pipeH * 0.5 - 24,
      '#10b981',
      `v₁ = ${v1Ms.toFixed(2)} m/s`,
      { labelPosition: 'above', labelOffset: 8 }
    );

    drawVectorArrow(
      ctx,
      headX + headW + 14,
      cy - headH * 0.5 - 22,
      headX + headW + 66,
      cy - headH * 0.5 - 22,
      '#f59e0b',
      `v₂ = ${v2Ms.toFixed(3)} m/s`,
      { labelPosition: 'above', labelOffset: 8 }
    );

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Manguera D₁=${d1Cm} cm`, (pipeX1 + pipeX2) * 0.5, cy + pipeH * 0.5 + 22);
    ctx.fillText(`${nNozzles} orificios D₂=${d2Cm} cm`, headX + headW + jetSpan * 0.4, cy + headH * 0.5 + 22);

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
      ctx.fillText('Continuidad en Rociador', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Caudal constante (Q)', v: `${(flowM3S * 1e4).toFixed(2)}×10⁻⁴ m³/s`, c: '#38bdf8' },
        { k: 'Caudal en litros/min', v: `${flowLMin.toFixed(2)} L/min`, c: '#38bdf8' },
        { k: 'Velocidad entrada (v₁)', v: `${v1Ms.toFixed(2)} m/s`, c: '#10b981' },
        { k: `Velocidad salida (${nNozzles} orif.)`, v: `${v2Ms.toFixed(3)} m/s`, c: '#f59e0b' },
        { k: 'Ecuación de continuidad', v: 'A₁ v₁ = N · A₂ v₂', c: isDark ? '#cbd5e1' : '#334155' },
      ];
      rows.forEach((row, idx) => {
        const ry = panelY + 66 + idx * 72;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.k, panelX + 14, ry);
        ctx.fillStyle = row.c;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(row.v, panelX + 14, ry + 20);
      });
    }
    ctx.restore();
  }, [isDark, resizeTick, v1Ms, nNozzles, flowOffset, v2Ms, d1Cm, d2Cm, flowM3S, flowLMin]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad salida (v₂)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{v2Ms.toFixed(3)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Orificios (N)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{nNozzles}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Caudal (Q)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{flowLMin.toFixed(2)} L/min</span>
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
            <span>N={nNozzles}</span>
            <input type="range" min={4} max={36} step={4} value={nNozzles} onChange={(e) => setNNozzles(Number(e.target.value))} className="w-24 accent-amber-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₁={v1Ms.toFixed(1)} m/s</span>
            <input type="range" min={0.5} max={2.5} step={0.5} value={v1Ms} onChange={(e) => setV1Ms(Number(e.target.value))} className="w-20 accent-emerald-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
