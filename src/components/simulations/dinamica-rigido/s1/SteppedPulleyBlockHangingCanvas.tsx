import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SteppedPulleyBlockHangingSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: SteppedPulleyBlockHangingSimulationConfig;
}

export const SteppedPulleyBlockHangingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 1;
  const m2 = config?.m2Kg ?? 20;
  const mu = config?.mu ?? 0.1;
  const m3 = config?.m3Kg ?? 60;
  const r3 = config?.r3M ?? 0.4;
  const m4 = config?.m4Kg ?? 30;
  const r4 = config?.r4M ?? 0.2;
  const defaultOmega0 = config?.omega0 ?? 3.0;

  const [omega0, setOmega0] = useState<number>(defaultOmega0);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const i3 = 0.5 * m3 * r3 * r3; // 4.8 kg m²
  const i4 = 0.5 * m4 * r4 * r4; // 0.6 kg m²
  const iEq = i3 + i4 + m1 * r4 * r4 + m2 * r3 * r3; // 5.4 + 0.04 + 3.2 = 8.64 kg m²
  const fr2 = mu * m2 * g; // 20 N
  const tauNet = m1 * g * r4 - fr2 * r3; // 2 - 8 = -6 N m
  const gamma = tauNet / iEq; // -6 / 8.64 = -0.69444 s⁻²
  const a1 = gamma * r4; // -0.13889 m/s²
  const v10 = omega0 * r4; // 0.6 m/s
  const tStop = omega0 / Math.abs(gamma); // 4.32 s
  const hMax = (v10 * v10) / (2 * Math.abs(a1)); // 1.296 m
  const t1 = m1 * (g - a1); // 10.14 N
  const a2 = gamma * r3; // -0.2778 m/s² (frena hacia la derecha)
  const t2 = fr2 + m2 * a2; // 20 - 5.56 = 14.44 N

  useEffect(() => {
    setOmega0(defaultOmega0);
    setT(0);
    setIsPlaying(false);
  }, [defaultOmega0, m1, m2, mu, m3, r3, m4, r4]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tStop) {
          setIsPlaying(false);
          return tStop;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tStop]);

  const omegaCur = Math.max(0, omega0 + gamma * t);
  const theta = omega0 * t + 0.5 * gamma * t * t;
  const hCur = v10 * t + 0.5 * a1 * t * t;
  const x2Shift = theta * r3;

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
    const cx = sceneW * 0.28;
    const cy = isCompact ? h * 0.40 : h * 0.38;
    const pR3 = isCompact ? 48 : 58;
    const pR4 = pR3 * (r4 / r3);
    const tableY = cy - pR3 + 42;

    // Mesa horizontal rugosa para m2 (a la derecha de la polea)
    const tableLeft = cx + pR3 + 12;
    const tableRight = sceneW - 14;
    drawSurfaceWithHatching(ctx, tableLeft, tableY, tableRight, isDark, `Plano rugoso (μ=${mu})`);

    ctx.save();
    // Soporte de polea
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - pR3 - 22);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillRect(cx - 22, cy - pR3 - 28, 44, 7);

    // Cilindro 3 (mayor, R3 = 0,4 m)
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(186, 230, 253, 0.85)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, pR3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cilindro 4 (menor, R4 = 0,2 m)
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.26)' : 'rgba(254, 243, 199, 0.92)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, pR4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rayos de giro antihorario (-theta)
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      const ang = -theta + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + pR3 * Math.cos(ang), cy + pR3 * Math.sin(ang));
      ctx.stroke();
    }

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    // Bloque 2 sobre la mesa moviéndose a la izquierda
    const b2W = 54;
    const b2H = 38;
    const b2Start = tableRight - b2W - (isCompact ? 54 : 88);
    const b2X = Math.max(tableLeft + 12, b2Start - (x2Shift / (hMax * 2)) * (b2Start - tableLeft - 24));
    const b2Y = tableY - b2H;
    const ropeY2 = cy - pR3;

    // Cuerda horizontal de cilindro 3 (borde superior) a bloque 2
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, ropeY2);
    ctx.lineTo(b2X, ropeY2);
    ctx.stroke();

    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(186, 230, 253, 0.95)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(b2X, b2Y, b2W, b2H, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('m₂', b2X + b2W / 2, b2Y + 22);

    // Bloque 1 colgando de cilindro 4 (borde izquierdo) descendiendo
    const x1 = cx - pR4;
    const y1Start = cy + 84;
    const y1 = y1Start + (hCur / Math.max(0.1, hMax)) * 68;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, cy);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    const b1W = 34;
    const b1H = 28;
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.26)' : 'rgba(254, 243, 199, 0.95)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x1 - b1W / 2, y1, b1W, b1H, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#fde68a' : '#92400e';
    ctx.fillText('m₁', x1, y1 + 18);
    ctx.restore();

    // Fuerzas sobre m2 y m1
    drawVectorArrow(ctx, b2X, ropeY2, b2X - 38, ropeY2, '#38bdf8', `T_2=${t2.toFixed(1)}N`, {
      labelPosition: 'above',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, b2X + b2W, tableY - 12, b2X + b2W + 32, tableY - 12, '#f43f5e', `f_r=${fr2.toFixed(0)}N`, {
      labelPosition: 'above',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x1, y1, x1, y1 - 34, '#10b981', `T_1=${t1.toFixed(1)}N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, x1, y1 + b1H, x1, y1 + b1H + 36, '#f43f5e', 'P_1=10N', {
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
      ctx.fillText('Polea Escalonada (P16)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Inercia eq. total (Ieq)', val: `${iEq.toFixed(2)} kg·m²`, color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'Momento neto (m₁gR₄ - frR₃)', val: `${tauNet.toFixed(1)} N·m`, color: '#f43f5e' },
        { title: 'Desaceleración (γ / a₁)', val: `${gamma.toFixed(3)} s⁻² / ${a1.toFixed(4)} m/s²`, color: '#38bdf8' },
        { title: 'Velocidad angular ω(t)', val: `${omegaCur.toFixed(2)} s⁻¹`, color: '#10b981' },
        { title: 'Descenso h(t)', val: `${hCur.toFixed(3)} m`, color: '#f59e0b' },
        { title: 'Altura máx. h (detención)', val: `${hMax.toFixed(3)} m (t=${tStop.toFixed(2)}s)`, color: '#a855f7' },
      ];
      rows.forEach((row, idx) => {
        const y = panelY + 62 + idx * 60;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.title, panelX + 14, y);
        ctx.fillStyle = row.color;
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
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
      ctx.fillText(`ω=${omegaCur.toFixed(2)} s⁻¹ | h=${hCur.toFixed(3)} / ${hMax.toFixed(3)} m`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, theta, x2Shift, hCur, hMax, mu, r3, r4, omegaCur, iEq, tauNet, gamma, a1, t1, t2, fr2, tStop]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω(t) actual</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{omegaCur.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">a₁ (frenado)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{a1.toFixed(4)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso h(t)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{hCur.toFixed(3)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">h detención</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{hMax.toFixed(3)} m</span>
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
            {isPlaying ? 'Pausar' : 'Frenar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(tStop);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
          >
            <FastForward className="w-3.5 h-3.5" />
            Ir a detención
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setOmega0(defaultOmega0);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>ω₀={omega0.toFixed(1)}s⁻¹</span>
          <input
            type="range"
            min={1}
            max={5}
            step={0.5}
            value={omega0}
            onChange={(e) => {
              setIsPlaying(false);
              setT(0);
              setOmega0(Number(e.target.value));
            }}
            className="w-24 accent-emerald-500"
          />
        </label>
      </div>
    </div>
  );
};
