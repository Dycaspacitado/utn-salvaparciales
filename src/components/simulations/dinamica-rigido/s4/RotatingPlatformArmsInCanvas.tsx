import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RotatingPlatformArmsInSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: RotatingPlatformArmsInSimulationConfig;
}

export const RotatingPlatformArmsInCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultRpm = config?.initialRpm ?? 1;
  const i0 = config?.initialInertiaKgM2 ?? 6;
  const iF = config?.finalInertiaKgM2 ?? 4;

  const [initialRpm, setInitialRpm] = useState<number>(defaultRpm);
  const [retractProgress, setRetractProgress] = useState<number>(0); // 0 = brazos extendidos, 1 = brazos recogidos
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [spinAngle, setSpinAngle] = useState<number>(0);

  const omega0 = (2 * Math.PI * initialRpm) / 60;
  const angMom = i0 * omega0;
  const iNow = i0 + (iF - i0) * retractProgress;
  const omegaNow = angMom / iNow;
  const ec0 = 0.5 * i0 * omega0 * omega0;
  const ecNow = 0.5 * iNow * omegaNow * omegaNow;
  const workInternal = ecNow - ec0;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setRetractProgress((prev) => Math.min(1, prev + dt * 0.35));
      setSpinAngle((prev) => prev + omegaNow * dt * 8); // amplificado visualmente
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, omegaNow]);

  const handleReset = () => {
    setIsPlaying(false);
    setInitialRpm(defaultRpm);
    setRetractProgress(0);
    setSpinAngle(0);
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
      isCompact ? 'Conservación L: I' : 'Conservación de L — I',
      '0',
      isCompact ? '·ω₀ = I·ω' : `·ω₀ = I·ω  (${retractProgress < 0.5 ? 'Brazos extendidos' : 'Brazos recogidos'})`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const cx = isCompact ? w * 0.5 : w * 0.33;
    const cy = h * 0.55;
    const platR = isCompact ? 80 : 104;

    ctx.save();
    // Plataforma circular (vista superior)
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(14, 165, 233, 0.12)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, platR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Marcadores radiales giratorios de la plataforma
    ctx.strokeStyle = isDark ? 'rgba(125, 211, 252, 0.45)' : 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      const a = spinAngle + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + platR * Math.cos(a), cy + platR * Math.sin(a));
      ctx.stroke();
    }

    // Hombre vista superior (torso + brazos + mancuernas que se acercan al cuerpo)
    const armReach = platR * (0.85 - 0.52 * retractProgress);
    const ux = Math.cos(spinAngle);
    const uy = Math.sin(spinAngle);
    const nx = -uy;
    const ny = ux;

    // Brazos extendidos perpendicular a la mirada
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - nx * armReach, cy - ny * armReach);
    ctx.lineTo(cx + nx * armReach, cy + ny * armReach);
    ctx.stroke();

    // Pesas en las manos
    ctx.fillStyle = '#f43f5e';
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + nx * s * armReach, cy + ny * s * armReach, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cabeza / torso
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx + ux * 12, cy + uy * 12, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#f59e0b', 'Eje O', 14, 14, isDark, 'left');
    drawRotationArc(ctx, cx, cy, platR + 14, false, -Math.PI * 0.2, Math.PI * 0.45, '#10b981');
    drawTextWithSub(ctx, 'ω', '', ` = ${omegaNow.toFixed(3)} s⁻¹`, cx + platR + 10, cy - platR * 0.55, '#10b981', 10.5, 'center');

    // Barras comparativas en panel derecho (escritorio)
    if (!isCompact) {
      const gx = w * 0.62;
      const gw = w - gx - 30;
      const baseY = h * 0.78;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Invariante vs Trabajo Interno', gx, 56);

      const metrics = [
        { label: 'I (kg·m²)', frac: iNow / i0, val: iNow.toFixed(2), color: '#38bdf8' },
        { label: 'L (cte)', frac: 0.7, val: angMom.toFixed(3), color: '#10b981' },
        { label: 'ω (s⁻¹)', frac: omegaNow / ((i0 / iF) * omega0), val: omegaNow.toFixed(3), color: '#f59e0b' },
        { label: 'Ec (mJ)', frac: ecNow / (ec0 * (i0 / iF)), val: (ecNow * 1000).toFixed(1), color: '#f43f5e' },
      ];

      const maxH = h * 0.48;
      const bw = Math.min(44, (gw - 20) / 4 - 10);
      metrics.forEach((m, idx) => {
        const bx = gx + idx * (gw / 4) + 8;
        const bh = Math.max(12, m.frac * maxH);
        const by = baseY - bh;
        ctx.fillStyle = m.color;
        ctx.fillRect(bx, by, bw, bh);

        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(m.label, bx + bw / 2, baseY + 16);
        ctx.fillText(m.val, bx + bw / 2, by - 10);
      });

      ctx.restore();
      drawTextWithSub(ctx, 'Trabajo muscular L', 'F', ` = ΔEc = ${workInternal.toFixed(4)} J`, gx, baseY + 46, '#f43f5e', 11, 'left');
    }
  }, [isDark, resizeTick, retractProgress, spinAngle, iNow, i0, iF, omega0, omegaNow, angMom, ecNow, ec0, workInternal]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia actual I</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{iNow.toFixed(2)} kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Angular ω</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaNow.toFixed(4)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento Cinético L</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{angMom.toFixed(4)} kg·m²/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo Interno L_F</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{workInternal.toFixed(4)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Recoger Brazos'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setRetractProgress(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Estado Final (I = 4)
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
            <span>Recogido={(retractProgress * 100).toFixed(0)}%</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={retractProgress}
              onChange={(e) => setRetractProgress(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>f₀={initialRpm} rpm</span>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={initialRpm}
              onChange={(e) => setInitialRpm(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
