import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { EarthRotationKineticEnergySimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: EarthRotationKineticEnergySimulationConfig;
}

export const EarthRotationKineticEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultMassExp = 24;
  const defaultMassMantissa = (config?.massKg ?? 5.98e24) / 1e24;
  const defaultRadiusKm = (config?.radiusM ?? 6.4e6) / 1e3;
  const defaultPeriodH = (config?.periodS ?? 86400) / 3600;

  const [radiusKm, setRadiusKm] = useState<number>(defaultRadiusKm);
  const [periodH, setPeriodH] = useState<number>(defaultPeriodH);
  const [phaseFrac, setPhaseFrac] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const massKg = defaultMassMantissa * Math.pow(10, defaultMassExp);
  const radiusM = radiusKm * 1000;
  const periodS = periodH * 3600;
  const inertia = 0.4 * massKg * radiusM * radiusM;
  const omega = (2 * Math.PI) / periodS;
  const ecRot = 0.5 * inertia * omega * omega;
  const vEquator = omega * radiusM;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhaseFrac((prev) => (prev + dt * 0.25) % 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setRadiusKm(defaultRadiusKm);
    setPeriodH(defaultPeriodH);
    setPhaseFrac(0);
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

    const sceneW = isCompact ? w : w * 0.62;
    const cx = sceneW * 0.5;
    const cy = isCompact ? h * 0.48 : h * 0.52;
    const Rpx = isCompact ? Math.min(82, w * 0.24) : Math.min(118, h * 0.28);

    // Título superior
    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact ? 'Esfera uniforme: I = (2/5) M R²' : 'Rotación Terrestre — Esfera Uniforme I = (2/5) M R²',
      14,
      24
    );
    ctx.restore();

    // Eje de rotación polar
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy - Rpx - 36);
    ctx.lineTo(cx, cy + Rpx + 28);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Eje polar', cx, cy - Rpx - 46);
    ctx.restore();

    // Esfera terrestre
    ctx.save();
    const grad = ctx.createRadialGradient(cx - Rpx * 0.25, cy - Rpx * 0.25, Rpx * 0.1, cx, cy, Rpx);
    grad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.36)' : 'rgba(56, 189, 248, 0.28)');
    grad.addColorStop(1, isDark ? 'rgba(14, 116, 144, 0.28)' : 'rgba(2, 132, 199, 0.14)');
    ctx.fillStyle = grad;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, Rpx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ecuador elíptico y meridianos móviles
    ctx.strokeStyle = isDark ? 'rgba(16, 185, 129, 0.55)' : 'rgba(5, 150, 105, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Rpx, Rpx * 0.24, 0, 0, Math.PI * 2);
    ctx.stroke();

    const theta = phaseFrac * Math.PI * 2;
    for (let k = 0; k < 3; k++) {
      const a = theta + (k * Math.PI) / 3;
      const rx = Math.abs(Math.cos(a)) * Rpx;
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.max(3, rx), Rpx, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Marcador de punto ecuatorial girando
    const eqX = cx + Rpx * Math.sin(theta);
    const eqY = cy + Rpx * 0.24 * Math.cos(theta);
    drawPointDot(ctx, eqX, eqY, '#10b981', '', 0, 0, isDark);

    // Vector radio R hacia la izquierda-abajo
    const rAng = Math.PI * 0.78;
    const rxEnd = cx + Rpx * Math.cos(rAng);
    const ryEnd = cy + Rpx * Math.sin(rAng);
    drawVectorArrow(ctx, cx, cy, rxEnd, ryEnd, '#c084fc', `R = ${(radiusKm / 1000).toFixed(1)}×10⁶ m`, {
      labelPosition: 'left',
      labelOffset: 10,
    });

    // Arco de giro ω arriba
    drawRotationArc(ctx, cx, cy - Rpx - 18, 28, false, -0.25, Math.PI * 1.15, '#f59e0b');
    ctx.save();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`ω = ${(omega * 1e5).toFixed(2)}×10⁻⁵ s⁻¹`, cx + 34, cy - Rpx - 18);
    ctx.restore();

    // Vector velocidad angular axial
    drawVectorArrow(ctx, cx, cy - Rpx, cx, cy - Rpx - 32, '#f59e0b', '', {});

    // Panel derecho de cálculo (desktop) o resumen inferior (móvil)
    if (!isCompact) {
      const px = sceneW + 18;
      const pw = w - px - 20;
      const py = 58;
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Magnitudes Rotacionales', px, py);

      const rows = [
        { k: 'M', v: `${defaultMassMantissa.toFixed(2)} × 10²⁴ kg`, c: '#38bdf8' },
        { k: 'I', v: `${(inertia / 1e37).toFixed(3)} × 10³⁷ kg·m²`, c: '#c084fc' },
        { k: 'T', v: `${periodS.toFixed(0)} s (${periodH.toFixed(0)} h)`, c: '#fbbf24' },
        { k: 'ω', v: `${(omega * 1e5).toFixed(3)} × 10⁻⁵ s⁻¹`, c: '#f59e0b' },
        { k: 'v eq', v: `${vEquator.toFixed(1)} m/s`, c: '#10b981' },
      ];
      rows.forEach((r, idx) => {
        const y = py + 34 + idx * 36;
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`${r.k}:`, px, y);
        ctx.fillStyle = r.c;
        ctx.textAlign = 'right';
        ctx.fillText(r.v, px + pw, y);
      });

      const ey = py + 230;
      drawTextWithSub(ctx, 'E', 'c,rot', ' = ½ I ω²', px, ey, isDark ? '#e2e8f0' : '#0f172a', 11.5, 'left');
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 14px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`${(ecRot / 1e29).toFixed(2)} × 10²⁹ J`, px, ey + 24);
      ctx.restore();
    } else {
      drawTextWithSub(
        ctx,
        'E',
        'c,rot',
        ` = ${(ecRot / 1e29).toFixed(2)} × 10²⁹ J`,
        cx,
        h - 24,
        '#34d399',
        12,
        'center'
      );
    }
  }, [isDark, resizeTick, phaseFrac, radiusKm, periodH, periodS, inertia, omega, ecRot, vEquator, defaultMassMantissa]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia I = (2/5)MR²</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{(inertia / 1e37).toFixed(3)}×10³⁷ kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Angular ω</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(omega * 1e5).toFixed(3)}×10⁻⁵ s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Ecuatorial</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vEquator.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Rotacional</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(ecRot / 1e29).toFixed(2)}×10²⁹ J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rotar'}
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
            <span>T={periodH} h</span>
            <input
              type="range"
              min={12}
              max={48}
              step={2}
              value={periodH}
              onChange={(e) => setPeriodH(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>R={radiusKm} km</span>
            <input
              type="range"
              min={3200}
              max={9600}
              step={400}
              value={radiusKm}
              onChange={(e) => setRadiusKm(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
