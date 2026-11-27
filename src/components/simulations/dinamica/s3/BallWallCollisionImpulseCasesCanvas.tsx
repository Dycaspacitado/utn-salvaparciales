import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { BallWallCollisionImpulseCasesSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: BallWallCollisionImpulseCasesSimulationConfig;
}

export const BallWallCollisionImpulseCasesCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 0.8;
  const v = config?.speedMs ?? 10;
  const angleDeg = config?.angleDeg ?? 30;
  const rad = (angleDeg * Math.PI) / 180;

  const [activeCase, setActiveCase] = useState<'a' | 'b' | 'c'>('a');
  const [p, setP] = useState<number>(0); // 0 to 2 (1 = impact)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const impulseMag =
    activeCase === 'a'
      ? 2 * m * v // 16 N*s
      : activeCase === 'b'
      ? m * v // 8 N*s
      : 2 * m * v * Math.cos(rad); // 13.856 N*s

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setP((prev) => {
        const next = prev + dt * 0.85;
        if (next >= 2) {
          setIsPlaying(false);
          return 2;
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
    ctx.fillText(
      activeCase === 'a'
        ? 'Caso a) Incidencia Normal Elástica (I = 16 N·s)'
        : activeCase === 'b'
        ? 'Caso b) Incidencia Normal Plástica (I = 8 N·s)'
        : 'Caso c) Incidencia Oblicua 30° Elástica (I = 13,86 N·s)',
      width / 2,
      22
    );

    const wallX = width * 0.72;
    const wallTop = 44;
    const wallH = height - 74;
    const cy = wallTop + wallH / 2;

    // Wall rectangle + hatching
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.fillRect(wallX, wallTop, 22, wallH);
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(wallX, wallTop, 22, wallH);

    // Normal dashed line
    ctx.save();
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(wallX - (isCompact ? 180 : 280), cy);
    ctx.lineTo(wallX, cy);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Normal', wallX - (isCompact ? 175 : 265), cy - 8);

    const spanX = isCompact ? 140 : 220;
    const rBall = 11;
    const impactX = wallX - rBall;

    let bx = impactX;
    let by = cy;
    let vxDir = 1;
    let vyDir = 0;

    if (activeCase === 'a' || activeCase === 'b') {
      if (p <= 1) {
        bx = impactX - (1 - p) * spanX;
        by = cy;
        vxDir = 1;
        vyDir = 0;
      } else if (activeCase === 'a') {
        bx = impactX - (p - 1) * spanX;
        by = cy;
        vxDir = -1;
        vyDir = 0;
      } else {
        // Plastic: stops at wall
        bx = impactX;
        by = cy;
        vxDir = 0;
        vyDir = 0;
      }
    } else {
      // Case c: 30 deg with normal
      const dxSpan = spanX;
      const dySpan = dxSpan * Math.tan(rad);
      // Dashed full V-path
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(2, 132, 199, 0.35)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(impactX - dxSpan, cy - dySpan);
      ctx.lineTo(impactX, cy);
      ctx.lineTo(impactX - dxSpan, cy + dySpan);
      ctx.stroke();
      ctx.restore();

      // Angle arc
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(impactX, cy, 44, Math.PI, Math.PI + rad);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText('30°', impactX - 48, cy - 12);

      if (p <= 1) {
        bx = impactX - (1 - p) * dxSpan;
        by = cy - (1 - p) * dySpan;
        vxDir = Math.cos(rad);
        vyDir = Math.sin(rad);
      } else {
        bx = impactX - (p - 1) * dxSpan;
        by = cy + (p - 1) * dySpan;
        vxDir = -Math.cos(rad);
        vyDir = Math.sin(rad);
      }
    }

    // Velocity vector
    if (Math.hypot(vxDir, vyDir) > 0.1) {
      drawVectorArrow(ctx, bx, by, bx + vxDir * 44, by + vyDir * 44, '#34d399', 'v = 10 m/s', {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }

    // Wall Impulse arrow always perpendicular to wall (leftwards)
    if (p >= 0.8) {
      drawVectorArrow(
        ctx,
        wallX - 4,
        cy,
        wallX - 4 - (impulseMag / 16) * 84,
        cy,
        '#fbbf24',
        `I = ${impulseMag.toFixed(2)} N·s (⊥)`,
        { labelPosition: 'below', labelOffset: 16 }
      );
    }

    // Ball
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(bx, by, rBall, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [isDark, resizeTick, activeCase, p, rad, impulseMag]);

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
          <span className="text-slate-500 dark:text-neutral-400 block">Módulo del Impulso |I|</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            {impulseMag.toFixed(2)} N·s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Dirección de I</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            ⊥ a la pared (-î)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Momento Inicial |pi|</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {(m * v).toFixed(1)} N·s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Cambio Tangencial Δpy</span>
          <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
            0,00 N·s
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (p >= 2) setP(0);
              setIsPlaying((prev) => !prev);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : p >= 2 ? 'Repetir' : 'Lanzar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setP(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveCase('a');
              setP(0);
            }}
            className={`px-2.5 py-1 rounded font-semibold ${
              activeCase === 'a' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            a) Elástico 0°
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveCase('b');
              setP(0);
            }}
            className={`px-2.5 py-1 rounded font-semibold ${
              activeCase === 'b' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            b) Plástico 0°
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveCase('c');
              setP(0);
            }}
            className={`px-2.5 py-1 rounded font-semibold ${
              activeCase === 'c' ? 'bg-amber-500 text-slate-950' : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            c) Elástico 30°
          </button>
        </div>
      </div>
    </div>
  );
};
