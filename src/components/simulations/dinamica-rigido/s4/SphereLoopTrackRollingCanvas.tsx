import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SphereLoopTrackRollingSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: SphereLoopTrackRollingSimulationConfig;
}

export const SphereLoopTrackRollingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const loopR = config?.loopRadiusM ?? 1.2;
  const sphereR = config?.sphereRadiusM ?? 0.2;
  const rEff = loopR - sphereR; // 1.0 m

  const [mode, setMode] = useState<'rolling' | 'sliding'>('rolling');
  const [hRatio, setHRatio] = useState<number>(2.7); // h / (R - r)
  const [progress, setProgress] = useState<number>(0); // 0..1 a lo largo del recorrido
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const hMinRatio = mode === 'rolling' ? 2.7 : 2.5;
  const hStart = hRatio * rEff;
  const inertiaFactor = mode === 'rolling' ? 1.4 : 1.0; // 1 + 2/5 vs 1

  // Parametrización suave de trayectoria: 0..0.38 bajada, 0.38..0.88 bucle (2*pi rad), 0.88..1.0 salida
  const getKinematicsAt = (p: number) => {
    let yCm = 0; // altura respecto al fondo de la trayectoria del CM
    let xNorm = 0;
    let phiLoop = -Math.PI / 2;
    let inLoop = false;

    if (p <= 0.38) {
      const u = p / 0.38;
      yCm = hStart * (1 - u * u * (3 - 2 * u)); // descenso suave hasta 0
      xNorm = -1 + u;
    } else if (p <= 0.88) {
      inLoop = true;
      const u = (p - 0.38) / 0.50;
      const theta = u * Math.PI * 2; // 0 en fondo, pi en cima
      phiLoop = theta - Math.PI / 2;
      yCm = rEff * (1 - Math.cos(theta));
      xNorm = 0;
    } else {
      const u = (p - 0.88) / 0.12;
      yCm = 0;
      xNorm = u;
    }

    const vSq = Math.max(0, (2 * g * (hStart - yCm)) / inertiaFactor);
    const vNow = Math.sqrt(vSq);
    let normalPerMg = 1;
    if (inLoop) {
      const theta = ((p - 0.38) / 0.50) * Math.PI * 2;
      normalPerMg = vSq / (g * rEff) - Math.cos(theta);
    }
    return { yCm, xNorm, phiLoop, inLoop, vNow, normalPerMg };
  };

  const kin = getKinematicsAt(progress);
  const reachesTop = hRatio + 1e-4 >= hMinRatio;
  const topNormPerMg = (2 * (hRatio - 2)) / inertiaFactor - 1;

  useEffect(() => {
    setProgress(0);
    setIsPlaying(false);
  }, [mode, hRatio]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.28;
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
    setMode('rolling');
    setHRatio(2.7);
    setProgress(0);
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
        ? (mode === 'rolling' ? 'a) Rodando: h' : 'b) Liso: h')
        : (mode === 'rolling' ? 'a) Esfera rodando sin deslizar — h' : 'b) Esfera deslizando sin roce — h'),
      'mín',
      ` = ${hMinRatio.toFixed(1)}·(R - r)`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const loopPx = isCompact ? 76 : 98;
    const spherePx = loopPx * (sphereR / loopR);
    const effPx = loopPx - spherePx;
    const groundY = h * 0.80;
    const loopCx = isCompact ? w * 0.62 : w * 0.56;
    const loopCy = groundY - loopPx;

    const startX = isCompact ? 34 : 74;
    const entryX = loopCx;
    const rampTopY = Math.max(58, groundY - spherePx - (hStart / rEff) * effPx);
    const rampBotY = groundY;

    ctx.save();
    // Pista: rampa curva suave + bucle circular + tramo salida
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(startX, rampTopY + spherePx);
    ctx.bezierCurveTo(
      startX + (entryX - startX) * 0.35,
      rampTopY + spherePx,
      startX + (entryX - startX) * 0.55,
      rampBotY,
      entryX,
      rampBotY
    );
    ctx.lineTo(w - 28, rampBotY);
    ctx.stroke();

    // Bucle circular de radio R
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(loopCx, loopCy, loopPx, 0, Math.PI * 2);
    ctx.stroke();

    // Línea de altura h inicial
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(startX, rampTopY);
    ctx.lineTo(loopCx + loopPx + 24, rampTopY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Posición de la esfera
    let sx = startX;
    let sy = rampTopY;
    if (progress <= 0.38) {
      const u = progress / 0.38;
      sx = startX + u * (entryX - startX);
      const t = u;
      sy = rampTopY + (groundY - spherePx - rampTopY) * (t * t * (3 - 2 * t));
    } else if (progress <= 0.88) {
      const u = (progress - 0.38) / 0.50;
      const theta = u * Math.PI * 2;
      sx = loopCx + effPx * Math.sin(theta);
      sy = loopCy + effPx * Math.cos(theta);
    } else {
      const u = (progress - 0.88) / 0.12;
      sx = entryX + u * (w - 40 - entryX);
      sy = groundY - spherePx;
    }

    // Esfera
    ctx.fillStyle = kin.normalPerMg < 0 ? 'rgba(244, 63, 94, 0.35)' : 'rgba(16, 185, 129, 0.25)';
    ctx.strokeStyle = kin.normalPerMg < 0 ? '#f43f5e' : '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(sx, sy, spherePx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Marca de rotación en la esfera si rueda
    const spinAng = mode === 'rolling' ? progress * Math.PI * 10 : 0;
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + spherePx * Math.cos(spinAng), sy + spherePx * Math.sin(spinAng));
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, loopCx, loopCy, '#38bdf8', 'O', -14, 0, isDark, 'right', 10.5);
    drawTextWithSub(ctx, 'h = ', '', `${hRatio.toFixed(2)}·(R - r)`, startX + 8, rampTopY - 14, '#f59e0b', 10.5, 'left');

    if (kin.vNow > 0.1) {
      drawVectorArrow(ctx, sx, sy, sx + 38, sy, '#10b981', `v = ${kin.vNow.toFixed(2)} m/s`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
    }

    if (!reachesTop) {
      drawTextWithSub(
        ctx,
        'N(cima) < 0: se despega (h < ',
        'mín',
        ')',
        w * 0.5,
        groundY + 34,
        '#f43f5e',
        11,
        'center'
      );
    } else {
      drawTextWithSub(
        ctx,
        'Completa el bucle — N(cima) / mg = ',
        '',
        `${topNormPerMg.toFixed(2)}`,
        w * 0.5,
        groundY + 34,
        '#10b981',
        11,
        'center'
      );
    }
  }, [isDark, resizeTick, mode, hRatio, hMinRatio, hStart, rEff, loopR, sphereR, progress, kin, reachesTop, topNormPerMg]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Régimen</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{mode === 'rolling' ? 'Rodadura (I=⅖mr²)' : 'Liso (sin rot.)'}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">hₘᵢₙ / (R − r)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{hMinRatio.toFixed(1)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez v actual</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{kin.vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Normal en cima (N/mg)</span>
          <span className={`font-bold ${topNormPerMg >= -1e-4 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {topNormPerMg.toFixed(2)}
          </span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (progress >= 0.99) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Lanzar Esfera'}
          </button>
          <button
            onClick={() => {
              const nextMode = mode === 'rolling' ? 'sliding' : 'rolling';
              setMode(nextMode);
              setHRatio(nextMode === 'rolling' ? 2.7 : 2.5);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {mode === 'rolling' ? 'Cambiar a b) Liso' : 'Cambiar a a) Rodando'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0.63);
              setHRatio(hMinRatio);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            Ver Cima con hₘᵢₙ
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
            <span>h/(R-r)={hRatio.toFixed(2)}</span>
            <input
              type="range"
              min={2.0}
              max={3.4}
              step={0.05}
              value={hRatio}
              onChange={(e) => setHRatio(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Recorrido={(progress * 100).toFixed(0)}%</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={progress}
              onChange={(e) => {
                setIsPlaying(false);
                setProgress(Number(e.target.value));
              }}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
