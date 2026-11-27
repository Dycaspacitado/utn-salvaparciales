import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HoopTopSpringInclineSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPointDot, drawSpring } from './rigidoS3Helpers';

interface Props {
  config?: HoopTopSpringInclineSimulationConfig;
}

export const HoopTopSpringInclineCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const weightN = config?.weightN ?? 20;
  const g = 10;
  const m = weightN / g; // 2 kg
  const angleDeg = config?.angleDeg ?? 37;
  const sinA = angleDeg === 37 ? 0.6 : Math.sin((angleDeg * Math.PI) / 180);
  const cosA = angleDeg === 37 ? 0.8 : Math.cos((angleDeg * Math.PI) / 180);
  const defaultV0 = config?.v0Ms ?? 1;
  const k = config?.kNm ?? 100;
  const x0 = config?.x0M ?? 0.2;

  const [v0, setV0] = useState<number>(defaultV0);
  const [frac, setFrac] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // 50*xM^2 - 6*xM - (0.5*k*x0^2 + m*v0^2 - 0.5*m*g*sinA*x0) = 0
  const e0 = m * v0 * v0 + 0.5 * k * x0 * x0; // 2 + 2 = 4 J
  const cConst = e0 - 0.5 * weightN * sinA * x0; // 4 - 1.2 = 2.8 J
  const bSlope = 0.5 * weightN * sinA; // 6 N
  const aQuad = 0.5 * k; // 50 N/m
  const xMax = (bSlope + Math.sqrt(bSlope * bSlope + 4 * aQuad * cConst)) / (2 * aQuad); // 0.3041 m

  const xNow = x0 + frac * (xMax - x0);
  const sCmNow = (xNow - x0) / 2;
  const kNow = Math.max(0, e0 + bSlope * (xNow - x0) - 0.5 * k * (xNow * xNow - x0 * x0));
  const vNow = Math.sqrt(kNow / m);
  const ePeNow = 0.5 * k * xNow * xNow;

  useEffect(() => {
    setFrac(0);
    setIsPlaying(false);
  }, [v0]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setFrac((prev) => {
        const next = prev + dt * 0.45;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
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
    setV0(defaultV0);
    setFrac(0);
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
      isCompact ? `Aro con resorte en borde superior (xM=${xMax.toFixed(3)} m)` : `Aro rodando plano abajo con resorte en el tope superior (Δx = 2 Δs)`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.65;
    const topX = isCompact ? 34 : 52;
    const topY = isCompact ? h * 0.30 : h * 0.28;
    const rampLen = isCompact ? Math.min(w - 76, 260) : Math.min(sceneW - 92, 390);
    const ux = cosA;
    const uy = sinA;
    const nx = sinA;
    const ny = -cosA;
    const botX = topX + rampLen * ux;
    const botY = topY + rampLen * uy;

    // Rampa inclinada (polígono)
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.36)' : 'rgba(203, 213, 225, 0.55)';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.lineTo(botX, botY);
    ctx.lineTo(topX, botY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${angleDeg}°`, botX - 28, botY - 8);
    ctx.restore();

    // Aro bajando
    const hoopR = isCompact ? 24 : 30;
    const sPx = (isCompact ? 84 : 112) + frac * (rampLen - (isCompact ? 132 : 172));
    const contactX = topX + sPx * ux;
    const contactY = topY + sPx * uy;
    const cx = contactX + nx * hoopR;
    const cy = contactY + ny * hoopR;
    const topRimX = cx + nx * hoopR;
    const topRimY = cy + ny * hoopR;

    // Anclaje fijo del resorte paralelo al borde superior
    const anchorX = topX + nx * (hoopR * 2);
    const anchorY = topY + ny * (hoopR * 2);
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(anchorX - nx * 16, anchorY - ny * 16);
    ctx.lineTo(anchorX + nx * 16, anchorY + ny * 16);
    ctx.stroke();
    ctx.restore();

    drawSpring(ctx, anchorX, anchorY, topRimX, topRimY, 7, 6, '#c084fc');

    // Aro
    const theta = frac * 5;
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, hoopR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + hoopR * Math.cos(theta), cy + hoopR * Math.sin(theta));
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', 0, 14, isDark, 'center');
    drawPointDot(ctx, topRimX, topRimY, '#c084fc', 'Tope (v=2vCM)', 0, -14, isDark, 'center');

    if (vNow > 0.08) {
      drawVectorArrow(ctx, cx, cy, cx + ux * 38, cy + uy * 38, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'right',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawEnergyBarsPanel(
        ctx,
        sceneW + 18,
        56,
        w - sceneW - 36,
        h - 90,
        'Conservación EM (J)',
        [
          { base: 'E', sub: 'c (tras+rot)', val: kNow, color: '#10b981' },
          { base: 'E', sub: 'PE resorte', val: ePeNow, color: '#c084fc' },
          { base: 'ΔE', sub: 'PG bajada', val: bSlope * (xNow - x0), color: '#38bdf8' },
        ],
        Math.max(ePeNow, 5),
        'J',
        isDark
      );
    }
  }, [isDark, resizeTick, frac, angleDeg, sinA, cosA, xMax, xNow, kNow, vNow, ePeNow, bSlope, x0]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Alargamiento x</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{xNow.toFixed(3)} / {xMax.toFixed(3)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Avance CM Δs</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{sCmNow.toFixed(3)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez v(CM)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Elástica</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{ePeNow.toFixed(2)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (frac >= 0.99) setFrac(0);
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
              setFrac(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Detención (xM)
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
            <span>Avance={(frac * 100).toFixed(0)}%</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={frac}
              onChange={(e) => {
                setIsPlaying(false);
                setFrac(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₀={v0.toFixed(1)} m/s</span>
            <input
              type="range"
              min={0.5}
              max={2.5}
              step={0.5}
              value={v0}
              onChange={(e) => setV0(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
