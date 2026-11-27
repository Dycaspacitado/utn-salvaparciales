import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DiscRodElasticCollisionSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: DiscRodElasticCollisionSimulationConfig;
}

export const DiscRodElasticCollisionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const rodM = config?.rodMassKg ?? 1;
  const rodL = config?.rodLengthM ?? 1;
  const defaultD = config?.impactOffsetM ?? 0.2;
  const v0 = config?.discSpeedMs ?? 20;
  const defaultDiscM = config?.discMassKg ?? 1;

  const [discM, setDiscM] = useState<number>(defaultDiscM);
  const [offsetD, setOffsetD] = useState<number>(defaultD);
  const [timeS, setTimeS] = useState<number>(-0.08);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const mStop = (rodM * rodL * rodL) / (12 * offsetD * offsetD + rodL * rodL);
  const vRodCm = (2 * discM * v0) / (discM + rodM * (1 + (12 * offsetD * offsetD) / (rodL * rodL)));
  const vDiscAfter = v0 - (rodM / discM) * vRodCm;
  const omegaRod = (12 * offsetD * vRodCm) / (rodL * rodL);

  const tMin = -0.10;
  const tMax = 0.14;
  const tClamped = Math.max(tMin, Math.min(tMax, timeS));
  const post = tClamped >= 0;

  useEffect(() => {
    setTimeS(-0.08);
    setIsPlaying(false);
  }, [discM, offsetD]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.08;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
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
    setDiscM(defaultDiscM);
    setOffsetD(defaultD);
    setTimeS(-0.08);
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

    drawTextWithSub(
      ctx,
      isCompact ? 'Choque Elástico (m = ' : 'Mesa Lisa — Choque Elástico Disco + Varilla (m = ',
      '',
      isCompact ? `${discM.toFixed(2)} kg)` : `${discM.toFixed(3)} kg, d = ${offsetD.toFixed(2)} m)`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const rodPx = isCompact ? 160 : 210;
    const pxPerM = rodPx / rodL;
    const impactX = isCompact ? w * 0.42 : w * 0.36;
    const cmY0 = h * 0.50;
    const dPx = offsetD * pxPerM;

    const rodCmX = impactX + (post ? vRodCm * tClamped * pxPerM * 0.65 : 0);
    const rodAngle = post ? -omegaRod * tClamped * 0.65 : 0; // antihorario en canvas si golpea abajo del CM
    const discX = post
      ? impactX - 10 + vDiscAfter * tClamped * pxPerM * 0.65
      : impactX - 10 + v0 * tClamped * pxPerM * 0.65;
    const discY = cmY0 + dPx;

    ctx.save();
    // Línea de impacto
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.35)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(24, discY);
    ctx.lineTo(w - 24, discY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Varilla homogénea rotada
    const dxEnd = (rodPx / 2) * Math.sin(rodAngle);
    const dyEnd = (rodPx / 2) * Math.cos(rodAngle);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rodCmX + dxEnd, cmY0 - dyEnd);
    ctx.lineTo(rodCmX - dxEnd, cmY0 + dyEnd);
    ctx.stroke();

    // Disco incidente / saliente
    ctx.fillStyle = isDark ? 'rgba(244, 63, 94, 0.3)' : 'rgba(225, 29, 72, 0.24)';
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(discX, discY, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, rodCmX, cmY0, '#f59e0b', 'CM', 0, -16, isDark, 'center', 10.5);

    if (!post) {
      drawVectorArrow(ctx, discX, discY, discX + 62, discY, '#f43f5e', `v = ${v0} m/s`, {
        labelPosition: 'below',
        labelOffset: 12,
      });
    } else {
      if (Math.abs(vDiscAfter) > 0.15) {
        const dir = vDiscAfter >= 0 ? 1 : -1;
        drawVectorArrow(ctx, discX, discY, discX + dir * Math.max(24, Math.abs(vDiscAfter) * 3.5), discY, '#f43f5e', `v_m = ${vDiscAfter.toFixed(2)} m/s`, {
          labelPosition: 'below',
          labelOffset: 12,
        });
      }
      drawVectorArrow(ctx, rodCmX, cmY0, rodCmX + Math.max(28, vRodCm * 3.2), cmY0, '#10b981', `v_M = ${vRodCm.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 12,
      });
      drawRotationArc(ctx, rodCmX, cmY0, 38, false, Math.PI * 0.25, Math.PI * 0.6, '#f59e0b');
      drawTextWithSub(ctx, 'ω', '', ` = ${omegaRod.toFixed(1)} s⁻¹`, rodCmX, cmY0 - 48, '#f59e0b', isCompact ? 9.5 : 10.5, 'center');
    }

    if (!isCompact) {
      const gx = w * 0.65;
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Magnitudes Conservadas (Inc. a)', gx, 70);
      ctx.fillStyle = '#10b981';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText('• Cantidad de mov. P = cte', gx, 98);
      ctx.fillText('• Momento cinético Mp = cte', gx, 120);
      ctx.fillText('• Energía cinética Ec = cte', gx, 142);
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`m*(reposo disco) = ${mStop.toFixed(3)} kg`, gx, 174);
      ctx.restore();
    }
  }, [isDark, resizeTick, tClamped, post, discM, offsetD, v0, vRodCm, vDiscAfter, omegaRod, rodL, mStop]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">m para disco en reposo</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{mStop.toFixed(3)} kg</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">v_m post-choque</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{vDiscAfter.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">v_M (CM varilla)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vRodCm.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω varilla</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaRod.toFixed(1)} s⁻¹</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tMax - 0.01) setTimeS(-0.08);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Chocar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDiscM(Number(mStop.toFixed(3)));
              setTimeS(0.06);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30 hover:bg-purple-500/25 transition-colors"
          >
            c) m = 0,676 kg
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDiscM(1);
              setTimeS(0.06);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            d) m = 1 kg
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
            <span>t={tClamped.toFixed(2)}s</span>
            <input
              type="range"
              min={tMin}
              max={tMax}
              step={0.01}
              value={tClamped}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeS(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>d={offsetD.toFixed(2)}m</span>
            <input
              type="range"
              min={0.05}
              max={0.45}
              step={0.05}
              value={offsetD}
              onChange={(e) => setOffsetD(Number(e.target.value))}
              className="w-16 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
