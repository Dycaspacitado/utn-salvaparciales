import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DiscRodMassSwingSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPointDot, drawRotationArc } from './rigidoS3Helpers';

interface Props {
  config?: DiscRodMassSwingSimulationConfig;
}

export const DiscRodMassSwingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultI0 = config?.discInertiaKgM2 ?? 2;
  const defaultM = config?.massKg ?? 1;
  const defaultL = config?.rodLengthM ?? 1.5;
  const g = config?.gMs2 ?? 10;

  const [I0, setI0] = useState<number>(defaultI0);
  const [m, setM] = useState<number>(defaultM);
  const [L, setL] = useState<number>(defaultL);
  const [thetaDeg, setThetaDeg] = useState<number>(0); // 0° horizontal, 90° vertical inferior
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const Isys = I0 + m * L * L;
  const dropY = L * Math.sin(thetaRad);
  const omegaNow = Math.sqrt((2 * m * g * dropY) / Isys);
  const vNow = omegaNow * L;
  const vBottom = Math.sqrt((2 * m * g * Math.pow(L, 3)) / Isys);

  const eMax = m * g * L;
  const ePot = m * g * (L - dropY);
  const eRotDisc = 0.5 * I0 * omegaNow * omegaNow;
  const eKinMass = 0.5 * m * vNow * vNow;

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
    setI0(defaultI0);
    setM(defaultM);
    setL(defaultL);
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
        ? `Disco I₀ + masa m a distancia L`
        : `Disco (I₀) con barra sin masa (L) y masa puntual m — Péndulo físico`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.63;
    const cx = sceneW * 0.36;
    const cy = isCompact ? h * 0.36 : h * 0.38;
    const discR = isCompact ? 38 : 50;
    const armPx = isCompact ? Math.min(w * 0.42, 132) : Math.min(sceneW * 0.46, 170);

    // Trayectoria punteada de m desde horizontal hasta vertical inferior
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.30)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, armPx, 0, Math.PI / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Disco
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(14, 165, 233, 0.12)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, discR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Radios del disco girando
    for (let k = 0; k < 4; k++) {
      const a = thetaRad + (k * Math.PI) / 2;
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + discR * Math.cos(a), cy + discR * Math.sin(a));
      ctx.stroke();
    }
    ctx.restore();

    // Barra sin masa de longitud L hasta masa m
    const mx = cx + armPx * Math.cos(thetaRad);
    const my = cy + armPx * Math.sin(thetaRad);
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(mx, my);
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'O', -14, -12, isDark, 'right');
    drawPointDot(ctx, mx, my, '#10b981', `m (${m.toFixed(1)}kg)`, 12, -10, isDark, 'left');

    if (omegaNow > 0.15) {
      drawRotationArc(ctx, cx, cy, discR * 0.65, true, -Math.PI * 0.9, Math.PI * 0.7, '#f59e0b');
      // Velocidad tangencial v = ωL
      const tx = -Math.sin(thetaRad);
      const ty = Math.cos(thetaRad);
      const vLen = Math.min(54, Math.max(18, (vNow / Math.max(1, vBottom)) * 54));
      drawVectorArrow(ctx, mx, my, mx + tx * vLen, my + ty * vLen, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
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
        'Energía Mecánica (J)',
        [
          { base: 'E', sub: 'PG (m)', val: ePot, color: '#c084fc' },
          { base: 'E', sub: 'c (disco)', val: eRotDisc, color: '#38bdf8' },
          { base: 'E', sub: 'c (masa m)', val: eKinMass, color: '#10b981' },
        ],
        eMax,
        'J',
        isDark
      );
    }
  }, [isDark, resizeTick, I0, m, L, thetaDeg, thetaRad, omegaNow, vNow, vBottom, eMax, ePot, eRotDisc, eKinMass]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ángulo θ (0°→90°)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{thetaDeg.toFixed(1)}°</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia Total I</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{Isys.toFixed(2)} kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. Angular ω</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omegaNow.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez v = ωL</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} / {vBottom.toFixed(2)} m/s</span>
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
            Vertical inferior (90°)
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
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>L={L.toFixed(1)}m</span>
            <input
              type="range"
              min={0.5}
              max={3}
              step={0.5}
              value={L}
              onChange={(e) => setL(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
