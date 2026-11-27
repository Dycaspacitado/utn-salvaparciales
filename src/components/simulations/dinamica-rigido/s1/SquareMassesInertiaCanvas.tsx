import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SquareMassesInertiaSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';

interface Props {
  config?: SquareMassesInertiaSimulationConfig;
}

export const SquareMassesInertiaCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultB = config?.sideLengthM ?? 1.0;
  const [axisMode, setAxisMode] = useState<'C' | 'AB'>('C');
  const [sideB, setSideB] = useState<number>(defaultB);
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setSideB(defaultB);
    setAxisMode('C');
    setPhase(0);
    setIsPlaying(false);
  }, [defaultB]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((prev) => (prev + dt * 1.6) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const iC = 2 * sideB * sideB;
  const rhoC = (Math.SQRT2 / 2) * sideB;
  const iAB = 2 * sideB * sideB;
  const rhoAB = (Math.SQRT2 / 2) * sideB;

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
    const cx = sceneW * 0.5;
    const cy = isCompact ? h * 0.55 : h * 0.52;
    const halfPx = isCompact ? Math.min(w * 0.21, h * 0.19) : Math.min(sceneW * 0.23, h * 0.23);

    // Coordenadas locales de los 4 vértices
    const rawPts = [
      { name: 'm₁', x: -halfPx, y: -halfPx, lx: -24, ly: -14 },
      { name: 'm₂', x: halfPx, y: -halfPx, lx: 24, ly: -14 },
      { name: 'm₃', x: -halfPx, y: halfPx, lx: -24, ly: 18 },
      { name: 'm₄', x: halfPx, y: halfPx, lx: 24, ly: 18 },
    ];

    const pts = rawPts.map((pt) => {
      if (axisMode === 'C') {
        const c = Math.cos(phase);
        const s = Math.sin(phase);
        return {
          ...pt,
          px: cx + pt.x * c - pt.y * s,
          py: cy + pt.x * s + pt.y * c,
        };
      }
      // Eje AB pasa por m2 y m4 (lado derecho x = +halfPx)
      const relX = pt.x - halfPx;
      return {
        ...pt,
        px: cx + halfPx + relX * Math.cos(phase),
        py: cy + pt.y,
      };
    });

    ctx.save();
    // Diagonales punteadas
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(100, 116, 139, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pts[0].px, pts[0].py);
    ctx.lineTo(pts[3].px, pts[3].py);
    ctx.moveTo(pts[1].px, pts[1].py);
    ctx.lineTo(pts[2].px, pts[2].py);
    ctx.stroke();
    ctx.setLineDash([]);

    // Lados del cuadrado
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pts[0].px, pts[0].py);
    ctx.lineTo(pts[1].px, pts[1].py);
    ctx.lineTo(pts[3].px, pts[3].py);
    ctx.lineTo(pts[2].px, pts[2].py);
    ctx.closePath();
    ctx.stroke();

    // Eje AB por m2-m4
    const abX = cx + halfPx;
    ctx.strokeStyle = axisMode === 'AB' ? '#38bdf8' : isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = axisMode === 'AB' ? 2.4 : 1.4;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(abX, cy - halfPx - 36);
    ctx.lineTo(abX, cy + halfPx + 36);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', abX, cy - halfPx - 44);
    ctx.fillText('B', abX, cy + halfPx + 48);

    // Centro C (eje perpendicular al plano)
    ctx.fillStyle = axisMode === 'C' ? '#f59e0b' : isDark ? '#94a3b8' : '#64748b';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.strokeStyle = axisMode === 'C' ? '#f59e0b' : 'rgba(148, 163, 184, 0.5)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText('C', cx + 16, cy - 10);

    // Cota de lado b en base inferior
    if (axisMode === 'C' && Math.abs(Math.sin(phase)) < 0.15) {
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText(`b = ${sideB.toFixed(1)} m`, cx, cy + halfPx + 24);
    }

    // Masas en vértices
    pts.forEach((pt) => {
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(pt.name, pt.px + pt.lx, pt.py + pt.ly);
    });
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
      ctx.fillText('Cuadrado de 4 Masas (P3)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Masa total (M)', val: '4 m', color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'Distancia r al centro C', val: `${rhoC.toFixed(3)} m (b/√2)`, color: '#f59e0b' },
        { title: 'Inercia central I(C)', val: `${iC.toFixed(2)} m (2mb²)`, color: '#f59e0b' },
        { title: 'Radio de giro ρ(C)', val: `${rhoC.toFixed(3)} b`, color: '#10b981' },
        { title: 'Inercia lado I(AB)', val: `${iAB.toFixed(2)} m (2mb²)`, color: '#38bdf8' },
        { title: 'Radio de giro ρ(AB)', val: `${rhoAB.toFixed(3)} b`, color: '#38bdf8' },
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
      ctx.fillText(`Eje ${axisMode}: I=2mb²=${iC.toFixed(2)}m | ρ=0,707b`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, axisMode, sideB, phase, iC, rhoC, iAB, rhoAB]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(C)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">2 m·b²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ρ(C)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">0,707 b</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(AB)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">2 m·b²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ρ(AB)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">0,707 b</span>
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
            {isPlaying ? 'Pausar' : 'Rotar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setAxisMode('C');
              setPhase(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              axisMode === 'C'
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Eje Central C
          </button>
          <button
            type="button"
            onClick={() => {
              setAxisMode('AB');
              setPhase(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              axisMode === 'AB'
                ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Eje AB (m₂-m₄)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setSideB(defaultB);
              setAxisMode('C');
              setPhase(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>b={sideB.toFixed(1)}m</span>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.1}
            value={sideB}
            onChange={(e) => setSideB(Number(e.target.value))}
            className="w-24 accent-amber-500"
          />
        </label>
      </div>
    </div>
  );
};
