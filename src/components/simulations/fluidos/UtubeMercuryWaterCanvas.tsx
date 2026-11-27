import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { UtubeMercuryWaterSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid } from '../dinamica/VectorUtils';

interface Props {
  config?: UtubeMercuryWaterSimulationConfig;
}

export const UtubeMercuryWaterCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultWaterCm = config?.waterHeightCm ?? 13.6;
  const rhoWater = config?.rhoWaterGCm3 ?? 1.0;
  const rhoHg = config?.rhoHgGCm3 ?? 13.6;

  const [waterCm, setWaterCm] = useState<number>(defaultWaterCm);
  const [progress, setProgress] = useState<number>(1.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setWaterCm(defaultWaterCm);
    setProgress(1.0);
    setIsPlaying(false);
  }, [defaultWaterCm]);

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
    if (!isPlaying && progress >= 0.99) {
      setProgress(0);
    }
    setIsPlaying((p) => !p);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setWaterCm(defaultWaterCm);
    setProgress(1.0);
  };

  const totalDiffHgCm = (rhoWater * waterCm) / rhoHg;
  const riseLeftCm = totalDiffHgCm / 2;
  const curWaterCm = waterCm * progress;
  const curShiftCm = riseLeftCm * progress;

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
    const tubeSpan = isCompact ? Math.min(w * 0.34, 112) : 170;
    const tubeWidth = isCompact ? 22 : 32;
    const outerR = tubeSpan * 0.5 + tubeWidth / 2;
    const innerR = tubeSpan * 0.5 - tubeWidth / 2;
    const leftX = cx - tubeSpan * 0.5;
    const rightX = cx + tubeSpan * 0.5;
    const topY = isCompact ? 48 : 62;
    const arcCenterY = h - 54 - outerR;
    const origHgY = arcCenterY - 90;

    // Escala exagerada pedagógica para visualizar el desplazamiento de Hg
    const pxPerCmHg = 30;
    const pxPerCmWater = 7.5;
    const hgShiftPx = curShiftCm * pxPerCmHg;
    const leftHgY = origHgY - hgShiftPx;
    const rightHgY = origHgY + hgShiftPx;
    const waterTopY = Math.max(topY + 12, rightHgY - curWaterCm * pxPerCmWater);

    ctx.save();

    // Mercurio en rama izquierda, codo inferior y rama derecha
    const drawUTubeFluid = (yL: number, yR: number) => {
      ctx.beginPath();
      ctx.moveTo(leftX - tubeWidth / 2, yL);
      ctx.lineTo(leftX - tubeWidth / 2, arcCenterY);
      ctx.arc(cx, arcCenterY, outerR, Math.PI, 0, true);
      ctx.lineTo(rightX + tubeWidth / 2, yR);
      ctx.lineTo(rightX - tubeWidth / 2, yR);
      ctx.lineTo(rightX - tubeWidth / 2, arcCenterY);
      ctx.arc(cx, arcCenterY, innerR, 0, Math.PI, false);
      ctx.lineTo(leftX + tubeWidth / 2, yL);
      ctx.closePath();
    };

    const hgGrad = ctx.createLinearGradient(leftX - tubeWidth / 2, 0, rightX + tubeWidth / 2, 0);
    hgGrad.addColorStop(0, isDark ? '#94a3b8' : '#64748b');
    hgGrad.addColorStop(0.5, isDark ? '#cbd5e1' : '#94a3b8');
    hgGrad.addColorStop(1, isDark ? '#64748b' : '#475569');
    drawUTubeFluid(leftHgY, rightHgY);
    ctx.fillStyle = hgGrad;
    ctx.fill();

    // Columna de agua en rama derecha
    if (curWaterCm > 0.05) {
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.72)' : 'rgba(14, 165, 233, 0.65)';
      ctx.fillRect(rightX - tubeWidth / 2, waterTopY, tubeWidth, rightHgY - waterTopY);
    }

    // Paredes de vidrio del tubo en U
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(leftX - tubeWidth / 2, topY);
    ctx.lineTo(leftX - tubeWidth / 2, arcCenterY);
    ctx.arc(cx, arcCenterY, outerR, Math.PI, 0, true);
    ctx.lineTo(rightX + tubeWidth / 2, topY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(leftX + tubeWidth / 2, topY);
    ctx.lineTo(leftX + tubeWidth / 2, arcCenterY);
    ctx.arc(cx, arcCenterY, innerR, Math.PI, 0, true);
    ctx.lineTo(rightX - tubeWidth / 2, topY);
    ctx.stroke();

    // Línea de nivel original de Hg
    ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.6)' : 'rgba(217, 119, 6, 0.65)';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(leftX - tubeWidth / 2 - 6, origHgY);
    ctx.lineTo(rightX + tubeWidth / 2 + 6, origHgY);
    ctx.stroke();

    // Línea isobárica en la interfaz agua-Hg
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(leftX - tubeWidth / 2 - 6, rightHgY);
    ctx.lineTo(rightX + tubeWidth / 2 + 6, rightHgY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Etiquetas claras fuera del tubo
    ctx.font = isCompact ? 'bold 9.5px "JetBrains Mono", monospace' : 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'right';
    ctx.fillText(`+${curShiftCm.toFixed(2)} cm`, leftX - tubeWidth / 2 - 12, leftHgY - 6);
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.fillText('Nivel inicial', leftX - tubeWidth / 2 - 12, origHgY + 8);

    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact ? `Agua ${curWaterCm.toFixed(1)}cm` : `Agua: ${curWaterCm.toFixed(1)} cm`,
      rightX + tubeWidth / 2 + 12,
      (waterTopY + rightHgY) * 0.5 - 6
    );
    ctx.fillStyle = '#f43f5e';
    ctx.fillText(`-${curShiftCm.toFixed(2)} cm`, rightX + tubeWidth / 2 + 12, rightHgY + 14);

    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.textAlign = 'center';
    ctx.fillText('Hg (13,6 g/cm³)', cx, h - 22);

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
      ctx.fillText('Tubo en U: Agua y Mercurio', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Columna de agua (h agua)', v: `${waterCm.toFixed(1)} cm (δ = 1 g/cm³)`, c: '#38bdf8' },
        { k: 'Desnivel total Hg (Δh)', v: `${totalDiffHgCm.toFixed(2)} cm`, c: '#f59e0b' },
        { k: 'Baja en rama derecha', v: `${riseLeftCm.toFixed(2)} cm`, c: '#f43f5e' },
        { k: 'Sube en rama izquierda', v: `${riseLeftCm.toFixed(2)} cm`, c: '#10b981' },
        { k: 'Principio isobárico', v: 'δ agua · h agua = δHg · Δh', c: isDark ? '#cbd5e1' : '#334155' },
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
  }, [isDark, resizeTick, curWaterCm, curShiftCm, waterCm, totalDiffHgCm, riseLeftCm]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura de agua</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{waterCm.toFixed(1)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Desnivel total Hg</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{totalDiffHgCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Sube rama izquierda</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">+{riseLeftCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Baja rama derecha</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">-{riseLeftCm.toFixed(2)} cm</span>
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
            {isPlaying ? 'Pausar' : 'Verter agua'}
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
            <span>hₐ={waterCm.toFixed(1)} cm</span>
            <input type="range" min={6.8} max={27.2} step={1.7} value={waterCm} onChange={(e) => setWaterCm(Number(e.target.value))} className="w-24 accent-sky-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Vertido={Math.round(progress * 100)}%</span>
            <input type="range" min={0} max={1} step={0.05} value={progress} onChange={(e) => { setIsPlaying(false); setProgress(Number(e.target.value)); }} className="w-20 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
