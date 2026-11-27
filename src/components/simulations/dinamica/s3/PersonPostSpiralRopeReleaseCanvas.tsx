import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { PersonPostSpiralRopeReleaseSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: PersonPostSpiralRopeReleaseSimulationConfig;
}

export const PersonPostSpiralRopeReleaseCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 60;
  const rA = config?.rInitialM ?? 2;
  const vA = config?.vInitialMs ?? 3;
  const rB = config?.rFinalM ?? 1;

  // Progress p in [0, 1.35]: [0, 1] spiral A->B (theta 0 -> pi/2, r 2 -> 1 m); [1, 1.35] tangent release after B
  const [p, setP] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const spiralP = Math.min(1, p);
  const rCur = rA + (rB - rA) * spiralP;
  const vCur = (vA * rA) / rCur;
  const vB = (vA * rA) / rB; // 6 m/s
  const workJ = 0.5 * m * (vB * vB - vA * vA); // 810 J

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setP((prev) => {
        const next = prev + dt * 0.45;
        if (next >= 1.35) {
          setIsPlaying(false);
          return 1.35;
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

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 360;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, width, height, width < 500 ? 24 : 32, isDark);

    const isCompact = width < 520;
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Persona Girando Alrededor del Poste C (Vista Superior)', width / 2, 22);

    const scale = isCompact ? Math.min(width * 0.21, height * 0.26) : Math.min(width * 0.25, height * 0.31); // pixels per meter
    const cx = isCompact ? width * 0.44 : width * 0.52;
    const cy = height * 0.62;

    const ptSpiral = (u: number) => {
      const ang = u * (Math.PI / 2);
      const rad = rA + (rB - rA) * u;
      return {
        x: cx + rad * scale * Math.cos(ang),
        y: cy - rad * scale * Math.sin(ang),
      };
    };

    // Draw dashed full spiral path A -> B
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const pt = ptSpiral(u);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
    ctx.restore();

    // Point A and Point B reference markers
    const ptA = ptSpiral(0);
    const ptB = ptSpiral(1);
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = isCompact ? 'right' : 'left';
    ctx.fillText('A (2 m)', isCompact ? Math.min(width - 10, ptA.x + 8) : ptA.x + 10, isCompact ? ptA.y + 20 : ptA.y + 4);
    ctx.textAlign = 'center';
    ctx.fillText('B (1 m)', ptB.x + (isCompact ? 12 : 18), ptB.y - 12);

    // Current person position
    let personX = ptA.x;
    let personY = ptA.y;
    if (p <= 1) {
      const pt = ptSpiral(p);
      personX = pt.x;
      personY = pt.y;
    } else {
      const extraM = (p - 1) * 2.4;
      personX = ptB.x - extraM * scale;
      personY = ptB.y;
    }

    // Rope from C to person (only while holding rope, p <= 1)
    if (p <= 1) {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(personX, personY);
      ctx.stroke();
    } else {
      // Released straight trajectory
      ctx.save();
      ctx.strokeStyle = '#34d399';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ptB.x, ptB.y);
      ctx.lineTo(personX, personY);
      ctx.stroke();
      ctx.restore();
    }

    // Post C
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Poste C', cx, cy + 22);

    // Velocity vector
    const theta = spiralP * (Math.PI / 2);
    const vxDir = -Math.sin(theta);
    const vyDir = -Math.cos(theta);
    const vLen = 14 + vCur * 7;
    drawVectorArrow(
      ctx,
      personX,
      personY,
      personX + vxDir * vLen,
      personY + vyDir * vLen,
      '#34d399',
      `v = ${vCur.toFixed(1)} m/s`,
      { labelPosition: 'above', labelOffset: 10 }
    );

    // Person marker
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(personX, personY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [isDark, resizeTick, p, spiralP, rA, rB, vCur]);

  return (
    <div data-sim-container="true" className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Radio Actual r</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {p <= 1 ? `${rCur.toFixed(2)} m` : 'Suelta en B (1,00 m)'}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Rapidez v</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {vCur.toFixed(2)} m/s (vB = 6 m/s)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Trabajo Realizado LF</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {workJ.toFixed(0)} J (ΔEc)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Momento Angular LC</span>
          <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
            {(m * vA * rA).toFixed(0)} kg·m²/s
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (p >= 1.35) setP(0);
              setIsPlaying((prev) => !prev);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : p >= 1.35 ? 'Repetir' : 'Girar A → B'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setP(0);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Punto A
          </button>
        </div>

        <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
          <span>Avance:</span>
          <input
            type="range"
            min={0}
            max={1.35}
            step={0.02}
            value={p}
            onChange={(e) => {
              setIsPlaying(false);
              setP(parseFloat(e.target.value));
            }}
            className="w-28 accent-amber-500"
          />
          <span className="font-mono font-bold">{p <= 1 ? `${Math.round(p * 100)}%` : 'Suelta'}</span>
        </label>
      </div>
    </div>
  );
};
