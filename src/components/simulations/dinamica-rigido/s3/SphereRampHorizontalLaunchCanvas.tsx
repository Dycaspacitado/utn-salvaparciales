import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SphereRampHorizontalLaunchSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: SphereRampHorizontalLaunchSimulationConfig;
}

export const SphereRampHorizontalLaunchCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultHa = config?.heightAM ?? 54;
  const defaultHb = config?.heightBM ?? 14;
  const g = config?.gMs2 ?? 10;

  const [heightA, setHeightA] = useState<number>(defaultHa);
  const [heightB, setHeightB] = useState<number>(defaultHb);
  const [phase, setPhase] = useState<number>(0); // 0..0.5 rampa A->B, 0.5..1 vuelo B->C
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const deltaH = Math.max(1, heightA - heightB);
  const vB = Math.sqrt((10 * g * deltaH) / 7); // 23.905 m/s
  const tFlight = Math.sqrt((2 * heightB) / g); // 1.6733 s
  const dExact = vB * tFlight; // 40.00 m (guía: 39,9 m por redondeos)

  const inRamp = phase <= 0.5;
  const uRamp = inRamp ? phase * 2 : 1;
  const uFlight = inRamp ? 0 : (phase - 0.5) * 2;
  const tNowFlight = uFlight * tFlight;
  const xFlyNow = vB * tNowFlight;
  const yNow = inRamp
    ? heightA - deltaH * Math.sin((uRamp * Math.PI) / 2)
    : Math.max(0, heightB - 0.5 * g * tNowFlight * tNowFlight);
  const vxNow = inRamp ? vB * Math.sqrt(uRamp) : vB;
  const vyNow = inRamp ? 0 : -g * tNowFlight;

  useEffect(() => {
    setPhase(0);
    setIsPlaying(false);
  }, [heightA, heightB]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((prev) => {
        const next = prev + dt * 0.36;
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
    setHeightA(defaultHa);
    setHeightB(defaultHb);
    setPhase(0);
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
      isCompact ? `Esfera A(${heightA}m)→B(${heightB}m) | d=${dExact.toFixed(1)}m` : `Esfera maciza: rodadura A→B y tiro horizontal desde B (hB = ${heightB} m)`,
      14,
      24
    );
    ctx.restore();

    const groundY = isCompact ? h * 0.80 : h * 0.82;
    const topMargin = 54;
    const maxPhysH = Math.max(20, heightA);
    const scaleY = (groundY - topMargin) / maxPhysH;
    const xA = isCompact ? 34 : 52;
    const xB = isCompact ? w * 0.42 : w * 0.38;
    const xLand = w - (isCompact ? 36 : 56);
    const scaleX = (xLand - xB) / Math.max(10, dExact);

    const yA = groundY - heightA * scaleY;
    const yB = groundY - heightB * scaleY;

    drawSurfaceWithHatching(ctx, 16, groundY, w - 16, isDark, 'Nivel del suelo (y = 0)');

    // Rampa curva A -> B con salida horizontal
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(xA, yA);
    ctx.bezierCurveTo(xA + (xB - xA) * 0.28, yB, xA + (xB - xA) * 0.65, yB, xB, yB);
    ctx.stroke();

    // Línea de acantilado vertical bajo B
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(xB, yB);
    ctx.lineTo(xB, groundY);
    ctx.stroke();

    // Parábola punteada de trayectoria B -> impacto
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (let i = 0; i <= 30; i++) {
      const f = i / 30;
      const t = f * tFlight;
      const px = xB + vB * t * scaleX;
      const py = groundY - (heightB - 0.5 * g * t * t) * scaleY;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Cota de alcance d en el piso
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(xB, groundY + 14);
    ctx.lineTo(xLand, groundY + 14);
    ctx.moveTo(xB, groundY + 9);
    ctx.lineTo(xB, groundY + 19);
    ctx.moveTo(xLand, groundY + 9);
    ctx.lineTo(xLand, groundY + 19);
    ctx.stroke();
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`d = ${dExact.toFixed(1)} m (guía: 39,9 m)`, (xB + xLand) / 2, groundY + 28);
    ctx.restore();

    drawPointDot(ctx, xA, yA, '#c084fc', `A (${heightA}m)`, 10, -8, isDark, 'left');
    drawPointDot(ctx, xB, yB, '#f59e0b', `B (${heightB}m)`, -8, -14, isDark, 'right');

    // Esfera móvil
    const sphR = isCompact ? 11 : 13;
    const sphX = inRamp ? xA + (xB - xA) * uRamp : xB + xFlyNow * scaleX;
    const sphY = groundY - yNow * scaleY - (inRamp ? sphR : 0);

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.32)' : 'rgba(14, 165, 233, 0.25)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(sphX, sphY, sphR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (vxNow > 0.5) {
      drawVectorArrow(ctx, sphX, sphY - sphR - 6, sphX + 40, sphY - sphR - 6, '#10b981', `vx = ${vxNow.toFixed(1)} m/s`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawTextWithSub(ctx, 'v', 'B', ` = ${vB.toFixed(2)} m/s`, w - 24, 54, '#f59e0b', 11, 'right');
      drawTextWithSub(ctx, 't', 'vuelo', ` = ${tFlight.toFixed(2)} s`, w - 24, 76, '#38bdf8', 11, 'right');
    }
  }, [isDark, resizeTick, heightA, heightB, deltaH, vB, tFlight, dExact, phase, inRamp, uRamp, xFlyNow, yNow, vxNow, vyNow, g]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura y(t)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{yNow.toFixed(1)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez en B (vB)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{vB.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo de vuelo</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{tNowFlight.toFixed(2)} / {tFlight.toFixed(2)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Alcance Horizontal d</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{xFlyNow.toFixed(1)} / {dExact.toFixed(1)} m</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (phase >= 0.99) setPhase(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Lanzar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(0.5);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors"
          >
            Borde B
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Impacto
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
            <span>Fase={(phase * 100).toFixed(0)}%</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={phase}
              onChange={(e) => {
                setIsPlaying(false);
                setPhase(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>hA={heightA}m</span>
            <input
              type="range"
              min={24}
              max={70}
              step={2}
              value={heightA}
              onChange={(e) => setHeightA(Math.max(heightB + 6, Number(e.target.value)))}
              className="w-20 accent-purple-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
