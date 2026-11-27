import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ThinRodSteinerSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';

interface Props {
  config?: ThinRodSteinerSimulationConfig;
}

export const ThinRodSteinerCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultL = config?.lengthM ?? 1.0;
  const [axisFrac, setAxisFrac] = useState<number>(0); // 0 = CM (G), 0.5 = extremo
  const [spin, setSpin] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setAxisFrac(0);
    setSpin(0);
    setIsPlaying(false);
  }, [defaultL]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setSpin((prev) => (prev + dt * 2.1) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const dOverL = axisFrac;
  const coeffG = 1 / 12;
  const coeffSteiner = dOverL * dOverL;
  const coeffTotal = coeffG + coeffSteiner;
  const rhoOverL = Math.sqrt(coeffTotal);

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
    const sceneW = isCompact ? w : w * 0.62;
    const rodLenPx = isCompact ? Math.min(w * 0.56, 220) : Math.min(sceneW * 0.56, 260);
    const pivotX = sceneW * 0.5;
    const cy = isCompact ? h * 0.54 : h * 0.52;

    // La varilla rota en el plano alrededor del eje perpendicular en pivotX
    const cosS = Math.cos(spin);
    const sinS = Math.sin(spin);
    const leftRel = (-0.5 - dOverL) * rodLenPx;
    const rightRel = (0.5 - dOverL) * rodLenPx;

    const x1 = pivotX + leftRel * cosS;
    const y1 = cy + leftRel * sinS;
    const x2 = pivotX + rightRel * cosS;
    const y2 = cy + rightRel * sinS;

    // Posición del CM G
    const gRel = -dOverL * rodLenPx;
    const gx = pivotX + gRel * cosS;
    const gy = cy + gRel * sinS;

    ctx.save();
    // Eje paralelo de referencia por G (cuando está en reposo)
    if (dOverL > 0.02) {
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(gx, gy - 68);
      ctx.lineTo(gx, gy + 68);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Eje activo en pivotX
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(pivotX, cy - 82);
    ctx.lineTo(pivotX, cy + 82);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(dOverL === 0 ? 'Eje AB (por G)' : dOverL >= 0.49 ? 'Eje en extremo' : 'Eje paralelo', pivotX, cy - 92);

    // Varilla delgada homogénea
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.lineWidth = 10;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Punto G (CM) y pivote
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(gx, gy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText('G', gx, gy + 22);

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(pivotX, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Cota de distancia d entre G y el eje cuando están separados y en horizontal
    if (dOverL > 0.04 && Math.abs(sinS) < 0.15) {
      const cotaY = cy + 38;
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gx, cotaY);
      ctx.lineTo(pivotX, cotaY);
      ctx.stroke();
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText(`d = ${dOverL.toFixed(2)} l`, (gx + pivotX) * 0.5, cotaY + 16);
    }

    // Longitud total l cuando está horizontal
    if (Math.abs(sinS) < 0.15) {
      const lenY = cy - 42;
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x1, lenY);
      ctx.lineTo(x2, lenY);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText('l', (x1 + x2) * 0.5, lenY - 10);
    }
    ctx.restore();

    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 18;
      const panelH = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.93)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Varilla y Steiner (P4)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'I(G) baricéntrico', val: 'ml² / 12 ≈ 0,0833 ml²', color: '#f59e0b' },
        { title: 'Radio de giro ρ(G)', val: '0,289 l (≈ 0,29 l)', color: '#f59e0b' },
        { title: 'Término Steiner (m·d²)', val: `${coeffSteiner.toFixed(4)} ml²`, color: '#10b981' },
        { title: 'I(eje) = I(G) + m·d²', val: `${coeffTotal.toFixed(4)} ml²`, color: '#38bdf8' },
        { title: 'I en extremo (d = l/2)', val: 'ml² / 3 ≈ 0,3333 ml²', color: '#a855f7' },
        { title: 'Radio de giro ρ(eje)', val: `${rhoOverL.toFixed(3)} l`, color: isDark ? '#e2e8f0' : '#0f172a' },
      ];
      rows.forEach((row, idx) => {
        const y = panelY + 62 + idx * 60;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.title, panelX + 14, y);
        ctx.fillStyle = row.color;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(row.val, panelX + 14, y + 20);
      });
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 34, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`d=${dOverL.toFixed(2)}l | I=${coeffTotal.toFixed(3)}ml² | ρ=${rhoOverL.toFixed(3)}l`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, axisFrac, spin, dOverL, coeffSteiner, coeffTotal, rhoOverL]);

  return (
    <div
      data-sim-container="true"
      className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3"
    >
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs"
      >
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Distancia d</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{dOverL.toFixed(2)} l</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(G)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">ml²/12</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(eje) actual</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{coeffTotal.toFixed(4)} ml²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ρ actual</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{rhoOverL.toFixed(3)} l</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAxisFrac(0);
              setSpin(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              axisFrac === 0
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Eje en G (d=0)
          </button>
          <button
            type="button"
            onClick={() => {
              setAxisFrac(0.5);
              setSpin(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              axisFrac === 0.5
                ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Extremo (d=l/2)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setAxisFrac(0);
              setSpin(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>d={axisFrac.toFixed(2)}l</span>
          <input
            type="range"
            min={0}
            max={0.5}
            step={0.05}
            value={axisFrac}
            onChange={(e) => setAxisFrac(Number(e.target.value))}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
