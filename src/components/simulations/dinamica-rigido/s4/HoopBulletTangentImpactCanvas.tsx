import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HoopBulletTangentImpactSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: HoopBulletTangentImpactSimulationConfig;
}

export const HoopBulletTangentImpactCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultV = config?.bulletSpeedMs ?? 12;
  const radiusM = config?.radiusM ?? 0.5;

  const [vBullet, setVBullet] = useState<number>(defaultV);
  const [timeS, setTimeS] = useState<number>(-0.4); // t=0 es el impacto
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const tMin = -0.5;
  const tMax = 1.2;
  const tClamped = Math.max(tMin, Math.min(tMax, timeS));
  const postImpact = tClamped >= 0;

  const vCm = postImpact ? vBullet / 2 : 0;
  const omega = postImpact ? vBullet / (3 * radiusM) : 0;
  const theta = postImpact ? omega * tClamped : 0;

  useEffect(() => {
    setTimeS(-0.4);
    setIsPlaying(false);
  }, [vBullet]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.7;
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
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setVBullet(defaultV);
    setTimeS(-0.4);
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
      isCompact ? 'Aro + Bala: v' : 'Aro (m, R) + Bala (m, v) — v',
      'CM',
      isCompact ? ' = v/2' : ' = v/2  |  ω = v/(3R)',
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const hoopR = isCompact ? 62 : 84;
    const scalePxPerM = hoopR / radiusM;
    const impactCenterX = isCompact ? w * 0.42 : w * 0.36;
    const hoopCenterY = h * 0.48;

    // El CM del sistema aro+bala está a R/2 debajo del centro geométrico del aro al instante t=0
    const cmX0 = impactCenterX;
    const cmY0 = hoopCenterY + hoopR * 0.5;
    const dxCm = postImpact ? vCm * tClamped * scalePxPerM * 0.18 : 0;
    const cmX = cmX0 + dxCm;
    const cmY = cmY0;

    // Posición del centro geométrico del aro O y de la bala en rotación antihoraria (-theta en canvas Y-abajo)
    const angleO = -Math.PI / 2 - theta;
    const angleBullet = Math.PI / 2 - theta;
    const oX = postImpact ? cmX + (hoopR * 0.5) * Math.cos(angleO) : impactCenterX;
    const oY = postImpact ? cmY + (hoopR * 0.5) * Math.sin(angleO) : hoopCenterY;
    const bX = postImpact
      ? cmX + (hoopR * 0.5) * Math.cos(angleBullet)
      : impactCenterX + vBullet * tClamped * scalePxPerM * 0.25;
    const bY = postImpact ? cmY + (hoopR * 0.5) * Math.sin(angleBullet) : hoopCenterY + hoopR;

    ctx.save();
    // Línea de trayectoria horizontal de la bala antes del impacto
    ctx.strokeStyle = isDark ? 'rgba(244, 63, 94, 0.35)' : 'rgba(225, 29, 72, 0.30)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(24, hoopCenterY + hoopR);
    ctx.lineTo(w - 24, hoopCenterY + hoopR);
    ctx.stroke();
    ctx.setLineDash([]);

    // Aro (anillo fino)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(oX, oY, hoopR, 0, Math.PI * 2);
    ctx.stroke();

    // Segmento O - Bala (radio de referencia)
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.55)' : 'rgba(100, 116, 139, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(oX, oY);
    ctx.lineTo(bX, bY);
    ctx.stroke();

    // Bala
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(bX, bY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawPointDot(ctx, oX, oY, '#38bdf8', 'O', -10, -10, isDark, 'right', 10.5);
    drawPointDot(ctx, cmX, cmY, '#f59e0b', 'CM', -12, 0, isDark, 'right', 10.5);

    if (!postImpact) {
      drawVectorArrow(ctx, bX, bY, bX + 64, bY, '#f43f5e', `v = ${vBullet.toFixed(1)} m/s`, {
        labelPosition: 'below',
        labelOffset: 12,
      });
    } else {
      drawVectorArrow(ctx, cmX, cmY, cmX + 60, cmY, '#10b981', `v_CM = ${vCm.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 12,
      });
      drawRotationArc(ctx, cmX, cmY, hoopR * 0.45, false, Math.PI * 0.25, Math.PI * 0.65, '#f59e0b');
      drawTextWithSub(ctx, 'ω', '', ` = ${omega.toFixed(1)} s⁻¹`, cmX + hoopR * 0.55, cmY - hoopR * 0.35, '#f59e0b', 10.5, 'left');
    }

    // Explicación geométrica en escritorio
    if (!isCompact) {
      const gx = w * 0.64;
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Choque Plástico sin Vínculos', gx, 70);

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '10.5px "JetBrains Mono", monospace';
      ctx.fillText('1) Nuevo CM a R/2 debajo de O', gx, 100);
      ctx.fillText('2) I(CM) = mR² + m(R/2)² + m(R/2)²', gx, 124);
      ctx.fillText('   ⇒ I(CM) = (3/2) mR²', gx, 144);
      ctx.fillText('3) L(CM) = m·v·(R/2) = I(CM)·ω', gx, 170);
      ctx.fillText('   ⇒ ω = v / (3R)', gx, 190);
      ctx.fillText('4) P: m·v = 2m·v(CM) ⇒ v(CM)=v/2', gx, 216);
      ctx.restore();
    }
  }, [isDark, resizeTick, tClamped, postImpact, vBullet, vCm, omega, theta, radiusM]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fase del choque</span>
          <span className={`font-bold ${postImpact ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {postImpact ? 'Post-choque (adherida)' : 'Pre-choque'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">v_CM = v / 2</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vCm.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω = v / (3R)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia sistema I_CM</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">1,5 mR²</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tMax - 0.02) setTimeS(-0.4);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Impactar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(0.05);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Instante de Impacto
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
              min={tMin}
              max={tMax}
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
            <span>v={vBullet} m/s</span>
            <input
              type="range"
              min={6}
              max={24}
              step={3}
              value={vBullet}
              onChange={(e) => setVBullet(Number(e.target.value))}
              className="w-20 accent-rose-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
