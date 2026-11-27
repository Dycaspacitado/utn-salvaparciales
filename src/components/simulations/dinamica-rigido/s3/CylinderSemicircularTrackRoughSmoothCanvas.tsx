import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CylinderSemicircularTrackRoughSmoothSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: CylinderSemicircularTrackRoughSmoothSimulationConfig;
}

export const CylinderSemicircularTrackRoughSmoothCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const R = config?.trackRadiusCm ?? 60;
  const r = config?.cylinderRadiusCm ?? 5;
  const hA = config?.initialHeightCm ?? 30;

  const [exactModel, setExactModel] = useState<boolean>(true);
  const [phase, setPhase] = useState<number>(0); // 0=A (derecha), 0.5=fondo, 1=altura izquierda
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Modelo exacto CM: dh = 30 - 5 = 25 cm -> Ec,tras = (2/3) mg*25 -> h_sub = 16.67 -> h_CM = 21.67 cm
  // Criterio guía: 25 cm
  const hLeftExact = r + (2 / 3) * (hA - r); // 21.67 cm
  const hLeftGuide = 25;
  const hTarget = exactModel ? hLeftExact : hLeftGuide;

  const Rcm = R - r; // 55 cm radio trayectoria del CM
  const cosMaxRight = Math.max(-1, Math.min(1, (R - hA) / Rcm));
  const angRightMax = Math.acos(cosMaxRight); // ~ 56.9° respecto vertical inferior
  const cosMaxLeft = Math.max(-1, Math.min(1, (R - hTarget) / Rcm));
  const angLeftMax = Math.acos(cosMaxLeft);

  const inRight = phase <= 0.5;
  const s = inRight ? phase * 2 : (phase - 0.5) * 2;
  // Ángulo respecto a vertical inferior (+ hacia derecha, - hacia izquierda)
  const phiNow = inRight ? angRightMax * Math.cos((s * Math.PI) / 2) : -angLeftMax * Math.sin((s * Math.PI) / 2);
  const hNowCm = R - Rcm * Math.cos(phiNow);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((prev) => {
        const next = prev + dt * 0.38;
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
      isCompact
        ? `Pista R=${R}cm (mitad der. roce / izq. lisa)`
        : `Pista semicilíndrica R = ${R} cm (derecha con roce, izquierda lisa)`,
      14,
      24
    );
    ctx.restore();

    const cx = w * 0.5;
    const cy = isCompact ? h * 0.34 : h * 0.32;
    const trackRpx = isCompact ? Math.min(w * 0.39, 132) : Math.min(w * 0.34, h * 0.54);
    const pxPerCm = trackRpx / R;
    const cylRpx = Math.max(8, r * pxPerCm);

    // Pista semicilíndrica: mitad izquierda lisa (celeste punteado), mitad derecha rugosa (ámbar sólido)
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.setLineDash([7, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, trackRpx, Math.PI * 0.5, Math.PI);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, trackRpx, 0, Math.PI * 0.5);
    ctx.stroke();

    // Plano horizontal BC abajo tangente
    const bcY = cy + trackRpx;
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - trackRpx - 26, bcY);
    ctx.lineTo(cx + trackRpx + 26, bcY);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('B', cx - trackRpx - 18, bcY - 8);
    ctx.textAlign = 'right';
    ctx.fillText('C', cx + trackRpx + 18, bcY - 8);

    // Etiquetas de mitad lisa y rugosa
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'right';
    ctx.fillText('Mitad lisa (ω cte)', cx - trackRpx * 0.55, bcY + 20);
    ctx.fillStyle = '#f59e0b';
    ctx.textAlign = 'left';
    ctx.fillText('Mitad con roce', cx + trackRpx * 0.45, bcY + 20);

    // Nivel hA = 30 cm y nivel h_izq
    const yLevelA = bcY - hA * pxPerCm;
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, yLevelA);
    ctx.lineTo(cx + trackRpx, yLevelA);
    ctx.stroke();

    const yLevelLeft = bcY - hTarget * pxPerCm;
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.65)';
    ctx.beginPath();
    ctx.moveTo(cx - trackRpx, yLevelLeft);
    ctx.lineTo(cx, yLevelLeft);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Cilindro móvil
    const rCmPx = Rcm * pxPerCm;
    const cylCx = cx + rCmPx * Math.sin(phiNow);
    const cylCy = cy + rCmPx * Math.cos(phiNow);
    const rotAng = inRight ? -(angRightMax - phiNow) * 8 : -(angRightMax + Math.abs(phiNow)) * 8;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.24)' : 'rgba(14, 165, 233, 0.20)';
    ctx.strokeStyle = inRight ? '#f59e0b' : '#10b981';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cylCx, cylCy, cylRpx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cylCx, cylCy);
    ctx.lineTo(cylCx + cylRpx * Math.cos(rotAng), cylCy + cylRpx * Math.sin(rotAng));
    ctx.stroke();
    ctx.restore();

    if (phase > 0.05) {
      drawRotationArc(ctx, cylCx, cylCy, cylRpx + 7, false, -Math.PI * 0.8, Math.PI * 0.7, '#f59e0b');
    }

    drawPointDot(ctx, cx + rCmPx * Math.sin(angRightMax), cy + rCmPx * Math.cos(angRightMax), '#c084fc', 'A', 12, -10, isDark, 'left');
    drawPointDot(ctx, cx - rCmPx * Math.sin(angLeftMax), cy + rCmPx * Math.cos(angLeftMax), '#10b981', `${hTarget.toFixed(1)} cm`, -12, -12, isDark, 'right');

    // Nota didáctica en el cuadrante superior
    drawTextWithSub(
      ctx,
      'h',
      exactModel ? 'CM' : 'guía',
      ` = ${hTarget.toFixed(2)} cm respecto de BC`,
      cx,
      cy - 18,
      '#10b981',
      isCompact ? 10.5 : 12,
      'center'
    );
    if (phase > 0.03 && phase < 0.97) {
      drawVectorArrow(ctx, cylCx, cylCy - cylRpx - 8, cylCx - 30, cylCy - cylRpx - 8, '#38bdf8', `h=${hNowCm.toFixed(1)}cm`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
  }, [isDark, resizeTick, R, r, hA, exactModel, phase, hTarget, Rcm, angRightMax, angLeftMax, inRight, phiNow, hNowCm]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tramo Actual</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{inRight ? 'Derecha (rodadura)' : 'Izquierda (lisa, ω cte)'}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura actual CM</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{hNowCm.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura exacta CM</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{hLeftExact.toFixed(2)} cm</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Respuesta oficial guía</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">25,00 cm</span>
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
            {isPlaying ? 'Pausar' : 'Rodar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(1);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Altura máx izq.
          </button>
          <button
            onClick={() => setExactModel((m) => !m)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            {exactModel ? 'Modelo: CM exacto (21,67 cm)' : 'Modelo: Guía (25 cm)'}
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
            <span>Recorrido={(phase * 100).toFixed(0)}%</span>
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
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
