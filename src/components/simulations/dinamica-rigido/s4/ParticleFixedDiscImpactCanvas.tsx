import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ParticleFixedDiscImpactSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: ParticleFixedDiscImpactSimulationConfig;
}

export const ParticleFixedDiscImpactCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const discR = config?.discRadiusM ?? 0.2;
  const discM = config?.discMassKg ?? 1.4;
  const partM = config?.particleMassKg ?? 0.1;
  const defaultV0 = config?.particleSpeedMs ?? 40;

  const [v0, setV0] = useState<number>(defaultV0);
  const [timeS, setTimeS] = useState<number>(-0.08);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const iDisc = 0.5 * discM * discR * discR; // 0.028 kg m^2
  const iTot = iDisc + partM * discR * discR; // 0.032 kg m^2
  const lZero = partM * v0 * discR; // 0.8 kg m^2/s
  const omegaF = (partM * v0) / (discR * (0.5 * discM + partM)); // 25 s^-1
  const ec0 = 0.5 * partM * v0 * v0; // 80 J
  const ecF = 0.5 * iTot * omegaF * omegaF; // 10 J
  const deltaE = ecF - ec0; // -70 J

  const tMin = -0.10;
  const tMax = 0.25;
  const tClamped = Math.max(tMin, Math.min(tMax, timeS));
  const post = tClamped >= 0;
  const omegaNow = post ? omegaF : 0;
  const thetaNow = post ? omegaF * tClamped : 0;

  useEffect(() => {
    setTimeS(-0.08);
    setIsPlaying(false);
  }, [v0]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.14;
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
    setV0(defaultV0);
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
      isCompact ? 'Eje Fijo O: L' : 'Eje Fijo en O — Se conserva L',
      'O',
      isCompact ? ` = cte | ω=${omegaNow.toFixed(0)} s⁻¹` : ` (no P)  |  ω = ${omegaNow.toFixed(1)} s⁻¹`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const cx = isCompact ? w * 0.52 : w * 0.36;
    const cy = h * 0.54;
    const discPx = isCompact ? 76 : 98;
    const pxPerM = discPx / discR;

    ctx.save();
    // Línea tangente superior de llegada de la partícula
    ctx.strokeStyle = isDark ? 'rgba(244,63,94,0.35)' : 'rgba(225,29,72,0.3)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(24, cy - discPx);
    ctx.lineTo(cx + 30, cy - discPx);
    ctx.stroke();
    ctx.setLineDash([]);

    // Disco con eje fijo O
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.14)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, discPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rayos rotatorios (horario: +thetaNow)
    ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) {
      const a = thetaNow + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (discPx - 3) * Math.cos(a), cy + (discPx - 3) * Math.sin(a));
      ctx.stroke();
    }

    // Partícula m
    const partX = post
      ? cx + discPx * Math.cos(-Math.PI / 2 + thetaNow)
      : cx + v0 * tClamped * pxPerM * 0.08;
    const partY = post
      ? cy + discPx * Math.sin(-Math.PI / 2 + thetaNow)
      : cy - discPx;

    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(partX, partY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#f59e0b', 'Eje O', -12, 12, isDark, 'right', 10.5);

    if (!post) {
      drawVectorArrow(ctx, partX, partY, partX + 56, partY, '#f43f5e', `v₀ = ${v0} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    } else {
      drawRotationArc(ctx, cx, cy, discPx * 0.62, true, -Math.PI * 0.7, Math.PI * 0.6, '#10b981');
      drawTextWithSub(ctx, 'ω', '', ` = ${omegaF.toFixed(1)} s⁻¹`, cx, cy + discPx + 24, '#10b981', 11, 'center');
    }

    if (!isCompact) {
      const gx = w * 0.64;
      const gw = w - gx - 28;
      const baseY = h * 0.78;
      const maxH = h * 0.46;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Choque Plástico c/ Vínculo Fijo', gx, 58);

      const bars = [
        { label: 'Ec₀', val: ec0, color: '#38bdf8' },
        { label: 'Ec final', val: ecF, color: '#10b981' },
        { label: '|ΔE|', val: Math.abs(deltaE), color: '#f43f5e' },
      ];
      const bw = Math.min(46, (gw - 20) / 3 - 10);
      bars.forEach((b, i) => {
        const bx = gx + 10 + i * (gw / 3);
        const bh = Math.max(8, (b.val / Math.max(1, ec0)) * maxH);
        const by = baseY - bh;
        ctx.fillStyle = b.color;
        ctx.fillRect(bx, by, bw, bh);

        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, bx + bw / 2, baseY + 16);
        ctx.fillText(`${b.val.toFixed(0)} J`, bx + bw / 2, by - 10);
      });
      ctx.restore();
    }
  }, [isDark, resizeTick, tClamped, post, thetaNow, omegaNow, omegaF, v0, discR, ec0, ecF, deltaE]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento cinético L_O</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{lZero.toFixed(2)} kg·m²/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω final del disco</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{omegaF.toFixed(1)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Ec₀ → Ecf</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{ec0.toFixed(0)} → {ecF.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Variación ΔE</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{deltaE.toFixed(0)} J</span>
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
            {isPlaying ? 'Pausar' : 'Impactar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(0.08);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Post-Impacto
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
            <span>v₀={v0} m/s</span>
            <input
              type="range"
              min={20}
              max={60}
              step={10}
              value={v0}
              onChange={(e) => setV0(Number(e.target.value))}
              className="w-20 accent-rose-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
