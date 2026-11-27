import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CylinderRoughThenSmoothRampSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: CylinderRoughThenSmoothRampSimulationConfig;
}

export const CylinderRoughThenSmoothRampCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultR = config?.radiusM ?? 1;
  const g = config?.gMs2 ?? 10;

  const [radiusM, setRadiusM] = useState<number>(defaultR);
  const [progress, setProgress] = useState<number>(0); // 0..0.5 (A->B rugoso), 0.5..1 (B->C liso)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const vB = Math.sqrt((8 * g * radiusM) / 3);
  const omegaB = Math.sqrt((8 * g) / (3 * radiusM));
  const vC = Math.sqrt((20 * g * radiusM) / 3);
  const omegaC = omegaB;

  const isRough = progress <= 0.5;
  const localS = isRough ? progress * 2 : (progress - 0.5) * 2;
  const vNow = isRough ? vB * Math.sqrt(localS) : Math.sqrt(vB * vB + (vC * vC - vB * vB) * localS);
  const omegaNow = isRough ? omegaB * Math.sqrt(localS) : omegaB;

  // Energías específicas (J/kg)
  const totalE = 4 * g * radiusM;
  const eTras = 0.5 * vNow * vNow;
  const eRot = 0.25 * (omegaNow * radiusM) * (omegaNow * radiusM);
  const ePot = Math.max(0, totalE - eTras - eRot);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.35;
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
    setRadiusM(defaultR);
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

    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact ? 'A→B rodadura | B→C liso (ω cte)' : 'Cilindro en tramo A→B con roce (2R) y B→C liso (2R)',
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.65;
    const xA = isCompact ? 34 : 52;
    const xB = sceneW * 0.5;
    const xC = sceneW - (isCompact ? 34 : 46);
    const yA = isCompact ? h * 0.28 : h * 0.26;
    const yB = isCompact ? h * 0.52 : h * 0.54;
    const yC = isCompact ? h * 0.76 : h * 0.80;

    // Pista A->B rugosa (ámbar) y B->C lisa (celeste)
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(xA, yA);
    ctx.lineTo(xB, yB);
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 4]);
    ctx.beginPath();
    ctx.moveTo(xB, yB);
    ctx.lineTo(xC, yC);
    ctx.stroke();
    ctx.setLineDash([]);

    // Etiquetas de tramo lejos de la línea
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('A→B con roce', xA + 10, yA - 28);
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'right';
    ctx.fillText('B→C liso (ω cte)', xC - 4, yB - 14);

    // Cotas verticales 2R y 2R
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(xA, yA);
    ctx.lineTo(xC, yA);
    ctx.moveTo(xB, yB);
    ctx.lineTo(xC, yB);
    ctx.moveTo(xB, yC);
    ctx.lineTo(xC, yC);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('Δh=2R', xC, (yA + yB) / 2);
    ctx.fillText('Δh=2R', xC, (yB + yC) / 2);
    ctx.restore();

    drawPointDot(ctx, xA, yA, '#c084fc', 'A', -8, -12, isDark, 'right');
    drawPointDot(ctx, xB, yB, '#f59e0b', 'B', -8, 16, isDark, 'right');
    drawPointDot(ctx, xC, yC, '#10b981', 'C', 8, 14, isDark, 'left');

    // Posición actual del cilindro sobre la rampa
    const segDx = isRough ? xB - xA : xC - xB;
    const segDy = isRough ? yB - yA : yC - yB;
    const segLen = Math.hypot(segDx, segDy);
    const ux = segDx / segLen;
    const uy = segDy / segLen;
    const nx = uy;
    const ny = -ux;
    const cylR = isCompact ? 16 : 21;

    const px = (isRough ? xA : xB) + segDx * localS;
    const py = (isRough ? yA : yB) + segDy * localS;
    const cx = px + nx * cylR;
    const cy = py + ny * cylR;
    const theta = progress * 10;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.20)' : 'rgba(14, 165, 233, 0.16)';
    ctx.strokeStyle = isRough ? '#f59e0b' : '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, cylR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + cylR * Math.cos(theta), cy + cylR * Math.sin(theta));
    ctx.stroke();
    ctx.restore();

    if (omegaNow > 0.2) {
      drawRotationArc(ctx, cx, cy, cylR + 7, true, -Math.PI * 0.75, Math.PI * 0.65, '#f59e0b');
    }
    if (vNow > 0.2) {
      const vLen = Math.min(58, Math.max(20, (vNow / vC) * 58));
      drawVectorArrow(ctx, cx + nx * (cylR + 12), cy + ny * (cylR + 12), cx + nx * (cylR + 12) + ux * vLen, cy + ny * (cylR + 12) + uy * vLen, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawEnergyBarsPanel(
        ctx,
        sceneW + 18,
        56,
        w - sceneW - 36,
        h - 110,
        'Energías Específicas (J/kg)',
        [
          { base: 'E', sub: 'PG', val: ePot, color: '#c084fc' },
          { base: 'E', sub: 'c,tras', val: eTras, color: '#38bdf8' },
          { base: 'E', sub: 'c,rot', val: eRot, color: '#f59e0b' },
          { base: 'E', sub: 'M', val: totalE, color: '#10b981' },
        ],
        totalE,
        'J/kg',
        isDark
      );
      drawTextWithSub(ctx, 'ω', 'C', ` = ${omegaB.toFixed(2)} s⁻¹ (igual a ωB)`, sceneW + 18, h - 42, '#f59e0b', 10.5, 'left');
      drawTextWithSub(ctx, 'M', 'F', ' = 0 ⇒ ω cte (B→C liso)', sceneW + 18, h - 24, isDark ? '#94a3b8' : '#475569', 10, 'left');
    }
  }, [isDark, resizeTick, radiusM, progress, isRough, localS, vNow, omegaNow, vB, vC, omegaB, totalE, ePot, eTras, eRot]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tramo Actual</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{isRough ? 'A→B (rodadura)' : 'B→C (liso)'}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(CM)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Angular ω</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{omegaNow.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Salida en C</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">vC={vC.toFixed(2)} · ωC={omegaC.toFixed(2)}</span>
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
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0.5);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors"
          >
            Punto B
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Punto C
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
            <span>Pos={(progress * 100).toFixed(0)}%</span>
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
            <span>R={radiusM.toFixed(1)} m</span>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.25}
              value={radiusM}
              onChange={(e) => setRadiusM(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
