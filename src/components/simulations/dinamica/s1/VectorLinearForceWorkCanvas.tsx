import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { VectorLinearForceWorkSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: VectorLinearForceWorkSimulationConfig;
}

export const VectorLinearForceWorkCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const fxConst = config?.fxConst ?? 3;
  const fyConst = config?.fyConst ?? 4;
  const xStart = config?.xStart ?? 1;
  const xEnd = config?.xEnd ?? 2;

  const [mode, setMode] = useState<'partA' | 'partB'>('partA');
  const [paramA, setParamA] = useState<number>(config?.paramA ?? 2);
  const [paramB, setParamB] = useState<number>(config?.paramB ?? 4);
  const [paramD, setParamD] = useState<number>(config?.paramD ?? 3);
  const [progress, setProgress] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const curX = mode === 'partA' ? xStart + progress * (xEnd - xStart) : progress * paramD;
  const curWork =
    mode === 'partA'
      ? fxConst * (curX - xStart)
      : paramA * curX + 0.5 * paramB * curX * curX;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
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

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w <= 0 || h <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, w, h, 32, isDark);
    const isNarrow = w < 620;

    if (mode === 'partA') {
      // Inciso a): pista horizontal de x=0 a x=3 m, bloque moviéndose de x=1 a x=2 m con F = 3î + 4ĵ N
      const groundY = h * 0.66;
      const leftX = isNarrow ? 34 : 64;
      const rightX = w - (isNarrow ? 34 : 64);
      const trackW = rightX - leftX;

      drawSurfaceWithHatching(ctx, 20, groundY, w - 20, isDark, 'Eje X (desplazamiento rectilíneo)');

      const mapX = (xm: number) => leftX + (xm / 3) * trackW;
      // Marcas x=0, 1, 2, 3
      ctx.save();
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let xm = 0; xm <= 3; xm++) {
        const px = mapX(xm);
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(px, groundY - 5);
        ctx.lineTo(px, groundY + 7);
        ctx.stroke();
        ctx.fillStyle = xm === 1 || xm === 2 ? '#38bdf8' : isDark ? '#94a3b8' : '#64748b';
        ctx.fillText(`x=${xm} m`, px, groundY + 20);
      }

      // Zona sombreada de desplazamiento x=1 a curX
      const x1Px = mapX(xStart);
      const curPx = mapX(curX);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
      ctx.fillRect(x1Px, groundY - 8, curPx - x1Px, 8);
      ctx.restore();

      const blockW = isNarrow ? 42 : 52;
      const blockH = isNarrow ? 32 : 38;
      const bx = curPx - blockW / 2;
      const by = groundY - blockH;
      const cx = curPx;
      const cy = by + blockH / 2;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m', cx, cy);
      ctx.restore();

      // Vectores F, Fx, Fy
      const scale = isNarrow ? 18 : 24;
      drawVectorArrow(ctx, cx, cy, cx + fxConst * scale, cy - fyConst * scale, '#f43f5e', `F = ${fxConst}î + ${fyConst}ĵ N`, {
        labelPosition: 'above',
        labelOffset: 10,
      });
      drawVectorArrow(ctx, cx, cy, cx + fxConst * scale, cy, '#10b981', `Fx = ${fxConst} N (L=${curWork.toFixed(2)} J)`, {
        dashed: true,
        labelPosition: 'below',
        labelOffset: 12,
      });
      drawVectorArrow(ctx, cx, cy, cx, cy - fyConst * scale, '#a855f7', `Fy = ${fyConst} N (L=0)`, {
        dashed: true,
        labelPosition: 'left',
        labelOffset: 10,
      });

      // Banner superior
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(14, 12, w - 28, 34, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = `bold ${isNarrow ? 10 : 11}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(`L = F · Δr = Fx·Δx + Fy·0 = 3·(${(curX - xStart).toFixed(2)}) = ${curWork.toFixed(2)} J`, w / 2, 32);
      ctx.restore();
    } else {
      // Inciso b): Gráfico F(x) = a + b x + pista abajo
      const graphTop = 18;
      const graphH = isNarrow ? h * 0.50 : h * 0.56;
      const padL = isNarrow ? 46 : 64;
      const padR = 26;
      const gx0 = padL;
      const gw = w - padL - padR;
      const gy0 = graphTop + graphH - 22;
      const gyTop = graphTop + 16;
      const gh = gy0 - gyTop;

      const fMax = Math.max(10, paramA + paramB * paramD);
      const mapGX = (xm: number) => gx0 + (xm / paramD) * gw;
      const mapGY = (fn: number) => gy0 - (fn / fMax) * gh;

      // Ejes del gráfico
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx0, gyTop - 8);
      ctx.lineTo(gx0, gy0);
      ctx.lineTo(gx0 + gw + 8, gy0);
      ctx.stroke();

      // Área sombreada integral desde 0 hasta curX
      const curGX = mapGX(curX);
      const curF = paramA + paramB * curX;
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.25)' : 'rgba(16, 185, 129, 0.22)';
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, mapGY(paramA));
      ctx.lineTo(curGX, mapGY(curF));
      ctx.lineTo(curGX, gy0);
      ctx.closePath();
      ctx.fill();

      // Recta F(x) = a + b x completa
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(gx0, mapGY(paramA));
      ctx.lineTo(mapGX(paramD), mapGY(paramA + paramB * paramD));
      ctx.stroke();

      // Etiquetas de gráfico
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`F(x) = a + b·x  (a=${paramA} N, b=${paramB} N/m)`, gx0 + 10, gyTop);
      ctx.fillStyle = '#10b981';
      ctx.fillText(`Área = L = ${curWork.toFixed(1)} J`, gx0 + 10, gyTop + 16);

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.textAlign = 'right';
      ctx.fillText(`${paramA.toFixed(0)} N`, gx0 - 6, mapGY(paramA) + 4);
      ctx.fillText(`${fMax.toFixed(0)} N`, gx0 - 6, mapGY(fMax) + 4);
      ctx.textAlign = 'center';
      ctx.fillText('0', gx0, gy0 + 14);
      ctx.fillText(`d=${paramD} m`, mapGX(paramD), gy0 + 14);
      ctx.restore();

      // Pista inferior
      const trackY = h * 0.84;
      drawSurfaceWithHatching(ctx, 20, trackY, w - 20, isDark, `L(d) = a·d + (1/2)·b·d² = ${curWork.toFixed(1)} J`);
      const bx = mapGX(curX) - 18;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, trackY - 26, 36, 26, 5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawVectorArrow(ctx, bx + 36, trackY - 13, bx + 36 + Math.min(70, 20 + curF * 1.8), trackY - 13, '#f43f5e', `F=${curF.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
  }, [isDark, resizeTick, mode, curX, curWork, fxConst, fyConst, xStart, xEnd, paramA, paramB, paramD]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inciso Activo</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{mode === 'partA' ? 'a) F constante' : 'b) F(x) = a + bx'}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición Actual x</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{curX.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza Paralela Fx</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">
            {mode === 'partA' ? `${fxConst} N` : `${(paramA + paramB * curX).toFixed(1)} N`}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo L acumulado</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{curWork.toFixed(2)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setMode('partA');
              setIsPlaying(false);
              setProgress(1);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === 'partA'
                ? 'bg-sky-500 text-white'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300'
            }`}
          >
            a) F = 3î + 4ĵ
          </button>
          <button
            onClick={() => {
              setMode('partB');
              setIsPlaying(false);
              setProgress(1);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              mode === 'partB'
                ? 'bg-sky-500 text-white'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300'
            }`}
          >
            b) F(x) = a + bx
          </button>
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Animar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Inicio
          </button>
        </div>

        {mode === 'partB' && (
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <label className="flex items-center gap-1 text-slate-600 dark:text-neutral-300">
              <span>a={paramA}</span>
              <input type="range" min={0} max={10} step={1} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="w-16 accent-rose-500" />
            </label>
            <label className="flex items-center gap-1 text-slate-600 dark:text-neutral-300">
              <span>b={paramB}</span>
              <input type="range" min={1} max={10} step={1} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="w-16 accent-emerald-500" />
            </label>
            <label className="flex items-center gap-1 text-slate-600 dark:text-neutral-300">
              <span>d={paramD}m</span>
              <input type="range" min={1} max={6} step={0.5} value={paramD} onChange={(e) => setParamD(Number(e.target.value))} className="w-16 accent-sky-500" />
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
