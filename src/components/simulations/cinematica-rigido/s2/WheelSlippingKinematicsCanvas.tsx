import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Compass } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { WheelSlippingKinematicsSimulationConfig } from '@/types/cinematica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc } from './rigidoS2Helpers';

interface Props {
  config?: WheelSlippingKinematicsSimulationConfig;
}

export const WheelSlippingKinematicsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultVC = config?.vCenterMs ?? 1;
  const defaultOmega = config?.omegaRadS ?? 5;
  const R = config?.radiusCm ?? 30;
  const dCm = config?.pointPDistCm ?? 20;
  const defaultAlpha = config?.alphaDeg ?? 30;

  const [vCMs, setVCMs] = useState<number>(defaultVC);
  const [omega, setOmega] = useState<number>(defaultOmega);
  const [alphaDeg, setAlphaDeg] = useState<number>(defaultAlpha);
  const [methodMode, setMethodMode] = useState<'cir' | 'superposition'>('cir');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeS, setTimeS] = useState<number>(0);

  const vCCmS = vCMs * 100; // 100 cm/s
  const radAlpha = (alphaDeg * Math.PI) / 180;

  // P en (-d cos α, +d sin α) respecto al centro C; ω = -omega k (horario)
  const vRotPx = omega * dCm * Math.sin(radAlpha); // 5*20*0.5 = 50 cm/s
  const vRotPy = omega * dCm * Math.cos(radAlpha); // 5*20*0.866 = 86.60 cm/s
  const vPx = vCCmS + vRotPx; // 150 cm/s
  const vPy = vRotPy; // 86.60 cm/s
  const vPMag = Math.hypot(vPx, vPy); // 173.21 cm/s (guía: 173.15 cm/s)
  const vPAngleDeg = (Math.atan2(vPy, vPx) * 180) / Math.PI; // 30°

  // Q en (0, -R) respecto al centro C
  const vQx = vCCmS - omega * R; // 100 - 150 = -50 cm/s

  // CIR respecto al centro C: y_CIR = -vC / omega (por debajo de C)
  const cirFromCenterCm = -vCCmS / omega; // -20 cm (10 cm arriba de Q)
  const isPureRolling = Math.abs(vQx) < 0.5;

  const maxSimT = 1.4;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.7;
        if (next >= maxSimT) {
          setIsPlaying(false);
          return maxSimT;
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
    setTimeS(0);
    setVCMs(defaultVC);
    setOmega(defaultOmega);
    setAlphaDeg(defaultAlpha);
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

    const groundY = isCompact ? h * 0.72 : h * 0.74;
    const radPx = isCompact ? Math.min(82, w * 0.25) : Math.min(116, h * 0.27);
    const pxPerCm = radPx / R;

    const startCx = isCompact ? w * 0.42 : w * 0.36;
    const shiftPx = Math.min(isCompact ? w * 0.14 : w * 0.18, (vCMs * 42) * timeS);
    const cx = startCx + shiftPx;
    const cy = groundY - radPx;
    const thetaRot = omega * timeS * 0.55;

    // Título superior
    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isPureRolling
        ? 'Rodadura pura (vQ = 0, CIR en suelo)'
        : isCompact
        ? `Rueda desliza (vQ = ${vQx.toFixed(0)} cm/s)`
        : `Rueda con deslizamiento (vQ = ${vQx.toFixed(0)} cm/s i)`,
      14,
      24
    );
    ctx.restore();

    drawSurfaceWithHatching(ctx, 20, groundY, w - 20, isDark, 'Suelo horizontal fijo (eje x)');

    // Rueda
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(14, 165, 233, 0.08)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Línea horizontal de referencia por el centro para ángulo α
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(cx - radPx, cy);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Radios sutiles giratorios para percepción de giro horario
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.26)' : 'rgba(100, 116, 139, 0.24)';
    ctx.lineWidth = 1.2;
    for (let k = 0; k < 4; k++) {
      const a = thetaRot + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (radPx - 3) * Math.cos(a), cy + (radPx - 3) * Math.sin(a));
      ctx.stroke();
    }

    // Radio R en cuadrante inferior derecho (libre)
    const rAng = Math.PI * 0.22;
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + radPx * Math.cos(rAng), cy + radPx * Math.sin(rAng));
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`R=${R}cm`, cx + radPx * 0.42, cy + radPx * 0.42);
    ctx.restore();

    // Arco de ω horario (⊗)
    drawRotationArc(ctx, cx, cy, radPx + 14, true, -Math.PI * 0.35, Math.PI * 0.38, '#f59e0b');
    ctx.save();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`ω = ${omega} s⁻¹ (⊗)`, cx + radPx + 10, cy - radPx * 0.72);
    ctx.restore();

    // Posición instantánea de P (en el diagrama oficial: ángulo α por encima del semieje -x)
    const pAngleCanvas = Math.PI + radAlpha - (isPlaying ? thetaRot * 0 : 0); // instantáneo en t dado
    const px = cx + dCm * pxPerCm * Math.cos(pAngleCanvas);
    const py = cy + dCm * pxPerCm * Math.sin(pAngleCanvas);

    // Segmento C -> P y arco α
    ctx.save();
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, Math.PI, Math.PI + radAlpha);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`α=${alphaDeg}°`, cx - 28, cy - 10);
    ctx.restore();

    const qx = cx;
    const qy = groundY;
    const cirY = cy - cirFromCenterCm * pxPerCm; // cirFromCenterCm es negativo -> debajo de cy

    if (methodMode === 'cir') {
      // Trazar líneas punteadas desde CIR a P y Q
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cirY);
      ctx.lineTo(px, py);
      ctx.moveTo(cx, cirY);
      ctx.lineTo(qx, qy);
      ctx.stroke();
      ctx.restore();

      const cirLabel = cirY > groundY + 4
        ? `CIR (${Math.abs(cirFromCenterCm).toFixed(1)} cm)`
        : `CIR (${Math.abs(cirFromCenterCm).toFixed(1)} cm bajo C)`;
      if (cirY <= h - 18) {
        drawCirMarker(ctx, cx, cirY, cirLabel, -12, -4, isDark);
      }
    }

    drawPointDot(ctx, cx, cy, '#38bdf8', 'C', 10, -12, isDark, 'left');
    drawPointDot(ctx, px, py, '#10b981', 'P', -12, -8, isDark, 'right');
    drawPointDot(ctx, qx, qy, '#f43f5e', 'Q', 12, -10, isDark, 'left');

    // Flechas de velocidades
    const vScale = isCompact ? 0.42 : 0.56;
    drawVectorArrow(ctx, cx, cy, cx + vCCmS * vScale, cy, '#38bdf8', `v_C = ${vCCmS.toFixed(0)} cm/s`, {
      labelPosition: 'right',
      labelOffset: 10,
    });

    drawVectorArrow(ctx, px, py, px + vPx * vScale, py - vPy * vScale, '#10b981', `v_P = ${vPMag.toFixed(1).replace('.', ',')} cm/s (${vPAngleDeg.toFixed(0)}°)`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    if (Math.abs(vQx) >= 2) {
      drawVectorArrow(ctx, qx, qy - 4, qx + vQx * vScale, qy - 4, '#f43f5e', `v_Q = ${vQx.toFixed(0)} cm/s`, {
        labelPosition: vQx < 0 ? 'left' : 'right',
        labelOffset: 10,
      });
    }

    if (methodMode === 'superposition') {
      drawVectorArrow(ctx, px, py, px + vCCmS * vScale, py, '#38bdf8', 'v_C', {
        dashed: true,
        labelPosition: 'below',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, px + vCCmS * vScale, py, px + vPx * vScale, py - vPy * vScale, '#f59e0b', 'ω×r_{P/C}', {
        dashed: true,
        labelPosition: 'right',
        labelOffset: 10,
      });
    }
  }, [isDark, resizeTick, vCMs, vCCmS, omega, R, dCm, alphaDeg, radAlpha, vPx, vPy, vPMag, vPAngleDeg, vQx, cirFromCenterCm, isPureRolling, methodMode, timeS]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Punto P</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {vPMag.toFixed(2).replace('.', ',')} cm/s ({vPAngleDeg.toFixed(1).replace('.', ',')}°)
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Punto Q (suelo)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">
            {vQx.toFixed(1).replace('.', ',')} cm/s i
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición CIR (desde C)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {cirFromCenterCm.toFixed(1).replace('.', ',')} cm j
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Régimen de Contacto</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {isPureRolling ? 'Sin deslizar' : vQx < 0 ? 'Desliza izq. (ωR > vC)' : 'Desliza der. (vC > ωR)'}
          </span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (timeS >= maxSimT - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Avanzar'}
          </button>
          <button
            onClick={() => setMethodMode((m) => (m === 'cir' ? 'superposition' : 'cir'))}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            {methodMode === 'cir' ? 'Ver vC + ω×r' : 'Ver Método CIR'}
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
            <span>vC={vCMs.toFixed(2)}m/s</span>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.25}
              value={vCMs}
              onChange={(e) => setVCMs(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>ω={omega}s⁻¹</span>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={omega}
              onChange={(e) => setOmega(Number(e.target.value))}
              className="w-16 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>α={alphaDeg}°</span>
            <input
              type="range"
              min={15}
              max={60}
              step={15}
              value={alphaDeg}
              onChange={(e) => setAlphaDeg(Number(e.target.value))}
              className="w-16 accent-purple-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
