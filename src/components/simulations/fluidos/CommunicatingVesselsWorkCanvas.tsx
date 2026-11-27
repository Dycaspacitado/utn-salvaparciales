import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CommunicatingVesselsWorkSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';

interface Props {
  config?: CommunicatingVesselsWorkSimulationConfig;
}

export const CommunicatingVesselsWorkCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultH1 = config?.h1M ?? 0.6;
  const defaultH2 = config?.h2M ?? 1.8;
  const areaM2 = config?.areaM2 ?? 0.5;
  const rho = config?.rhoKgM3 ?? 1000;
  const g = 10;

  const [h1M, setH1M] = useState<number>(defaultH1);
  const [h2M, setH2M] = useState<number>(defaultH2);
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setH1M(defaultH1);
    setH2M(defaultH2);
    setProgress(0);
    setIsPlaying(false);
  }, [defaultH1, defaultH2]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.45;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (!isPlaying && progress >= 0.99) setProgress(0);
    setIsPlaying((p) => !p);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setH1M(defaultH1);
    setH2M(defaultH2);
    setProgress(0);
  };

  const hfM = (h1M + h2M) / 2;
  const curH1 = h1M + (hfM - h1M) * progress;
  const curH2 = h2M + (hfM - h2M) * progress;
  const totalWorkJ = 0.25 * rho * g * areaM2 * Math.pow(h2M - h1M, 2);
  const uInitialJ = 0.5 * rho * g * areaM2 * (h1M * h1M + h2M * h2M);
  const uCurrentJ = 0.5 * rho * g * areaM2 * (curH1 * curH1 + curH2 * curH2);
  const workDoneJ = uInitialJ - uCurrentJ;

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
    const cylW = isCompact ? 68 : 88;
    const gap = isCompact ? 58 : 88;
    const leftX = cx - gap * 0.5 - cylW;
    const rightX = cx + gap * 0.5;
    const baseY = h - 78;
    const maxCylH = isCompact ? 240 : 250;
    const maxRefM = 2.6;
    const pxPerM = maxCylH / maxRefM;

    ctx.save();

    // Agua en ambos cilindros y puente inferior
    const h1Px = curH1 * pxPerM;
    const h2Px = curH2 * pxPerM;
    const pipeY = baseY - 14;
    const pipeH = 14;

    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.58)' : 'rgba(14, 165, 233, 0.55)';
    ctx.fillRect(leftX, baseY - h1Px, cylW, h1Px);
    ctx.fillRect(rightX, baseY - h2Px, cylW, h2Px);
    ctx.fillRect(leftX + cylW, pipeY, gap, pipeH);

    // Paredes de ambos cilindros
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#1e293b';
    ctx.lineWidth = 2.4;
    // Cilindro izquierdo
    ctx.beginPath();
    ctx.moveTo(leftX, baseY - maxCylH);
    ctx.lineTo(leftX, baseY);
    ctx.lineTo(leftX + cylW, baseY);
    ctx.lineTo(leftX + cylW, pipeY + pipeH);
    ctx.moveTo(leftX + cylW, pipeY);
    ctx.lineTo(leftX + cylW, baseY - maxCylH);
    ctx.stroke();

    // Cilindro derecho
    ctx.beginPath();
    ctx.moveTo(rightX, baseY - maxCylH);
    ctx.lineTo(rightX, pipeY);
    ctx.moveTo(rightX, pipeY + pipeH);
    ctx.lineTo(rightX, baseY);
    ctx.lineTo(rightX + cylW, baseY);
    ctx.lineTo(rightX + cylW, baseY - maxCylH);
    ctx.stroke();

    // Puente inferior
    ctx.beginPath();
    ctx.moveTo(leftX + cylW, pipeY);
    ctx.lineTo(rightX, pipeY);
    ctx.moveTo(leftX + cylW, pipeY + pipeH);
    ctx.lineTo(rightX, pipeY + pipeH);
    ctx.stroke();

    // Válvula central
    const valveOpen = progress > 0.01;
    ctx.fillStyle = valveOpen ? '#10b981' : '#f43f5e';
    ctx.beginPath();
    ctx.arc(cx, pipeY + pipeH * 0.5, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (valveOpen) {
      ctx.moveTo(cx - 5, pipeY + pipeH * 0.5);
      ctx.lineTo(cx + 5, pipeY + pipeH * 0.5);
    } else {
      ctx.moveTo(cx, pipeY + pipeH * 0.5 - 5);
      ctx.lineTo(cx, pipeY + pipeH * 0.5 + 5);
    }
    ctx.stroke();

    // Línea de nivel de equilibrio h_f
    const hfPx = hfM * pxPerM;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(leftX - 6, baseY - hfPx);
    ctx.lineTo(rightX + cylW + 6, baseY - hfPx);
    ctx.stroke();
    ctx.setLineDash([]);

    // Centros de masa de cada columna
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(leftX + cylW * 0.5, baseY - h1Px * 0.5, 4, 0, Math.PI * 2);
    ctx.arc(rightX + cylW * 0.5, baseY - h2Px * 0.5, 4, 0, Math.PI * 2);
    ctx.fill();

    // Etiquetas claras fuera de los cilindros
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`h₁ = ${curH1.toFixed(2)} m`, leftX + cylW * 0.5, baseY - h1Px - 14);
    ctx.fillText(`h₂ = ${curH2.toFixed(2)} m`, rightX + cylW * 0.5, baseY - h2Px - 14);

    ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'right';
    ctx.font = isCompact ? 'bold 9.5px "JetBrains Mono", monospace' : 'bold 10.5px "JetBrains Mono", monospace';
    ctx.fillText('h eq', leftX - 10, baseY - hfPx - 7);
    ctx.fillText(`${hfM.toFixed(2)} m`, leftX - 10, baseY - hfPx + 7);

    ctx.textAlign = 'center';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = valveOpen ? '#10b981' : '#f43f5e';
    ctx.fillText(valveOpen ? 'Válvula abierta' : 'Válvula cerrada', cx, baseY + 26);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`Sección idéntica A = ${areaM2.toFixed(2)} m²`, cx, baseY + 46);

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
      ctx.fillText('Trabajo Gravitatorio al Igualar', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Altura final común', v: `${hfM.toFixed(2)} m = (h₁ + h₂)/2`, c: '#fbbf24' },
        { k: 'Energía potencial (Ep₀)', v: `${(uInitialJ / 1000).toFixed(2)} kJ`, c: '#38bdf8' },
        { k: 'Energía potencial (Ep)', v: `${(uCurrentJ / 1000).toFixed(2)} kJ`, c: '#10b981' },
        { k: 'Trabajo total L = -ΔEp', v: `${(totalWorkJ / 1000).toFixed(2)} kJ`, c: '#f43f5e' },
        { k: 'Fórmula canónica', v: 'L = ¼ δ g A (h₂ - h₁)²', c: isDark ? '#cbd5e1' : '#334155' },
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
  }, [isDark, resizeTick, curH1, curH2, hfM, progress, areaM2, uInitialJ, uCurrentJ, totalWorkJ]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Nivel izquierdo (h₁)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{curH1.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Nivel derecho (h₂)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{curH2.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo realizado</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(workDoneJ / 1000).toFixed(2)} kJ</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo total L</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{(totalWorkJ / 1000).toFixed(2)} kJ</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Abrir válvula'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>h₁={h1M.toFixed(1)} m</span>
            <input type="range" min={0.2} max={1.4} step={0.2} value={h1M} onChange={(e) => { setIsPlaying(false); setProgress(0); setH1M(Number(e.target.value)); }} className="w-20 accent-sky-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>h₂={h2M.toFixed(1)} m</span>
            <input type="range" min={1.0} max={2.4} step={0.2} value={h2M} onChange={(e) => { setIsPlaying(false); setProgress(0); setH2M(Number(e.target.value)); }} className="w-20 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
