import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { AngularMomentumParticleDiscSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawOutOfPlaneSymbol, drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: AngularMomentumParticleDiscSimulationConfig;
}

export const AngularMomentumParticleDiscCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mPart = config?.particleMassKg ?? 0.2;
  const vPart = config?.particleSpeedMs ?? 4;
  const distACm = config?.distACm ?? 6;
  const distBCm = config?.distBCm ?? 8;

  const mDisc = config?.discMassKg ?? 2;
  const rDisc = config?.discRadiusM ?? 0.2;
  const fDisc = config?.discFreqRps ?? 50;
  const brakeT = config?.brakeTimeS ?? 10;

  const [mode, setMode] = useState<'particula' | 'disco'>('particula');
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Parte a)
  const mpA = mPart * vPart * (distACm / 100); // 0.048 kg m^2/s entrante
  const mpB = mPart * vPart * (distBCm / 100); // 0.064 kg m^2/s saliente
  const mpC = 0;

  // Parte b-c) π ≈ 3.14 como usa la guía
  const piApprox = 3.14;
  const iDisc = 0.5 * mDisc * rDisc * rDisc; // 0.04 kg m^2
  const omega0 = 2 * piApprox * fDisc; // 314 s^-1
  const mpO0 = iDisc * omega0; // 12.56 kg m^2/s
  const forceBrake = mpO0 / (rDisc * brakeT); // 6.28 N

  const maxT = mode === 'particula' ? 2.0 : brakeT;
  const tClamped = Math.min(maxT, Math.max(0, timeS));
  const omegaDiscNow = mode === 'disco' ? omega0 * (1 - tClamped / brakeT) : 0;
  const mpONow = iDisc * omegaDiscNow;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [mode]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const step = mode === 'particula' ? dt * 0.8 : dt * 2.5;
        const next = prev + step;
        if (next >= maxT) {
          setIsPlaying(false);
          return mode === 'particula' ? 0 : maxT;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, maxT, mode]);

  const handleReset = () => {
    setIsPlaying(false);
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

    if (mode === 'particula') {
      drawTextWithSub(
        ctx,
        isCompact ? 'a) Partícula: M' : 'Inciso a) Momento cinético de partícula — M',
        'p',
        ' = r × m·v',
        16,
        24,
        isDark ? '#e2e8f0' : '#0f172a',
        isCompact ? 9.5 : 12,
        'left'
      );

      const trajY = h * 0.50;
      const startX = isCompact ? 28 : 70;
      const endX = isCompact ? w - 28 : w * 0.62;
      const refX = isCompact ? w * 0.37 : (startX + endX) * 0.5;
      const pxPerCm = isCompact ? 11 : 15;

      const ay = trajY + distACm * pxPerCm;
      const by = trajY - distBCm * pxPerCm;
      const partX = startX + (tClamped / 2.0) * (endX - startX);

      ctx.save();
      // Línea de trayectoria
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(startX, trajY);
      ctx.lineTo(endX, trajY);
      ctx.stroke();

      // Brazos perpendiculares a y b
      ctx.strokeStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(refX, by);
      ctx.lineTo(refX, ay);
      ctx.stroke();
      ctx.setLineDash([]);

      // Partícula móvil
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(partX, trajY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawVectorArrow(ctx, partX, trajY, partX + 54, trajY, '#10b981', `v = ${vPart} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });

      // Puntos A, B, C y vectores entrante / saliente
      drawPointDot(ctx, refX, ay, '#f43f5e', isCompact ? `A(${distACm}cm)` : `A (a=${distACm}cm)`, isCompact ? -10 : -14, 0, isDark, 'right', isCompact ? 9.5 : 10.5);
      drawOutOfPlaneSymbol(ctx, refX + (isCompact ? 18 : 26), ay, 'in', '#f43f5e', isCompact ? 8 : 9);
      drawTextWithSub(ctx, 'M', 'p,A', isCompact ? `=${mpA.toFixed(3)} (⊗)` : ` = ${mpA.toFixed(3)} (entrante)`, refX + (isCompact ? 30 : 42), ay, '#f43f5e', isCompact ? 9.5 : 10, 'left');

      drawPointDot(ctx, refX, by, '#38bdf8', isCompact ? `B(${distBCm}cm)` : `B (b=${distBCm}cm)`, isCompact ? -10 : -14, 0, isDark, 'right', isCompact ? 9.5 : 10.5);
      drawOutOfPlaneSymbol(ctx, refX + (isCompact ? 18 : 26), by, 'out', '#38bdf8', isCompact ? 8 : 9);
      drawTextWithSub(ctx, 'M', 'p,B', isCompact ? `=${mpB.toFixed(3)} (⊙)` : ` = ${mpB.toFixed(3)} (saliente)`, refX + (isCompact ? 30 : 42), by, '#38bdf8', isCompact ? 9.5 : 10, 'left');

      drawPointDot(ctx, endX - 28, trajY, '#c084fc', 'C', 0, 16, isDark, 'center', 10.5);
      drawTextWithSub(ctx, 'M', 'p,C', ' = 0', endX - 28, trajY + 32, '#c084fc', 10, 'center');

      if (!isCompact) {
        const px = w * 0.67;
        ctx.save();
        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Regla de la Mano Derecha', px, 72);
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillText('• A debajo: r×v apunta -k (⊗)', px, 102);
        ctx.fillText('• B arriba: r×v apunta +k (⊙)', px, 126);
        ctx.fillText('• C colineal: brazo d = 0 ⇒ M = 0', px, 150);
        ctx.restore();
      }
    } else {
      drawTextWithSub(
        ctx,
        isCompact ? 'b-c) Disco: Δt = ' : 'Incisos b-c) Disco girando + Frenado en Δt = ',
        '',
        `${brakeT} s`,
        16,
        24,
        isDark ? '#e2e8f0' : '#0f172a',
        isCompact ? 9.5 : 12,
        'left'
      );

      const cx = isCompact ? w * 0.5 : w * 0.34;
      const cy = h * 0.58;
      const rx = isCompact ? 92 : 120;
      const ry = isCompact ? 30 : 38;

      ctx.save();
      // Eje vertical del disco
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 70);
      ctx.lineTo(cx, cy - 120);
      ctx.stroke();

      // Disco horizontal visto en perspectiva
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const spinPhase = omega0 * tClamped * 0.08 - 0.5 * (omega0 / brakeT) * tClamped * tClamped * 0.08;
      ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
      ctx.lineWidth = 1.5;
      for (let k = 0; k < 4; k++) {
        const a = spinPhase + (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
        ctx.stroke();
      }
      ctx.restore();

      drawPointDot(ctx, cx, cy, '#38bdf8', 'O', -14, 12, isDark, 'right', 10.5);

      // Vector Mp,O hacia arriba (eje +z)
      const lPx = Math.max(24, (mpONow / mpO0) * 110);
      if (mpONow > 0.1) {
        drawVectorArrow(ctx, cx, cy, cx, cy - lPx, '#10b981', `M_p,O = ${mpONow.toFixed(2)}`, {
          labelPosition: 'above',
          labelOffset: 10,
        });
      }

      // Fuerza tangencial de frenado F en borde derecho
      if (tClamped < brakeT - 0.05) {
        drawVectorArrow(ctx, cx + rx, cy, cx + rx - 58, cy + 28, '#f43f5e', `F = ${forceBrake.toFixed(2)} N`, {
          labelPosition: 'end',
          labelOffset: 12,
        });
      }
      drawRotationArc(ctx, cx, cy + 48, 42, false, Math.PI * 0.2, Math.PI * 0.6, '#f59e0b');

      if (!isCompact) {
        const gx0 = w * 0.62;
        const gw = w - gx0 - 28;
        const gyTop = 82;
        const gyBot = h * 0.78;
        const gh = gyBot - gyTop;

        ctx.save();
        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Decaimiento Lineal de L(t)', gx0, 56);

        ctx.strokeStyle = isDark ? '#64748b' : '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gyTop);
        ctx.lineTo(gx0, gyBot);
        ctx.lineTo(gx0 + gw, gyBot);
        ctx.stroke();

        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gyTop + 14);
        ctx.lineTo(gx0 + gw - 14, gyBot);
        ctx.stroke();

        const curX = gx0 + (tClamped / brakeT) * (gw - 14);
        const curY = gyBot - (mpONow / mpO0) * (gh - 14);
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(curX, curY, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${mpO0.toFixed(2)}`, gx0 - 8, gyTop + 14);
        ctx.textAlign = 'center';
        ctx.fillText(`Δt = ${brakeT} s`, gx0 + gw - 28, gyBot + 16);
        ctx.restore();
      }
    }
  }, [isDark, resizeTick, mode, tClamped, distACm, distBCm, vPart, mpA, mpB, mpO0, mpONow, brakeT, forceBrake, omega0]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">a) M_p,A (entrante)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{mpA.toFixed(3)} kg·m²/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">a) M_p,B / M_p,C</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{mpB.toFixed(3)} / {mpC} kg·m²/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">b) M_p,O disco</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{mpONow.toFixed(2)} kg·m²/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">c) Fuerza de freno F</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{forceBrake.toFixed(2)} N</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (mode === 'disco' && tClamped >= maxT - 0.05) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : mode === 'particula' ? 'Mover Partícula' : 'Frenar Disco'}
          </button>
          <button
            onClick={() => setMode((m) => (m === 'particula' ? 'disco' : 'particula'))}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {mode === 'particula' ? 'Ver b-c) Disco' : 'Ver a) Partícula'}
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
            <span>t={tClamped.toFixed(1)}s</span>
            <input
              type="range"
              min={0}
              max={maxT}
              step={0.1}
              value={tClamped}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeS(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
