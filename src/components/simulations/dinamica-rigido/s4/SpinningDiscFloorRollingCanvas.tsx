import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SpinningDiscFloorRollingSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: SpinningDiscFloorRollingSimulationConfig;
}

export const SpinningDiscFloorRollingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const radiusM = config?.radiusM ?? 0.5;
  const massKg = config?.massKg ?? 5;
  const defaultW0 = config?.omega0RadS ?? 6;
  const defaultMu = config?.muK ?? 0.2;

  const [omega0, setOmega0] = useState<number>(defaultW0);
  const [muK, setMuK] = useState<number>(defaultMu);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const frSlip = muK * massKg * g;
  const aCm = frSlip / massKg; // muK * g = 2 m/s^2
  const gammaSlip = (2 * frSlip) / (massKg * radiusM); // 8 s^-2
  const tStar = (omega0 * radiusM) / (aCm + gammaSlip * radiusM); // 0.5 s
  const vRoll = aCm * tStar; // 1 m/s
  const omegaRoll = vRoll / radiusM; // 2 s^-1
  const tMax = Math.max(1.2, tStar * 2.4);

  const tClamped = Math.max(0, Math.min(tMax, timeS));
  const isSlipping = tClamped < tStar - 1e-4;
  const vNow = isSlipping ? aCm * tClamped : vRoll;
  const omegaNow = isSlipping ? omega0 - gammaSlip * tClamped : omegaRoll;
  const frNow = isSlipping ? frSlip : 0;

  const xNow = isSlipping
    ? 0.5 * aCm * tClamped * tClamped
    : 0.5 * aCm * tStar * tStar + vRoll * (tClamped - tStar);
  const thetaNow = isSlipping
    ? omega0 * tClamped - 0.5 * gammaSlip * tClamped * tClamped
    : omega0 * tStar - 0.5 * gammaSlip * tStar * tStar + omegaRoll * (tClamped - tStar);

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [omega0, muK]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.55;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tMax]);

  const handleReset = () => {
    setIsPlaying(false);
    setOmega0(defaultW0);
    setMuK(defaultMu);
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
      isCompact
        ? (isSlipping ? 'Patinamiento (t < t*)' : 'Rodadura Pura (t ≥ t*)')
        : (isSlipping ? 'Fase a) Patinamiento (fr = μc·N)' : 'Fase b) Rodadura Pura (fr = 0)'),
      '',
      isCompact ? '' : `  |  t* = ${tStar.toFixed(2)} s`,
      16,
      24,
      isSlipping ? '#f43f5e' : '#10b981',
      isCompact ? 9.5 : 12,
      'left'
    );

    const sceneW = isCompact ? w : w * 0.58;
    const groundY = isCompact ? h * 0.68 : h * 0.72;
    const discR = isCompact ? 50 : 64;
    const xMaxMeters = 0.5 * aCm * tStar * tStar + vRoll * (tMax - tStar);
    const padX = discR + 24;
    const trackPx = Math.max(80, sceneW - padX * 2);
    const cx = padX + (xMaxMeters > 0 ? (xNow / xMaxMeters) * trackPx : 0);
    const cy = groundY - discR;

    drawSurfaceWithHatching(ctx, 16, groundY, sceneW - 12, isDark, `Piso horizontal (μc = ${muK.toFixed(2)})`);

    // Disco
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.14)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, discR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) {
      const a = thetaNow + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (discR - 3) * Math.cos(a), cy + (discR - 3) * Math.sin(a));
      ctx.stroke();
    }
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', 0, -14, isDark, 'center', 10.5);
    drawRotationArc(ctx, cx, cy, discR * 0.58, true, -Math.PI * 0.75, Math.PI * 0.65, '#f59e0b');
    drawTextWithSub(ctx, 'ω', '', ` = ${omegaNow.toFixed(2)} s⁻¹`, cx, cy - discR - 18, '#f59e0b', 10.5, 'center');

    if (vNow > 0.05) {
      drawVectorArrow(ctx, cx, cy, cx + Math.max(24, vNow * 42), cy, '#10b981', `v_CM = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'right',
        labelOffset: 10,
      });
    }
    if (isSlipping) {
      drawVectorArrow(ctx, cx, groundY, cx + 52, groundY, '#f43f5e', `f_r = ${frNow.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    // Gráfico v_CM(t) y ωR(t) en escritorio
    if (!isCompact) {
      const gx0 = sceneW + 34;
      const gw = w - gx0 - 26;
      const gyTop = 76;
      const gyBot = groundY;
      const gh = gyBot - gyTop;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Convergencia a Rodadura (v = ω·R)', gx0, 52);

      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gx0, gyTop);
      ctx.lineTo(gx0, gyBot);
      ctx.lineTo(gx0 + gw, gyBot);
      ctx.stroke();

      const maxV = Math.max(omega0 * radiusM * 1.15, 2);
      const tStarX = gx0 + (tStar / tMax) * (gw - 12);
      const vRollY = gyBot - (vRoll / maxV) * (gh - 12);
      const w0RY = gyBot - ((omega0 * radiusM) / maxV) * (gh - 12);
      const endX = gx0 + gw - 12;

      // Curva ωR(t)
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(gx0, w0RY);
      ctx.lineTo(tStarX, vRollY);
      ctx.lineTo(endX, vRollY);
      ctx.stroke();

      // Curva v_CM(t)
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(gx0, gyBot);
      ctx.lineTo(tStarX, vRollY);
      ctx.lineTo(endX, vRollY);
      ctx.stroke();

      // Línea punteada t*
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(tStarX, gyTop);
      ctx.lineTo(tStarX, gyBot);
      ctx.stroke();
      ctx.setLineDash([]);

      // Marcador actual
      const curX = gx0 + (tClamped / tMax) * (gw - 12);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(curX, gyBot - (vNow / maxV) * (gh - 12), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(curX, gyBot - ((omegaNow * radiusM) / maxV) * (gh - 12), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`ωR (0)=${(omega0 * radiusM).toFixed(1)}`, gx0 + 6, w0RY - 8);
      ctx.fillStyle = '#38bdf8';
      ctx.textAlign = 'center';
      ctx.fillText(`t*=${tStar.toFixed(2)}s`, tStarX, gyBot + 16);
      ctx.fillStyle = '#10b981';
      ctx.fillText(`v=${vRoll.toFixed(2)} m/s`, (tStarX + endX) * 0.5, vRollY - 12);
      ctx.restore();
    }
  }, [isDark, resizeTick, isSlipping, tStar, tMax, tClamped, muK, xNow, thetaNow, omegaNow, omega0, radiusM, vNow, vRoll, aCm, frNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t / t*</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{tClamped.toFixed(2)} / {tStar.toFixed(2)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">v_CM vs ω·R</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} / {(omegaNow * radiusM).toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Angular ω</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaNow.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rozamiento fᵣ</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{frNow.toFixed(1)} N</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tMax - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rodar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(tStar);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Inicio Rodadura (t*)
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
              max={Number(tMax.toFixed(2))}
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
            <span>μc={muK.toFixed(2)}</span>
            <input
              type="range"
              min={0.1}
              max={0.5}
              step={0.05}
              value={muK}
              onChange={(e) => setMuK(Number(e.target.value))}
              className="w-16 accent-rose-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>ω₀={omega0}</span>
            <input
              type="range"
              min={3}
              max={12}
              step={1}
              value={omega0}
              onChange={(e) => setOmega0(Number(e.target.value))}
              className="w-16 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
