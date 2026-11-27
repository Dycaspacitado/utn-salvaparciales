import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CoaxialCylindersOpposingMassesSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: CoaxialCylindersOpposingMassesSimulationConfig;
}

export const CoaxialCylindersOpposingMassesCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mc = config?.cylMassKg ?? 1.0;
  const r1 = config?.r1M ?? 0.4;
  const r2 = config?.r2M ?? 0.2;
  const m = config?.hangingMassKg ?? 1.0;
  const targetTime = config?.targetTimeS ?? 2.0;

  const [withFriction, setWithFriction] = useState<boolean>(false);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const iCyl = 0.5 * mc * r1 * r1 + 0.5 * mc * r2 * r2; // 0.08 + 0.02 = 0.10 kg m²
  const iEq = iCyl + m * r1 * r1 + m * r2 * r2; // 0.10 + 0.16 + 0.04 = 0.30 kg m²
  const tauNet = m * g * (r1 - r2); // 2.0 N m
  const mfr = withFriction ? 0.5 : 0;
  const gamma = (tauNet - mfr) / iEq; // 6.667 sin roce, 5.0 con Mfr = 0.5 N m
  const a1 = gamma * r1; // m1 baja
  const a2 = gamma * r2; // m2 sube
  const t1 = m * (g - a1);
  const t2 = m * (g + a2);

  useEffect(() => {
    setWithFriction(false);
    setT(0);
    setIsPlaying(false);
  }, [mc, r1, r2, m, targetTime]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= targetTime) {
          setIsPlaying(false);
          return targetTime;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, targetTime]);

  const y1Drop = 0.5 * a1 * t * t;
  const y2Rise = 0.5 * a2 * t * t;
  const theta = 0.5 * gamma * t * t;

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
    const cy = isCompact ? h * 0.30 : h * 0.28;
    const pR1 = isCompact ? 56 : 68;
    const pR2 = pR1 * (r2 / r1);

    ctx.save();
    // Soporte
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - pR1 - 24);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillRect(cx - 26, cy - pR1 - 30, 52, 7);

    // Cilindro mayor R1 = 0,4 m
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.20)' : 'rgba(186, 230, 253, 0.85)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, pR1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cilindro menor coaxil R2 = 0,2 m
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : 'rgba(254, 243, 199, 0.9)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, pR2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rayos rotantes (m1 a la izq baja => giro antihorario => -theta)
    const ang0 = -theta;
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      const a = ang0 + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + pR1 * Math.cos(a), cy + pR1 * Math.sin(a));
      ctx.stroke();
    }

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    if (withFriction) {
      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Mfr = 0,5 N·m', cx, cy - pR1 - 40);
    }

    // Masas colgantes en sentidos opuestos: izq en R1 (baja), der en R2 (sube)
    const x1 = cx - pR1;
    const x2 = cx + pR2;
    const yStart1 = cy + 90;
    const yStart2 = cy + 135;
    const y1 = yStart1 + Math.min(82, y1Drop * 16);
    const y2 = yStart2 - Math.min(48, y2Rise * 16);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, cy);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(x2, cy);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const bw = 36;
    const bh = 28;
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(186, 230, 253, 0.95)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x1 - bw / 2, y1, bw, bh, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : 'rgba(254, 243, 199, 0.95)';
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(x2 - bw / 2, y2, bw, bh, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('m', x1, y1 + 18);
    ctx.fillText('m', x2, y2 + 18);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`R₁=${r1}m | R₂=${r2}m`, cx, cy + pR1 + 20);
    ctx.restore();

    drawVectorArrow(ctx, x1, y1, x1, y1 - 36, '#10b981', `T_1=${t1.toFixed(1)} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x1, y1 + bh, x1, y1 + bh + 40, '#f43f5e', 'P=10 N', {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x2, y2, x2, y2 - 42, '#10b981', `T_2=${t2.toFixed(1)} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x2, y2 + bh, x2, y2 + bh + 40, '#f43f5e', 'P=10 N', {
      labelPosition: 'end',
      labelOffset: 10,
    });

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
      ctx.fillText(withFriction ? 'Coaxiles con Roce (P15 b)' : 'Coaxiles Sin Roce (P15 a)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Inercia eq. total (Ieq)', val: `${iEq.toFixed(2)} kg·m²`, color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'Momento motor mg(R₁-R₂)', val: `${tauNet.toFixed(1)} N·m`, color: '#f59e0b' },
        { title: 'Momento fricción (Mfr)', val: `${mfr.toFixed(2)} N·m`, color: '#f43f5e' },
        { title: 'Aceleración angular (γ)', val: `${gamma.toFixed(2)} s⁻²`, color: '#38bdf8' },
        { title: 'Aceleraciones a₁ / a₂', val: `${a1.toFixed(2)} / ${a2.toFixed(2)} m/s²`, color: '#10b981' },
        { title: 'Descenso lado R₁', val: `${y1Drop.toFixed(2)} m (t=${t.toFixed(2)}s)`, color: '#a855f7' },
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
      ctx.fillText(`γ=${gamma.toFixed(2)} s⁻² | Mfr=${mfr.toFixed(1)} N·m | Δy₁=${y1Drop.toFixed(2)}m`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, theta, y1Drop, y2Rise, withFriction, r1, r2, mfr, iEq, tauNet, gamma, a1, a2, t1, t2, t]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">γ angular</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{gamma.toFixed(2)} s⁻²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Mfr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{mfr.toFixed(2)} N·m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">a₁ (baja R₁)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{a1.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso Δy₁</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{y1Drop.toFixed(2)} m</span>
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
            b) Mfr = 0,5 N·m
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setWithFriction(true);
              setT(targetTime);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
          >
            <FastForward className="w-3.5 h-3.5" />
            t = 2 s (4 m)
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
