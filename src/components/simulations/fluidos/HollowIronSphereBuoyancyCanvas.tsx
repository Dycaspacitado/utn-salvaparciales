import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HollowIronSphereBuoyancySimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: HollowIronSphereBuoyancySimulationConfig;
}

export const HollowIronSphereBuoyancyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const outerDiamM = config?.outerDiamM ?? 0.6;
  const Re = outerDiamM / 2;
  const rhoIron = config?.rhoIronGCm3 ?? 7.8;
  const rhoWater = config?.rhoWaterGCm3 ?? 1.0;

  const criticalRiM = Re * Math.cbrt(1 - rhoWater / rhoIron);
  const [riM, setRiM] = useState<number>(Number(criticalRiM.toFixed(3)));
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setRiM(Number(criticalRiM.toFixed(3)));
    setPhase(0);
    setIsPlaying(false);
  }, [criticalRiM]);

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
    setRiM(Number(criticalRiM.toFixed(3)));
    setPhase(0);
  };

  const rhoMean = rhoIron * (1 - Math.pow(riM / Re, 3));
  const floats = rhoMean <= rhoWater + 0.015;
  const wallMm = (Re - riM) * 1000;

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
    const waterTopY = isCompact ? 132 : 120;
    const waterBottomY = h - 54;

    const outerPxR = isCompact ? 76 : 90;
    const innerPxR = outerPxR * (riM / Re);
    const bobPx = isPlaying ? Math.sin(phase) * 3 : 0;

    // Si rhoMean <= 1.0, flota casi totalmente sumergida; si > 1.0, desciende hacia el fondo
    const sinkDrop = rhoMean > rhoWater ? Math.min(82, (rhoMean - rhoWater) * 65) : -Math.min(28, (rhoWater - rhoMean) * 45);
    const sphereCy = waterTopY + outerPxR + 8 + sinkDrop + bobPx;

    ctx.save();

    // Agua del tanque
    const waterGrad = ctx.createLinearGradient(0, waterTopY, 0, waterBottomY);
    waterGrad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.34)' : 'rgba(56, 189, 248, 0.35)');
    waterGrad.addColorStop(1, isDark ? 'rgba(3, 105, 161, 0.72)' : 'rgba(2, 132, 199, 0.65)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(18, waterTopY, sceneW - 36, waterBottomY - waterTopY);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(18, waterTopY);
    ctx.lineTo(sceneW - 18, waterTopY);
    ctx.stroke();

    // Esfera hueca (sección transversal: corona circular de hierro + aire interno)
    ctx.fillStyle = isDark ? '#64748b' : '#475569';
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, sphereCy, outerPxR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cavidad interna vacía
    ctx.fillStyle = isDark ? '#0f172a' : '#f1f5f9';
    ctx.beginPath();
    ctx.arc(cx, sphereCy, innerPxR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cotas de radios R ext y r int
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, sphereCy);
    ctx.lineTo(cx + outerPxR * Math.cos(-Math.PI / 6), sphereCy + outerPxR * Math.sin(-Math.PI / 6));
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(cx, sphereCy);
    ctx.lineTo(cx - innerPxR * Math.cos(Math.PI / 4), sphereCy + innerPxR * Math.sin(Math.PI / 4));
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`R ext = ${Re.toFixed(2)} m`, cx + 38, sphereCy - outerPxR - 22);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`r int = ${riM.toFixed(3)} m`, cx, sphereCy + 4);

    // Vectores de fuerza E y P separados horizontalmente
    drawVectorArrow(ctx, cx - 34, sphereCy - outerPxR + 8, cx - 34, sphereCy - outerPxR - 44, '#10b981', 'E', {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, cx + 34, sphereCy + outerPxR - 8, cx + 34, sphereCy + outerPxR + 42, '#f43f5e', 'P', {
      labelPosition: 'below',
      labelOffset: 8,
    });

    ctx.fillStyle = floats ? '#10b981' : '#f43f5e';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      rhoMean <= rhoWater + 0.015 ? `Flota (δ media = ${rhoMean.toFixed(2)} g/cm³)` : `Se hunde (δ media = ${rhoMean.toFixed(2)} g/cm³ > 1)`,
      cx,
      waterBottomY + 24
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
      ctx.fillText('Esfera Hueca de Hierro', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Radio exterior (Re)', v: `${Re.toFixed(2)} m (D = ${outerDiamM} m)`, c: '#f59e0b' },
        { k: 'Radio interior límite', v: `${criticalRiM.toFixed(3)} m`, c: '#10b981' },
        { k: 'Espesor de pared', v: `${wallMm.toFixed(1)} mm`, c: '#38bdf8' },
        { k: 'Densidad media actual', v: `${rhoMean.toFixed(3)} g/cm³`, c: floats ? '#10b981' : '#f43f5e' },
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
  }, [isDark, resizeTick, riM, Re, outerDiamM, criticalRiM, rhoMean, rhoWater, floats, wallMm, phase, isPlaying]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Radio interior (rᵢ)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{riM.toFixed(3)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Espesor cáscara</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{wallMm.toFixed(1)} mm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Densidad media</span>
          <span className={`font-bold ${floats ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>{rhoMean.toFixed(3)} g/cm³</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Valor límite rᵢ</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{criticalRiM.toFixed(3)} m</span>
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
            <span>rᵢ={riM.toFixed(3)} m</span>
            <input type="range" min={0.25} max={0.295} step={0.002} value={riM} onChange={(e) => setRiM(Number(e.target.value))} className="w-28 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
