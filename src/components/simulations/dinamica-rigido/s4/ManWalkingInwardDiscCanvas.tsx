import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ManWalkingInwardDiscSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: ManWalkingInwardDiscSimulationConfig;
}

export const ManWalkingInwardDiscCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const discR = config?.discRadiusM ?? 6;
  const discM = config?.discMassKg ?? 200;
  const manM = config?.manMassKg ?? 100;
  const defaultVTan = config?.initialTangentialSpeedMs ?? 0.2;
  const walkIn = config?.walkInwardDistM ?? 3;

  const [vTan0, setVTan0] = useState<number>(defaultVTan);
  const [rMan, setRMan] = useState<number>(discR); // desde R=6m hasta r_f=3m
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [spinAngle, setSpinAngle] = useState<number>(0);

  const rTarget = Math.max(0.5, discR - walkIn); // 3 m
  const iDisc = 0.5 * discM * discR * discR; // 3600 kg m^2
  const i0 = iDisc + manM * discR * discR; // 7200 kg m^2
  const omega0 = vTan0 / discR; // 0.03333 s^-1
  const angMom = i0 * omega0; // 240 kg m^2/s

  const iNow = iDisc + manM * rMan * rMan;
  const omegaNow = angMom / iNow; // en r=3 -> 0.05333 s^-1
  const ec0 = 0.5 * i0 * omega0 * omega0; // 4.0 J
  const ecNow = 0.5 * iNow * omegaNow * omegaNow; // 6.4 J
  const deltaEcSys = ecNow - ec0; // +2.4 J
  const workOnDisc = 0.5 * iDisc * (omegaNow * omegaNow - omega0 * omega0); // +3.12 J
  const deltaEcMan = 0.5 * manM * Math.pow(rMan * omegaNow, 2) - 0.5 * manM * vTan0 * vTan0; // -0.72 J

  useEffect(() => {
    setRMan(discR);
    setSpinAngle(0);
    setIsPlaying(false);
  }, [vTan0, discR]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setRMan((prev) => Math.max(rTarget, prev - dt * 1.1));
      setSpinAngle((prev) => prev + omegaNow * dt * 16); // amplificado visualmente
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, omegaNow, rTarget]);

  const handleReset = () => {
    setIsPlaying(false);
    setVTan0(defaultVTan);
    setRMan(discR);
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
      isCompact ? 'Disco Giratorio: r = ' : 'Hombre caminando hacia el centro — r = ',
      '',
      isCompact ? `${rMan.toFixed(1)} m` : `${rMan.toFixed(2)} m  |  ω = ${omegaNow.toFixed(4)} s⁻¹`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const cx = isCompact ? w * 0.5 : w * 0.35;
    const cy = h * 0.54;
    const discPx = isCompact ? 96 : 124;

    ctx.save();
    // Disco
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(14, 165, 233, 0.12)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, discPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Círculo objetivo r = 3 m
    const targetPx = discPx * (rTarget / discR);
    ctx.strokeStyle = isDark ? 'rgba(16, 185, 129, 0.45)' : 'rgba(5, 150, 105, 0.4)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, targetPx, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rayos giratorios
    ctx.strokeStyle = isDark ? 'rgba(125, 211, 252, 0.45)' : 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      const a = spinAngle + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + discPx * Math.cos(a), cy + discPx * Math.sin(a));
      ctx.stroke();
    }

    // Hombre caminando hacia el centro a lo largo del radio spinAngle
    const manPx = discPx * (rMan / discR);
    const mx = cx + manPx * Math.cos(spinAngle);
    const my = cy + manPx * Math.sin(spinAngle);

    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'O', -12, -10, isDark, 'right', 10.5);
    drawRotationArc(ctx, cx, cy, discPx + 14, true, -Math.PI * 0.65, Math.PI * 0.45, '#10b981');
    drawTextWithSub(ctx, 'r = ', '', `${rMan.toFixed(1)} m`, mx + 12, my - 12, '#f59e0b', 10.5, 'left');

    if (!isCompact) {
      const gx = w * 0.63;
      const gw = w - gx - 28;
      const zeroY = h * 0.66;
      const maxBar = Math.max(3.5, workOnDisc);
      const scale = (h * 0.38) / maxBar;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Trabajo s/ Disco vs ΔEc Sistema', gx, 58);

      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx, zeroY);
      ctx.lineTo(gx + gw, zeroY);
      ctx.stroke();

      const bars = [
        { label: 'ΔEc(sis)', val: deltaEcSys, color: '#10b981' },
        { label: 'L(s/disco)', val: workOnDisc, color: '#38bdf8' },
        { label: 'ΔEc(hom)', val: deltaEcMan, color: '#f43f5e' },
      ];
      const bw = Math.min(44, (gw - 20) / 3 - 10);
      bars.forEach((b, i) => {
        const bx = gx + 10 + i * (gw / 3);
        const bh = Math.max(4, Math.abs(b.val) * scale);
        const by = b.val >= 0 ? zeroY - bh : zeroY;
        ctx.fillStyle = b.color;
        ctx.fillRect(bx, by, bw, bh);

        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, bx + bw / 2, b.val >= 0 ? zeroY + 14 : zeroY - 10);
        ctx.fillText(`${b.val.toFixed(2)} J`, bx + bw / 2, b.val >= 0 ? by - 10 : by + bh + 14);
      });
      ctx.restore();
    }
  }, [isDark, resizeTick, rMan, rTarget, discR, spinAngle, omegaNow, deltaEcSys, workOnDisc, deltaEcMan]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Radio hombre r</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{rMan.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Angular ω</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{omegaNow.toFixed(4)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ΔEc sistema</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">+{deltaEcSys.toFixed(2)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo hombre s/ disco</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">+{workOnDisc.toFixed(2)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Caminar al Centro'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setRMan(rTarget);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Posición r = 3 m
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
            <span>r={rMan.toFixed(1)}m</span>
            <input
              type="range"
              min={rTarget}
              max={discR}
              step={0.1}
              value={rMan}
              onChange={(e) => setRMan(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₀={vTan0.toFixed(1)}m/s</span>
            <input
              type="range"
              min={0.1}
              max={0.5}
              step={0.1}
              value={vTan0}
              onChange={(e) => setVTan0(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
