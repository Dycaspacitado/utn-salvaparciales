import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TableBlockPulleyBrakingSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPolygonBlock, drawRotationArc } from './rigidoS3Helpers';

interface Props {
  config?: TableBlockPulleyBrakingSimulationConfig;
}

export const TableBlockPulleyBrakingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const I = config?.pulleyInertiaKgM2 ?? 2;
  const R = config?.pulleyRadiusM ?? 0.5;
  const m = config?.blockMassKg ?? 5;
  const defaultV0 = config?.v0Ms ?? 3;
  const defaultDist = config?.stopDistM ?? 0.5;

  const [v0, setV0] = useState<number>(defaultV0);
  const [distMax, setDistMax] = useState<number>(defaultDist);
  const [sNow, setSNow] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const mEf = m + I / (R * R); // 5 + 2/0.25 = 13 kg
  const k0 = 0.5 * mEf * v0 * v0; // 58.5 J
  const fr = k0 / distMax; // 117 N
  const frac = distMax > 0 ? Math.min(1, Math.max(0, sNow / distMax)) : 1;
  const kNow = Math.max(0, k0 * (1 - frac));
  const vNow = Math.sqrt((2 * kNow) / mEf);
  const omegaNow = vNow / R;
  const workFr = -fr * sNow;

  useEffect(() => {
    setSNow(0);
    setIsPlaying(false);
  }, [v0, distMax]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setSNow((prev) => {
        const next = prev + dt * (distMax / 1.8);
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

  const handleReset = () => {
    setIsPlaying(false);
    setV0(defaultV0);
    setDistMax(defaultDist);
    setSNow(0);
  };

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

    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact
        ? `Bloque m=${m}kg + polea I=${I} | fr=${fr.toFixed(0)} N`
        : `Frenado conjunto de bloque (m = ${m} kg) y polea (I = ${I} kg·m², R = ${R} m)`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.64;
    const tableY = isCompact ? h * 0.54 : h * 0.56;
    const pulleyX = isCompact ? 56 : 74;
    const pulleyR = isCompact ? 24 : 32;
    const pulleyY = tableY - pulleyR;

    drawSurfaceWithHatching(ctx, pulleyX + 10, tableY, sceneW - 20, isDark, 'Mesa horizontal con rozamiento');

    // Polea fija izquierda (I, R)
    const theta = (sNow / R) * 1.4;
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(245, 158, 11, 0.12)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    for (let k = 0; k < 4; k++) {
      const a = theta + (k * Math.PI) / 2;
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pulleyX, pulleyY);
      ctx.lineTo(pulleyX + pulleyR * Math.cos(a), pulleyY + pulleyR * Math.sin(a));
      ctx.stroke();
    }
    ctx.restore();
    if (omegaNow > 0.15) {
      drawRotationArc(ctx, pulleyX, pulleyY, pulleyR + 8, true, -Math.PI * 0.75, Math.PI * 0.7, '#f59e0b');
    }

    // Bloque desplazándose hacia la derecha
    const startX = pulleyX + pulleyR + (isCompact ? 34 : 52);
    const trackPx = isCompact ? w - startX - 78 : sceneW - startX - 88;
    const bx = startX + frac * trackPx;
    const bw = isCompact ? 46 : 56;
    const bh = isCompact ? 34 : 42;
    const by = tableY - bh;

    // Cuerda tensa tirando del bloque desde la polea
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(pulleyX, pulleyY - pulleyR);
    ctx.lineTo(bx, by + bh * 0.35);
    ctx.stroke();
    ctx.restore();

    drawPolygonBlock(
      ctx,
      bx,
      by,
      bw,
      bh,
      isDark ? 'rgba(56, 189, 248, 0.22)' : '#e0f2fe',
      '#38bdf8',
      `${m} kg`,
      isDark ? '#f8fafc' : '#0369a1'
    );

    // Fuerza de rozamiento hacia la izquierda
    drawVectorArrow(ctx, bx + 4, tableY - 5, bx - 36, tableY - 5, '#f43f5e', `fr = ${fr.toFixed(0)} N`, {
      labelPosition: 'below',
      labelOffset: 10,
    });

    if (vNow > 0.08) {
      drawVectorArrow(ctx, bx + bw / 2, by - 14, bx + bw / 2 + 40, by - 14, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawEnergyBarsPanel(
        ctx,
        sceneW + 18,
        56,
        w - sceneW - 36,
        h - 90,
        'Disipación de Energía (J)',
        [
          { base: 'E', sub: 'c,bloque', val: 0.5 * m * vNow * vNow, color: '#38bdf8' },
          { base: 'E', sub: 'c,polea', val: 0.5 * I * omegaNow * omegaNow, color: '#f59e0b' },
          { base: '|L', sub: 'fr|', val: Math.abs(workFr), color: '#f43f5e' },
        ],
        k0,
        'J',
        isDark
      );
    }
  }, [isDark, resizeTick, I, R, m, fr, sNow, frac, vNow, omegaNow, workFr, k0]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Distancia d</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{sNow.toFixed(2)} / {distMax.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez v / ω</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s · {omegaNow.toFixed(1)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía cinética Ec₀</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{kNow.toFixed(1)} / {k0.toFixed(1)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza de Roce fr</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{fr.toFixed(1)} N</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (sNow >= distMax - 0.01) setSNow(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Frenar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setSNow(distMax);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Detención (0,5 m)
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>d={sNow.toFixed(2)}m</span>
            <input
              type="range"
              min={0}
              max={distMax}
              step={0.02}
              value={sNow}
              onChange={(e) => {
                setIsPlaying(false);
                setSNow(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₀={v0} m/s</span>
            <input
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={v0}
              onChange={(e) => setV0(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
