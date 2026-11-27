import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RollerCoasterHillsFrictionSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: RollerCoasterHillsFrictionSimulationConfig;
}

export const RollerCoasterHillsFrictionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultV0 = config?.v0Ms ?? 4;
  const defaultH = config?.heightM ?? 6;
  const defaultDde = config?.flatLenM ?? 10;
  const g = 10;

  const [v0Ms, setV0Ms] = useState<number>(defaultV0);
  const [hM, setHM] = useState<number>(defaultH);
  const [progress, setProgress] = useState<number>(0); // 0=A, 0.30=B, 0.62=C, 0.78=D, 1.0=E
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Perfil paramétrico 1:1 del PDF: A(0.08)->valle->B(0.32)->valle->C(0.62)->D(0.78)->E(0.95)
  const heightNormAt = (s: number) => {
    if (s <= 0.08) return 1.0;
    if (s <= 0.20) {
      const u = (s - 0.08) / 0.12;
      return 0.5 + 0.5 * Math.cos(Math.PI * u); // 1 -> 0
    }
    if (s <= 0.32) {
      const u = (s - 0.20) / 0.12;
      return 0.5 - 0.5 * Math.cos(Math.PI * u); // 0 -> 1 (B)
    }
    if (s <= 0.47) {
      const u = (s - 0.32) / 0.15;
      return 0.5 + 0.5 * Math.cos(Math.PI * u); // 1 -> 0
    }
    if (s <= 0.62) {
      const u = (s - 0.47) / 0.15;
      return 0.25 - 0.25 * Math.cos(Math.PI * u); // 0 -> 0.5 (C)
    }
    if (s <= 0.78) {
      const u = (s - 0.62) / 0.16;
      return 0.25 + 0.25 * Math.cos(Math.PI * u); // 0.5 -> 0 (D)
    }
    return 0; // DE horizontal
  };

  const muK = (v0Ms * v0Ms + 2 * g * hM) / (2 * defaultDde * g);
  const vB = v0Ms;
  const vC = Math.sqrt(v0Ms * v0Ms + g * hM);

  const curYFrac = heightNormAt(progress);
  const curV = (() => {
    if (progress <= 0.78) {
      return Math.sqrt(Math.max(0, v0Ms * v0Ms + 2 * g * hM * (1 - curYFrac)));
    }
    const uDE = Math.min(1, (progress - 0.78) / (1 - 0.78));
    const vD2 = v0Ms * v0Ms + 2 * g * hM;
    return Math.sqrt(Math.max(0, vD2 * (1 - uDE)));
  })();

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setProgress((prev) => {
        const next = prev + dt * 0.24;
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

    const leftX = isNarrow ? 20 : 38;
    const rightX = w - (isNarrow ? 20 : 38);
    const baseY = h * 0.80;
    const topY = isNarrow ? 54 : 58;
    const spanX = rightX - leftX;
    const ampY = baseY - topY;

    // Pista montaña rusa
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const s = i / 120;
      const px = leftX + s * spanX;
      const py = baseY - heightNormAt(s) * ampY;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Tramo DE rugoso resaltado
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(leftX + 0.78 * spanX, baseY);
    ctx.lineTo(rightX, baseY);
    ctx.stroke();

    // Cotas verticales h, h, h/2 como en el PDF
    const marks = [
      { lbl: 'A', s: 0.08, hLbl: 'h' },
      { lbl: 'B', s: 0.32, hLbl: 'h' },
      { lbl: 'C', s: 0.62, hLbl: 'h/2' },
    ];
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    marks.forEach((mk) => {
      const mx = leftX + mk.s * spanX;
      const my = baseY - heightNormAt(mk.s) * ampY;
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx, baseY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'center';
      ctx.fillText(mk.lbl, mx, my - 12);
      ctx.fillStyle = '#fbbf24';
      ctx.textAlign = 'left';
      ctx.fillText(mk.hLbl, mx + 4, (my + baseY) / 2);
    });

    ctx.fillStyle = '#f97316';
    ctx.textAlign = 'center';
    ctx.fillText('D', leftX + 0.78 * spanX, baseY + 16);
    ctx.fillText('E (v=0)', rightX - 18, baseY + 16);
    ctx.fillText(`Tramo rugoso DE (μc = ${muK.toFixed(2)})`, leftX + 0.88 * spanX, baseY - 14);
    ctx.restore();

    // Carrito
    const cx = leftX + progress * spanX;
    const cy = baseY - heightNormAt(progress) * ampY;
    ctx.save();
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(cx - 12, cy - 14, 24, 12, 3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (curV > 0.2) {
      drawVectorArrow(ctx, cx, cy - 18, cx + Math.min(48, curV * 3), cy - 18, '#10b981', `v=${curV.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
  }, [isDark, resizeTick, progress, curV, muK]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">vB (= v₀)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vB.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">vC = √(v₀² + g·h)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vC.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">μc en tramo DE</span>
          <span className="font-bold text-orange-600 dark:text-orange-400">{muK.toFixed(3)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Actual</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{curV.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Recorrer'}
          </button>
          {[
            { lbl: 'A', s: 0.08 },
            { lbl: 'B', s: 0.32 },
            { lbl: 'C', s: 0.62 },
            { lbl: 'E', s: 1.0 },
          ].map((pt) => (
            <button
              key={pt.lbl}
              onClick={() => {
                setIsPlaying(false);
                setProgress(pt.s);
              }}
              className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
            >
              {pt.lbl}
            </button>
          ))}
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
              setV0Ms(defaultV0);
              setHM(defaultH);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <label className="flex items-center gap-1 text-slate-600 dark:text-neutral-300">
            <span>v₀={v0Ms}</span>
            <input type="range" min={2} max={10} step={1} value={v0Ms} onChange={(e) => setV0Ms(Number(e.target.value))} className="w-16 accent-sky-500" />
          </label>
          <label className="flex items-center gap-1 text-slate-600 dark:text-neutral-300">
            <span>h={hM}m</span>
            <input type="range" min={2} max={12} step={1} value={hM} onChange={(e) => setHM(Number(e.target.value))} className="w-16 accent-amber-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
