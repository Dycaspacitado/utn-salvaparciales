import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { FlywheelForceVsHangingMassSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPolygonBlock, drawRotationArc, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: FlywheelForceVsHangingMassSimulationConfig;
}

export const FlywheelForceVsHangingMassCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM = config?.flywheelMassKg ?? 4;
  const defaultR = config?.radiusM ?? 0.1;
  const defaultF = config?.forceN ?? 2;
  const turns = config?.turns ?? 1;

  const [flyMass, setFlyMass] = useState<number>(defaultM);
  const [forceN, setForceN] = useState<number>(defaultF);
  const [turnFrac, setTurnFrac] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const PI = 3.14;
  const sMax = 2 * PI * defaultR * turns; // 0.628 m
  const I = 0.5 * flyMass * defaultR * defaultR; // 0.02 kg*m^2
  const mHang = forceN / 10; // P = 2 N => m = 0.2 kg

  // Caso a: T_a = Q = forceN
  const workA = forceN * sMax; // 1.256 J
  const omegaA = Math.sqrt((2 * workA) / I); // 11.21 s^-1

  // Caso b: T_b = P * I / (I + mHang * r^2) = forceN * M / (M + 2*mHang)
  const tensionB = (forceN * flyMass) / (flyMass + 2 * mHang); // 1.818 N (guía ~ 1.8 N -> 1.13 J)
  const workBExact = tensionB * sMax; // 1.142 J
  const omegaB = Math.sqrt((2 * workBExact) / I); // 10.69 s^-1

  const thetaNow = turnFrac * 2 * Math.PI * turns;
  const omegaANow = omegaA * Math.sqrt(turnFrac);
  const omegaBNow = omegaB * Math.sqrt(turnFrac);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTurnFrac((prev) => {
        const next = prev + dt * 0.45;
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

  const handleReset = () => {
    setIsPlaying(false);
    setFlyMass(defaultM);
    setForceN(defaultF);
    setTurnFrac(0);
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
      isCompact ? 'a) Fuerza Q vs b) Masa colgante' : 'Comparación: a) Fuerza constante Q = 2 N  vs  b) Cuerpo de peso 2 N',
      14,
      24
    );
    ctx.restore();

    const drawFlywheelSetup = (
      cx: number,
      cy: number,
      Rpx: number,
      theta: number,
      isCaseA: boolean
    ) => {
      // Volante
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(14, 165, 233, 0.10)';
      ctx.strokeStyle = isCaseA ? '#38bdf8' : '#10b981';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, Rpx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      for (let k = 0; k < 4; k++) {
        const a = theta + (k * Math.PI) / 2;
        ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Rpx * Math.cos(a), cy + Rpx * Math.sin(a));
        ctx.stroke();
      }
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Cuerda vertical tangente derecha bajando s
      const ropeX = cx + Rpx;
      const dropPx = 42 + turnFrac * (isCompact ? 55 : 92);
      const endY = cy + dropPx;

      ctx.save();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ropeX, cy);
      ctx.lineTo(ropeX, endY);
      ctx.stroke();
      ctx.restore();

      if (isCaseA) {
        drawVectorArrow(ctx, ropeX, endY, ropeX, endY + 34, '#f43f5e', `Q = ${forceN.toFixed(1)} N`, {
          labelPosition: 'right',
          labelOffset: 8,
        });
      } else {
        const bw = isCompact ? 24 : 30;
        const bh = isCompact ? 20 : 24;
        drawPolygonBlock(
          ctx,
          ropeX - bw / 2,
          endY,
          bw,
          bh,
          isDark ? 'rgba(16, 185, 129, 0.24)' : '#d1fae5',
          '#10b981',
          `${forceN.toFixed(0)}N`,
          isDark ? '#f8fafc' : '#065f46'
        );
        drawVectorArrow(ctx, ropeX, endY - 2, ropeX, endY - 30, '#fbbf24', `T = ${tensionB.toFixed(2)} N`, {
          labelPosition: 'right',
          labelOffset: 8,
        });
        drawVectorArrow(ctx, ropeX, endY + bh, ropeX, endY + bh + 26, '#f43f5e', `P = ${forceN.toFixed(1)} N`, {
          labelPosition: 'right',
          labelOffset: 8,
        });
      }

      drawRotationArc(ctx, cx, cy, Rpx * 0.62, true, -Math.PI * 0.85, Math.PI * 0.7, isCaseA ? '#38bdf8' : '#10b981');
    };

    const Rpx = isCompact ? 42 : 66;
    const cy = isCompact ? h * 0.34 : h * 0.37;
    const cxA = w * 0.25;
    const cxB = w * 0.72;

    drawFlywheelSetup(cxA, cy, Rpx, thetaNow, true);
    drawFlywheelSetup(cxB, cy, Rpx, thetaNow * (omegaB / Math.max(0.1, omegaA)), false);

    // Títulos de caso y resultados debajo de cada montaje
    ctx.save();
    ctx.font = `bold ${isCompact ? 10.5 : 12}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('Caso a) Tensión = Q', cxA, 52);
    ctx.fillStyle = '#10b981';
    ctx.fillText('Caso b) Tensión < P', cxB, 52);
    ctx.restore();

    const footY = h - (isCompact ? 54 : 64);
    drawTextWithSub(ctx, 'L', 'a', ` = ${(workA * turnFrac).toFixed(3)} J`, cxA, footY, '#38bdf8', isCompact ? 10.5 : 11.5, 'center');
    drawTextWithSub(ctx, 'ω', 'a', ` = ${omegaANow.toFixed(2)} s⁻¹`, cxA, footY + 22, '#f59e0b', isCompact ? 10.5 : 11.5, 'center');

    drawTextWithSub(ctx, 'L', 'b', ` = ${(workBExact * turnFrac).toFixed(3)} J`, cxB, footY, '#10b981', isCompact ? 10.5 : 11.5, 'center');
    drawTextWithSub(ctx, 'ω', 'b', ` = ${omegaBNow.toFixed(2)} s⁻¹`, cxB, footY + 22, '#f59e0b', isCompact ? 10.5 : 11.5, 'center');
  }, [isDark, resizeTick, turnFrac, flyMass, forceN, thetaNow, omegaA, omegaB, omegaANow, omegaBNow, tensionB, workA, workBExact]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo a) Q·2πr</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{workA.toFixed(3)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo b) T·2πr</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{workBExact.toFixed(3)} J (guía: 1,13)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω final a)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaA.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω final b)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{omegaB.toFixed(2)} s⁻¹</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (turnFrac >= 0.99) setTurnFrac(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Desenrollar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTurnFrac(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            1 Vuelta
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
            <span>Vueltas={turnFrac.toFixed(2)}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={turnFrac}
              onChange={(e) => {
                setIsPlaying(false);
                setTurnFrac(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>M={flyMass} kg</span>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={flyMass}
              onChange={(e) => setFlyMass(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
