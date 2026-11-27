import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';
import type { DogBoatWaterCmSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: DogBoatWaterCmSimulationConfig;
}

export const DogBoatWaterCmCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const pDog = config?.dogWeightN ?? 50;
  const pBoat = config?.boatWeightN ?? 200;
  const xDog0 = config?.initialShoreDistM ?? 6;
  const walkRel = config?.dogWalkM ?? 2;

  const mDog = pDog / 10; // 5 kg
  const mBoat = pBoat / 10; // 20 kg
  // mDog * dxDog + mBoat * (dxDog + walkRel) = 0 => dxDog = -(mBoat * walkRel)/(mDog + mBoat) = -1.6 m
  const totalDxDog = -(mBoat * walkRel) / (mDog + mBoat); // -1.6 m
  const totalDxBoat = totalDxDog + walkRel; // +0.4 m

  const [progress, setProgress] = useState<number>(0); // 0 to 1
  const [viewMode, setViewMode] = useState<'motion' | 'fbd'>('motion');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const xDog = xDog0 + progress * totalDxDog; // 6 -> 4.4 m
  const dxBoat = progress * totalDxBoat; // 0 -> +0.4 m

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 360;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, width, height, width < 500 ? 24 : 32, isDark);

    const isCompact = width < 520;
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(
      viewMode === 'motion'
        ? 'Perro Camina 2 m Sobre Bote Sin Rozamiento con el Agua'
        : 'DCL: Fuerzas Exteriores vs Pares de Interacción Internos',
      width / 2,
      22
    );

    const waterY = height * 0.68;
    const shoreW = isCompact ? 54 : 88;
    const maxMeters = 9.5;
    const mapX = (xm: number) => shoreW + (xm / maxMeters) * (width - shoreW - 24);

    // Water band
    ctx.fillStyle = isDark ? 'rgba(14, 116, 144, 0.28)' : 'rgba(56, 189, 248, 0.25)';
    ctx.fillRect(shoreW, waterY, width - shoreW, height - waterY);
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(shoreW, waterY);
    ctx.lineTo(width, waterY);
    ctx.stroke();

    // Shore bank on left (x = 0)
    ctx.fillStyle = isDark ? '#3f3f46' : '#cbd5e1';
    ctx.fillRect(0, waterY - 40, shoreW, height - waterY + 40);
    ctx.strokeStyle = isDark ? '#71717a' : '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, waterY - 40);
    ctx.lineTo(shoreW, waterY - 40);
    ctx.lineTo(shoreW, height);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e4e4e7' : '#1e293b';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Orilla', shoreW / 2, waterY - 16);
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillText('x = 0', shoreW / 2, waterY + 14);

    // Boat geometry: initially spans from x = 3.5 m to x = 7.0 m (CM_boat = 5.25 m)
    const boatCenterM = 5.25 + dxBoat;
    const boatLeftPx = mapX(boatCenterM - 1.75);
    const boatRightPx = mapX(boatCenterM + 1.75);
    const boatW = boatRightPx - boatLeftPx;
    const boatH = 26;
    const boatTopY = waterY - 12;

    // Draw boat hull (flat bottom)
    ctx.fillStyle = isDark ? '#92400e' : '#d97706';
    ctx.beginPath();
    ctx.moveTo(boatLeftPx - 8, boatTopY);
    ctx.lineTo(boatRightPx + 8, boatTopY);
    ctx.lineTo(boatRightPx, boatTopY + boatH);
    ctx.lineTo(boatLeftPx, boatTopY + boatH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = isDark ? '#fbbf24' : '#78350f';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dog position
    const dogPx = mapX(xDog);
    const dogY = boatTopY - 16;

    // Draw stylized dog silhouette / marker
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.roundRect(dogPx - 14, dogY - 10, 28, 18, 5);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Dog head facing left (toward shore)
    ctx.beginPath();
    ctx.arc(dogPx - 13, dogY - 10, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Perro', dogPx, dogY + 2);

    // Fixed CM of Dog+Boat system: xCM = (5*6 + 20*5.25)/25 = 5.40 m
    const systemCmM = (mDog * xDog0 + mBoat * 5.25) / (mDog + mBoat);
    const cmPx = mapX(systemCmM);
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cmPx, waterY - 88);
    ctx.lineTo(cmPx, waterY + 28);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cmPx, waterY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillText('CM fijo', cmPx, waterY + 42);
    ctx.restore();

    if (viewMode === 'motion') {
      // Distance marker from shore to dog
      const dimY = boatTopY - 46;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(shoreW, dimY);
      ctx.lineTo(dogPx, dimY);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#7dd3fc' : '#0369a1';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`d = ${xDog.toFixed(2)} m`, (shoreW + dogPx) / 2, dimY - 6);
    } else {
      // FBD forces
      const boatCx = (boatLeftPx + boatRightPx) / 2;
      // External weights & buoyancy
      drawVectorArrow(ctx, dogPx, dogY, dogPx, dogY + 34, '#f43f5e', 'Pp = 50 N', {
        labelPosition: 'left',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, boatCx, boatTopY + 10, boatCx, boatTopY + 56, '#f43f5e', 'Pb = 200 N', {
        labelPosition: 'right',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, boatCx + 18, boatTopY + 12, boatCx + 18, boatTopY - 48, '#38bdf8', 'E = 250 N', {
        labelPosition: 'right',
        labelOffset: 8,
      });
      // Internal horizontal friction pair (action-reaction)
      drawVectorArrow(ctx, dogPx - 10, boatTopY - 4, dogPx - 58, boatTopY - 4, '#34d399', 'fr(b→p)', {
        labelPosition: 'above',
        labelOffset: 10,
      });
      drawVectorArrow(ctx, dogPx + 10, boatTopY + 6, dogPx + 58, boatTopY + 6, '#a855f7', 'fr(p→b)', {
        labelPosition: 'below',
        labelOffset: 12,
      });
    }
  }, [isDark, resizeTick, viewMode, xDog, dxBoat, xDog0, mDog, mBoat]);

  return (
    <div data-sim-container="true" className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Distancia a Orilla d</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {xDog.toFixed(2)} m
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Avance del Perro Δxp</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {(progress * totalDxDog).toFixed(2)} m (hacia orilla)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Retroceso Bote Δxb</span>
          <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
            +{dxBoat.toFixed(2)} m (aleja)
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Desplazamiento CM</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            0,00 m (∑Fx ext = 0)
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : progress >= 1 ? 'Repetir' : 'Caminar 2 m'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode('motion')}
            className={`px-2.5 py-1 rounded text-xs font-semibold ${
              viewMode === 'motion'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            Movimiento
          </button>
          <button
            type="button"
            onClick={() => setViewMode('fbd')}
            className={`px-2.5 py-1 rounded text-xs font-semibold ${
              viewMode === 'fbd'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-600 dark:text-neutral-300'
            }`}
          >
            DCL Interacciones
          </button>
        </div>
      </div>
    </div>
  );
};
