import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DiscTangentialImpulseSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: DiscTangentialImpulseSimulationConfig;
}

export const DiscTangentialImpulseCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const radiusM = config?.radiusM ?? 0.2;
  const defaultW0 = config?.omega0RadS ?? 20;
  const defaultWf = config?.omegaFRadS ?? 100;
  const defaultF = config?.forceN ?? 30;
  const defaultDt = config?.durationS ?? 1;

  const [forceN, setForceN] = useState<number>(defaultF);
  const [durationS, setDurationS] = useState<number>(defaultDt);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Momento de inercia fijo del disco del problema (para defaults: I = 0.075 kg m^2)
  const inertia = (defaultF * radiusM * defaultDt) / Math.max(1, defaultWf - defaultW0);
  const impulseAng = forceN * radiusM * durationS;
  const gamma = (forceN * radiusM) / inertia;
  const tClamped = Math.min(durationS, Math.max(0, timeS));
  const omegaNow = defaultW0 + gamma * tClamped;
  const omegaEnd = defaultW0 + gamma * durationS;
  const angMomNow = inertia * omegaNow;
  const thetaVisual = (defaultW0 * tClamped + 0.5 * gamma * tClamped * tClamped) * 0.18;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [forceN, durationS]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt * (durationS / 2.2);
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
    setForceN(defaultF);
    setDurationS(defaultDt);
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

    drawTextWithSub(
      ctx,
      isCompact ? 'Impulso Angular: I' : 'Disco horizontal liso — I',
      'MF',
      isCompact ? ` = ${impulseAng.toFixed(1)} N·m·s` : ` = F·R·Δt = ${impulseAng.toFixed(2)} N·m·s`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const cx = isCompact ? w * 0.48 : w * 0.32;
    const cy = h * 0.53;
    const discR = isCompact ? 82 : 106;

    ctx.save();
    // Mesa horizontal sutil
    ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.45)' : 'rgba(226, 232, 240, 0.55)';
    ctx.beginPath();
    ctx.arc(cx, cy, discR + 26, 0, Math.PI * 2);
    ctx.fill();

    // Disco
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.14)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, discR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Radios de referencia rotatorios (horario)
    ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 6; k++) {
      const ang = thetaVisual + (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (discR - 3) * Math.cos(ang), cy + (discR - 3) * Math.sin(ang));
      ctx.stroke();
    }

    // Cota radio R horizontal
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + discR, cy);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`R = ${radiusM.toFixed(1)} m`, cx + discR * 0.5, cy - 10);
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'O', -12, -10, isDark, 'right');

    // Arco de rotación horario ω
    drawRotationArc(ctx, cx, cy, discR * 0.58, true, -Math.PI * 0.85, Math.PI * 0.6, '#10b981');
    drawTextWithSub(ctx, 'ω', '', ` = ${omegaNow.toFixed(1)} s⁻¹`, cx, cy - discR * 0.68, '#10b981', 11, 'center');

    // Fuerza tangencial F en borde superior hacia la derecha (genera torque horario)
    const fLen = Math.max(48, Math.min(96, forceN * 2.4));
    drawVectorArrow(ctx, cx, cy - discR, cx + fLen, cy - discR, '#f43f5e', `F = ${forceN} N`, {
      labelPosition: 'end',
      labelOffset: 12,
    });

    // Gráfico ω(t) en panel derecho (escritorio)
    if (!isCompact) {
      const gx0 = w * 0.62;
      const gw = w - gx0 - 30;
      const gyTop = 78;
      const gyBot = h * 0.78;
      const gh = gyBot - gyTop;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Teorema del Impulso Angular', gx0, 52);

      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gx0, gyTop);
      ctx.lineTo(gx0, gyBot);
      ctx.lineTo(gx0 + gw, gyBot);
      ctx.stroke();

      const maxWPlot = Math.max(120, omegaEnd * 1.1);
      const y0Plot = gyBot - (defaultW0 / maxWPlot) * (gh - 18);
      const yfPlot = gyBot - (omegaEnd / maxWPlot) * (gh - 18);

      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(gx0, y0Plot);
      ctx.lineTo(gx0 + gw - 16, yfPlot);
      ctx.stroke();

      const curX = gx0 + (durationS > 0 ? (tClamped / durationS) * (gw - 16) : 0);
      const curY = gyBot - (omegaNow / maxWPlot) * (gh - 18);
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(curX, curY, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`ω₀=${defaultW0}`, gx0 - 8, y0Plot);
      ctx.fillText(`ωf=${omegaEnd.toFixed(0)}`, gx0 - 8, yfPlot);
      ctx.textAlign = 'center';
      ctx.fillText(`Δt = ${durationS.toFixed(1)} s`, gx0 + gw - 30, gyBot + 18);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`I = ΔL / Δω = ${inertia.toFixed(3)} kg·m²`, gx0 + gw * 0.5, gyBot + 42);
      ctx.restore();
    }
  }, [isDark, resizeTick, tClamped, durationS, forceN, omegaNow, omegaEnd, thetaVisual, impulseAng, inertia, defaultW0, radiusM]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Impulso Angular I_MF</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{impulseAng.toFixed(2)} N·m·s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia I del disco</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{inertia.toFixed(3)} kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω(t) horario</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{omegaNow.toFixed(1)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento cinético |L|</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{angMomNow.toFixed(2)} kg·m²/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= durationS - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Aplicar Impulso'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(durationS);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Final del Impulso (Δt)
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
            <span>t={tClamped.toFixed(2)}s</span>
            <input
              type="range"
              min={0}
              max={durationS}
              step={0.02}
              value={tClamped}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeS(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>F={forceN}N</span>
            <input
              type="range"
              min={15}
              max={60}
              step={5}
              value={forceN}
              onChange={(e) => setForceN(Number(e.target.value))}
              className="w-16 accent-rose-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Δt={durationS.toFixed(1)}s</span>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.5}
              value={durationS}
              onChange={(e) => setDurationS(Number(e.target.value))}
              className="w-16 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
