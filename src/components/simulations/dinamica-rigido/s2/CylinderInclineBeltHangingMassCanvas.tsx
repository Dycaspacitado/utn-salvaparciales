import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CylinderInclineBeltHangingMassSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawInclineWedge, drawPointDot, drawRotationArc, drawSceneTitle, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: CylinderInclineBeltHangingMassSimulationConfig;
}

export const CylinderInclineBeltHangingMassCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultPc = config?.cylinderWeightN ?? 10;
  const defaultPm = config?.hangingWeightN ?? 20;
  const alphaDeg = config?.angleDeg ?? 30;

  const [pc, setPc] = useState<number>(defaultPc);
  const [pm, setPm] = useState<number>(defaultPm);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showDcl, setShowDcl] = useState<boolean>(true);

  const g = 10;
  const M = pc / g; // 1 kg
  const m = pm / g; // 2 kg
  const sinA = Math.sin((alphaDeg * Math.PI) / 180); // 0.5
  // 2T - M g senA = 1.5 M ac ; T = m g - 2 m ac -> ac = (2 mg - Mg senA) / (1.5 M + 4 m) = 35 / 9.5 = 3.684 m/s^2
  const ac = (2 * pm - pc * sinA) / (1.5 * M + 4 * m);
  const am = 2 * ac;
  const T = pm - m * am; // 5.263 N
  const fr = T - 0.5 * M * ac; // 3.42 N hacia arriba

  const maxTime = 0.85;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const sc = 0.5 * ac * tClamped * tClamped;
  const sm = 2 * sc;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [pc, pm]);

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
    setPc(defaultPc);
    setPm(defaultPm);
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
        ? `ac=${ac.toFixed(2)} | am=${am.toFixed(2)} m/s²`
        : `Cilindro con cinta superior y masa colgante (am = 2 ac)`,
      isCompact,
      isDark
    );

    const groundY = isCompact ? h * 0.78 : h * 0.80;
    drawSurfaceWithHatching(ctx, 16, groundY, w - 16, isDark, '');

    const alphaRad = (alphaDeg * Math.PI) / 180;
    const baseLen = isCompact ? w * 0.56 : w * 0.48;
    const leftX = isCompact ? w * 0.12 : w * 0.18;
    const { apexX, apexY } = drawInclineWedge(ctx, leftX, groundY, baseLen, alphaRad, isDark, true);

    ctx.save();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${alphaDeg}°`, leftX + 34, groundY - 10);
    ctx.restore();

    const rampLenPx = Math.hypot(baseLen, groundY - apexY);
    const ux = (apexX - leftX) / rampLenPx;
    const uy = (apexY - groundY) / rampLenPx;
    const nx = uy;
    const ny = -ux;

    const cylR = isCompact ? 26 : 34;
    const distPx = rampLenPx * 0.25 + Math.min(rampLenPx * 0.35, sc * 55);
    const contactX = leftX + ux * distPx;
    const contactY = groundY + uy * distPx;
    const cx = contactX + nx * cylR;
    const cy = contactY + ny * cylR;

    // Polea ideal en el borde superior del plano
    const pulleyR = isCompact ? 13 : 16;
    const pulleyX = apexX + nx * (cylR * 1.45);
    const pulleyY = apexY + ny * (cylR * 1.45);

    // Soporte de la polea al vértice
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(pulleyX, pulleyY);
    ctx.stroke();
    ctx.restore();

    // Borde superior del cilindro donde sale la cinta tangente
    const topEdgeX = cx + nx * cylR;
    const topEdgeY = cy + ny * cylR;
    const hangX = pulleyX + pulleyR;
    const hangY = pulleyY + 62 + Math.min(95, sm * 42);

    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(topEdgeX, topEdgeY);
    ctx.lineTo(pulleyX + nx * pulleyR * 0.6, pulleyY + ny * pulleyR * 0.6);
    ctx.moveTo(hangX, pulleyY);
    ctx.lineTo(hangX, hangY);
    ctx.stroke();
    ctx.restore();

    drawWheelBody(ctx, pulleyX, pulleyY, pulleyR, sm * 1.5, isDark, '#f59e0b', 4);
    drawWheelBody(ctx, cx, cy, cylR, distPx / cylR, isDark, '#38bdf8', 5);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -12, -8, isDark, 'right');
    drawCirMarker(ctx, contactX, contactY, 'CIR', 10, 12, isDark);

    // Bloque colgante m
    const bw = isCompact ? 32 : 38;
    const bh = isCompact ? 26 : 30;
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.22)' : 'rgba(16, 185, 129, 0.18)';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.fillRect(hangX - bw / 2, hangY, bw, bh);
    ctx.strokeRect(hangX - bw / 2, hangY, bw, bh);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${pm}N`, hangX, hangY + bh / 2);
    ctx.restore();

    if (showDcl) {
      drawVectorArrow(ctx, topEdgeX, topEdgeY, topEdgeX + ux * 58, topEdgeY + uy * 58, '#f59e0b', `T=${T.toFixed(2)}N`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, contactX, contactY, contactX + ux * 44, contactY + uy * 44, '#10b981', `f_r=${fr.toFixed(1)}N`, {
        labelPosition: 'right',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, hangX, hangY, hangX, hangY - 40, '#f59e0b', 'T', { labelPosition: 'right', labelOffset: 8 });
      drawVectorArrow(ctx, hangX, hangY + bh, hangX, hangY + bh + 44, '#f43f5e', `Pm=${pm}N`, {
        labelPosition: 'below',
        labelOffset: 8,
      });
    }

    drawRotationArc(ctx, cx, cy, cylR + 10, true, -Math.PI * 0.7, Math.PI * 0.45, '#38bdf8');
  }, [isDark, resizeTick, pc, pm, alphaDeg, ac, am, T, fr, sc, sm, showDcl]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración cilindro ac</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{ac.toFixed(2)} m/s² (sube)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración bloque am</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{am.toFixed(2)} m/s² (baja)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rozamiento fr (arriba)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{fr.toFixed(2)} N (guía 3,4 N)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión de cinta T</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{T.toFixed(2)} N</span>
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
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            onClick={() => setShowDcl((v) => !v)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <Eye className="w-3.5 h-3.5" />
            {showDcl ? 'Ocultar DCL' : 'Mostrar DCL'}
          </button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Pc={pc}N</span>
            <input type="range" min={5} max={20} step={5} value={pc} onChange={(e) => setPc(Number(e.target.value))} className="w-16 accent-sky-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Pm={pm}N</span>
            <input type="range" min={10} max={30} step={5} value={pm} onChange={(e) => setPm(Number(e.target.value))} className="w-16 accent-emerald-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
