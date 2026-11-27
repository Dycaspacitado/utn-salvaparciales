import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RouletteWheelBrakingSimulationConfig } from '@/types/cinematica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: RouletteWheelBrakingSimulationConfig;
}

export const RouletteWheelBrakingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const diameterCm = config?.diameterCm ?? 20;
  const stopTimeS = config?.stopTimeS ?? 20;
  const totalRevs = config?.revolutions ?? 8.5;

  const radiusCm = diameterCm / 2; // 10 cm
  const deltaTheta = 2 * Math.PI * totalRevs; // 17*pi rad
  const omega0 = (2 * deltaTheta) / stopTimeS; // 1.7*pi ≈ 5.3407 s^-1
  const freq0 = omega0 / (2 * Math.PI); // 0.85 Hz
  const gamma = -omega0 / stopTimeS; // -0.2670 s^-2

  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [diameterCm, stopTimeS, totalRevs]);

  const omega = Math.max(0, omega0 + gamma * timeS);
  const theta = omega0 * timeS + 0.5 * gamma * timeS * timeS;
  const revs = theta / (2 * Math.PI);
  const vCmS = omega * radiusCm;
  const aTanCmS2 = timeS < stopTimeS ? Math.abs(gamma) * radiusCm : 0; // 2.67 cm/s^2
  const aNormCmS2 = omega * omega * radiusCm; // 285.23 cm/s^2 at t=0

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const simSpeed = 2.0; // 10 s reales para 20 s físicos

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * simSpeed;
        if (next >= stopTimeS) {
          setIsPlaying(false);
          return stopTimeS;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, stopTimeS]);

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
    const cx = isCompact ? w * 0.5 : w * 0.27;
    const cy = isCompact ? h * 0.30 : h * 0.50;
    const wheelR = isCompact ? Math.min(w * 0.21, h * 0.16) : Math.min(w * 0.18, h * 0.27);

    // Ruleta con sectores rojo / negro / verde
    ctx.save();
    const sectors = 12;
    const baseAngle = -theta;
    for (let i = 0; i < sectors; i++) {
      const a0 = baseAngle + (i * Math.PI * 2) / sectors;
      const a1 = baseAngle + ((i + 1) * Math.PI * 2) / sectors;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, wheelR, a0, a1);
      ctx.closePath();
      if (i === 0) {
        ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.55)' : 'rgba(16, 185, 129, 0.45)';
      } else if (i % 2 === 1) {
        ctx.fillStyle = isDark ? 'rgba(225, 29, 72, 0.45)' : 'rgba(225, 29, 72, 0.32)';
      } else {
        ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.85)' : 'rgba(51, 65, 85, 0.22)';
      }
      ctx.fill();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Aro exterior e interior
    ctx.strokeStyle = isDark ? '#f59e0b' : '#b45309';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#1e293b' : '#f8fafc';
    ctx.strokeStyle = isDark ? '#f59e0b' : '#b45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, wheelR * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Punto P en el borde
    const pAngle = baseAngle;
    const px = cx + wheelR * Math.cos(pAngle);
    const py = cy + wheelR * Math.sin(pAngle);
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      `D = ${diameterCm} cm  |  Giros: ${revs.toFixed(2)} / ${totalRevs} rev`,
      cx,
      cy + wheelR + 26
    );
    ctx.restore();

    // Vectores en el borde: v (antihorario) y at (opuesta, frenado), an (hacia centro)
    if (omega > 0.05) {
      const tx = Math.sin(pAngle);
      const ty = -Math.cos(pAngle);
      const nx = -Math.cos(pAngle);
      const ny = -Math.sin(pAngle);

      const vLen = Math.max(18, (omega / omega0) * 64);
      drawVectorArrow(ctx, px, py, px + tx * vLen, py + ty * vLen, '#10b981', `v = ${vCmS.toFixed(1)} cm/s`, {
        labelPosition: 'end',
        labelOffset: 10,
      });

      // at opuesto a v
      const outX = Math.cos(pAngle) * 10;
      const outY = Math.sin(pAngle) * 10;
      drawVectorArrow(
        ctx,
        px + outX,
        py + outY,
        px + outX - tx * 34,
        py + outY - ty * 34,
        '#38bdf8',
        `a_t = ${aTanCmS2.toFixed(2)} cm/s²`,
        {
          labelPosition: 'end',
          labelOffset: 10,
        }
      );

      const anLen = Math.max(18, (aNormCmS2 / (omega0 * omega0 * radiusCm)) * (wheelR - 14));
      drawVectorArrow(ctx, px, py, px + nx * anLen, py + ny * anLen, '#f43f5e', `a_n = ${aNormCmS2.toFixed(1)} cm/s²`, {
        labelPosition: 'end',
        labelOffset: 10,
      });
    }

    // Gráfico ω(t) lineal decreciente
    const gX = isCompact ? 46 : w * 0.52;
    const gY = isCompact ? h * 0.58 : 42;
    const gW = isCompact ? w - 64 : w * 0.43;
    const gH = isCompact ? h * 0.31 : h - 98;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.84)' : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (isCompact) {
      ctx.roundRect(10, gY - 26, w - 20, gH + 58, 10);
    } else {
      ctx.roundRect(gX - 42, gY - 26, gW + 58, gH + 62, 10);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = isCompact ? 'bold 10px "JetBrains Mono", monospace' : 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(isCompact ? 'Frenado MCUV: ω(t)' : 'Frenado MCUV: ω(t) hasta detención', isCompact ? 22 : gX, gY - 8);

    const toPxX = (t: number) => gX + (t / stopTimeS) * gW;
    const toPxY = (wVal: number) => gY + gH - (wVal / omega0) * gH;

    if (timeS > 0.1) {
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.18)' : 'rgba(16, 185, 129, 0.15)';
      ctx.beginPath();
      ctx.moveTo(toPxX(0), gY + gH);
      ctx.lineTo(toPxX(0), toPxY(omega0));
      ctx.lineTo(toPxX(timeS), toPxY(omega));
      ctx.lineTo(toPxX(timeS), gY + gH);
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(toPxX(0), toPxY(omega0));
    ctx.lineTo(toPxX(stopTimeS), toPxY(0));
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(toPxX(timeS), toPxY(omega), 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${omega0.toFixed(2)}`, gX - 6, toPxY(omega0) + 4);
    ctx.fillText('0', gX - 6, gY + gH + 3);
    ctx.textAlign = 'center';
    ctx.fillText('0s', gX, gY + gH + 15);
    ctx.fillText('10s', toPxX(stopTimeS / 2), gY + gH + 15);
    ctx.fillText(`${stopTimeS}s`, toPxX(stopTimeS), gY + gH + 15);

    ctx.fillStyle = '#10b981';
    ctx.textAlign = 'right';
    ctx.fillText(`f₀ = ${freq0.toFixed(2)} Hz`, gX + gW, gY + 14);
    ctx.restore();
  }, [isDark, resizeTick, timeS, theta, omega, omega0, freq0, stopTimeS, diameterCm, totalRevs, revs, vCmS, aTanCmS2, aNormCmS2, radiusCm]);

  return (
    <div
      data-sim-container="true"
      className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3"
    >
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs"
      >
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad angular (ω)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(2)} s⁻¹ (ω₀ = 5,34 s⁻¹)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración angular (|γ|)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{Math.abs(gamma).toFixed(3)} s⁻²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración tangencial</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{aTanCmS2.toFixed(2)} cm/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración normal</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aNormCmS2.toFixed(2)} cm/s²</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (timeS >= stopTimeS) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Frenar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTimeS(0);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            t = 0 s (Inicio)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTimeS(stopTimeS);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            t = 20 s (8,5 rev)
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>t={timeS.toFixed(1)} s</span>
          <input
            type="range"
            min={0}
            max={stopTimeS}
            step={0.1}
            value={timeS}
            onChange={(e) => {
              setIsPlaying(false);
              setTimeS(Number(e.target.value));
            }}
            className="w-32 sm:w-44 accent-amber-500"
          />
        </label>
      </div>
    </div>
  );
};
