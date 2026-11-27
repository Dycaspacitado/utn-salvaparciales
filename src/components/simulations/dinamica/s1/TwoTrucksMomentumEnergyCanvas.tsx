import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TwoTrucksMomentumEnergySimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: TwoTrucksMomentumEnergySimulationConfig;
}

export const TwoTrucksMomentumEnergyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.mass1Kg ?? 9000;
  const v1Kmh = config?.speed1Kmh ?? 60;
  const m2 = config?.mass2Kg ?? 5000;

  const v1Ms = v1Kmh / 3.6; // 16.6667 m/s
  const p1 = m1 * v1Ms; // 150000 kg·m/s
  const ec1 = 0.5 * m1 * v1Ms * v1Ms; // 1.25 MJ

  const [caseMode, setCaseMode] = useState<'sameP' | 'sameEc'>('sameP');
  const [simT, setSimT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const v2Ms = caseMode === 'sameP' ? p1 / m2 : v1Ms * Math.sqrt(m1 / m2);
  const p2 = m2 * v2Ms;
  const ec2 = 0.5 * m2 * v2Ms * v2Ms;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setSimT((prev) => (prev + dt > 4 ? 0 : prev + dt));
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
    const sceneW = isNarrow ? w : w * 0.65;

    const lane1Y = isNarrow ? h * 0.36 : h * 0.35;
    const lane2Y = isNarrow ? h * 0.72 : h * 0.74;
    const startX = 24;
    const maxSpan = sceneW - 110;

    drawSurfaceWithHatching(ctx, 16, lane1Y, sceneW - 16, isDark, `Camión 1: ${m1} kg · v₁ = ${v1Ms.toFixed(2)} m/s (${v1Kmh} km/h)`);
    drawSurfaceWithHatching(ctx, 16, lane2Y, sceneW - 16, isDark, `Camión 2: ${m2} kg · v₂ = ${v2Ms.toFixed(2)} m/s`);

    const drawTruck = (x: number, y: number, wBox: number, hBox: number, color: string, label: string) => {
      ctx.save();
      // Ruedas
      ctx.fillStyle = isDark ? '#334155' : '#475569';
      ctx.beginPath();
      ctx.arc(x + 12, y - 4, 5, 0, Math.PI * 2);
      ctx.arc(x + wBox - 12, y - 4, 5, 0, Math.PI * 2);
      ctx.fill();

      // Caja
      ctx.fillStyle = color;
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x, y - hBox - 6, wBox * 0.74, hBox, 4);
      ctx.roundRect(x + wBox * 0.76, y - hBox * 0.78 - 6, wBox * 0.24, hBox * 0.78, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + wBox * 0.37, y - hBox / 2 - 6);
      ctx.restore();
    };

    const x1 = startX + ((simT * v1Ms * 4.5) % maxSpan);
    const x2 = startX + ((simT * v2Ms * 4.5) % maxSpan);

    drawTruck(x1, lane1Y, isNarrow ? 66 : 78, isNarrow ? 32 : 38, '#0284c7', '9 t');
    drawTruck(x2, lane2Y, isNarrow ? 54 : 64, isNarrow ? 28 : 32, '#e11d48', '5 t');

    drawVectorArrow(ctx, x1 + (isNarrow ? 68 : 80), lane1Y - 22, x1 + (isNarrow ? 68 : 80) + 36, lane1Y - 22, '#38bdf8', `v₁=${v1Ms.toFixed(1)}`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
    drawVectorArrow(
      ctx,
      x2 + (isNarrow ? 56 : 66),
      lane2Y - 20,
      x2 + (isNarrow ? 56 : 66) + Math.min(72, 36 * (v2Ms / v1Ms)),
      lane2Y - 20,
      '#10b981',
      `v₂=${v2Ms.toFixed(2)}`,
      { labelPosition: 'above', labelOffset: 8 }
    );

    if (!isNarrow) {
      const px = sceneW + 10;
      const pw = w - px - 14;
      const py = 18;
      const ph = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.78)' : 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(caseMode === 'sameP' ? 'Caso I: p₂ = p₁' : 'Caso II: Ec₂ = Ec₁', px + 12, py + 24);

      const maxP = Math.max(p1, p2);
      const maxE = Math.max(ec1, ec2);

      // Barras p
      ctx.fillStyle = '#fbbf24';
      ctx.fillText('Cantidad de mov. p', px + 12, py + 56);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(px + 12, py + 66, (pw - 24) * (p1 / maxP), 14);
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(px + 12, py + 84, (pw - 24) * (p2 / maxP), 14);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`p₁=${(p1 / 1e5).toFixed(2)}·10⁵ | p₂=${(p2 / 1e5).toFixed(2)}·10⁵`, px + 12, py + 114);

      // Barras Ec
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText('Energía Cinética Ec', px + 12, py + 150);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(px + 12, py + 160, (pw - 24) * (ec1 / maxE), 14);
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(px + 12, py + 178, (pw - 24) * (ec2 / maxE), 14);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`Ec₁=${(ec1 / 1e6).toFixed(2)} MJ | Ec₂=${(ec2 / 1e6).toFixed(2)} MJ`, px + 12, py + 208);
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 32, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        caseMode === 'sameP'
          ? `Caso I (p₂=p₁): v₂ = 30,0 m/s (Ec₂ > Ec₁)`
          : `Caso II (Ec₂=Ec₁): v₂ = 22,36 m/s (p₂ < p₁)`,
        w / 2,
        29
      );
      ctx.restore();
    }
  }, [isDark, resizeTick, caseMode, simT, m1, m2, v1Ms, v1Kmh, v2Ms, p1, p2, ec1, ec2]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento Camión 1</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">1,5·10⁵ kg·m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento Camión 2</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{(p2 / 1e5).toFixed(2)}·10⁵ kg·m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Camión 2</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{v2Ms.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Cinética Ec₂</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{(ec2 / 1e6).toFixed(2)} MJ</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCaseMode('sameP')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              caseMode === 'sameP' ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300'
            }`}
          >
            I) Igual p (30 m/s)
          </button>
          <button
            onClick={() => setCaseMode('sameEc')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              caseMode === 'sameEc' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300'
            }`}
          >
            II) Igual Ec (22,36 m/s)
          </button>
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-500 hover:bg-sky-600 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rodar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setSimT(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
