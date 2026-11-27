import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DiscTwoRadialMassesSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPointDot, drawRotationArc } from './rigidoS3Helpers';

interface Props {
  config?: DiscTwoRadialMassesSimulationConfig;
}

export const DiscTwoRadialMassesCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const M = config?.discMassKg ?? 19;
  const R = config?.discRadiusM ?? 0.5;
  const m1 = config?.mass1Kg ?? 1;
  const L1 = config?.rod1LengthM ?? 1;
  const m2 = config?.mass2Kg ?? 2;
  const L2 = config?.rod2LengthM ?? 2;

  const [thetaDeg, setThetaDeg] = useState<number>(0); // 0° a 90° horario
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const r1 = R + L1; // 1.5 m
  const r2 = R + L2; // 2.5 m
  const Idisc = 0.5 * M * R * R; // 2.375 kg*m^2
  const Isys = Idisc + m1 * r1 * r1 + m2 * r2 * r2; // 17.125 kg*m^2

  const thetaRad = (thetaDeg * Math.PI) / 180;
  // m1 inicia arriba (y1 = +r1), tras rotar horario θ su y1 = r1*cos(θ)
  // m2 inicia a la derecha (y2 = 0), tras rotar horario θ su y2 = -r2*sin(θ)
  const dUg = m1 * g * (r1 * Math.cos(thetaRad) - r1) + m2 * g * (-r2 * Math.sin(thetaRad) - 0);
  const eKinNow = Math.max(0, -dUg);
  const omegaNow = Math.sqrt((2 * eKinNow) / Isys);
  const v2Now = omegaNow * r2;

  const eKinMax = m1 * g * r1 + m2 * g * r2; // 15 + 50 = 65 J
  const omegaFinal = Math.sqrt((2 * eKinMax) / Isys); // 2.755 s^-1
  const v2Final = omegaFinal * r2; // 6.888 m/s

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setThetaDeg((prev) => {
        const next = prev + dt * 52;
        if (next >= 90) {
          setIsPlaying(false);
          return 90;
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
    setThetaDeg(0);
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
      isCompact
        ? `Disco R=0,5m + barras en borde (r₁=1,5m, r₂=2,5m)`
        : `Disco (M=19 kg, R=0,5 m) con dos masas unidas al borde (r₁ = 1,5 m, r₂ = 2,5 m)`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.64;
    const cx = sceneW * 0.42;
    const cy = isCompact ? h * 0.46 : h * 0.48;
    const pxPerM = isCompact ? Math.min(46, w * 0.14) : Math.min(62, h * 0.14);
    const discRpx = R * pxPerM;
    const r1Px = r1 * pxPerM;
    const r2Px = r2 * pxPerM;

    // Disco central
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.14)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, discRpx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Posición angular en coordenadas canvas (θ=0 => m1 arriba (-PI/2), m2 derecha (0))
    const ang1 = -Math.PI / 2 + thetaRad;
    const ang2 = 0 + thetaRad;

    const rim1x = cx + discRpx * Math.cos(ang1);
    const rim1y = cy + discRpx * Math.sin(ang1);
    const m1x = cx + r1Px * Math.cos(ang1);
    const m1y = cy + r1Px * Math.sin(ang1);

    const rim2x = cx + discRpx * Math.cos(ang2);
    const rim2y = cy + discRpx * Math.sin(ang2);
    const m2x = cx + r2Px * Math.cos(ang2);
    const m2y = cy + r2Px * Math.sin(ang2);

    // Trayectorias circulares punteadas
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(100, 116, 139, 0.25)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, r1Px, -Math.PI / 2, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r2Px, 0, Math.PI / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Varillas desde el BORDE del disco
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rim1x, rim1y);
    ctx.lineTo(m1x, m1y);
    ctx.moveTo(rim2x, rim2y);
    ctx.lineTo(m2x, m2y);
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'O', -14, 12, isDark, 'right');
    drawPointDot(ctx, m1x, m1y, '#c084fc', `m₁ (${m1}kg)`, 0, -14, isDark, 'center');
    drawPointDot(ctx, m2x, m2y, '#10b981', `m₂ (${m2}kg)`, 14, -10, isDark, 'left');

    if (omegaNow > 0.15) {
      drawRotationArc(ctx, cx, cy, discRpx + 12, true, -Math.PI * 0.85, Math.PI * 0.65, '#f59e0b');
      const tx2 = -Math.sin(ang2);
      const ty2 = Math.cos(ang2);
      const vLen = Math.min(54, Math.max(20, (v2Now / v2Final) * 54));
      drawVectorArrow(ctx, m2x, m2y, m2x + tx2 * vLen, m2y + ty2 * vLen, '#10b981', `v₂ = ${v2Now.toFixed(2)} m/s`, {
        labelPosition: thetaDeg > 60 ? 'left' : 'below',
        labelOffset: 10,
      });
    }

    if (!isCompact) {
      drawEnergyBarsPanel(
        ctx,
        sceneW + 18,
        56,
        w - sceneW - 36,
        h - 90,
        'Balance Energético (J)',
        [
          { base: '|ΔE', sub: 'PG|', val: eKinNow, color: '#c084fc' },
          { base: 'E', sub: 'c (disco)', val: 0.5 * Idisc * omegaNow * omegaNow, color: '#38bdf8' },
          { base: 'E', sub: 'c (m₁+m₂)', val: 0.5 * (m1 * r1 * r1 + m2 * r2 * r2) * omegaNow * omegaNow, color: '#10b981' },
        ],
        eKinMax,
        'J',
        isDark
      );
    }
  }, [isDark, resizeTick, thetaDeg, thetaRad, R, r1, r2, m1, m2, Idisc, omegaNow, v2Now, v2Final, eKinNow, eKinMax]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Giro horario θ</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{thetaDeg.toFixed(1)}° / 90°</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia Total I(O)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{Isys.toFixed(3)} kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Angular ω</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaNow.toFixed(2)} / {omegaFinal.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez v₂ = ω r₂</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{v2Now.toFixed(2)} / {v2Final.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (thetaDeg >= 89) setThetaDeg(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setThetaDeg(90);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            m₂ abajo (90°)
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
            <span>θ={thetaDeg.toFixed(0)}°</span>
            <input
              type="range"
              min={0}
              max={90}
              step={1}
              value={thetaDeg}
              onChange={(e) => {
                setIsPlaying(false);
                setThetaDeg(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
