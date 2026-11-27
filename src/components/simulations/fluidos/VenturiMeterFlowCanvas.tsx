import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { VenturiMeterFlowSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: VenturiMeterFlowSimulationConfig;
}

export const VenturiMeterFlowCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const d1Cm = config?.pipeDiamCm ?? 25;
  const d2Cm = config?.throatDiamCm ?? 7.5;
  const defaultP1Kgf = config?.p1KgfCm2 ?? 1.0;
  const defaultP2Kgf = config?.p2KgfCm2 ?? 0.7;

  const [p1Kgf, setP1Kgf] = useState<number>(defaultP1Kgf);
  const [p2Kgf, setP2Kgf] = useState<number>(defaultP2Kgf);
  const [flowOffset, setFlowOffset] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setP1Kgf(defaultP1Kgf);
    setP2Kgf(defaultP2Kgf);
    setFlowOffset(0);
    setIsPlaying(false);
  }, [defaultP1Kgf, defaultP2Kgf]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setFlowOffset((p) => (p + dt * 0.55) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setP1Kgf(defaultP1Kgf);
    setP2Kgf(defaultP2Kgf);
    setFlowOffset(0);
  };

  const rho = 1000;
  const deltaPKgf = Math.max(0.05, p1Kgf - p2Kgf);
  const deltaPPa = deltaPKgf * 1e5; // convención UTN 1 kgf/cm² = 10⁵ Pa
  const dRatio4 = Math.pow(d2Cm / d1Cm, 4);
  const v2Ms = Math.sqrt((2 * deltaPPa) / (rho * (1 - dRatio4)));
  const v1Ms = v2Ms * Math.pow(d2Cm / d1Cm, 2);
  const a2M2 = Math.PI * Math.pow(d2Cm / 200, 2);
  const qM3S = a2M2 * v2Ms;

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
    const cy = h * 0.62;
    const x0 = 24;
    const x1 = sceneW * 0.30;
    const x2 = sceneW * 0.44;
    const x3 = sceneW * 0.56;
    const x4 = sceneW * 0.70;
    const x5 = sceneW - 24;
    const r1 = 44;
    const r2 = 16;

    ctx.save();

    // Cuerpo del tubo Venturi
    ctx.beginPath();
    ctx.moveTo(x0, cy - r1);
    ctx.lineTo(x1, cy - r1);
    ctx.lineTo(x2, cy - r2);
    ctx.lineTo(x3, cy - r2);
    ctx.lineTo(x4, cy - r1);
    ctx.lineTo(x5, cy - r1);
    ctx.lineTo(x5, cy + r1);
    ctx.lineTo(x4, cy + r1);
    ctx.lineTo(x3, cy + r2);
    ctx.lineTo(x2, cy + r2);
    ctx.lineTo(x1, cy + r1);
    ctx.lineTo(x0, cy + r1);
    ctx.closePath();

    const waterGrad = ctx.createLinearGradient(0, cy - r1, 0, cy + r1);
    waterGrad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(56, 189, 248, 0.36)');
    waterGrad.addColorStop(0.5, isDark ? 'rgba(14, 165, 233, 0.62)' : 'rgba(2, 132, 199, 0.58)');
    waterGrad.addColorStop(1, isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(56, 189, 248, 0.36)');
    ctx.fillStyle = waterGrad;
    ctx.fill();
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Columnas piezométricas verticales sobre tubería (xPiezo1) y estrangulación (xPiezo2)
    const p1X = (x0 + x1) * 0.5 + 8;
    const p2X = (x2 + x3) * 0.5;
    const colW = 16;
    const col1H = 42 + p1Kgf * 82;
    const col2H = 42 + p2Kgf * 82;

    const drawPiezo = (px: number, basePipeY: number, colH: number, color: string, label: string) => {
      const tubeH = 148;
      const topY = basePipeY - colH;
      ctx.fillStyle = color;
      ctx.fillRect(px - colW / 2, topY, colW, colH);
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(px - colW / 2, basePipeY);
      ctx.lineTo(px - colW / 2, basePipeY - tubeH);
      ctx.moveTo(px + colW / 2, basePipeY);
      ctx.lineTo(px + colW / 2, basePipeY - tubeH);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, px, basePipeY - tubeH - 12);
    };

    drawPiezo(p1X, cy - r1, col1H, 'rgba(56, 189, 248, 0.72)', `p₁=${p1Kgf.toFixed(2)}`);
    drawPiezo(p2X, cy - r2, col2H, 'rgba(244, 63, 94, 0.72)', `p₂=${p2Kgf.toFixed(2)}`);

    // Partículas acelerándose en la garganta
    for (let i = 0; i < 8; i++) {
      const u = ((i / 8) + flowOffset) % 1;
      const px = x0 + 8 + u * (x5 - x0 - 16);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(px, cy, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Vectores de velocidad v₁ y v₂ debajo del tubo
    drawVectorArrow(ctx, x0 + 18, cy + r1 + 24, x0 + 58, cy + r1 + 24, '#10b981', `v₁=${v1Ms.toFixed(2)} m/s`, {
      labelPosition: 'below',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x2 - 8, cy + r1 + 24, x3 + 38, cy + r1 + 24, '#f59e0b', `v₂=${v2Ms.toFixed(2)} m/s`, {
      labelPosition: 'below',
      labelOffset: 10,
    });

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`D₁=${d1Cm} cm`, p1X, cy + r1 + 60);
    ctx.fillText(`D₂=${d2Cm} cm`, p2X, cy + r1 + 60);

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
      ctx.fillText('Medidor de Venturi', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Diferencia Δp = p₁ - p₂', v: `${deltaPKgf.toFixed(2)} kgf/cm² (${(deltaPPa / 1e3).toFixed(0)} kPa)`, c: '#f43f5e' },
        { k: 'Velocidad tubería (v₁)', v: `${v1Ms.toFixed(2)} m/s`, c: '#10b981' },
        { k: 'Velocidad garganta (v₂)', v: `${v2Ms.toFixed(2)} m/s`, c: '#f59e0b' },
        { k: 'Caudal volumétrico (Q)', v: `${qM3S.toFixed(3)} m³/s (${(qM3S * 1000).toFixed(1)} L/s)`, c: '#38bdf8' },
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
  }, [isDark, resizeTick, p1Kgf, p2Kgf, flowOffset, d1Cm, d2Cm, deltaPKgf, deltaPPa, v1Ms, v2Ms, qM3S]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Diferencia Δp</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{deltaPKgf.toFixed(2)} kgf/cm²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad tubería</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{v1Ms.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad garganta</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{v2Ms.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Caudal (Q)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{qM3S.toFixed(3)} m³/s</span>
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
            <span>p₂={p2Kgf.toFixed(2)} kgf/cm²</span>
            <input type="range" min={0.4} max={0.9} step={0.05} value={p2Kgf} onChange={(e) => setP2Kgf(Number(e.target.value))} className="w-24 accent-rose-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
