import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CylinderHorizontalForceOffsetSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: CylinderHorizontalForceOffsetSimulationConfig;
}

export const CylinderHorizontalForceOffsetCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 3;
  const R = config?.radiusM ?? 0.1; // 10 cm
  const muE = config?.muStatic ?? 0.4;
  const defaultF = config?.forceN ?? 15;
  const defaultDCm = config?.offsetCm ?? 2;

  const [forceN, setForceN] = useState<number>(defaultF);
  const [dCm, setDCm] = useState<number>(defaultDCm);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const dM = dCm / 100;
  const frMax = muE * m * g; // 12 N
  const fLim = (3 * frMax) / Math.max(0.01, Math.abs((2 * dM) / R - 1));
  const aCM = ((2 * forceN) / (3 * m)) * (1 + dM / R);
  // + derecha, - izquierda
  const frSigned = (forceN / 3) * ((2 * dM) / R - 1);
  const isSlipping = Math.abs(frSigned) > frMax + 0.01;

  const maxTime = 0.7;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const xDisp = 0.5 * aCM * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [forceN, dCm]);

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
    setForceN(defaultF);
    setDCm(defaultDCm);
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
        ? `d=${dCm} cm | fr=${Math.abs(frSigned).toFixed(1)} N (${frSigned > 0.05 ? 'der' : frSigned < -0.05 ? 'izq' : 'nula'})`
        : `Cilindro tirado a altura d sobre CM (μe = ${muE}, fr máx = ${frMax} N)`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.72 : h * 0.74;
    drawSurfaceWithHatching(ctx, 18, groundY, w - 18, isDark, isSlipping ? '¡SUPERA f_r máx! El cilindro desliza' : 'Rodadura pura sin resbalar');

    const cylR = isCompact ? 68 : 88;
    const maxShift = isCompact ? w * 0.24 : w * 0.30;
    const shiftPx = Math.min(maxShift, xDisp * 55);
    const cx = w * 0.30 + shiftPx;
    const cy = groundY - cylR;
    const theta = shiftPx / cylR;

    drawWheelBody(ctx, cx, cy, cylR, theta, isDark, '#38bdf8', 6);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -14, 0, isDark, 'right');
    drawCirMarker(ctx, cx, groundY, 'CIR', 10, 16, isDark);

    // Nivel d sobre CM
    const dPx = (dCm / 10) * cylR;
    const fY = cy - dPx;
    ctx.save();
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx - 28, fY);
    ctx.lineTo(cx + 12, fY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    drawTextWithSub(ctx, 'd = ', `${dCm}`, ' cm', cx - 32, fY, '#c084fc', 10, 'right');

    // Fuerza F aplicada a altura d arriba del CM
    drawVectorArrow(ctx, cx, fY, cx + 82, fY, '#f59e0b', `F = ${forceN} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });

    // Rozamiento fr en el piso
    if (Math.abs(frSigned) > 0.08) {
      const dir = frSigned > 0 ? 1 : -1;
      drawVectorArrow(ctx, cx, groundY, cx + dir * 56, groundY, '#f43f5e', `f_r = ${Math.abs(frSigned).toFixed(1)} N`, {
        labelPosition: dir > 0 ? 'right' : 'left',
        labelOffset: 10,
      });
    }

    // Aceleración arriba
    drawVectorArrow(ctx, cx, cy - cylR - 22, cx + 68, cy - cylR - 22, '#10b981', `a_{CM} = ${aCM.toFixed(1)} m/s²`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawRotationArc(ctx, cx, cy, cylR * 0.62, true, -Math.PI * 0.65, Math.PI * 0.5, '#10b981');
  }, [isDark, resizeTick, dCm, forceN, muE, frMax, frSigned, aCM, xDisp, isSlipping]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración a_CM</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{aCM.toFixed(2)} m/s² (der.)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rozamiento estático fr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">
            {Math.abs(frSigned).toFixed(2)} N ({Math.abs(frSigned) < 0.05 ? 'nula' : frSigned > 0 ? 'der.' : 'izq.'})
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Estado rodadura</span>
          <span className={`font-bold ${isSlipping ? 'text-red-500' : 'text-sky-600 dark:text-sky-400'}`}>
            {isSlipping ? 'DESLIZA (|fr| > 12N)' : 'SIN RESBALAR'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">F límite (d={dCm} cm)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{dCm === 5 ? '∞ (fr=0)' : `${fLim.toFixed(1)} N`}</span>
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
          <button onClick={() => { setDCm(2); setForceN(15); }} className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">a) d=2cm</button>
          <button onClick={() => { setDCm(5); setForceN(15); }} className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30">b) d=5cm</button>
          <button onClick={() => { setDCm(10); setForceN(15); }} className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">c) d=R</button>
          <button onClick={() => { setDCm(10); setForceN(36); }} className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30">d) F=36N</button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>d={dCm}cm</span>
            <input type="range" min={0} max={10} step={1} value={dCm} onChange={(e) => setDCm(Number(e.target.value))} className="w-16 accent-purple-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>F={forceN}N</span>
            <input type="range" min={6} max={42} step={3} value={forceN} onChange={(e) => setForceN(Number(e.target.value))} className="w-16 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
