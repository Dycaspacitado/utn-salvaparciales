import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MoaVerticalSpringReactionsSimulationConfig } from '@/types/moa_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../dinamica/VectorUtils';
import {
  drawAnchoredSupport,
  drawCompactHeaderBar,
  drawKinematicsGraphsPanel,
  drawMassBox,
  drawTextWithSub,
  drawVerticalSpring,
} from './moaHelpers';

interface Props {
  config?: MoaVerticalSpringReactionsSimulationConfig;
}

export const MoaVerticalSpringReactionsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const l0Cm = config?.naturalLengthCm ?? 30;
  const massG = config?.massG ?? 20;
  const k = config?.springK ?? 4;
  const ampCm = config?.amplitudeCm ?? 5;
  const g = config?.gravity ?? 10;

  const [t, setT] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setT(0);
    setIsPlaying(false);
  }, [l0Cm, massG, k, ampCm]);

  const massKg = massG / 1000;
  const weightN = massKg * g; // 0.2 N
  const deltaEqCm = (weightN / k) * 100; // 5 cm
  const leqCm = l0Cm + deltaEqCm; // 35 cm
  const omega = Math.sqrt(k / massKg); // 14.142 s^-1
  const period = (2 * Math.PI) / omega; // 0.444 s

  // y > 0 hacia abajo desde equilibrio; y(t) = -A cos(ωt) empieza en el punto superior (l = l0 = 30 cm)
  const yCm = -ampCm * Math.cos(omega * t);
  const lNowCm = leqCm + yCm;
  const elongationM = (lNowCm - l0Cm) / 100;
  const reactionN = k * elongationM; // R = mg + ky, en y = -5 cm vale 0 N; en y = +5 cm vale 0.4 N

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setT((prev) => (prev + dt * 0.4) % (2 * period));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, period]);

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

    const sceneW = isCompact ? w : w * 0.48;
    const sceneH = isCompact ? h * 0.48 : h;
    const cx = sceneW * 0.46;
    const ceilY = isCompact ? 50 : 40;
    const eqY = isCompact ? sceneH * 0.64 : h * 0.56;
    const ampPx = isCompact ? 42 : 76;
    const massY = eqY + (yCm / ampCm) * ampPx;

    if (isCompact) {
      drawCompactHeaderBar(
        ctx,
        w,
        `l=${lNowCm.toFixed(1)} cm | R=${reactionN.toFixed(2)} N | T=${period.toFixed(2)} s`,
        isDark
      );
    }

    drawAnchoredSupport(ctx, cx - 54, ceilY, cx + 54, ceilY, isDark, 'top');

    // Vector reacción R del soporte hacia arriba
    if (reactionN > 0.01) {
      const rLen = (reactionN / 0.4) * 32;
      drawVectorArrow(ctx, cx, ceilY, cx, ceilY - rLen, '#f59e0b', `R=${reactionN.toFixed(2)} N`, {
        labelPosition: 'right',
        labelOffset: 10,
      });
    }

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    const marks = [
      { y: eqY - ampPx, label: `l₀=${l0Cm} cm (R=0)`, col: '#10b981' },
      { y: eqY, label: `l eq=${leqCm} cm`, col: '#38bdf8' },
      { y: eqY + ampPx, label: `l máx=${leqCm + ampCm} cm`, col: '#f43f5e' },
    ];
    marks.forEach((m) => {
      ctx.strokeStyle = m.col;
      ctx.beginPath();
      ctx.moveTo(cx - 46, m.y);
      ctx.lineTo(cx + 46, m.y);
      ctx.stroke();

      ctx.fillStyle = m.col;
      ctx.font = 'bold 9.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(m.label, cx + 52, m.y);
    });
    ctx.restore();

    const blockW = 44;
    const blockH = 30;
    drawVerticalSpring(ctx, cx, ceilY, massY - blockH / 2, 10, 18, '#38bdf8');
    drawMassBox(ctx, cx, massY, blockW, blockH, `${massG} g`, isDark, '#38bdf8');

    // Fuerza peso P sobre carril izquierdo
    drawVectorArrow(ctx, cx - 44, massY, cx - 44, massY + 26, '#94a3b8', `P=${weightN.toFixed(1)} N`, {
      labelPosition: 'left',
      labelOffset: 8,
    });

    if (!isCompact) {
      drawTextWithSub(ctx, 'R mín = 0 N (l = l₀)  |  R máx = 0,4 N', '', '', 18, h - 22, '#10b981', 10.5, 'left');
    }

    const gx = isCompact ? 12 : sceneW + 6;
    const gy = isCompact ? sceneH + 10 : 18;
    const gw = isCompact ? w - 24 : w - gx - 14;
    const gh = isCompact ? h - gy - 12 : h - 36;
    drawKinematicsGraphsPanel(
      ctx,
      gx,
      gy,
      gw,
      gh,
      t,
      2 * period,
      [
        {
          fn: (tau) => -ampCm * Math.cos(omega * tau),
          maxAbs: ampCm,
          color: '#38bdf8',
          label: 'y(t) [cm desde eq.]',
          valueText: `${yCm.toFixed(2)} cm`,
        },
        {
          fn: (tau) => weightN + k * ((-ampCm * Math.cos(omega * tau)) / 100),
          maxAbs: 0.45,
          color: '#f59e0b',
          label: 'Reacción R(t) [N]',
          valueText: `${reactionN.toFixed(2)} N`,
        },
      ],
      isDark
    );
  }, [isDark, resizeTick, l0Cm, massG, k, ampCm, weightN, leqCm, omega, period, t, yCm, lNowCm, reactionN]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Período T / lₑq</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{period.toFixed(2)} s | {leqCm} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Longitud actual l</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{lNowCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Reacción soporte R</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{reactionN.toFixed(3)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rango real [Rₘᵢₙ, Rₘₐₓ]</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">[0,00 ; 0,40] N</span>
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
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Superior (R=0)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(period / 2);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 transition-colors"
          >
            Inferior (R=0,4 N)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>t={t.toFixed(3)} s</span>
            <input
              type="range"
              min={0}
              max={2 * period}
              step={period / 100}
              value={t}
              onChange={(e) => {
                setIsPlaying(false);
                setT(Number(e.target.value));
              }}
              className="w-28 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
