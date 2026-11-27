import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { AtwoodFrictionTorqueSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: AtwoodFrictionTorqueSimulationConfig;
}

export const AtwoodFrictionTorqueCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const r = config?.radiusM ?? 0.2;
  const inertia = config?.inertiaKgM2 ?? 0.88;
  const defaultMfr = config?.frictionMomentNm ?? 1.0;
  const m1 = config?.mass1Kg ?? 1.0;
  const m2 = config?.mass2Kg ?? 2.0;
  const targetT = config?.targetTimeS ?? 2.0;

  const [mfr, setMfr] = useState<number>(defaultMfr);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const tauMotor = (m2 - m1) * g * r; // 2 N m
  const iEq = inertia + (m1 + m2) * r * r; // 0.88 + 0.12 = 1.00 kg m²
  const gamma = Math.max(0, (tauMotor - mfr) / iEq); // 1 s⁻²
  const a = gamma * r; // 0.2 m/s²
  const t1 = m1 * (g + a); // 10.2 N
  const t2 = m2 * (g - a); // 19.6 N

  useEffect(() => {
    setMfr(defaultMfr);
    setT(0);
    setIsPlaying(false);
  }, [defaultMfr, r, inertia, m1, m2, targetT]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= targetT) {
          setIsPlaying(false);
          return targetT;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, targetT]);

  const omega = gamma * t;
  const disp = 0.5 * a * t * t;
  const theta = disp / r; // m2 a la derecha baja => giro horario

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
    const pR = isCompact ? 50 : 60;

    ctx.save();
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - pR - 26);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillRect(cx - 26, cy - pR - 32, 52, 7);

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

    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 1.6;
    for (let k = 0; k < 6; k++) {
      const ang = theta + (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + pR * Math.cos(ang), cy + pR * Math.sin(ang));
      ctx.stroke();
    }

    // Momento de fricción antihorario en el eje
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0.3, Math.PI * 1.4, true);
    ctx.stroke();
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Mfr=${mfr.toFixed(1)}N·m`, cx, cy - pR - 42);

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Masas m1 (izq, sube) y m2 (der, baja)
    const x1 = cx - pR;
    const x2 = cx + pR;
    const yMid = cy + 125;
    const pxDisp = Math.min(54, disp * 120);
    const y1 = yMid - pxDisp;
    const y2 = yMid + pxDisp;

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, cy);
    ctx.lineTo(x1, y1);
    ctx.moveTo(x2, cy);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const bw = 42;
    const bh = 32;
    ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.22)' : 'rgba(209, 250, 229, 0.95)';
    ctx.strokeStyle = '#10b981';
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

    ctx.fillStyle = isDark ? '#a7f3d0' : '#065f46';
    ctx.fillText(`m₁=${m1}kg`, x1, y1 + 20);
    ctx.fillStyle = isDark ? '#fde68a' : '#92400e';
    ctx.fillText(`m₂=${m2}kg`, x2, y2 + 20);
    ctx.restore();

    drawVectorArrow(ctx, x1, y1, x1, y1 - 38, '#38bdf8', `T_1=${t1.toFixed(1)} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x1, y1 + bh, x1, y1 + bh + 38, '#f43f5e', `P_1=${m1 * g} N`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x2, y2, x2, y2 - 46, '#38bdf8', `T_2=${t2.toFixed(1)} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x2, y2 + bh, x2, y2 + bh + 50, '#f43f5e', `P_2=${m2 * g} N`, {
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
      ctx.fillText('Atwood con Roce (P14)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Momento motor (m₂-m₁)gr', val: `${tauMotor.toFixed(2)} N·m`, color: '#f59e0b' },
        { title: 'Inercia eq. (I + (m₁+m₂)r²)', val: `${iEq.toFixed(2)} kg·m²`, color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'Aceleración angular (γ)', val: `${gamma.toFixed(2)} s⁻²`, color: '#38bdf8' },
        { title: 'Aceleración lineal (a)', val: `${a.toFixed(2)} m/s²`, color: '#10b981' },
        { title: 'Velocidad angular ω(t)', val: `${omega.toFixed(2)} s⁻¹`, color: '#a855f7' },
        { title: 'Tensiones T₁ / T₂', val: `${t1.toFixed(1)} / ${t2.toFixed(1)} N`, color: '#f43f5e' },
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
      ctx.fillText(`γ=${gamma.toFixed(2)} s⁻² | ω(t)=${omega.toFixed(2)} s⁻¹ | t=${t.toFixed(2)}s`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, theta, disp, m1, m2, mfr, tauMotor, iEq, gamma, a, omega, t1, t2, t]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración (γ)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{gamma.toFixed(2)} s⁻²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω(t = {t.toFixed(2)} s)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{omega.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión T₁ / T₂</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {t1.toFixed(1)} / {t2.toFixed(1)} N
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Mfr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{mfr.toFixed(1)} N·m</span>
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
              setT(targetT);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
          >
            <FastForward className="w-3.5 h-3.5" />
            Ir a t = {targetT} s
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMfr(defaultMfr);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>Mfr={mfr.toFixed(1)}N·m</span>
          <input
            type="range"
            min={0}
            max={2.0}
            step={0.2}
            value={mfr}
            onChange={(e) => {
              setIsPlaying(false);
              setT(0);
              setMfr(Number(e.target.value));
            }}
            className="w-24 accent-rose-500"
          />
        </label>
      </div>
    </div>
  );
};
