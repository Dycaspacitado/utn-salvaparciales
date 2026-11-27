import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { WoodenLogsRaftSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: WoodenLogsRaftSimulationConfig;
}

export const WoodenLogsRaftCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const numChildren = config?.numChildren ?? 3;
  const childWeightKgf = config?.childWeightKgf ?? 40;
  const logDiamCm = config?.logDiamCm ?? 30;
  const logLengthM = config?.logLengthM ?? 1.8;
  const rhoWood = config?.rhoWoodGCm3 ?? 0.8;
  const rhoWater = 1.0;

  const [nLogs, setNLogs] = useState<number>(5);
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setNLogs(5);
    setPhase(0);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((p) => (p + dt * 2.2) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setNLogs(5);
    setPhase(0);
  };

  const rM = (logDiamCm / 100) / 2;
  const volOneLog = Math.PI * rM * rM * logLengthM;
  const netLiftPerLogKgf = (rhoWater - rhoWood) * 1000 * volOneLog;
  const childrenLoadKgf = numChildren * childWeightKgf;
  const totalNetLiftKgf = nLogs * netLiftPerLogKgf;
  const minLogsRequired = Math.ceil(childrenLoadKgf / netLiftPerLogKgf);
  const floats = totalNetLiftKgf >= childrenLoadKgf;

  // Fracción de volumen sumergido aproximada para n troncos + carga
  const woodWeightKgf = nLogs * rhoWood * 1000 * volOneLog;
  const maxBuoyancyKgf = nLogs * rhoWater * 1000 * volOneLog;
  const immersionRatio = (woodWeightKgf + childrenLoadKgf) / maxBuoyancyKgf;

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
    const cx = sceneW * 0.5;
    const waterY = isCompact ? h * 0.56 : h * 0.54;
    const waterBottom = h - 42;

    const logR = isCompact ? 16 : 19;
    const spacing = logR * 2.15;
    const totalW = nLogs * spacing;
    const startX = cx - totalW * 0.5 + spacing * 0.5;
    const bobPx = isPlaying ? Math.sin(phase) * 3 : 0;

    // Posición vertical de los troncos según inmersión
    const offsetLogs = Math.min(logR * 1.45, Math.max(-logR * 0.8, (immersionRatio - 0.5) * logR * 2));
    const logsCenterY = waterY + offsetLogs + bobPx;

    ctx.save();

    // Agua
    const waterGrad = ctx.createLinearGradient(0, waterY, 0, waterBottom);
    waterGrad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.34)' : 'rgba(56, 189, 248, 0.35)');
    waterGrad.addColorStop(1, isDark ? 'rgba(3, 105, 161, 0.72)' : 'rgba(2, 132, 199, 0.65)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(14, waterY, sceneW - 28, waterBottom - waterY);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, waterY);
    ctx.lineTo(sceneW - 14, waterY);
    ctx.stroke();

    // Troncos (corte transversal circular)
    for (let i = 0; i < nLogs; i++) {
      const lx = startX + i * spacing;
      ctx.fillStyle = isDark ? '#92400e' : '#d97706';
      ctx.strokeStyle = isDark ? '#fde68a' : '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(lx, logsCenterY, logR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx, logsCenterY, logR * 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(253, 230, 138, 0.45)' : 'rgba(120, 53, 15, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Plataforma sobre troncos + 3 niños estilizados
    const deckY = logsCenterY - logR - 6;
    const deckW = totalW + 10;
    ctx.fillStyle = isDark ? '#78350f' : '#b45309';
    ctx.fillRect(cx - deckW * 0.5, deckY, deckW, 6);

    for (let c = 0; c < numChildren; c++) {
      const kx = cx + (c - 1) * 34;
      const ky = deckY;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(kx, ky - 28, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(kx, ky - 21);
      ctx.lineTo(kx, ky - 7);
      ctx.moveTo(kx - 7, ky - 16);
      ctx.lineTo(kx + 7, ky - 16);
      ctx.moveTo(kx, ky - 7);
      ctx.lineTo(kx - 5, ky);
      ctx.moveTo(kx, ky - 7);
      ctx.lineTo(kx + 5, ky);
      ctx.stroke();
    }

    // Vectores de empuje neto y peso niños
    drawVectorArrow(
      ctx,
      cx - 58,
      deckY - 12,
      cx - 58,
      deckY - 64,
      '#10b981',
      `E neto = ${totalNetLiftKgf.toFixed(1)} kgf`,
      { labelPosition: 'above', labelOffset: 10 }
    );
    drawVectorArrow(
      ctx,
      cx + 58,
      logsCenterY + logR + 4,
      cx + 58,
      logsCenterY + logR + 54,
      '#f43f5e',
      `P niños = ${childrenLoadKgf} kgf`,
      { labelPosition: 'below', labelOffset: 12 }
    );

    ctx.fillStyle = floats ? '#10b981' : '#f43f5e';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      floats ? `FLOTA con ${nLogs} troncos (mínimo ${minLogsRequired})` : `SE HUNDE con ${nLogs} troncos (faltan ${(childrenLoadKgf - totalNetLiftKgf).toFixed(1)} kgf)`,
      cx,
      waterBottom + 20
    );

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
      ctx.fillText('Balsa de Troncos (Arquímedes)', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Carga de 3 niños', v: `${childrenLoadKgf} kgf`, c: '#f43f5e' },
        { k: 'Empuje útil por tronco', v: `${netLiftPerLogKgf.toFixed(2)} kgf`, c: '#38bdf8' },
        { k: `Empuje útil (${nLogs} troncos)`, v: `${totalNetLiftKgf.toFixed(2)} kgf`, c: floats ? '#10b981' : '#f43f5e' },
        { k: 'Cociente teórico', v: `${(childrenLoadKgf / netLiftPerLogKgf).toFixed(2)} → n = ${minLogsRequired}`, c: '#f59e0b' },
      ];
      rows.forEach((row, idx) => {
        const ry = panelY + 66 + idx * 80;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.k, panelX + 14, ry);
        ctx.fillStyle = row.c;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(row.v, panelX + 14, ry + 20);
      });
    }
    ctx.restore();
  }, [isDark, resizeTick, nLogs, phase, isPlaying, numChildren, totalNetLiftKgf, childrenLoadKgf, floats, minLogsRequired, netLiftPerLogKgf, immersionRatio]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Troncos actuales</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{nLogs} (mín: {minLogsRequired})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Carga útil / tronco</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{netLiftPerLogKgf.toFixed(2)} kgf</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Empuje útil total</span>
          <span className={`font-bold ${floats ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>{totalNetLiftKgf.toFixed(1)} kgf</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Peso 3 niños</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{childrenLoadKgf} kgf</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button type="button" onClick={() => setIsPlaying((p) => !p)} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors">
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button type="button" onClick={handleReset} className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Troncos n={nLogs}</span>
            <input type="range" min={1} max={8} step={1} value={nLogs} onChange={(e) => setNLogs(Number(e.target.value))} className="w-28 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
