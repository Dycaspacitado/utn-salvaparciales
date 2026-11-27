import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TorricelliTankJetSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: TorricelliTankJetSimulationConfig;
}

export const TorricelliTankJetCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const H = config?.tankHeightM ?? 4.0;
  const defaultHoleDepth = config?.holeDepthM ?? 1.0;
  const g = config?.gravity ?? 10;

  const [holeDepthM, setHoleDepthM] = useState<number>(defaultHoleDepth);
  const [showConjugate, setShowConjugate] = useState<boolean>(true);
  const [flowOffset, setFlowOffset] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setHoleDepthM(defaultHoleDepth);
    setShowConjugate(true);
    setFlowOffset(0);
    setIsPlaying(false);
  }, [defaultHoleDepth]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setFlowOffset((p) => (p + dt * 0.65) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setHoleDepthM(defaultHoleDepth);
    setShowConjugate(true);
    setFlowOffset(0);
  };

  const conjDepthM = H - holeDepthM;
  const vs1 = Math.sqrt(2 * g * holeDepthM);
  const vs2 = Math.sqrt(2 * g * conjDepthM);
  const rangeX = 2 * Math.sqrt(holeDepthM * (H - holeDepthM));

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
    const tankX = isCompact ? 54 : 62;
    const tankW = isCompact ? 64 : 80;
    const tankTopY = isCompact ? 92 : 84;
    const floorY = h - 74;
    const tankH = floorY - tankTopY;
    const pxPerM = tankH / H;
    const maxJetPx = sceneW - (tankX + tankW) - 36;
    const xScale = maxJetPx / H; // alcance máximo teórico es H

    ctx.save();

    // Agua dentro del depósito
    const waterGrad = ctx.createLinearGradient(0, tankTopY, 0, floorY);
    waterGrad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.36)' : 'rgba(56, 189, 248, 0.38)');
    waterGrad.addColorStop(1, isDark ? 'rgba(3, 105, 161, 0.75)' : 'rgba(2, 132, 199, 0.72)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(tankX, tankTopY, tankW, tankH);

    // Tanque abierto arriba y piso horizontal
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(tankX, tankTopY - 12);
    ctx.lineTo(tankX, floorY);
    ctx.lineTo(sceneW - 18, floorY);
    ctx.moveTo(tankX + tankW, tankTopY - 12);
    ctx.lineTo(tankX + tankW, floorY);
    ctx.stroke();

    const drawJet = (depthM: number, color: string, label: string, dashed: boolean) => {
      const holeY = tankTopY + depthM * pxPerM;
      const startX = tankX + tankW;
      const tFlight = Math.sqrt((2 * (H - depthM)) / g);
      const vs = Math.sqrt(2 * g * depthM);

      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      if (dashed) ctx.setLineDash([6, 4]);
      ctx.beginPath();
      const samples = 36;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const t = u * tFlight;
        const xM = vs * t;
        const yM = 0.5 * g * t * t;
        const px = startX + xM * xScale;
        const py = holeY + yM * pxPerM;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Gotas animadas sobre el chorro
      for (let d = 0; d < 4; d++) {
        const u = ((d / 4) + flowOffset) % 1;
        const t = u * tFlight;
        const px = startX + (vs * t) * xScale;
        const py = holeY + (0.5 * g * t * t) * pxPerM;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orificio marcado
      ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(startX, holeY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(label, startX + 10, holeY - 10);
      ctx.restore();
    };

    drawJet(holeDepthM, '#38bdf8', `h = ${holeDepthM.toFixed(1)} m`, false);
    if (showConjugate && Math.abs(conjDepthM - holeDepthM) > 0.12) {
      drawJet(conjDepthM, '#f59e0b', `h' = H - h = ${conjDepthM.toFixed(1)} m`, true);
    }

    // Vector velocidad de salida en el orificio principal
    const mainHoleY = tankTopY + holeDepthM * pxPerM;
    drawVectorArrow(ctx, tankX + tankW, mainHoleY, tankX + tankW + 46, mainHoleY, '#10b981', 'v s', {
      labelPosition: 'below',
      labelOffset: 10,
    });

    // Punto de impacto común x
    const hitX = tankX + tankW + rangeX * xScale;
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(hitX, floorY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`x = ${rangeX.toFixed(2)} m`, hitX, floorY + 20);

    // Cota H a la izquierda
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(tankX - 12, tankTopY);
    ctx.lineTo(tankX - 12, floorY);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.textAlign = 'right';
    ctx.fillText(`H=${H} m`, tankX - 16, (tankTopY + floorY) * 0.5);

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
      ctx.fillText('Teorema de Torricelli', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Rapidez de salida (v s)', v: `√(2gh) = ${vs1.toFixed(2)} m/s`, c: '#10b981' },
        { k: 'Alcance horizontal (x)', v: `2√[h(H-h)] = ${rangeX.toFixed(2)} m`, c: '#f43f5e' },
        { k: 'Orificio simétrico (h\')', v: `H - h = ${conjDepthM.toFixed(2)} m`, c: '#f59e0b' },
        { k: 'Velocidad en h\'', v: `${vs2.toFixed(2)} m/s (mismo x)`, c: '#38bdf8' },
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
  }, [isDark, resizeTick, H, holeDepthM, conjDepthM, showConjugate, flowOffset, g, rangeX, vs1, vs2]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Profundidad (h)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{holeDepthM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Orificio conjugado (h')</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{conjDepthM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez salida (v s)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vs1.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Alcance (x)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{rangeX.toFixed(2)} m</span>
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
          <button type="button" onClick={() => setShowConjugate((s) => !s)} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
            {showConjugate ? 'Ocultar h\'=H-h' : 'Mostrar h\'=H-h'}
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>h={holeDepthM.toFixed(1)} m</span>
            <input type="range" min={0.4} max={H - 0.4} step={0.2} value={holeDepthM} onChange={(e) => setHoleDepthM(Number(e.target.value))} className="w-24 accent-sky-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
