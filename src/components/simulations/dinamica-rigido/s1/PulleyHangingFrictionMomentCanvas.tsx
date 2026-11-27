import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PulleyHangingFrictionMomentSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: PulleyHangingFrictionMomentSimulationConfig;
}

export const PulleyHangingFrictionMomentCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const r = config?.radiusM ?? 0.4;
  const inertia = config?.inertiaKgM2 ?? 1.92;
  const m = config?.massKg ?? 0.5;
  const defaultMfr = config?.frictionMomentNm ?? 2.0;

  const [withFriction, setWithFriction] = useState<boolean>(false);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const weight = m * g; // 5 N
  const torqueMotor = weight * r; // 2 N m
  const mfr = withFriction ? defaultMfr : 0;
  const iEq = m + inertia / (r * r); // 0.5 + 1.92 / 0.16 = 12.5 kg
  const a = Math.max(0, (torqueMotor - mfr) / (iEq * r)); // 0.4 m/s² sin roce, 0 con roce
  const gamma = a / r;
  const tension = m * (g - a);

  useEffect(() => {
    setWithFriction(false);
    setT(0);
    setIsPlaying(false);
  }, [r, inertia, m, defaultMfr]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= 3.2) {
          setIsPlaying(false);
          return 3.2;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const yDrop = 0.5 * a * t * t;
  const theta = yDrop / r;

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
    const cx = sceneW * 0.46;
    const cy = isCompact ? h * 0.34 : h * 0.32;
    const pR = isCompact ? 50 : 62;

    ctx.save();
    // Soporte superior de la polea
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - pR - 28);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillRect(cx - 26, cy - pR - 35, 52, 8);

    // Polea
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, pR);
    grad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(224, 242, 254, 0.95)');
    grad.addColorStop(1, isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(186, 230, 253, 0.85)');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, pR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rayos de polea
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 1.6;
    for (let k = 0; k < 6; k++) {
      const ang = theta + (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + pR * Math.cos(ang), cy + pR * Math.sin(ang));
      ctx.stroke();
    }

    // Eje central y momento de fricción Mfr
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
    ctx.fill();

    if (withFriction) {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, Math.PI * 0.2, Math.PI * 1.4, true);
      ctx.stroke();
      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`Mfr=${mfr.toFixed(0)} N·m`, cx - 24, cy - 16);
    }

    // Cuerda y masa colgante m = 0,5 kg
    const ropeX = cx + pR;
    const blockY = cy + 68 + Math.min(110, yDrop * 54);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ropeX, cy);
    ctx.lineTo(ropeX, blockY);
    ctx.stroke();

    const bw = 38;
    const bh = 30;
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : 'rgba(254, 243, 199, 0.95)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(ropeX - bw / 2, blockY, bw, bh, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fde68a' : '#92400e';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('m', ropeX, blockY + 19);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`r = ${r.toFixed(1)} m`, cx, cy + pR + 22);
    ctx.restore();

    drawVectorArrow(ctx, ropeX, blockY, ropeX, blockY - 40, '#10b981', `T=${tension.toFixed(1)} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, ropeX, blockY + bh, ropeX, blockY + bh + 48, '#f43f5e', `P=${weight.toFixed(0)} N`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    if (a > 0) {
      drawVectorArrow(ctx, ropeX - 42, blockY, ropeX - 42, blockY + 42, '#38bdf8', `a=${a.toFixed(1)} m/s²`, {
        labelPosition: 'left',
        labelOffset: 8,
        dashed: true,
      });
    }

    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 18;
      const panelH = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.93)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(withFriction ? 'Polea con Roce (P10 b)' : 'Polea Sin Roce (P10 a)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Momento motor (m·g·r)', val: `${torqueMotor.toFixed(1)} N·m`, color: '#f59e0b' },
        { title: 'Momento fricción (Mfr)', val: `${mfr.toFixed(1)} N·m`, color: '#f43f5e' },
        { title: 'Masa equivalente (m+I/r²)', val: `${iEq.toFixed(1)} kg`, color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'Aceleración lineal (a)', val: withFriction ? '0 m/s² (v = cte)' : `${a.toFixed(2)} m/s²`, color: '#38bdf8' },
        { title: 'Aceleración angular (γ)', val: `${gamma.toFixed(2)} s⁻²`, color: '#a855f7' },
        { title: 'Tensión cuerda (T)', val: `${tension.toFixed(2)} N`, color: '#10b981' },
      ];
      rows.forEach((row, idx) => {
        const y = panelY + 62 + idx * 60;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.title, panelX + 14, y);
        ctx.fillStyle = row.color;
        ctx.font = 'bold 12.5px "JetBrains Mono", monospace';
        ctx.fillText(row.val, panelX + 14, y + 20);
      });
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 34, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        withFriction ? 'Con Mfr=2 N·m: a=0 (v=cte) | T=5 N' : `Sin roce: a=${a.toFixed(1)} m/s² | T=${tension.toFixed(1)} N`,
        w / 2,
        27
      );
      ctx.restore();
    }
  }, [isDark, resizeTick, withFriction, theta, yDrop, r, mfr, torqueMotor, iEq, a, gamma, tension, weight]);

  return (
    <div
      data-sim-container="true"
      className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3"
    >
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs"
      >
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Modo</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{withFriction ? 'Mfr = 2 N·m' : 'Sin roce'}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración (a)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{a.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión (T)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{tension.toFixed(2)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso (Δy)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{yDrop.toFixed(2)} m</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setWithFriction(false);
              setT(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              !withFriction
                ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            a) Sin roce
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setWithFriction(true);
              setT(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              withFriction
                ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            b) Con Mfr = 2 N·m
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setWithFriction(false);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
