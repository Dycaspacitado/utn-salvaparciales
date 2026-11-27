import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { GyroscopePrecessionDiscSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: GyroscopePrecessionDiscSimulationConfig;
}

export const GyroscopePrecessionDiscCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mDisc = config?.discMassKg ?? 0.1;
  const rDisc = config?.discRadiusM ?? 0.05;
  const pivotR = config?.pivotDistM ?? 0.1;
  const defaultSpinW = config?.spinOmegaRadS ?? 100;
  const gExplicit = config?.gravityMs2 ?? 9.8; // P62 fija explícitamente g = 9.8 m/s^2

  const [spinW, setSpinW] = useState<number>(defaultSpinW);
  const [phi, setPhi] = useState<number>(0); // ángulo de precesión
  const [spinPhase, setSpinPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const iDisc = 0.5 * mDisc * rDisc * rDisc; // 1.25e-4 kg m^2
  const lSpin = iDisc * spinW; // 0.0125 kg m^2/s
  const torque = mDisc * gExplicit * pivotR; // 0.098 N m
  const omegaPrec = torque / lSpin; // 7.84 s^-1

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhi((prev) => (prev + omegaPrec * dt * 0.25) % (Math.PI * 2));
      setSpinPhase((prev) => (prev + spinW * dt * 0.15) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, omegaPrec, spinW]);

  const handleReset = () => {
    setIsPlaying(false);
    setSpinW(defaultSpinW);
    setPhi(0);
    setSpinPhase(0);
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
      isCompact ? 'Precesión (g=9,8): Ω = ' : 'Precesión Giroscópica (g = 9,8 m/s²) — Ω = ',
      '',
      `${omegaPrec.toFixed(2)} s⁻¹`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    // Proyección isométrica / oblicua simple
    const ox = isCompact ? w * 0.48 : w * 0.34;
    const oy = h * 0.54;
    const armRx = isCompact ? 92 : 116;
    const armRy = isCompact ? 34 : 42;

    const tipX = ox + armRx * Math.cos(phi);
    const tipY = oy + armRy * Math.sin(phi);

    ctx.save();
    // Base y columna vertical eje z
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ox, oy + 120);
    ctx.lineTo(ox, oy - 110);
    ctx.moveTo(ox - 34, oy + 120);
    ctx.lineTo(ox + 34, oy + 120);
    ctx.stroke();

    // Órbita de precesión en el plano horizontal
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.32)' : 'rgba(2, 132, 199, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.ellipse(ox, oy, armRx, armRy, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Eje horizontal del giróscopo (de O al disco)
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    // Disco vertical orientado perpendicular al brazo
    const tilt = Math.atan2(armRy * Math.cos(phi), -armRx * Math.sin(phi));
    const discRx = isCompact ? 18 : 22;
    const discRy = isCompact ? 48 : 58;
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(14, 165, 233, 0.22)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(tipX, tipY, discRx, discRy, tilt * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Marca de spin en el disco
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX + discRx * 0.8 * Math.cos(spinPhase), tipY + discRy * 0.8 * Math.sin(spinPhase));
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, ox, oy, '#f59e0b', 'O (pivote)', -12, -16, isDark, 'right', 10.5);

    // Peso mg hacia abajo desde el disco
    drawVectorArrow(ctx, tipX, tipY, tipX, tipY + 62, '#f43f5e', `P = ${(mDisc * gExplicit).toFixed(2)} N`, {
      labelPosition: 'below',
      labelOffset: 10,
    });

    // Vector L_s desde O a lo largo del eje horizontal
    const dxNorm = (tipX - ox) / Math.max(1, Math.hypot(tipX - ox, tipY - oy));
    const dyNorm = (tipY - oy) / Math.max(1, Math.hypot(tipX - ox, tipY - oy));
    drawVectorArrow(ctx, ox, oy, ox + dxNorm * 72, oy + dyNorm * 72, '#10b981', 'L_s', {
      labelPosition: 'above',
      labelOffset: 10,
    });

    // Arco de precesión alrededor del eje z
    drawRotationArc(ctx, ox, oy - 75, 26, false, 0.2, Math.PI * 1.2, '#c084fc');
    drawTextWithSub(ctx, 'Ω', '', ` = ${omegaPrec.toFixed(2)} s⁻¹`, ox + 32, oy - 80, '#c084fc', 10.5, 'left');

    // Diagrama vectorial superior dL/dt = M_F perpendicular a L en escritorio
    if (!isCompact) {
      const gx = w * 0.72;
      const gy = h * 0.50;
      const diagR = 76;

      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(192,132,252,0.4)' : 'rgba(147,51,234,0.35)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(gx, gy, diagR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      drawTextWithSub(ctx, 'Vista Superior: dL/dt = M', 'F', '', gx, 62, isDark ? '#e2e8f0' : '#0f172a', 11.5, 'center');

      const lx = gx + diagR * Math.cos(phi);
      const ly = gy + diagR * Math.sin(phi);
      drawVectorArrow(ctx, gx, gy, lx, ly, '#10b981', 'L', { labelPosition: 'end', labelOffset: 10 });
      // Torque M_F tangente en la dirección de precesión
      const tx = -Math.sin(phi);
      const ty = Math.cos(phi);
      drawVectorArrow(ctx, lx, ly, lx + tx * 46, ly + ty * 46, '#c084fc', 'M_F = mgR', {
        labelPosition: 'end',
        labelOffset: 10,
      });
    }
  }, [isDark, resizeTick, phi, spinPhase, omegaPrec, mDisc, gExplicit]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento cinético L_s</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{lSpin.toFixed(5)} kg·m²/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Torque gravitatorio M_F</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{torque.toFixed(3)} N·m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Precesión Ω (g = 9,8)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{omegaPrec.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Spin ω del disco</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{spinW} s⁻¹</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Precesionar'}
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
            <span>ω={spinW} s⁻¹</span>
            <input
              type="range"
              min={50}
              max={200}
              step={25}
              value={spinW}
              onChange={(e) => setSpinW(Number(e.target.value))}
              className="w-24 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>φ={(phi * 180 / Math.PI).toFixed(0)}°</span>
            <input
              type="range"
              min={0}
              max={6.28}
              step={0.1}
              value={phi}
              onChange={(e) => {
                setIsPlaying(false);
                setPhi(Number(e.target.value));
              }}
              className="w-20 accent-purple-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
