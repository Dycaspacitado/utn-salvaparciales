import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CoaxialDiscsCouplingSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: CoaxialDiscsCouplingSimulationConfig;
}

export const CoaxialDiscsCouplingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const r1 = config?.r1M ?? 0.5;
  const m1 = config?.m1Kg ?? 10;
  const defaultRpm1 = config?.rpm1 ?? 300;
  const r2 = config?.r2M ?? 0.3;
  const m2 = config?.m2Kg ?? 8;

  const [rpm1, setRpm1] = useState<number>(defaultRpm1);
  const [phase, setPhase] = useState<number>(0); // 0..0.5 descendiendo, 0.5..1 acoplados
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [spinAngle1, setSpinAngle1] = useState<number>(0);
  const [spinAngle2, setSpinAngle2] = useState<number>(0);

  const i1 = 0.5 * m1 * r1 * r1; // 1.25 kg m^2
  const i2 = 0.5 * m2 * r2 * r2; // 0.36 kg m^2
  const omega0 = (2 * Math.PI * rpm1) / 60; // 31.416 s^-1
  const omegaF = (i1 * omega0) / (i1 + i2); // 24.39 s^-1
  const ec0 = 0.5 * i1 * omega0 * omega0;
  const ecF = 0.5 * (i1 + i2) * omegaF * omegaF;
  const deltaEc = ec0 - ecF;

  const coupled = phase >= 0.5;
  const w1Now = coupled ? omegaF : omega0;
  const w2Now = coupled ? omegaF : 0;
  const ecNow = coupled ? ecF : ec0;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhase((prev) => {
        const next = prev + dt * 0.28;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      setSpinAngle1((prev) => prev + w1Now * dt * 0.25);
      setSpinAngle2((prev) => prev + w2Now * dt * 0.25);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, w1Now, w2Now]);

  const handleReset = () => {
    setIsPlaying(false);
    setRpm1(defaultRpm1);
    setPhase(0);
    setSpinAngle1(0);
    setSpinAngle2(0);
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
      isCompact ? 'Discos Coaxiales (ω' : 'Acoplamiento Coaxial — L',
      isCompact ? 'f' : 'z',
      isCompact ? ` = ${omegaF.toFixed(1)} s⁻¹)` : ` = I₁·ω₀ = (I₁+I₂)·ωf  (${coupled ? 'Acoplados' : 'Disco 2 descendiendo'})`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const cx = isCompact ? w * 0.5 : w * 0.30;
    const disc1Y = h * 0.66;
    const gapFrac = Math.max(0, 1 - phase / 0.5);
    const disc2Y = disc1Y - 14 - gapFrac * (isCompact ? 95 : 120);
    const rx1 = isCompact ? 82 : 108;
    const ry1 = isCompact ? 22 : 28;
    const rx2 = rx1 * (r2 / r1);
    const ry2 = ry1 * (r2 / r1);

    ctx.save();
    // Eje vertical central (parte trasera)
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.22);
    ctx.lineTo(cx, h * 0.84);
    ctx.stroke();

    // Disco 1 (inferior) en perspectiva elíptica
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.18)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(cx, disc1Y, rx1, ry1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rayos rotatorios en Disco 1
    ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) {
      const a = spinAngle1 + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, disc1Y);
      ctx.lineTo(cx + rx1 * Math.cos(a), disc1Y + ry1 * Math.sin(a));
      ctx.stroke();
    }

    // Disco 2 (superior)
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : 'rgba(245, 158, 11, 0.20)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(cx, disc2Y, rx2, ry2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#fcd34d' : '#b45309';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) {
      const a = spinAngle2 + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, disc2Y);
      ctx.lineTo(cx + rx2 * Math.cos(a), disc2Y + ry2 * Math.sin(a));
      ctx.stroke();
    }

    if (coupled) {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.ellipse(cx, disc1Y - 7, rx2 + 6, ry2 + 4, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();

    drawPointDot(ctx, cx, disc1Y, '#38bdf8', '', 0, 0, isDark);
    drawTextWithSub(ctx, 'Disco 1 (ω', '1', ` = ${w1Now.toFixed(1)} s⁻¹)`, cx, disc1Y + ry1 + 18, '#38bdf8', isCompact ? 9.5 : 10.5, 'center');
    drawTextWithSub(ctx, 'Disco 2 (ω', '2', ` = ${w2Now.toFixed(1)} s⁻¹)`, cx, disc2Y - ry2 - 16, '#f59e0b', isCompact ? 9.5 : 10.5, 'center');
    drawRotationArc(ctx, cx, disc1Y + ry1 + 52, 26, false, Math.PI * 0.15, Math.PI * 0.65, '#10b981');

    // Panel derecho en escritorio: Energía cinética vs pérdida térmica
    if (!isCompact) {
      const gx = w * 0.64;
      const gw = w - gx - 28;
      const baseY = h * 0.78;
      const maxH = h * 0.46;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Choque Plástico Rotacional', gx, 56);

      const bars = [
        { label: 'Ec inicial', val: ec0, color: '#38bdf8' },
        { label: 'Ec final', val: ecF, color: '#10b981' },
        { label: 'ΔEc perdida', val: deltaEc, color: '#f43f5e' },
      ];
      const bw = Math.min(48, (gw - 20) / 3 - 12);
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
        ctx.fillText(`${b.val.toFixed(1)} J`, bx + bw / 2, by - 10);
      });

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`I₁ = ${i1.toFixed(2)} kg·m²  |  I₂ = ${i2.toFixed(2)} kg·m²`, gx, baseY + 46);
      ctx.restore();
    }
  }, [isDark, resizeTick, phase, coupled, spinAngle1, spinAngle2, w1Now, w2Now, ec0, ecF, deltaEc, i1, i2, r1, r2]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω₀ inicial (Disco 1)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{omega0.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ωf común acoplada</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{omegaF.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ec actual</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{ecNow.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Pérdida ΔEc</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{deltaEc.toFixed(1)} J</span>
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
            {isPlaying ? 'Pausar' : 'Acoplar Discos'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(0.75);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Ver Acoplados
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
            <span>Acoplamiento={(phase * 100).toFixed(0)}%</span>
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
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>f₁={rpm1} rpm</span>
            <input
              type="range"
              min={150}
              max={450}
              step={50}
              value={rpm1}
              onChange={(e) => setRpm1(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
