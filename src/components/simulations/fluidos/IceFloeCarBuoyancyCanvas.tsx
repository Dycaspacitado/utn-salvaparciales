import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { IceFloeCarBuoyancySimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: IceFloeCarBuoyancySimulationConfig;
}

export const IceFloeCarBuoyancyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const thicknessM = config?.iceThicknessM ?? 2.0;
  const rhoIce = config?.rhoIceGCm3 ?? 0.9;
  const rhoWater = config?.rhoWaterGCm3 ?? 1.0;
  const carWeightKgf = config?.carWeightKgf ?? 1200;

  const minAreaM2 = carWeightKgf / ((rhoWater - rhoIce) * 1000 * thicknessM);
  const [areaM2, setAreaM2] = useState<number>(minAreaM2);
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setAreaM2(minAreaM2);
    setPhase(0);
    setIsPlaying(false);
  }, [minAreaM2]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((p) => (p + dt * 2.4) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setAreaM2(minAreaM2);
    setPhase(0);
  };

  const iceMassKg = rhoIce * 1000 * areaM2 * thicknessM;
  const totalLoadKgf = iceMassKg + carWeightKgf;
  const maxBuoyancyKgf = rhoWater * 1000 * areaM2 * thicknessM;
  const submergedRatio = totalLoadKgf / maxBuoyancyKgf; // 1.0 at exact A=6 m²
  const submergedDepthM = Math.min(thicknessM * 1.15, submergedRatio * thicknessM);
  const sinks = submergedRatio > 1.001;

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
    const waterY = isCompact ? h * 0.54 : h * 0.52;
    const waterBottom = h - 42;

    const iceW = Math.min(sceneW * 0.62, 130 + areaM2 * 14);
    const iceH = 68;
    const bobPx = isPlaying ? Math.sin(phase) * 3 : 0;
    const subPx = Math.min(iceH + 26, submergedRatio * iceH);
    const iceTopY = waterY - (iceH - subPx) + bobPx;
    const iceLeftX = cx - iceW * 0.5;

    ctx.save();

    // Agua del lago/mar
    const waterGrad = ctx.createLinearGradient(0, waterY, 0, waterBottom);
    waterGrad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.34)' : 'rgba(56, 189, 248, 0.36)');
    waterGrad.addColorStop(1, isDark ? 'rgba(3, 105, 161, 0.72)' : 'rgba(2, 132, 199, 0.65)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(14, waterY, sceneW - 28, waterBottom - waterY);

    // Línea de superficie del agua
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, waterY);
    ctx.lineTo(sceneW - 14, waterY);
    ctx.stroke();

    // Bloque de hielo
    ctx.fillStyle = isDark ? 'rgba(224, 242, 254, 0.85)' : 'rgba(240, 249, 255, 0.95)';
    ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(iceLeftX, iceTopY, iceW, iceH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`Hielo (A=${areaM2.toFixed(1)} m², H=${thicknessM} m)`, cx, iceTopY + iceH * 0.5);

    // Automóvil simplificado sobre el hielo
    const carW = 68;
    const carH = 24;
    const carX = cx - carW * 0.5;
    const carY = iceTopY - carH - 6;
    ctx.fillStyle = isDark ? '#fbbf24' : '#f59e0b';
    ctx.strokeStyle = isDark ? '#78350f' : '#92400e';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(carX, carY + 8, carW, carH - 8, 5);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(carX + 14, carY, carW - 28, 12, 4);
    ctx.fill();
    ctx.stroke();
    // Ruedas
    ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
    ctx.beginPath();
    ctx.arc(carX + 14, iceTopY - 4, 5, 0, Math.PI * 2);
    ctx.arc(carX + carW - 14, iceTopY - 4, 5, 0, Math.PI * 2);
    ctx.fill();

    // Vectores de fuerza separados horizontalmente para cero superposición
    drawVectorArrow(
      ctx,
      cx - 34,
      carY + 10,
      cx - 34,
      carY - 38,
      '#10b981',
      `E = ${Math.min(totalLoadKgf, maxBuoyancyKgf).toFixed(0)} kgf`,
      { labelPosition: 'above', labelOffset: 10 }
    );

    drawVectorArrow(
      ctx,
      cx + 40,
      iceTopY + iceH,
      cx + 40,
      iceTopY + iceH + 54,
      '#f43f5e',
      `P total = ${totalLoadKgf.toFixed(0)} kgf`,
      { labelPosition: 'below', labelOffset: 12 }
    );

    // Estado de flotación
    ctx.fillStyle = sinks ? '#f43f5e' : '#10b981';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      sinks ? 'SE HUNDE (A < 6,0 m²)' : Math.abs(submergedRatio - 1) < 0.02 ? 'EQUILIBRIO AL RAS (h sum = H)' : 'FLOTA CON BORDE LIBRE',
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
      ctx.fillText('Arquímedes: Hielo y Automóvil', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Área mínima teórica', v: `${minAreaM2.toFixed(2)} m²`, c: '#38bdf8' },
        { k: 'Peso del automóvil', v: `${carWeightKgf} kgf`, c: '#f59e0b' },
        { k: 'Peso del hielo', v: `${iceMassKg.toFixed(0)} kgf`, c: '#7dd3fc' },
        { k: 'Empuje máximo', v: `${maxBuoyancyKgf.toFixed(0)} kgf`, c: '#10b981' },
        { k: 'Fracción sumergida', v: `${Math.min(100, submergedRatio * 100).toFixed(1)}% (${submergedDepthM.toFixed(2)} m)`, c: sinks ? '#f43f5e' : '#10b981' },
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
  }, [isDark, resizeTick, areaM2, phase, isPlaying, thicknessM, minAreaM2, carWeightKgf, iceMassKg, maxBuoyancyKgf, totalLoadKgf, submergedRatio, submergedDepthM, sinks]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Área del bloque</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{areaM2.toFixed(2)} m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Peso total</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{totalLoadKgf.toFixed(0)} kgf</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Empuje máximo</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{maxBuoyancyKgf.toFixed(0)} kgf</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inmersión</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{Math.min(100, submergedRatio * 100).toFixed(1)}%</span>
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
            <span>A={areaM2.toFixed(1)} m²</span>
            <input type="range" min={3.0} max={10.0} step={0.5} value={areaM2} onChange={(e) => setAreaM2(Number(e.target.value))} className="w-28 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
