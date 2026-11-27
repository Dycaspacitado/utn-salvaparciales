import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { InclineSpringFrictionCasesSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: InclineSpringFrictionCasesSimulationConfig;
}

export const InclineSpringFrictionCasesCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 10;
  const angleDeg = config?.angleDeg ?? 37;
  const k = config?.springKNm ?? 1000;
  const dxNoFric = config?.compressionM ?? 0.6;
  const muC = config?.muC ?? 0.5;
  const g = config?.gravity ?? 10;

  const sinA = 0.6;
  const cosA = 0.8;
  const dFree = 2.4; // 3.0 - 0.6 m

  const [mode, setMode] = useState<'sin-roce' | 'con-roce'>('sin-roce');
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Cálculos exactos
  const vContactNoFric = Math.sqrt(2 * g * sinA * dFree); // 5.37 m/s
  const dTotalNoFric = dFree + dxNoFric; // 3.00 m

  const px = m * g * sinA; // 60 N
  const fr = muC * m * g * cosA; // 40 N
  const vContactFric = Math.sqrt((2 * (px - fr) * dFree) / m); // 3.10 m/s
  const dxFricExact = (px - fr + Math.sqrt((px - fr) ** 2 + 2 * k * (px - fr) * dFree)) / k; // 0.3305 m
  const dTotalFricExact = dFree + dxFricExact; // 2.73 m

  const curVContact = mode === 'sin-roce' ? vContactNoFric : vContactFric;
  const curDTotal = mode === 'sin-roce' ? dTotalNoFric : dTotalFricExact;
  const curDx = mode === 'sin-roce' ? dxNoFric : dxFricExact;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.4;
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

  const sNow = progress * curDTotal;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (W <= 0 || H <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, W, H, 32, isDark);

    const rad = (angleDeg * Math.PI) / 180;
    const botX = W * 0.14;
    const botY = H * 0.82;
    const rampLenPx = Math.min(W * 0.72, H * 0.92);
    const topX = botX + rampLenPx * Math.cos(rad);
    const topY = botY - rampLenPx * Math.sin(rad);

    // Unidad a lo largo del plano (subiendo desde bot)
    const ux = Math.cos(rad);
    const uy = -Math.sin(rad);
    const nx = -Math.sin(rad);
    const ny = -Math.cos(rad);

    const totalVisualM = 3.2;
    const pxPerM = rampLenPx / totalVisualM;
    const springNatLenPx = 0.8 * pxPerM;
    const startDistFromBotPx = 3.0 * pxPerM;
    const curCompPx = Math.max(0, sNow - dFree) * pxPerM;
    const springEndPx = Math.max(16, springNatLenPx - curCompPx);
    const blockFrontDistPx = startDistFromBotPx - sNow * pxPerM;

    ctx.save();
    // Triángulo del plano
    ctx.fillStyle = isDark ? 'rgba(51,65,85,0.35)' : 'rgba(203,213,225,0.45)';
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(topX, topY);
    ctx.lineTo(topX, botY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(topX, topY);
    ctx.moveTo(botX - 20, botY);
    ctx.lineTo(topX + 20, botY);
    ctx.stroke();

    // Tope inferior
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(botX, botY);
    ctx.lineTo(botX + nx * 34, botY + ny * 34);
    ctx.stroke();

    // Ángulo 37°
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(botX, botY, 44, -rad, 0);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText('37°', botX + 52, botY - 8);

    // Resorte en la parte inferior
    const coils = 8;
    const springStartOffset = 14;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(botX + nx * springStartOffset, botY + ny * springStartOffset);
    for (let i = 0; i < coils * 2; i++) {
      const f = (i + 0.5) / (coils * 2);
      const s = f * springEndPx;
      const off = springStartOffset + (i % 2 === 0 ? -8 : 8);
      ctx.lineTo(botX + ux * s + nx * off, botY + uy * s + ny * off);
    }
    ctx.lineTo(botX + ux * springEndPx + nx * springStartOffset, botY + uy * springEndPx + ny * springStartOffset);
    ctx.stroke();

    // Bloque 10 kg rotado
    const bx = botX + ux * blockFrontDistPx;
    const by = botY + uy * blockFrontDistPx;
    ctx.translate(bx, by);
    ctx.rotate(-rad);
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = mode === 'sin-roce' ? '#0284c7' : '#f97316';
    ctx.lineWidth = 2.5;
    ctx.fillRect(0, -26, 38, 26);
    ctx.strokeRect(0, -26, 38, 26);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('10 kg', 19, -13);
    ctx.restore();

    // Vector fricción si con-roce
    const blockCenterX = bx + ux * 19 + nx * 13;
    const blockCenterY = by + uy * 19 + ny * 13;
    if (mode === 'con-roce' && progress < 1) {
      drawVectorArrow(ctx, blockCenterX, blockCenterY, blockCenterX + ux * 42, blockCenterY + uy * 42, '#f97316', 'fr = 40 N', {
        labelPosition: 'above',
        labelOffset: 12,
      });
    }
  }, [angleDeg, sNow, mode, progress, isDark, resizeTick]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('sin-roce');
              setProgress(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
              mode === 'sin-roce'
                ? 'bg-[#0066cc] text-white'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]'
            }`}
          >
            a-b) Sin roce (μ = 0)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('con-roce');
              setProgress(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
              mode === 'con-roce'
                ? 'bg-orange-600 text-white'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]'
            }`}
          >
            c) Con roce (μc = 0,5)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (progress >= 0.99) setProgress(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Deslizar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] font-mono text-xs grid grid-cols-2 sm:grid-cols-4 gap-2"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 text-[11px]">
            <Activity className="w-3 h-3 text-sky-500" /> Distancia deslizada
          </span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{sNow.toFixed(2)} m / {curDTotal.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">v contacto resorte</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{curVContact.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Compresión máx Δx</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(curDx * 100).toFixed(1)} cm</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Nota Guía p. 46 (c)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">2,73 m exacto (2,775 guía)</span>
        </div>
      </div>
    </div>
  );
};
