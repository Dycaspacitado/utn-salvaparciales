import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CylinderMaxInclineAngleSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawInclineWedge, drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: CylinderMaxInclineAngleSimulationConfig;
}

export const CylinderMaxInclineAngleCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultMu = config?.muStatic ?? 0.5;
  const m = config?.massKg ?? 3;

  const [muStatic, setMuStatic] = useState<number>(defaultMu);
  const [alphaDeg, setAlphaDeg] = useState<number>(56.3);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const alphaMaxDeg = (Math.atan(3 * muStatic) * 180) / Math.PI; // 56.31° para mu=0.5
  const alphaRad = (alphaDeg * Math.PI) / 180;
  const isSlipping = alphaDeg > alphaMaxDeg + 0.05;
  const frReqRatio = (1 / 3) * Math.tan(alphaRad); // fr / N requerida
  const aCM = isSlipping
    ? g * (Math.sin(alphaRad) - muStatic * 0.8 * Math.cos(alphaRad))
    : (2 / 3) * g * Math.sin(alphaRad);
  const frNorm = isSlipping ? muStatic * m * g * Math.cos(alphaRad) : (1 / 3) * m * g * Math.sin(alphaRad);
  const Nval = m * g * Math.cos(alphaRad);

  const maxTime = 0.85;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const sDisp = 0.5 * aCM * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [muStatic, alphaDeg]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt;
        if (next >= maxTime) {
          setIsPlaying(false);
          return maxTime;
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
    setMuStatic(defaultMu);
    setAlphaDeg(Number(alphaMaxDeg.toFixed(1)));
    setTimeS(0);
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

    drawSceneTitle(
      ctx,
      isCompact
        ? `α = ${alphaDeg.toFixed(1)}° (αmáx = ${alphaMaxDeg.toFixed(1)}°)`
        : `Ángulo máximo de rodadura pura en plano inclinado (μe = ${muStatic.toFixed(2)})`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.78 : h * 0.80;
    drawSurfaceWithHatching(ctx, 16, groundY, w - 16, isDark, '');

    // Cuña que sube hacia la izquierda
    const maxW = isCompact ? w * 0.62 : w * 0.50;
    const maxH = isCompact ? h * 0.44 : h * 0.48;
    const baseLen = Math.min(maxW, maxH / Math.max(0.25, Math.tan(alphaRad)));
    const leftX = isCompact ? w * 0.16 : w * 0.14;
    const { apexY } = drawInclineWedge(ctx, leftX, groundY, baseLen, alphaRad, isDark, false);

    ctx.save();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`α=${alphaDeg.toFixed(1)}°`, leftX + baseLen - 32, groundY - 12);
    ctx.restore();

    // Cilindro bajando de izquierda a derecha sobre la hipotenusa
    const footX = leftX + baseLen;
    const ux = (footX - leftX) / Math.hypot(baseLen, groundY - apexY);
    const uy = (groundY - apexY) / Math.hypot(baseLen, groundY - apexY);
    const nx = uy; // normal hacia arriba-derecha
    const ny = -ux;

    const rampLenPx = Math.hypot(baseLen, groundY - apexY);
    const cylR = isCompact ? 26 : 34;
    const distPx = rampLenPx * 0.25 + Math.min(rampLenPx * 0.50, sDisp * 55);
    const contactX = leftX + ux * distPx;
    const contactY = apexY + uy * distPx;
    const cx = contactX + nx * cylR;
    const cy = contactY + ny * cylR;

    drawWheelBody(ctx, cx, cy, cylR, distPx / cylR, isDark, '#38bdf8', 5);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -14, -8, isDark, 'right');
    if (!isSlipping) {
      drawCirMarker(ctx, contactX, contactY, 'CIR', -10, 12, isDark);
    }

    // Fuerzas DCL
    drawVectorArrow(ctx, cx, cy, cx, cy + 56, '#f43f5e', 'mg', { labelPosition: 'below', labelOffset: 8 });
    drawVectorArrow(ctx, contactX, contactY, contactX + nx * 48, contactY + ny * 48, '#a855f7', 'N', {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, contactX, contactY, contactX - ux * 42, contactY - uy * 42, '#f59e0b', `f_r`, {
      labelPosition: 'left',
      labelOffset: 8,
    });
    drawRotationArc(ctx, cx, cy, cylR + 10, true, -Math.PI * 0.35, Math.PI * 0.55, '#10b981');

    // Panel derecho de relación tan(α) ≤ 3μe en escritorio
    if (!isCompact) {
      const px = w * 0.68;
      const py = 74;
      drawTextWithSub(ctx, 'Condición rodadura pura:', '', '', px, py, isDark ? '#e2e8f0' : '#0f172a', 11.5, 'left');
      drawTextWithSub(ctx, 'tan α ≤ 3 μ', 'e', ` = ${(3 * muStatic).toFixed(2)}`, px, py + 24, '#38bdf8', 11, 'left');
      drawTextWithSub(ctx, 'tan α actual = ', `${Math.tan(alphaRad).toFixed(2)}`, '', px, py + 46, isSlipping ? '#f43f5e' : '#10b981', 11, 'left');
      drawTextWithSub(ctx, 'α', 'máx', ` = ${alphaMaxDeg.toFixed(1)}°`, px, py + 70, '#c084fc', 11.5, 'left');
    }
  }, [isDark, resizeTick, alphaDeg, alphaRad, alphaMaxDeg, muStatic, sDisp, isSlipping]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ángulo máximo α_máx</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{alphaMaxDeg.toFixed(1)}°</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Régimen en α={alphaDeg.toFixed(1)}°</span>
          <span className={`font-bold ${isSlipping ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {isSlipping ? 'DESLIZA (α > αmáx)' : 'RODADURA PURA'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Relación fr / N</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{frReqRatio.toFixed(3)} (lím {muStatic.toFixed(2)})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a_CM</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{aCM.toFixed(2)} m/s² (N={Nval.toFixed(1)}N, fr={frNorm.toFixed(1)}N)</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= maxTime - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rodar'}
          </button>
          <button onClick={() => setAlphaDeg(Number(alphaMaxDeg.toFixed(1)))} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30">
            Fijar α = αmáx
          </button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>α={alphaDeg.toFixed(1)}°</span>
            <input type="range" min={15} max={75} step={0.5} value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value))} className="w-20 accent-purple-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>μe={muStatic.toFixed(2)}</span>
            <input type="range" min={0.2} max={0.8} step={0.1} value={muStatic} onChange={(e) => setMuStatic(Number(e.target.value))} className="w-16 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
