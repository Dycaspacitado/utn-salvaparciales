import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { WoodBlockWaterOilSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: WoodBlockWaterOilSimulationConfig;
}

export const WoodBlockWaterOilCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const fracWater = config?.submergedWaterFrac ?? 2 / 3;
  const fracOil = config?.submergedOilFrac ?? 0.9;
  const rhoWater = config?.rhoWaterGCm3 ?? 1.0;

  const rhoWood = rhoWater * fracWater;
  const rhoOil = rhoWood / fracOil;

  const [fluidMode, setFluidMode] = useState<'ambos' | 'agua' | 'aceite'>('ambos');
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setFluidMode('ambos');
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
      setPhase((p) => (p + dt * 2.5) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setFluidMode('ambos');
    setPhase(0);
  };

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
    const bobPx = isPlaying ? Math.sin(phase) * 3 : 0;

    const drawBeaker = (
      cx: number,
      title: string,
      fracSub: number,
      fluidColorTop: string,
      fluidColorBot: string,
      borderColor: string,
      fracLabel: string
    ) => {
      const bw = isCompact ? 100 : 138;
      const bh = 185;
      const bx = cx - bw * 0.5;
      const by = isCompact ? 120 : 122;
      const liqY = by + 48;
      const liqH = bh - 48;

      ctx.save();
      // Líquido
      const grad = ctx.createLinearGradient(0, liqY, 0, by + bh);
      grad.addColorStop(0, fluidColorTop);
      grad.addColorStop(1, fluidColorBot);
      ctx.fillStyle = grad;
      ctx.fillRect(bx, liqY, bw, liqH);

      // Bloque de madera
      const blockW = isCompact ? 46 : 64;
      const blockH = 72;
      const blockX = cx - blockW * 0.5;
      const subH = blockH * fracSub;
      const blockY = liqY - (blockH - subH) + bobPx;

      ctx.fillStyle = isDark ? '#b45309' : '#d97706';
      ctx.strokeStyle = isDark ? '#fde68a' : '#78350f';
      ctx.lineWidth = 2;
      ctx.fillRect(blockX, blockY, blockW, blockH);
      ctx.strokeRect(blockX, blockY, blockW, blockH);

      // Línea divisoria sumergida
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx, liqY);
      ctx.lineTo(bx + bw, liqY);
      ctx.stroke();

      // Paredes del recipiente
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx, by + bh);
      ctx.lineTo(bx + bw, by + bh);
      ctx.lineTo(bx + bw, by);
      ctx.stroke();

      // Vectores de fuerza E y P sobre el bloque (separados horizontalmente)
      drawVectorArrow(ctx, cx - 16, blockY + 6, cx - 16, blockY - 38, '#10b981', 'E', {
        labelPosition: 'above',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, cx + 16, blockY + blockH - 6, cx + 16, blockY + blockH + 40, '#f43f5e', 'P', {
        labelPosition: 'below',
        labelOffset: 8,
      });

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = isCompact ? 'bold 9.5px "JetBrains Mono", monospace' : 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(title, cx, by - 16);

      ctx.fillStyle = borderColor;
      ctx.font = isCompact ? 'bold 9.5px "JetBrains Mono", monospace' : 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText(isCompact ? `Sum.: ${fracLabel}` : `Sumergido: ${fracLabel}`, cx, by + bh + 22);
      ctx.restore();
    };

    if (fluidMode === 'ambos') {
      drawBeaker(
        sceneW * 0.26,
        isCompact ? 'Agua (δ=1)' : 'En Agua (δ=1,0 g/cm³)',
        fracWater,
        isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(56, 189, 248, 0.36)',
        isDark ? 'rgba(3, 105, 161, 0.72)' : 'rgba(2, 132, 199, 0.68)',
        '#38bdf8',
        isCompact ? '2/3' : '2/3 (66,7%)'
      );
      drawBeaker(
        sceneW * 0.74,
        isCompact ? 'Aceite (δ=0,74)' : 'En Aceite (δ=0,74 g/cm³)',
        fracOil,
        isDark ? 'rgba(251, 191, 36, 0.32)' : 'rgba(250, 204, 21, 0.36)',
        isDark ? 'rgba(180, 83, 9, 0.70)' : 'rgba(217, 119, 6, 0.65)',
        '#f59e0b',
        isCompact ? '9/10' : '9/10 (90,0%)'
      );
    } else if (fluidMode === 'agua') {
      drawBeaker(
        sceneW * 0.5,
        'En Agua (δ=1,0 g/cm³)',
        fracWater,
        isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(56, 189, 248, 0.36)',
        isDark ? 'rgba(3, 105, 161, 0.72)' : 'rgba(2, 132, 199, 0.68)',
        '#38bdf8',
        '2/3 (66,7%)'
      );
    } else {
      drawBeaker(
        sceneW * 0.5,
        'En Aceite (δ=0,74 g/cm³)',
        fracOil,
        isDark ? 'rgba(251, 191, 36, 0.32)' : 'rgba(250, 204, 21, 0.36)',
        isDark ? 'rgba(180, 83, 9, 0.70)' : 'rgba(217, 119, 6, 0.65)',
        '#f59e0b',
        '9/10 (90,0%)'
      );
    }

    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 20;
      const panelH = h - 40;
      ctx.save();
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
      ctx.fillText('Flotación en Agua y Aceite', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Condición de equilibrio', v: 'E = P  ⇒  δm/δl = V sum/V', c: '#10b981' },
        { k: 'Densidad madera (a)', v: `${rhoWood.toFixed(3)} g/cm³ (2/3)`, c: '#f59e0b' },
        { k: 'Nota guía (truncado)', v: '0,666 g/cm³ impreso', c: isDark ? '#94a3b8' : '#64748b' },
        { k: 'Densidad aceite (b)', v: `${rhoOil.toFixed(3)} g/cm³ (20/27)`, c: '#38bdf8' },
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
      ctx.restore();
    }
  }, [isDark, resizeTick, fluidMode, phase, isPlaying, fracWater, fracOil, rhoWood, rhoOil]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inmersión en agua</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">2/3 (66,7%)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Densidad madera</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{rhoWood.toFixed(3)} g/cm³</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inmersión en aceite</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">9/10 (90,0%)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Densidad aceite</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{rhoOil.toFixed(3)} g/cm³</span>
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
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          {(['ambos', 'agua', 'aceite'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFluidMode(mode)}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                fluidMode === mode
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300'
              }`}
            >
              {mode === 'ambos' ? 'Comparar ambos' : mode === 'agua' ? 'Solo Agua' : 'Solo Aceite'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
