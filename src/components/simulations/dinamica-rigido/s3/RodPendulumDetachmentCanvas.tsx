import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RodPendulumDetachmentSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: RodPendulumDetachmentSimulationConfig;
}

export const RodPendulumDetachmentCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const L = config?.rodLengthM ?? 3;
  const d = config?.offsetLengthM ?? 1.5;
  const tPostMax = config?.postDetachTimeS ?? 1;
  const g = config?.gMs2 ?? 10;

  const [phase, setPhase] = useState<number>(0); // 0..0.5 péndulo 0°->90°, 0.5..1 vuelo libre 1s
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const rCm = d + L / 2; // 3 m
  const IOverM = (L * L) / 12 + rCm * rCm; // 9.75 m^2
  const omegaVert = Math.sqrt((2 * g * rCm) / IOverM); // 2.4807 s^-1
  const vCmVert = omegaVert * rCm; // 7.442 m/s

  const isPendulum = phase <= 0.5;
  const uPend = isPendulum ? phase * 2 : 1;
  const tPost = isPendulum ? 0 : (phase - 0.5) * 2 * tPostMax;
  const thetaPend = uPend * (Math.PI / 2);

  const omegaNow = isPendulum
    ? Math.sqrt((2 * g * rCm * Math.sin(thetaPend)) / IOverM)
    : omegaVert; // Constante tras desprenderse (M_F,CM = 0)

  // Posición relativa respecto al eje E en m
  const xCmM = isPendulum ? rCm * Math.cos(thetaPend) : -vCmVert * tPost;
  const yCmM = isPendulum ? rCm * Math.sin(thetaPend) : rCm + 0.5 * g * tPost * tPost; // hacia abajo positivo
  const rodAngleFromVert = isPendulum ? Math.PI / 2 - thetaPend : -omegaVert * tPost;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((prev) => {
        const next = prev + dt * 0.34;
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
    setPhase(0);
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
      isCompact
        ? `Barra L=3m, d=1,5m | ω(1s) = 2,48 s⁻¹ cte`
        : `Péndulo de barra homogénea (L = 3 m, d = 1,5 m) y desprendimiento en la vertical`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.65;
    const ex = sceneW * 0.56;
    const ey = isCompact ? 84 : 92;
    const pxPerM = isCompact ? 20 : 28;

    // Arco de descenso hasta vertical
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.32)' : 'rgba(100, 116, 139, 0.28)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(ex, ey, rCm * pxPerM, 0, Math.PI / 2);
    ctx.stroke();

    // Parábola de caída del CM tras soltarse
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.beginPath();
    for (let i = 0; i <= 20; i++) {
      const t = (i / 20) * tPostMax;
      const px = ex - vCmVert * t * pxPerM;
      const py = ey + (rCm + 0.5 * g * t * t) * pxPerM;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    drawPointDot(ctx, ex, ey, '#f59e0b', 'Eje E', 10, -10, isDark, 'left');

    // Centro de masa y extremos de la barra homogénea
    const cmX = ex + xCmM * pxPerM;
    const cmY = ey + yCmM * pxPerM;
    const halfLenPx = (L / 2) * pxPerM;
    const ux = Math.sin(rodAngleFromVert);
    const uy = Math.cos(rodAngleFromVert);
    const pNearX = cmX - ux * halfLenPx;
    const pNearY = cmY - uy * halfLenPx;
    const pFarX = cmX + ux * halfLenPx;
    const pFarY = cmY + uy * halfLenPx;

    // Varilla sin masa conectada solo mientras no se ha desprendido
    if (isPendulum) {
      ctx.save();
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(pNearX, pNearY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Barra homogénea gruesa
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pNearX, pNearY);
    ctx.lineTo(pFarX, pFarY);
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cmX, cmY, '#10b981', 'CM', 10, -10, isDark, 'left');
    if (omegaNow > 0.1) {
      drawRotationArc(ctx, cmX, cmY, 20, true, -Math.PI * 0.75, Math.PI * 0.7, '#f59e0b');
    }
    if (!isPendulum) {
      drawVectorArrow(ctx, cmX, cmY, cmX, cmY + 38, '#f43f5e', 'P = mg', {
        labelPosition: 'right',
        labelOffset: 8,
        subLabel: 'M_F = 0 en CM',
      });
    }

    if (!isCompact) {
      const gx = sceneW + 20;
      const gw = w - gx - 24;
      const gyTop = 74;
      const gyBot = h * 0.66;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Velocidad angular ω(fase)', gx, 52);

      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gyTop);
      ctx.lineTo(gx, gyBot);
      ctx.lineTo(gx + gw, gyBot);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const f = i / 40;
        const om = f <= 0.5 ? omegaVert * Math.sqrt(Math.sin(f * Math.PI)) : omegaVert;
        const px = gx + f * gw;
        const py = gyBot - (om / (omegaVert * 1.15)) * (gyBot - gyTop);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curX = gx + phase * gw;
      const curY = gyBot - (omegaNow / (omegaVert * 1.15)) * (gyBot - gyTop);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(curX, curY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawTextWithSub(ctx, 'ω', 'vuelo', ` = ${omegaVert.toFixed(2)} s⁻¹ (cte)`, gx, gyBot + 28, '#f59e0b', 11, 'left');
    }
  }, [isDark, resizeTick, L, tPostMax, g, phase, isPendulum, tPost, omegaNow, omegaVert, vCmVert, rCm, xCmM, yCmM, rodAngleFromVert]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Estado</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{isPendulum ? 'Péndulo unido a E' : `Caída libre (t=${tPost.toFixed(2)}s)`}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia I(E)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{IOverM.toFixed(2)}·m kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Angular ω</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaNow.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω tras 1 s de vuelo</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{omegaVert.toFixed(2)} s⁻¹ (cte)</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (phase >= 0.99) setPhase(0);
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
              setPhase(0.5);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors"
          >
            Desprendimiento
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            t = 1 s después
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
            <span>Fase={(phase * 100).toFixed(0)}%</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={phase}
              onChange={(e) => {
                setIsPlaying(false);
                setPhase(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
