import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ManWalkingTurntableRimSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: ManWalkingTurntableRimSimulationConfig;
}

export const ManWalkingTurntableRimCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const radiusM = config?.radiusM ?? 2;
  const platInertia = config?.platformInertiaKgM2 ?? 280;
  const manMass = config?.manMassKg ?? 70;
  const defaultV = config?.manGroundSpeedMs ?? 1;

  const [vMan, setVMan] = useState<number>(defaultV);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // L_O = 0 => m * vMan * R - I * omegaPlat = 0
  const omegaMan = vMan / radiusM; // 0.5 s^-1 antihorario wrt suelo
  const omegaPlat = (manMass * vMan * radiusM) / platInertia; // 0.5 s^-1 horario wrt suelo
  const omegaRel = omegaMan + omegaPlat; // 1.0 s^-1
  const tOneLapRel = (2 * Math.PI) / omegaRel; // 2*pi s

  const tClamped = Math.max(0, Math.min(tOneLapRel, timeS));
  const alphaMan = omegaMan * tClamped; // rad recorridos respecto al suelo (hasta pi rad)
  const thetaPlat = omegaPlat * tClamped; // rad girados por la plataforma en sentido opuesto
  const relAngle = alphaMan + thetaPlat;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [vMan]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt * (tOneLapRel / 3.2);
        if (next >= tOneLapRel) {
          setIsPlaying(false);
          return tOneLapRel;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tOneLapRel]);

  const handleReset = () => {
    setIsPlaying(false);
    setVMan(defaultV);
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
      isCompact ? 'Plataforma: ω' : 'Plataforma (L = 0) — ω',
      'plat',
      isCompact ? ` = ${omegaPlat.toFixed(2)} s⁻¹` : ` = ${omegaPlat.toFixed(2)} s⁻¹  |  Δα(suelo) = ${(alphaMan / Math.PI).toFixed(2)}π rad`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const cx = isCompact ? w * 0.5 : w * 0.36;
    const cy = h * 0.54;
    const discR = isCompact ? 95 : 124;

    ctx.save();
    // Eje fijo de referencia (suelo θ=0 a la derecha)
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.4)' : 'rgba(100,116,139,0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + discR + 30, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Plataforma circular
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(14, 165, 233, 0.12)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, discR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Radio pintado en la plataforma (gira en sentido horario = +thetaPlat en canvas Y-abajo)
    const platMarkAng = thetaPlat;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + discR * Math.cos(platMarkAng), cy + discR * Math.sin(platMarkAng));
    ctx.stroke();

    // Arco barrido por el hombre respecto al suelo (antihorario = -alphaMan en canvas Y-abajo)
    if (alphaMan > 0.02) {
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, discR + 14, 0, -alphaMan, true);
      ctx.stroke();
    }

    // Arco barrido por la marca de la plataforma respecto al suelo
    if (thetaPlat > 0.02) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, discR * 0.45, 0, thetaPlat, false);
      ctx.stroke();
    }

    // Posición del hombre en el borde (antihorario -alphaMan)
    const manAng = -alphaMan;
    const manX = cx + (discR - 6) * Math.cos(manAng);
    const manY = cy + (discR - 6) * Math.sin(manAng);
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(manX, manY, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'O', -12, -10, isDark, 'right', 10.5);
    drawPointDot(ctx, cx + discR * Math.cos(platMarkAng), cy + discR * Math.sin(platMarkAng), '#f59e0b', 'Marca plat.', 10, 12, isDark, 'left', 9.5);

    // Vector velocidad del hombre tangente antihorario
    const tx = Math.sin(manAng);
    const ty = -Math.cos(manAng);
    drawVectorArrow(ctx, manX, manY, manX + tx * 48, manY + ty * 48, '#10b981', `v = ${vMan.toFixed(1)} m/s`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawRotationArc(ctx, cx, cy, discR * 0.68, true, Math.PI * 0.25, Math.PI * 0.45, '#f59e0b');

    if (!isCompact) {
      const gx = w * 0.64;
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Ángulos respecto del Suelo', gx, 74);

      ctx.fillStyle = '#10b981';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(`• Hombre (Δα): ${(alphaMan * 180 / Math.PI).toFixed(0)}° (${(alphaMan / Math.PI).toFixed(2)}π rad)`, gx, 106);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText(`• Plataforma (Δθ): ${(thetaPlat * 180 / Math.PI).toFixed(0)}° opuesto`, gx, 132);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`• Vuelta relativa: ${(relAngle / (2 * Math.PI) * 100).toFixed(0)}% de 2π`, gx, 158);
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`T(1 vuelta s/plat) = ${tOneLapRel.toFixed(2)} s`, gx, 188);
      ctx.restore();
    }
  }, [isDark, resizeTick, alphaMan, thetaPlat, relAngle, omegaPlat, vMan, tOneLapRel]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω plataforma (opuesta)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaPlat.toFixed(3)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω relativa hombre-plat.</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{omegaRel.toFixed(3)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Δα hombre (suelo)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(alphaMan / Math.PI).toFixed(2)}π rad</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t / T</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{tClamped.toFixed(2)} / {tOneLapRel.toFixed(2)} s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tOneLapRel - 0.02) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Caminar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(tOneLapRel);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            1 Vuelta s/ Plataforma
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
              max={Number(tOneLapRel.toFixed(2))}
              step={0.05}
              value={tClamped}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeS(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v={vMan.toFixed(1)} m/s</span>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.5}
              value={vMan}
              onChange={(e) => setVMan(Number(e.target.value))}
              className="w-20 accent-emerald-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
