import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CurvedTrackFrictionStopSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: CurvedTrackFrictionStopSimulationConfig;
}

export const CurvedTrackFrictionStopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 3;
  const vA = config?.vAMs ?? 2;
  const vB = config?.vBMs ?? 6;
  const hA = config?.hAM ?? 4;
  const hB = config?.hBM ?? 1;
  const sAB = config?.arcABM ?? 12;
  const g = 10;

  const emA = 0.5 * mKg * vA * vA + mKg * g * hA; // 126 J
  const emB = 0.5 * mKg * vB * vB + mKg * g * hB; // 84 J
  const frN = (emA - emB) / sAB; // 3.5 N
  const dBC = emB / frN; // 24 m

  const [progress, setProgress] = useState<number>(0); // 0=A, 0.45=B, 1.0=C
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Perfil 1:1 del PDF: A (hA=4m) -> valle -> loma B (hB=1m) -> suelo horizontal C
  const heightMAt = (s: number) => {
    if (s <= 0.30) {
      const u = s / 0.30;
      return hA * 0.5 * (1 + Math.cos(Math.PI * u)); // 4 -> 0
    }
    if (s <= 0.45) {
      const u = (s - 0.30) / 0.15;
      return hB * 0.5 * (1 - Math.cos(Math.PI * u)); // 0 -> 1 (B)
    }
    if (s <= 0.65) {
      const u = (s - 0.45) / 0.20;
      return hB * 0.5 * (1 + Math.cos(Math.PI * u)); // 1 -> 0
    }
    return 0;
  };

  const curH = heightMAt(progress);
  const distTraveled = progress <= 0.45 ? (progress / 0.45) * sAB : sAB + ((progress - 0.45) / 0.55) * dBC;
  const curEm = Math.max(0, emA - frN * distTraveled);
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
        const next = prev + dt * 0.28;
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

    const leftX = isNarrow ? 30 : 54;
    const rightX = w - (isNarrow ? 24 : 46);
    const baseY = h * 0.80;
    const topY = 44;
    const spanX = rightX - leftX;
    const mapY = (hm: number) => baseY - (hm / hA) * (baseY - topY);

    drawSurfaceWithHatching(ctx, 18, baseY, w - 18, isDark, `fr = 3,5 N constante | s(A→B) = 12 m | d(B→C) = 24 m`);

    // Curva A -> B -> C
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const s = i / 100;
      const px = leftX + s * spanX;
      const py = mapY(heightMAt(s));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Cotas hA y hB
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(leftX, mapY(hA));
    ctx.lineTo(leftX, baseY);
    ctx.moveTo(leftX + 0.45 * spanX, mapY(hB));
    ctx.lineTo(leftX + 0.45 * spanX, baseY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', leftX, mapY(hA) - 12);
    ctx.fillText('B', leftX + 0.45 * spanX, mapY(hB) - 12);
    ctx.fillText('C (v=0)', rightX - 18, baseY - 14);
    ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'left';
    ctx.fillText(`hA=${hA}m`, leftX + 4, (mapY(hA) + baseY) / 2);
    ctx.fillText(`hB=${hB}m`, leftX + 0.45 * spanX + 4, (mapY(hB) + baseY) / 2 + 6);
    ctx.restore();

    // Punto material
    const px = leftX + progress * spanX;
    const py = mapY(curH);
    ctx.save();
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(px, py - 8, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();

    if (curV > 0.2) {
      drawVectorArrow(ctx, px, py - 18, px + Math.min(48, curV * 6), py - 18, '#10b981', `v=${curV.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
  }, [isDark, resizeTick, progress, hA, hB, curH, curV]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza de Roce fr</span>
          <span className="font-bold text-orange-600 dark:text-orange-400">{frN.toFixed(1)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Distancia B → C</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{dBC.toFixed(0)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Mecánica Em</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{curEm.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Actual</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{curV.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Deslizar'}
          </button>
          {[
            { lbl: 'A (2 m/s)', s: 0 },
            { lbl: 'B (6 m/s)', s: 0.45 },
            { lbl: 'C (0 m/s)', s: 1 },
          ].map((pt) => (
            <button
              key={pt.lbl}
              onClick={() => {
                setIsPlaying(false);
                setProgress(pt.s);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
            >
              {pt.lbl}
            </button>
          ))}
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
