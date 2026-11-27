import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PulleySpringFrictionBlocksSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPolygonBlock, drawRotationArc, drawSpring } from './rigidoS3Helpers';

interface Props {
  config?: PulleySpringFrictionBlocksSimulationConfig;
}

export const PulleySpringFrictionBlocksCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mA = config?.massAKg ?? 3;
  const mB = config?.massBKg ?? 2;
  const mC = config?.massCKg ?? 2;
  const defaultMu = config?.muK ?? 0.35;
  const k = config?.kNm ?? 50;
  const x0 = config?.x0M ?? 0.5;
  const v0 = config?.v0Ms ?? 5;
  const targetDrop = config?.dropM ?? 1;

  const [muK, setMuK] = useState<number>(defaultMu);
  const [distS, setDistS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const mEf = mA + mC + 0.5 * mB; // 6 kg
  const k0 = 0.5 * mEf * v0 * v0; // 75 J

  const calcVAt = (s: number) => {
    const dUg = -mA * g * s;
    const lFr = -muK * mC * g * s;
    const dUe = 0.5 * k * ((x0 + s) * (x0 + s) - x0 * x0);
    const kNow = Math.max(0, k0 - dUg - dUe + lFr);
    return {
      v: Math.sqrt((2 * kNow) / mEf),
      kNow,
      dUgMag: -dUg,
      lFrMag: -lFr,
      dUe,
    };
  };

  const stateNow = calcVAt(distS);
  const stateFinal = calcVAt(targetDrop);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setDistS((prev) => {
        const next = prev + dt * 0.55;
        if (next >= targetDrop) {
          setIsPlaying(false);
          return targetDrop;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, targetDrop]);

  const handleReset = () => {
    setIsPlaying(false);
    setMuK(defaultMu);
    setDistS(0);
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
      isCompact ? `A(3kg), B(2kg), C(2kg) | v=${stateNow.v.toFixed(2)} m/s` : `Sistema Resorte-Bloque C-Polea B-Bloque A (v0 = ${v0} m/s, Δy = ${targetDrop} m)`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.66;
    const tableY = isCompact ? h * 0.44 : h * 0.46;
    const wallX = isCompact ? 26 : 36;
    const pulleyX = sceneW - (isCompact ? 54 : 74);
    const pulleyR = isCompact ? 18 : 24;
    const pulleyY = tableY - pulleyR;

    // Mesa con roce (trazo poligonal sin fillRect)
    drawSurfaceWithHatching(ctx, wallX, tableY, pulleyX - 6, isDark, `Mesa rugosa (μ = ${muK.toFixed(2)})`);

    // Pared fija izquierda
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(wallX, tableY - 62);
    ctx.lineTo(wallX, tableY + 4);
    ctx.stroke();
    ctx.restore();

    // Desplazamiento visual en px
    const pxScale = isCompact ? 48 : 74;
    const shiftPx = distS * pxScale;
    const cW = isCompact ? 42 : 52;
    const cH = isCompact ? 32 : 38;
    const cX = wallX + (isCompact ? 68 : 94) + shiftPx;
    const cY = tableY - cH;

    // Resorte conectado al bloque C
    drawSpring(ctx, wallX, cY + cH * 0.5, cX, cY + cH * 0.5, 7, 7, '#c084fc');

    drawPolygonBlock(
      ctx,
      cX,
      cY,
      cW,
      cH,
      isDark ? 'rgba(56, 189, 248, 0.20)' : '#e0f2fe',
      '#38bdf8',
      `C (${mC}kg)`,
      isDark ? '#f8fafc' : '#0369a1'
    );

    // Polea B en el borde
    const theta = shiftPx / pulleyR;
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(245, 158, 11, 0.12)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pulleyX, pulleyY);
    ctx.lineTo(pulleyX + pulleyR * Math.cos(theta), pulleyY + pulleyR * Math.sin(theta));
    ctx.stroke();
    ctx.restore();
    drawRotationArc(ctx, pulleyX, pulleyY, pulleyR + 7, true, -Math.PI * 0.6, Math.PI * 0.7, '#f59e0b');

    // Cuerda C -> B -> A
    const ropeX = pulleyX + pulleyR;
    const aW = isCompact ? 34 : 42;
    const aH = isCompact ? 32 : 38;
    const aY = tableY + (isCompact ? 36 : 44) + shiftPx;
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cX + cW, cY + cH * 0.4);
    ctx.lineTo(pulleyX, pulleyY - pulleyR);
    ctx.moveTo(ropeX, pulleyY);
    ctx.lineTo(ropeX, aY);
    ctx.stroke();
    ctx.restore();

    drawPolygonBlock(
      ctx,
      ropeX - aW / 2,
      aY,
      aW,
      aH,
      isDark ? 'rgba(16, 185, 129, 0.22)' : '#d1fae5',
      '#10b981',
      `A (${mA}kg)`,
      isDark ? '#f8fafc' : '#065f46'
    );

    // Flecha de velocidad sobre A (a la izquierda para no chocar borde)
    if (stateNow.v > 0.2) {
      drawVectorArrow(ctx, ropeX - aW / 2 - 14, aY + 4, ropeX - aW / 2 - 14, aY + 38, '#10b981', `v = ${stateNow.v.toFixed(2)} m/s`, {
        labelPosition: 'left',
        labelOffset: 8,
      });
    }

    // Roce debajo del bloque C
    drawVectorArrow(ctx, cX + 8, tableY - 4, cX - 28, tableY - 4, '#f43f5e', `fr = ${(muK * mC * g).toFixed(0)} N`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    if (!isCompact) {
      drawEnergyBarsPanel(
        ctx,
        sceneW + 18,
        56,
        w - sceneW - 36,
        h - 90,
        'Balance Energético (J)',
        [
          { base: 'E', sub: 'c,sist', val: stateNow.kNow, color: '#10b981' },
          { base: 'ΔE', sub: 'PE', val: stateNow.dUe, color: '#c084fc' },
          { base: '|ΔE', sub: 'PG|', val: stateNow.dUgMag, color: '#38bdf8' },
          { base: '|L', sub: 'fr|', val: stateNow.lFrMag, color: '#f43f5e' },
        ],
        k0,
        'J',
        isDark
      );
    }
  }, [isDark, resizeTick, muK, distS, mA, mC, v0, targetDrop, stateNow, k0]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso Δy</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{distS.toFixed(2)} / {targetDrop.toFixed(1)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad vA</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{stateNow.v.toFixed(2)} m/s (final: {stateFinal.v.toFixed(2)})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Estiramiento resorte</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{(x0 + distS).toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía cinética Ec</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{stateNow.kNow.toFixed(1)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (distS >= targetDrop - 0.01) setDistS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Avanzar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDistS(targetDrop);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Δy = {targetDrop} m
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
            <span>Δy={distS.toFixed(2)} m</span>
            <input
              type="range"
              min={0}
              max={targetDrop}
              step={0.02}
              value={distS}
              onChange={(e) => {
                setIsPlaying(false);
                setDistS(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>μ={muK.toFixed(2)}</span>
            <input
              type="range"
              min={0}
              max={0.6}
              step={0.05}
              value={muK}
              onChange={(e) => setMuK(Number(e.target.value))}
              className="w-20 accent-rose-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
