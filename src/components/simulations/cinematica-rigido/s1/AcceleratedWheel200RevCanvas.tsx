import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { AcceleratedWheel200RevSimulationConfig } from '@/types/cinematica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: AcceleratedWheel200RevSimulationConfig;
}

const PI_UTN = 3.14;

export const AcceleratedWheel200RevCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const diameterCm = config?.diameterCm ?? 20;
  const initialRpm = config?.initialRpm ?? 120;
  const totalRevs = config?.revolutions ?? 200;
  const durationS = config?.durationS ?? 20;

  const radiusM = diameterCm / 200; // 0.10 m
  const omega0 = (2 * PI_UTN * initialRpm) / 60; // 12.56 s^-1
  const deltaTheta = 2 * PI_UTN * totalRevs; // 1256 rad
  const gamma = (2 * (deltaTheta - omega0 * durationS)) / (durationS * durationS); // 5.024 s^-2
  const omegaFinal = omega0 + gamma * durationS; // 113.04 s^-1
  const omega500 = (2 * PI_UTN * 500) / 60; // 52.333 s^-1
  const t500 = (omega500 - omega0) / gamma; // ~7.917 s

  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [diameterCm, initialRpm, totalRevs, durationS]);

  const omega = omega0 + gamma * timeS;
  const freqRpm = (omega * 60) / (2 * PI_UTN);
  const theta = omega0 * timeS + 0.5 * gamma * timeS * timeS;
  const revs = theta / (2 * PI_UTN);
  const vEdge = omega * radiusM;
  const aTan = gamma * radiusM;
  const aNorm = omega * omega * radiusM;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const simSpeed = 2.0; // 10 s reales = 20 s físicos

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * simSpeed;
        if (next >= durationS) {
          setIsPlaying(false);
          return durationS;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, durationS]);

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
    const cy = isCompact ? h * 0.31 : h * 0.50;
    const wheelR = isCompact ? Math.min(w * 0.21, h * 0.16) : Math.min(w * 0.18, h * 0.26);

    // Rueda de 20 cm
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(224, 242, 254, 0.75)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rayos girando según ángulo visual mod 2pi
    const visualAng = -(theta % (Math.PI * 2));
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.42)';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 6; k++) {
      const a = visualAng + (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + wheelR * Math.cos(a), cy + wheelR * Math.sin(a));
      ctx.stroke();
    }

    // Centro O
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Punto del borde P (a ángulo fijo en visual para legibilidad, o rotando suavemente)
    const pAngle = visualAng;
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
    ctx.fillText(`D = ${diameterCm} cm  |  n = ${revs.toFixed(1)} vueltas`, cx, cy + wheelR + 26);
    ctx.restore();

    // Vectores en el punto del borde: v, at (constante) y an (crece con w^2)
    const tx = Math.sin(pAngle);
    const ty = -Math.cos(pAngle);
    const nx = -Math.cos(pAngle);
    const ny = -Math.sin(pAngle);

    const vLen = Math.min(72, Math.max(24, (vEdge / 12) * 68));
    drawVectorArrow(ctx, px, py, px + tx * vLen, py + ty * vLen, '#10b981', `v = ${vEdge.toFixed(2)} m/s`, {
      labelPosition: 'end',
      labelOffset: 10,
    });

    // at paralelo a v, desplazado levemente hacia afuera para no colisionar
    const outX = Math.cos(pAngle) * 8;
    const outY = Math.sin(pAngle) * 8;
    drawVectorArrow(
      ctx,
      px + outX,
      py + outY,
      px + outX + tx * 28,
      py + outY + ty * 28,
      '#38bdf8',
      `a_t = ${aTan.toFixed(2)} m/s²`,
      {
        labelPosition: 'end',
        labelOffset: 10,
      }
    );

    const anLen = Math.min(wheelR - 10, Math.max(20, Math.sqrt(aNorm / 1300) * (wheelR - 12)));
    drawVectorArrow(ctx, px, py, px + nx * anLen, py + ny * anLen, '#f43f5e', `a_n = ${aNorm.toFixed(1)} m/s²`, {
      labelPosition: 'end',
      labelOffset: 10,
    });

    // Gráfico ω(t) en r.p.m. y rad/s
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
    ctx.fillText(isCompact ? 'MCUV: ω(t) y f(t)' : 'MCUV: ω(t) lineal y f(t) en r.p.m.', isCompact ? 22 : gX, gY - 8);

    const toPxX = (t: number) => gX + (t / durationS) * gW;
    const toPxY = (wVal: number) => gY + gH - (wVal / omegaFinal) * gH;

    // Ejes
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    // Área sombreada
    if (timeS > 0.1) {
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.18)' : 'rgba(245, 158, 11, 0.15)';
      ctx.beginPath();
      ctx.moveTo(toPxX(0), gY + gH);
      ctx.lineTo(toPxX(0), toPxY(omega0));
      ctx.lineTo(toPxX(timeS), toPxY(omega));
      ctx.lineTo(toPxX(timeS), gY + gH);
      ctx.closePath();
      ctx.fill();
    }

    // Recta ω(t)
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(toPxX(0), toPxY(omega0));
    ctx.lineTo(toPxX(durationS), toPxY(omegaFinal));
    ctx.stroke();

    // Hito 500 rpm
    const x500 = toPxX(t500);
    const y500 = toPxY(omega500);
    ctx.strokeStyle = '#a855f7';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x500, gY + gH);
    ctx.lineTo(x500, y500);
    ctx.lineTo(gX, y500);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#a855f7';
    ctx.beginPath();
    ctx.arc(x500, y500, 4, 0, Math.PI * 2);
    ctx.fill();

    // Cursor actual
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
    ctx.fillText(`${omegaFinal.toFixed(0)}`, gX - 6, toPxY(omegaFinal) + 4);
    ctx.fillText(`${omega0.toFixed(1)}`, gX - 6, toPxY(omega0) + 4);
    ctx.textAlign = 'center';
    ctx.fillText('0s', gX, gY + gH + 15);
    ctx.fillText(`${t500.toFixed(1)}s`, x500, gY + gH + 15);
    ctx.fillText(`${durationS}s`, toPxX(durationS), gY + gH + 15);

    ctx.fillStyle = '#a855f7';
    ctx.textAlign = 'left';
    ctx.fillText(`500 rpm en t=${t500.toFixed(2)} s`, gX + 8, gY + 14);
    ctx.restore();
  }, [isDark, resizeTick, timeS, theta, omega, omega0, omegaFinal, omega500, t500, durationS, diameterCm, revs, vEdge, aTan, aNorm]);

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
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(2)} s⁻¹ ({freqRpm.toFixed(0)} rpm)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad borde (v)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vEdge.toFixed(3)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleraciones (an / at)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aNorm.toFixed(1)} / {aTan.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración angular (γ)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{gamma.toFixed(3)} s⁻² (t={timeS.toFixed(1)}s)</span>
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
              if (timeS >= durationS) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Acelerar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTimeS(t500);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30 hover:bg-purple-500/25 transition-colors"
          >
            500 rpm ({t500.toFixed(2)} s)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTimeS(durationS);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            t = 20 s (200 rev)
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
            max={durationS}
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
