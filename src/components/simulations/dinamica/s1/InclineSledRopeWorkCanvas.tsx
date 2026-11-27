import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclineSledRopeWorkSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: InclineSledRopeWorkSimulationConfig;
}

export const InclineSledRopeWorkCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 80;
  const distMax = config?.distanceM ?? 100;
  const angleDeg = config?.angleDeg ?? 37;
  const defaultMu = config?.muK ?? 0.25;

  const [muK, setMuK] = useState<number>(defaultMu);
  const [distM, setDistM] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const sinA = angleDeg === 37 ? 0.6 : Math.sin((angleDeg * Math.PI) / 180);
  const cosA = angleDeg === 37 ? 0.8 : Math.cos((angleDeg * Math.PI) / 180);

  const weightN = mKg * g; // 800 N
  const pxN = weightN * sinA; // 480 N
  const normalN = weightN * cosA; // 640 N
  const frN = muK * normalN; // 160 N
  const tensionN = pxN + frN; // 640 N (v = cte)

  const workRes = 0;
  const workT = (tensionN * distM) / 1000; // kJ
  const workFr = (-frN * distM) / 1000; // kJ
  const workP = (-pxN * distM) / 1000; // kJ

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setDistM((prev) => {
        const next = prev + dt * 24;
        if (next >= distMax) {
          setIsPlaying(false);
          return distMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, distMax]);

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
    const isNarrow = w < 620;
    const sceneW = isNarrow ? w : w * 0.67;

    // Geometría del plano inclinado 37°
    const baseLeftX = isNarrow ? 34 : 50;
    const baseY = h * 0.80;
    const rampLenPx = Math.min(sceneW - baseLeftX - 45, (baseY - 46) / sinA);
    const topX = baseLeftX + rampLenPx * cosA;
    const topY = baseY - rampLenPx * sinA;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.35)' : 'rgba(203, 213, 225, 0.55)';
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(baseLeftX, baseY);
    ctx.lineTo(topX, topY);
    ctx.lineTo(topX, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Arco de 37°
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(baseLeftX, baseY, 34, -Math.atan2(sinA, cosA), 0);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${angleDeg}°`, baseLeftX + 40, baseY - 8);
    ctx.restore();

    // Deslizador y persona sobre la rampa
    const frac = distMax > 0 ? distM / distMax : 0;
    const sPx = 42 + frac * (rampLenPx - 96);
    const sx = baseLeftX + sPx * cosA;
    const sy = baseY - sPx * sinA;
    const rad = Math.atan2(sinA, cosA);

    // Soga hacia la cima
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx + cosA * 18 + sinA * 6, sy - sinA * 18 + cosA * 6);
    ctx.lineTo(topX - 6, topY - 12);
    ctx.stroke();
    ctx.restore();

    // Dibujo deslizador rotado
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-rad);
    ctx.fillStyle = isDark ? '#0284c7' : '#38bdf8';
    ctx.strokeStyle = isDark ? '#bae6fd' : '#0369a1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-22, -10, 44, 10, 3);
    ctx.fill();
    ctx.stroke();

    // Persona estilizada
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.fillRect(-5, -34, 10, 24);
    ctx.beginPath();
    ctx.arc(0, -40, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vectores de fuerza desde el centro aproximado
    const cx = sx - sinA * 20;
    const cy = sy - cosA * 20;

    drawVectorArrow(ctx, cx, cy, cx + cosA * 56, cy - sinA * 56, '#10b981', `T=${tensionN.toFixed(0)} N`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, cx, cy, cx - cosA * 38, cy + sinA * 38, '#f97316', `fr=${frN.toFixed(0)} N`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, cx, cy, cx - sinA * 44, cy - cosA * 44, '#38bdf8', `N=${normalN.toFixed(0)} N`, {
      labelPosition: 'left',
      labelOffset: 8,
    });
    drawVectorArrow(ctx, cx, cy, cx, cy + 48, '#a855f7', `P=${weightN} N`, {
      labelPosition: 'right',
      labelOffset: 8,
    });

    if (!isNarrow) {
      const px = sceneW + 8;
      const pw = w - px - 14;
      const py = 18;
      const ph = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.78)' : 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Balance de Trabajos (kJ)', px + 12, py + 24);

      const items = [
        { k: 'L(R)', v: workRes, c: '#94a3b8' },
        { k: 'L(T)', v: workT, c: '#10b981' },
        { k: 'L(fr)', v: workFr, c: '#f97316' },
        { k: 'L(P)', v: workP, c: '#a855f7' },
      ];
      const maxK = Math.max(10, (tensionN * distMax) / 1000);
      const midX = px + pw * 0.56;
      items.forEach((it, idx) => {
        const y = py + 58 + idx * 52;
        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(it.k, px + 12, y);
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(midX, y - 12);
        ctx.lineTo(midX, y + 12);
        ctx.stroke();
        const bw = (it.v / maxK) * (pw * 0.34);
        ctx.fillStyle = it.c;
        if (bw >= 0) ctx.fillRect(midX, y - 7, Math.max(2, bw), 14);
        else ctx.fillRect(midX + bw, y - 7, Math.abs(bw), 14);
        ctx.fillText(`${it.v.toFixed(1)} kJ`, px + 12, y + 18);
      });
      ctx.restore();
    }
  }, [isDark, resizeTick, distM, distMax, angleDeg, muK, sinA, cosA, tensionN, frN, normalN, weightN, workRes, workT, workFr, workP]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo Resultante LR</span>
          <span className="font-bold text-slate-700 dark:text-neutral-200">0 kJ (v = cte)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión Soga T</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{tensionN.toFixed(0)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo de Soga LT</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{workT.toFixed(1)} kJ</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo de Roce Lfr</span>
          <span className="font-bold text-orange-600 dark:text-orange-400">{workFr.toFixed(1)} kJ</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (distM >= distMax) setDistM(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Arrastrar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDistM(distMax);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            d = 100 m
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDistM(0);
              setMuK(defaultMu);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>μc={muK.toFixed(2)}</span>
          <input
            type="range"
            min={0}
            max={0.5}
            step={0.05}
            value={muK}
            onChange={(e) => setMuK(Number(e.target.value))}
            className="w-24 accent-orange-500"
          />
        </label>
      </div>
    </div>
  );
};
