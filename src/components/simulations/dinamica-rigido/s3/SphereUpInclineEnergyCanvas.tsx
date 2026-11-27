import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SphereUpInclineEnergySimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: SphereUpInclineEnergySimulationConfig;
}

export const SphereUpInclineEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultAngle = config?.angleDeg ?? 30;
  const defaultV0 = config?.v0Ms ?? 10;
  const g = config?.gMs2 ?? 10;

  const [v0, setV0] = useState<number>(defaultV0);
  const [angleDeg, setAngleDeg] = useState<number>(defaultAngle);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const rad = (angleDeg * Math.PI) / 180;
  const aMag = (5 / 7) * g * Math.sin(rad); // 25/7 m/s^2 para 30°
  const tTop = v0 / aMag; // 2.8 s
  const tTotal = 2 * tTop; // 5.6 s ida y vuelta
  const lMax = (v0 * v0) / (2 * aMag); // 14 m

  const tClamped = Math.min(tTotal, Math.max(0, timeS));
  const sNow = v0 * tClamped - 0.5 * aMag * tClamped * tClamped;
  const vSigned = v0 - aMag * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [v0, angleDeg]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 1.1;
        if (next >= tTotal) {
          setIsPlaying(false);
          return tTotal;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tTotal]);

  const handleReset = () => {
    setIsPlaying(false);
    setV0(defaultV0);
    setAngleDeg(defaultAngle);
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

    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact ? `Esfera (θ=${angleDeg}°, l máx=${lMax.toFixed(1)} m)` : `Esfera homogénea (I = 2/5 m r²) subiendo plano de ${angleDeg}°`,
      14,
      24
    );
    ctx.restore();

    const baseX = isCompact ? 38 : 64;
    const baseY = isCompact ? h * 0.72 : h * 0.78;
    const rampLenPx = isCompact ? Math.min(w - 90, 260) : Math.min(w * 0.56, 440);
    const ux = Math.cos(rad);
    const uy = -Math.sin(rad);
    const nx = -Math.sin(rad);
    const ny = -Math.cos(rad);

    const topX = baseX + rampLenPx * ux;
    const topY = baseY + rampLenPx * uy;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.36)' : 'rgba(203, 213, 225, 0.55)';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(baseX - 18, baseY);
    ctx.lineTo(topX + 18 * ux, topY + 18 * uy);
    ctx.lineTo(topX + 18 * ux, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(baseX, baseY, 34, -rad, 0);
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${angleDeg}°`, baseX + 38, baseY - 10);
    ctx.restore();

    const frac = lMax > 0 ? Math.min(1, Math.max(0, sNow / lMax)) : 0;
    const contactX = baseX + frac * (rampLenPx - 24) * ux;
    const contactY = baseY + frac * (rampLenPx - 24) * uy;
    const sphR = isCompact ? 18 : 24;
    const cx = contactX + nx * sphR;
    const cy = contactY + ny * sphR;
    const rotAng = -frac * 8;

    ctx.save();
    const grad = ctx.createRadialGradient(cx - sphR * 0.3, cy - sphR * 0.3, 2, cx, cy, sphR);
    grad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(14, 165, 233, 0.35)');
    grad.addColorStop(1, isDark ? 'rgba(2, 132, 199, 0.20)' : 'rgba(2, 132, 199, 0.14)');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, sphR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + sphR * Math.cos(rotAng), cy + sphR * Math.sin(rotAng));
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', 0, 0, isDark);

    if (Math.abs(vSigned) > 0.25) {
      const dir = vSigned >= 0 ? 1 : -1;
      const vLen = Math.max(22, (Math.abs(vSigned) / v0) * 56) * dir;
      const ox = cx + nx * (sphR + 18);
      const oy = cy + ny * (sphR + 18);
      drawVectorArrow(ctx, ox, oy, ox + ux * vLen, oy + uy * vLen, '#10b981', `v = ${vSigned.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    } else {
      drawRotationArc(ctx, cx, cy, sphR + 10, false, -0.4, 1.2, '#f59e0b');
      ctx.save();
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('v = 0 (altura máx)', cx + nx * (sphR + 28), cy + ny * (sphR + 28));
      ctx.restore();
    }

    if (!isCompact) {
      const gx0 = w * 0.68;
      const gw = w - gx0 - 24;
      const gyMid = h * 0.48;
      const gyAmp = h * 0.22;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Velocidad v(t) — Subida y Regreso', gx0, 52);

      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx0, gyMid - gyAmp - 10);
      ctx.lineTo(gx0, gyMid + gyAmp + 10);
      ctx.moveTo(gx0, gyMid);
      ctx.lineTo(gx0 + gw, gyMid);
      ctx.stroke();

      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(gx0, gyMid - gyAmp);
      ctx.lineTo(gx0 + gw * 0.92, gyMid + gyAmp);
      ctx.stroke();

      const px = gx0 + (tClamped / tTotal) * gw * 0.92;
      const py = gyMid - (vSigned / v0) * gyAmp;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();

      drawTextWithSub(ctx, 't', 'sub', ` = ${tTop.toFixed(2)} s`, gx0 + gw * 0.46, gyMid - 14, '#f59e0b', 10, 'center');
      drawTextWithSub(ctx, 't', 'reg', ` = ${tTop.toFixed(2)} s`, gx0 + gw * 0.92, gyMid - 14, '#38bdf8', 10, 'right');
      ctx.restore();
    }
  }, [isDark, resizeTick, v0, angleDeg, rad, tTotal, tTop, lMax, tClamped, sNow, vSigned]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Distancia s / l máx</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{sNow.toFixed(2)} / {lMax.toFixed(1)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vSigned.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración |a|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aMag.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">t subida / regreso</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{tTop.toFixed(2)} s (cada tramo)</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tTotal - 0.02) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Lanzar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(tTop);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Cima (l = {lMax.toFixed(1)} m)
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
            <span>t={tClamped.toFixed(2)} s</span>
            <input
              type="range"
              min={0}
              max={Number(tTotal.toFixed(2))}
              step={0.05}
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
              min={5}
              max={14}
              step={1}
              value={v0}
              onChange={(e) => setV0(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
