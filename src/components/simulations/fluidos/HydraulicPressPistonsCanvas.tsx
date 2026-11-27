import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HydraulicPressPistonsSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: HydraulicPressPistonsSimulationConfig;
}

export const HydraulicPressPistonsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const dCm = config?.smallDiamCm ?? 5;
  const DCm = config?.largeDiamCm ?? 60;
  const defaultLoadKgf = config?.loadKgf ?? 2000;
  const defaultStrokeCm = config?.smallStrokeCm ?? 30;

  const [loadKgf, setLoadKgf] = useState<number>(defaultLoadKgf);
  const [strokeCm, setStrokeCm] = useState<number>(defaultStrokeCm);
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setLoadKgf(defaultLoadKgf);
    setStrokeCm(defaultStrokeCm);
    setProgress(0);
    setIsPlaying(false);
  }, [defaultLoadKgf, defaultStrokeCm]);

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
    setLoadKgf(defaultLoadKgf);
    setStrokeCm(defaultStrokeCm);
    setProgress(0);
  };

  const ratioA = (DCm / dCm) * (DCm / dCm);
  const forceSmallKgf = loadKgf / ratioA;
  const riseLargeCm = strokeCm / ratioA;
  const curSmallStroke = strokeCm * progress;
  const curLargeRise = riseLargeCm * progress;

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

    const smallW = isCompact ? 34 : 42;
    const largeW = isCompact ? 120 : 148;
    const gap = isCompact ? 46 : 64;
    const smallX = cx - (smallW + gap + largeW) * 0.5;
    const largeX = smallX + smallW + gap;

    const baseY = h - 78;
    const topY = isCompact ? 132 : 124;
    const smallDropPx = (curSmallStroke / 45) * 62;
    const largeRisePx = Math.max(curLargeRise * 14, progress * 6); // desplazamiento visible y proporcional con cota exacta

    const smallPistonY = topY + 34 + smallDropPx;
    const largePistonY = topY + 62 - largeRisePx;

    ctx.save();

    // Aceite hidráulico en ambos cilindros y ducto inferior
    const ductH = 26;
    const ductY = baseY - ductH;
    const oilGrad = ctx.createLinearGradient(0, topY, 0, baseY);
    oilGrad.addColorStop(0, isDark ? 'rgba(245, 158, 11, 0.58)' : 'rgba(245, 158, 11, 0.45)');
    oilGrad.addColorStop(1, isDark ? 'rgba(180, 83, 9, 0.82)' : 'rgba(217, 119, 6, 0.72)');
    ctx.fillStyle = oilGrad;
    ctx.fillRect(smallX, smallPistonY, smallW, baseY - smallPistonY);
    ctx.fillRect(largeX, largePistonY, largeW, baseY - largePistonY);
    ctx.fillRect(smallX + smallW, ductY, gap, ductH);

    // Estructura de cilindros
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#1e293b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(smallX, topY);
    ctx.lineTo(smallX, baseY);
    ctx.lineTo(largeX + largeW, baseY);
    ctx.lineTo(largeX + largeW, topY);
    ctx.moveTo(smallX + smallW, topY);
    ctx.lineTo(smallX + smallW, ductY);
    ctx.lineTo(largeX, ductY);
    ctx.lineTo(largeX, topY);
    ctx.stroke();

    // Émbolos y vástagos
    ctx.fillStyle = isDark ? '#64748b' : '#475569';
    ctx.fillRect(smallX + 2, smallPistonY - 12, smallW - 4, 12);
    ctx.fillRect(smallX + smallW * 0.5 - 4, smallPistonY - 40, 8, 28);

    ctx.fillRect(largeX + 2, largePistonY - 14, largeW - 4, 14);
    ctx.fillRect(largeX + largeW * 0.5 - 10, largePistonY - 44, 20, 30);

    // Bloque de carga F sobre el pistón grande
    const blockW = largeW * 0.58;
    const blockH = 28;
    const blockX = largeX + (largeW - blockW) * 0.5;
    const blockY = largePistonY - 44 - blockH;
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.6;
    ctx.fillRect(blockX, blockY, blockW, blockH);
    ctx.strokeRect(blockX, blockY, blockW, blockH);

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`F = ${loadKgf} kgf`, blockX + blockW * 0.5, blockY + blockH * 0.5);

    // Vectores de fuerza f (abajo izq) y F (arriba der)
    drawVectorArrow(
      ctx,
      smallX + smallW * 0.5,
      smallPistonY - 82,
      smallX + smallW * 0.5,
      smallPistonY - 42,
      '#10b981',
      `f = ${forceSmallKgf.toFixed(2)} kgf`,
      { labelPosition: 'above', labelOffset: 10 }
    );

    drawVectorArrow(
      ctx,
      largeX + largeW * 0.5,
      largePistonY + 40,
      largeX + largeW * 0.5,
      largePistonY - 14,
      '#f43f5e',
      'F hidráulica',
      { labelPosition: 'below', labelOffset: 12 }
    );

    // Cotas de diámetro y carrera
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`d=${dCm} cm`, smallX + smallW * 0.5, baseY + 20);
    ctx.fillText(`D=${DCm} cm`, largeX + largeW * 0.5, baseY + 20);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`Δha=${curSmallStroke.toFixed(1)} cm`, smallX + smallW * 0.5, baseY + 38);
    ctx.fillText(`hA=${curLargeRise.toFixed(2)} cm`, largeX + largeW * 0.5, baseY + 38);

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
      ctx.fillText('Prensa Hidráulica de Pascal', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Relación de áreas A/a', v: `(D/d)² = ${ratioA.toFixed(0)}`, c: '#f59e0b' },
        { k: 'Fuerza aplicada (f)', v: `${forceSmallKgf.toFixed(2)} kgf`, c: '#10b981' },
        { k: 'Carga elevada (F)', v: `${loadKgf} kgf`, c: '#f43f5e' },
        { k: 'Carrera pistón chico', v: `${strokeCm} cm`, c: '#38bdf8' },
        { k: 'Elevación pistón grande', v: `${riseLargeCm.toFixed(2)} cm`, c: '#38bdf8' },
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
  }, [isDark, resizeTick, loadKgf, strokeCm, curSmallStroke, curLargeRise, progress, dCm, DCm, ratioA, forceSmallKgf, riseLargeCm]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Relación A/a</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{ratioA}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza menor (f)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{forceSmallKgf.toFixed(2)} kgf</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Elevación pistón mayor</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{riseLargeCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Carga (F)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{loadKgf} kgf</span>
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
            {isPlaying ? 'Pausar' : 'Accionar prensa'}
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
            <span>F={loadKgf} kgf</span>
            <input type="range" min={1000} max={4000} step={500} value={loadKgf} onChange={(e) => setLoadKgf(Number(e.target.value))} className="w-20 accent-rose-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Δhₐ={strokeCm} cm</span>
            <input type="range" min={10} max={50} step={5} value={strokeCm} onChange={(e) => setStrokeCm(Number(e.target.value))} className="w-20 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
