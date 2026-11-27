import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { UphillCarAverageFrictionSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: UphillCarAverageFrictionSimulationConfig;
}

export const UphillCarAverageFrictionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 2000;
  const defaultVA = config?.vAMs ?? 20;
  const vB = config?.vBMs ?? 5;
  const pathLen = config?.pathLenM ?? 40;
  const hGain = config?.heightGainM ?? 10;
  const g = 10;

  const [vA, setVA] = useState<number>(defaultVA);
  const [progress, setProgress] = useState<number>(0); // 0=A, 1=B
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const emA = 0.5 * mKg * vA * vA; // 400000 J
  const emB = 0.5 * mKg * vB * vB + mKg * g * hGain; // 225000 J
  const lossJ = emA - emB; // 175000 J
  const frAvg = lossJ / pathLen; // 4375 N

  const heightFracAt = (s: number) => {
    if (s <= 0.20) return 0;
    if (s >= 0.80) return 1;
    const u = (s - 0.20) / 0.60;
    return 0.5 * (1 - Math.cos(Math.PI * u));
  };

  const curH = hGain * heightFracAt(progress);
  const curEm = emA - lossJ * progress;
  const curEp = mKg * g * curH;
  const curEc = Math.max(0, curEm - curEp);
  const curV = Math.sqrt((2 * curEc) / mKg);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.42;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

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
    const sceneW = isNarrow ? w : w * 0.68;

    const leftX = isNarrow ? 24 : 38;
    const rightX = sceneW - (isNarrow ? 34 : 46);
    const baseY = h * 0.78;
    const topY = h * 0.30;
    const spanX = rightX - leftX;

    // Rampa 1:1 del PDF
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.35)' : 'rgba(203, 213, 225, 0.55)';
    ctx.beginPath();
    ctx.moveTo(leftX, baseY);
    for (let i = 0; i <= 80; i++) {
      const s = i / 80;
      ctx.lineTo(leftX + s * spanX, baseY - heightFracAt(s) * (baseY - topY));
    }
    ctx.lineTo(rightX, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const s = i / 80;
      const px = leftX + s * spanX;
      const py = baseY - heightFracAt(s) * (baseY - topY);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Cota altura h = 10 m a la derecha
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(rightX + 8, topY);
    ctx.lineTo(rightX + 8, baseY);
    ctx.moveTo(rightX + 3, topY);
    ctx.lineTo(rightX + 13, topY);
    ctx.moveTo(rightX + 3, baseY);
    ctx.lineTo(rightX + 13, baseY);
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h=${hGain}m`, rightX + 12, (topY + baseY) / 2);

    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'center';
    ctx.fillText('A', leftX + spanX * 0.10, baseY + 18);
    ctx.fillText('B', leftX + spanX * 0.90, topY - 16);
    ctx.restore();

    // Auto en la pista
    const cx = leftX + progress * spanX;
    const cy = baseY - heightFracAt(progress) * (baseY - topY);
    const ds = 0.01;
    const cyNext = baseY - heightFracAt(Math.min(1, progress + ds)) * (baseY - topY);
    const angle = Math.atan2(cyNext - cy, ds * spanX);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-18, -16, 36, 12, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(-10, -3, 3.2, 0, Math.PI * 2);
    ctx.arc(10, -3, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawVectorArrow(
      ctx,
      cx,
      cy - 22,
      cx + Math.cos(angle) * Math.min(54, curV * 2.4),
      cy - 22 + Math.sin(angle) * Math.min(54, curV * 2.4),
      '#10b981',
      `v=${curV.toFixed(1)} m/s`,
      { labelPosition: 'above', labelOffset: 8 }
    );

    if (!isNarrow) {
      const px = sceneW + 10;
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
      ctx.fillText('Balance Energético (kJ)', px + 12, py + 24);

      const bars = [
        { lbl: `Em(A) = ${(emA / 1000).toFixed(0)} kJ`, val: emA, c: '#38bdf8' },
        { lbl: `Em(B) = ${(emB / 1000).toFixed(0)} kJ`, val: emB, c: '#10b981' },
        { lbl: `|Lfr| = ${(lossJ / 1000).toFixed(0)} kJ`, val: Math.max(0, lossJ), c: '#f97316' },
      ];
      const maxE = Math.max(400000, emA);
      bars.forEach((b, i) => {
        const y = py + 64 + i * 62;
        ctx.fillStyle = b.c;
        ctx.fillText(b.lbl, px + 12, y);
        ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.fillRect(px + 12, y + 10, pw - 24, 16);
        ctx.fillStyle = b.c;
        ctx.fillRect(px + 12, y + 10, (pw - 24) * (b.val / maxE), 16);
      });
      ctx.restore();
    }
  }, [isDark, resizeTick, progress, hGain, curV, emA, emB, lossJ]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Em(A) Inicial</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(emA / 1000).toFixed(0)} kJ</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Em(B) Final</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(emB / 1000).toFixed(0)} kJ</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Pérdida |Lfr|</span>
          <span className="font-bold text-orange-600 dark:text-orange-400">{(lossJ / 1000).toFixed(0)} kJ</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fricción Media fr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{frAvg.toFixed(0)} N</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Subir A → B'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            Llegar a B
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
              setVA(defaultVA);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>vA={vA} m/s</span>
          <input
            type="range"
            min={16}
            max={28}
            step={1}
            value={vA}
            onChange={(e) => setVA(Number(e.target.value))}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
