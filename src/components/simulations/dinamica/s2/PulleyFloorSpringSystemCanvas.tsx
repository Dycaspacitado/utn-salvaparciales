import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { PulleyFloorSpringSystemSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: PulleyFloorSpringSystemSimulationConfig;
}

export const PulleyFloorSpringSystemCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const l0 = config?.l0M ?? 0.6;
  const hInit = config?.hM ?? 1;
  const m2 = config?.m2Kg ?? 9;
  const g = config?.gravity ?? 10;

  const [activeCase, setActiveCase] = useState<'I' | 'II'>(config?.defaultCase ?? 'I');
  const [phase, setPhase] = useState<number>(0); // 0..pi (0 = inicio y2=1m, pi/2 = vMax y2=0.5m, pi = piso y2=0m)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const m1 = activeCase === 'I' ? 0 : 6;
  const k = ((m2 - m1) * g * hInit) / (0.5 * ((2 * hInit - l0) ** 2 - (hInit - l0) ** 2)); // I: 100 N/m, II: 33.333 N/m
  const omega = Math.sqrt(k / (m1 + m2));
  const vMax = 0.5 * omega; // I: 5/3 ~ 1.67 m/s, II: sqrt(5)/3 ~ 0.745 m/s

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setPhase((prev) => {
        const next = prev + dt * omega * 0.7;
        if (next >= Math.PI) {
          setIsPlaying(false);
          return Math.PI;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, omega]);

  // Desplazamiento desde inicio: u = 0.5 * (1 - cos(phase)) in [0, 1]
  const u = 0.5 * (1 - Math.cos(phase));
  const y2 = hInit - u;
  const y1 = hInit + u;
  const vNow = vMax * Math.sin(phase);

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

    const floorY = H * 0.86;
    const ceilingY = H * 0.1;
    const pulleyX = W * 0.44;
    const pulleyY = H * 0.22;
    const pulleyR = 24;
    const pxPerM = (floorY - pulleyY - 34) / 2.0; // altura 0..2 m

    const leftX = pulleyX - pulleyR;
    const rightX = pulleyX + pulleyR;
    const y1Px = floorY - y1 * pxPerM;
    const y2Px = floorY - y2 * pxPerM;

    ctx.save();
    // Techo y piso
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pulleyX - 36, ceilingY);
    ctx.lineTo(pulleyX + 36, ceilingY);
    ctx.moveTo(pulleyX, ceilingY);
    ctx.lineTo(pulleyX, pulleyY);
    ctx.moveTo(W * 0.16, floorY);
    ctx.lineTo(W * 0.74, floorY);
    ctx.stroke();

    // Línea de altura inicial h = 1 m y equilibrio h' = 0,5 m
    const h1Px = floorY - 1.0 * pxPerM;
    const hEqPx = floorY - 0.5 * pxPerM;
    ctx.strokeStyle = 'rgba(56,189,248,0.45)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(leftX - 40, h1Px);
    ctx.lineTo(rightX + 55, h1Px);
    ctx.moveTo(rightX - 10, hEqPx);
    ctx.lineTo(rightX + 55, hEqPx);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('h = 1 m', rightX + 60, h1Px + 3);
    ctx.fillStyle = isDark ? '#10b981' : '#059669';
    ctx.fillText("h' = 0,5 m", rightX + 60, hEqPx + 3);

    // Resorte del piso al cuerpo 1
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(leftX, floorY);
    const coils = 10;
    for (let i = 0; i < coils * 2; i++) {
      const sy = floorY - ((i + 0.5) / (coils * 2)) * (floorY - y1Px);
      const sx = leftX + (i % 2 === 0 ? -11 : 11);
      ctx.lineTo(sx, sy);
    }
    ctx.lineTo(leftX, y1Px);
    ctx.stroke();

    // Cuerda por la polea
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(leftX, pulleyY);
    ctx.lineTo(leftX, y1Px - 24);
    ctx.moveTo(rightX, pulleyY);
    ctx.lineTo(rightX, y2Px - 28);
    ctx.stroke();

    // Polea
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cuerpo 1
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.fillRect(leftX - 16, y1Px - 24, 32, 24);
    ctx.strokeRect(leftX - 16, y1Px - 24, 32, 24);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(activeCase === 'I' ? '1 (0)' : '1 (6kg)', leftX, y1Px - 12);

    // Cuerpo 2
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.fillRect(rightX - 18, y2Px - 28, 36, 28);
    ctx.strokeRect(rightX - 18, y2Px - 28, 36, 28);
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('2 (9kg)', rightX, y2Px - 14);
    ctx.restore();

    if (vNow > 0.05) {
      const len = Math.min(44, (vNow / vMax) * 40);
      drawVectorArrow(ctx, rightX, y2Px, rightX, y2Px + len, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'right',
        labelOffset: 10,
      });
    }
  }, [phase, y1, y2, vNow, vMax, activeCase, isDark, resizeTick]);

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
              setActiveCase('I');
              setPhase(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
              activeCase === 'I'
                ? 'bg-[#0066cc] text-white'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]'
            }`}
          >
            Caso I (m₁ = 0)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveCase('II');
              setPhase(0);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
              activeCase === 'II'
                ? 'bg-[#0066cc] text-white'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]'
            }`}
          >
            Caso II (m₁ = 6 kg)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setPhase(Math.PI / 2);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-[#30363d] cursor-pointer"
          >
            v máx (h&apos; = 0,5 m)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (phase >= Math.PI - 0.02) setPhase(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setPhase(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Constante k
          </span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{k.toFixed(2)} N/m</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Altura m₂</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{y2.toFixed(2)} m (v máx en 0,5 m)</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Rapidez actual</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(3)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">v máx teórica</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{vMax.toFixed(3)} m/s</span>
        </div>
      </div>
    </div>
  );
};
