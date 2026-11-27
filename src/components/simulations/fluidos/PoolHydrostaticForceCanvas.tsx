import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PoolHydrostaticForceSimulationConfig } from '@/types/fluidos_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';

interface Props {
  config?: PoolHydrostaticForceSimulationConfig;
}

export const PoolHydrostaticForceCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const lengthM = config?.lengthM ?? 30;
  const widthM = config?.widthM ?? 10;
  const defaultDepthM = config?.depthM ?? 3;
  const patmPa = config?.patmPa ?? 101300;
  const g = config?.gravity ?? 10;
  const rho = 1000;

  const [depthM, setDepthM] = useState<number>(defaultDepthM);
  const [pressureMode, setPressureMode] = useState<'absoluta' | 'manometrica'>('absoluta');
  const [probeFrac, setProbeFrac] = useState<number>(1.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [wavePhase, setWavePhase] = useState<number>(0);

  useEffect(() => {
    setDepthM(defaultDepthM);
    setPressureMode('absoluta');
    setProbeFrac(1.0);
    setIsPlaying(false);
    setWavePhase(0);
  }, [defaultDepthM]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setWavePhase((p) => (p + dt * 2.8) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setDepthM(defaultDepthM);
    setPressureMode('absoluta');
    setProbeFrac(1.0);
    setWavePhase(0);
  };

  const p0 = pressureMode === 'absoluta' ? patmPa : 0;
  const areaBottom = lengthM * widthM;
  const areaShortWall = widthM * depthM;
  const areaLongWall = lengthM * depthM;
  const areaAllWalls = 2 * (areaShortWall + areaLongWall);

  const pBottom = p0 + rho * g * depthM;
  const fBottom = pBottom * areaBottom;
  const pMeanWall = p0 + rho * g * (depthM / 2);
  const fShortWall = pMeanWall * areaShortWall;
  const fAllWalls = pMeanWall * areaAllWalls;
  const probeY = probeFrac * depthM;
  const pProbe = p0 + rho * g * probeY;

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
    const poolW = isCompact ? Math.min(w * 0.56, 220) : Math.min(sceneW * 0.54, 290);
    const poolH = Math.max(95, Math.min(185, (depthM / 5) * 185));
    const poolX = isCompact ? (sceneW - poolW) * 0.36 : (sceneW - poolW) * 0.38;
    const poolTop = isCompact ? 110 : 122;
    const poolBottom = poolTop + poolH;

    // Fondo del prisma de agua
    ctx.save();
    const waterGrad = ctx.createLinearGradient(0, poolTop, 0, poolBottom);
    if (isDark) {
      waterGrad.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
      waterGrad.addColorStop(1, 'rgba(3, 105, 161, 0.72)');
    } else {
      waterGrad.addColorStop(0, 'rgba(125, 211, 252, 0.45)');
      waterGrad.addColorStop(1, 'rgba(14, 165, 233, 0.72)');
    }

    ctx.beginPath();
    ctx.moveTo(poolX, poolBottom);
    ctx.lineTo(poolX, poolTop);
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const px = poolX + (poolW * i) / steps;
      const py = poolTop + Math.sin(wavePhase + (i / steps) * Math.PI * 3) * (isPlaying ? 2.5 : 0.8);
      ctx.lineTo(px, py);
    }
    ctx.lineTo(poolX + poolW, poolBottom);
    ctx.closePath();
    ctx.fillStyle = waterGrad;
    ctx.fill();

    // Paredes y fondo rígido de la piscina
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(poolX, poolTop - 12);
    ctx.lineTo(poolX, poolBottom);
    ctx.lineTo(poolX + poolW, poolBottom);
    ctx.lineTo(poolX + poolW, poolTop - 12);
    ctx.stroke();

    // Presión atmosférica p₀ sobre superficie (si modo absoluta)
    if (pressureMode === 'absoluta') {
      const arrowXs = [poolX + poolW * 0.25, poolX + poolW * 0.5, poolX + poolW * 0.75];
      arrowXs.forEach((ax, idx) => {
        drawVectorArrow(
          ctx,
          ax,
          poolTop - 44,
          ax,
          poolTop - 8,
          '#f59e0b',
          idx === 1 ? 'P₀' : undefined,
          { labelPosition: 'above', labelOffset: 10, arrowHeadSize: 8 }
        );
      });
    }

    // Diagrama de presiones sobre la pared derecha (perfil trapecio/triángulo)
    const diagX = poolX + poolW + 14;
    const maxPScale = Math.min(isCompact ? w - diagX - 24 : sceneW - diagX - 26, 95);
    const topW = pressureMode === 'absoluta' ? maxPScale * 0.52 : 0;
    const botW = maxPScale;

    ctx.fillStyle = isDark ? 'rgba(244, 63, 94, 0.20)' : 'rgba(225, 29, 72, 0.14)';
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(diagX, poolTop);
    ctx.lineTo(diagX + topW, poolTop);
    ctx.lineTo(diagX + botW, poolBottom);
    ctx.lineTo(diagX, poolBottom);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Vector fuerza resultante sobre una pared lateral (a profundidad media / empuje)
    const wallForceY = poolTop + poolH * 0.5;
    drawVectorArrow(
      ctx,
      diagX + (topW + botW) * 0.5 + 34,
      wallForceY,
      diagX + 4,
      wallForceY,
      '#f43f5e',
      'F pared',
      { labelPosition: 'right', labelOffset: 10 }
    );

    // Vector fuerza resultante sobre el fondo
    drawVectorArrow(
      ctx,
      poolX + poolW * 0.5,
      poolBottom + 10,
      poolX + poolW * 0.5,
      poolBottom + 54,
      '#38bdf8',
      'F fondo',
      { labelPosition: 'below', labelOffset: 12 }
    );

    // Sonda de profundidad interactiva dentro del agua
    const probePxY = poolTop + probeFrac * poolH;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(poolX + 6, probePxY);
    ctx.lineTo(poolX + poolW - 6, probePxY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(poolX + poolW * 0.5, probePxY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Cota de profundidad H a la izquierda de la piscina
    const dimX = poolX - 18;
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(dimX, poolTop);
    ctx.lineTo(dimX, poolBottom);
    ctx.moveTo(dimX - 4, poolTop);
    ctx.lineTo(dimX + 4, poolTop);
    ctx.moveTo(dimX - 4, poolBottom);
    ctx.lineTo(dimX + 4, poolBottom);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`H=${depthM.toFixed(1)} m`, dimX - 7, poolTop + poolH * 0.5);

    // Cota inferior de base
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Base: ${lengthM} m × ${widthM} m = ${areaBottom} m²`, poolX + poolW * 0.5, poolBottom + 90);

    // Etiqueta de sonda
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h=${probeY.toFixed(2)} m · P=${(pProbe / 1000).toFixed(1)} kPa`, poolX + 10, Math.max(poolTop + 14, probePxY - 12));

    // Panel derecho o superior compacto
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
      ctx.fillText('Presión e Hidrostática en Piscina', panelX + 14, panelY + 26);

      const rows = [
        { k: 'Modo de presión', v: pressureMode === 'absoluta' ? 'Absoluta (P₀ + δgh)' : 'Manométrica (δgh)', c: '#f59e0b' },
        { k: 'Presión en fondo', v: `${(pBottom / 1000).toFixed(2)} kPa`, c: '#38bdf8' },
        { k: 'Fuerza en fondo (300 m²)', v: `${(fBottom / 1e6).toFixed(2)} × 10⁶ N`, c: '#38bdf8' },
        { k: 'Presión media lateral', v: `${(pMeanWall / 1000).toFixed(2)} kPa`, c: '#f43f5e' },
        { k: 'Fuerza 1 pared corta', v: `${(fShortWall / 1e6).toFixed(2)} × 10⁶ N`, c: '#f43f5e' },
        { k: 'Fuerza 4 paredes juntas', v: `${(fAllWalls / 1e6).toFixed(2)} × 10⁶ N`, c: '#10b981' },
      ];
      rows.forEach((row, idx) => {
        const ry = panelY + 62 + idx * 62;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.k, panelX + 14, ry);
        ctx.fillStyle = row.c;
        ctx.font = 'bold 12.5px "JetBrains Mono", monospace';
        ctx.fillText(row.v, panelX + 14, ry + 19);
      });
    }
    ctx.restore();
  }, [isDark, resizeTick, depthM, pressureMode, probeFrac, wavePhase, isPlaying, pBottom, fBottom, pMeanWall, fShortWall, fAllWalls, probeY, pProbe, lengthM, widthM, areaBottom]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza en fondo</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(fBottom / 1e6).toFixed(2)}×10⁶ N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">1 pared corta (10×H)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{(fShortWall / 1e6).toFixed(2)}×10⁶ N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">4 paredes totales</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(fAllWalls / 1e6).toFixed(2)}×10⁶ N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Presión en sonda</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(pProbe / 1000).toFixed(1)} kPa</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Ondular'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setPressureMode((m) => (m === 'absoluta' ? 'manometrica' : 'absoluta'))}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
          >
            {pressureMode === 'absoluta' ? 'Absoluta (P₀+δgh)' : 'Manométrica (δgh)'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>H={depthM.toFixed(1)} m</span>
            <input type="range" min={1.0} max={5.0} step={0.5} value={depthM} onChange={(e) => setDepthM(Number(e.target.value))} className="w-20 accent-sky-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>h={probeY.toFixed(1)} m</span>
            <input type="range" min={0} max={1} step={0.05} value={probeFrac} onChange={(e) => setProbeFrac(Number(e.target.value))} className="w-20 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
