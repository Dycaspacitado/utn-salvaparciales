import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HoopVsParticleHillSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPointDot, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: HoopVsParticleHillSimulationConfig;
}

export const HoopVsParticleHillCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultV = config?.vBottomMs ?? 8;
  const g = config?.gMs2 ?? 10;

  const [vTarget, setVTarget] = useState<number>(defaultV);
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Aro: mgh = mv^2 => h = v^2 / g ; Partícula: vp = sqrt(2gh) = sqrt(2)*v
  const heightM = (vTarget * vTarget) / g;
  const vParticleBottom = Math.sqrt(2 * g * heightM);

  const hoopFrac = progress;
  const partFrac = Math.min(1, progress * Math.SQRT2);
  const vHoopNow = vTarget * Math.sqrt(hoopFrac);
  const vPartNow = vParticleBottom * Math.sqrt(partFrac);

  // Energías normalizadas por unidad de masa (J/kg)
  const totalE = g * heightM;
  const eTrasHoop = 0.5 * vHoopNow * vHoopNow;
  const eRotHoop = eTrasHoop;
  const ePotHoop = totalE - eTrasHoop - eRotHoop;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.42;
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

  const handleReset = () => {
    setIsPlaying(false);
    setVTarget(defaultV);
    setProgress(0);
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

    const sceneW = isCompact ? w : w * 0.65;
    const baseY = isCompact ? h * 0.72 : h * 0.76;
    const topX = isCompact ? 34 : 48;
    const botX = sceneW - (isCompact ? 46 : 64);
    const topY = isCompact ? h * 0.24 : h * 0.22;

    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact ? `Aro vs Partícula (h = ${heightM.toFixed(1)} m)` : `Aro rodando vs Partícula lisa desde h = ${heightM.toFixed(2)} m`,
      14,
      24
    );
    ctx.restore();

    // Colina (curva suave descendente) y piso
    const hillPoint = (s: number) => {
      const x = topX + s * (botX - topX);
      const y = topY + (baseY - topY) * (1 - Math.cos((s * Math.PI) / 2) * 0.0 - Math.pow(1 - s, 1.55));
      return { x, y };
    };

    ctx.save();
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const p = hillPoint(i / 40);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // Cota altura h
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(topX - 12, topY);
    ctx.lineTo(topX - 12, baseY);
    ctx.moveTo(topX - 18, topY);
    ctx.lineTo(topX + 20, topY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h = ${heightM.toFixed(2)} m`, topX - 10, (topY + baseY) / 2);
    ctx.restore();

    drawSurfaceWithHatching(ctx, 16, baseY, sceneW - 16, isDark, 'Nivel de referencia (h = 0)');

    // Aro (arriba de la pendiente)
    const pHoop = hillPoint(hoopFrac);
    const hoopR = isCompact ? 16 : 20;
    const hoopCx = pHoop.x;
    const hoopCy = pHoop.y - hoopR - 2;
    const hoopTheta = hoopFrac * 10;

    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(hoopCx, hoopCy, hoopR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hoopCx, hoopCy);
    ctx.lineTo(hoopCx + hoopR * Math.cos(hoopTheta), hoopCy + hoopR * Math.sin(hoopTheta));
    ctx.stroke();
    ctx.restore();
    drawPointDot(ctx, hoopCx, hoopCy, '#38bdf8', 'Aro', 0, -hoopR - 12, isDark, 'center');

    if (vHoopNow > 0.3) {
      drawVectorArrow(ctx, hoopCx, hoopCy, hoopCx + 36, hoopCy, '#38bdf8', `${vHoopNow.toFixed(1)} m/s`, {
        labelPosition: 'right',
        labelOffset: 8,
      });
    }

    // Partícula lisa (en carril paralelo desplazado abajo de la curva para cero superposición)
    const pPart = hillPoint(partFrac);
    const partY = pPart.y + 18;
    drawPointDot(ctx, pPart.x, partY, '#10b981', 'Partícula', 0, 14, isDark, 'center');
    if (vPartNow > 0.3) {
      drawVectorArrow(ctx, pPart.x, partY, pPart.x + 42, partY, '#10b981', `${vPartNow.toFixed(1)} m/s`, {
        labelPosition: 'below',
        labelOffset: 10,
      });
    }

    if (!isCompact) {
      drawEnergyBarsPanel(
        ctx,
        sceneW + 18,
        56,
        w - sceneW - 36,
        h - 90,
        'Balance del Aro (J/kg)',
        [
          { base: 'E', sub: 'PG', val: ePotHoop, color: '#c084fc' },
          { base: 'E', sub: 'c,tras', val: eTrasHoop, color: '#38bdf8' },
          { base: 'E', sub: 'c,rot', val: eRotHoop, color: '#f59e0b' },
          { base: 'E', sub: 'M', val: totalE, color: '#10b981' },
        ],
        totalE,
        'J/kg',
        isDark
      );
      drawTextWithSub(ctx, 'v', 'part', ` = √2 · v = ${vParticleBottom.toFixed(1)} m/s`, sceneW + 18, h - 42, '#10b981', 11, 'left');
    }
  }, [isDark, resizeTick, vTarget, progress, heightM, vParticleBottom, hoopFrac, partFrac, vHoopNow, vPartNow, totalE, eTrasHoop, eRotHoop, ePotHoop]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura Colina h</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{heightM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aro (rodadura)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vHoopNow.toFixed(2)} / {vTarget.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Partícula (lisa)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vPartNow.toFixed(2)} / {vParticleBottom.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Reparto en Aro</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">50% tras · 50% rot</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (progress >= 0.99) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Base (h = 0)
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Avance={(progress * 100).toFixed(0)}%</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={progress}
              onChange={(e) => {
                setIsPlaying(false);
                setProgress(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v aro={vTarget} m/s</span>
            <input
              type="range"
              min={4}
              max={12}
              step={1}
              value={vTarget}
              onChange={(e) => {
                setIsPlaying(false);
                setProgress(0);
                setVTarget(Number(e.target.value));
              }}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
