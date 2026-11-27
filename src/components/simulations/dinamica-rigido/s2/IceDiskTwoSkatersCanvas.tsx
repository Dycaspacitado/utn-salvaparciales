import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { IceDiskTwoSkatersSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: IceDiskTwoSkatersSimulationConfig;
}

export const IceDiskTwoSkatersCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const M = config?.massKg ?? 100;
  const R = config?.radiusM ?? 0.5;
  const defaultF1 = config?.force1N ?? 30;
  const defaultF2 = config?.force2N ?? 20;

  const [f1, setF1] = useState<number>(defaultF1);
  const [f2, setF2] = useState<number>(defaultF2);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const icm = 0.5 * M * R * R; // 12.5 kg m^2
  const aCM = (f1 - f2) / M; // 0.1 m/s^2
  const gamma = ((f1 + f2) * R) / icm; // 2 s^-2
  const maxTime = 4.0;
  const tClamped = Math.min(maxTime, Math.max(0, timeS));
  const vCM = aCM * tClamped;
  const rCM = 0.5 * aCM * tClamped * tClamped;
  const omega = gamma * tClamped;
  const theta = 0.5 * gamma * tClamped * tClamped;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [f1, f2]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 1.3;
        if (next >= maxTime) {
          setIsPlaying(false);
          return maxTime;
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
    setF1(defaultF1);
    setF2(defaultF2);
    setTimeS(0);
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

    drawSceneTitle(
      ctx,
      isCompact
        ? `Disco hielo: a=${aCM.toFixed(2)} m/s² | γ=${gamma.toFixed(1)} s⁻²`
        : `Vista superior sobre hielo: dos fuerzas opuestas que suman momentos`,
      isCompact,
      isDark
    );

    const diskR = isCompact ? 68 : 96;
    const shiftPx = Math.max(-55, Math.min(isCompact ? 45 : 85, rCM * 85));
    const cx = (isCompact ? w * 0.42 : w * 0.48) + shiftPx;
    const cy = h * 0.52;

    // Pista de hielo (anillo tenue de referencia inicial)
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.20)' : 'rgba(14, 165, 233, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(w * 0.48, cy, diskR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    drawWheelBody(ctx, cx, cy, diskR, -theta * 0.25, isDark, '#38bdf8', 6);
    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', 0, -14, isDark, 'center');

    // F1 arriba hacia la derecha (momento horario o antihorario? espera: arriba hacia izq / abajo hacia der = antihorario;
    // aquí F1=30N apunta a la derecha en borde inferior -> torque antihorario; F2=20N apunta a la izquierda en borde superior -> torque antihorario)
    const botY = cy + diskR;
    const topY = cy - diskR;
    drawVectorArrow(ctx, cx, botY, cx + (isCompact ? 68 : 94), botY, '#10b981', `F_1 = ${f1} N (+i)`, {
      labelPosition: 'below',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, cx, topY, cx - (isCompact ? 54 : 76), topY, '#f43f5e', `F_2 = ${f2} N (-i)`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    // Giro resultante antihorario
    drawRotationArc(ctx, cx, cy, diskR * 0.58, false, Math.PI * 0.15, Math.PI * 0.65, '#f59e0b');
    drawTextWithSub(ctx, 'ω = ', `${omega.toFixed(1)}`, ' s⁻¹', cx + diskR + (isCompact ? 12 : 16), cy - 10, '#f59e0b', 11, 'left');

    // Vector traslación neta del CM en carril central desplazado
    if (Math.abs(aCM) > 0.005) {
      const sign = aCM > 0 ? 1 : -1;
      drawVectorArrow(ctx, cx, cy + 16, cx + sign * 58, cy + 16, '#38bdf8', `a_{CM}=${Math.abs(aCM).toFixed(2)}`, {
        labelPosition: 'below',
        labelOffset: 8,
      });
    }
  }, [isDark, resizeTick, f1, f2, aCM, gamma, rCM, omega, theta]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">v_CM(t) = a·t</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vCM.toFixed(2)} m/s (a={aCM.toFixed(2)})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición r_CM(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{rCM.toFixed(2)} m (0,05·t²)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad angular ω(t)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(1)} s⁻¹ (2·t)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{tClamped.toFixed(2)} s (γ={gamma.toFixed(1)} s⁻²)</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= maxTime - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Tirar'}
          </button>
          <button onClick={handleReset} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200">
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>F₁={f1} N</span>
            <input type="range" min={10} max={50} step={5} value={f1} onChange={(e) => setF1(Number(e.target.value))} className="w-16 accent-emerald-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>F₂={f2} N</span>
            <input type="range" min={10} max={40} step={5} value={f2} onChange={(e) => setF2(Number(e.target.value))} className="w-16 accent-rose-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
