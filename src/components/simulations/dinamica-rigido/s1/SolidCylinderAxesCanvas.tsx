import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SolidCylinderAxesSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';

interface Props {
  config?: SolidCylinderAxesSimulationConfig;
}

export const SolidCylinderAxesCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM = config?.massKg ?? 10;
  const defaultR = config?.radiusM ?? 0.2;
  const defaultH = config?.heightM ?? 0.6;

  const [axis, setAxis] = useState<'AB' | 'CD'>('AB');
  const [radiusM, setRadiusM] = useState<number>(defaultR);
  const [spin, setSpin] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setAxis('AB');
    setRadiusM(defaultR);
    setSpin(0);
    setIsPlaying(false);
  }, [defaultR, defaultM, defaultH]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setSpin((prev) => (prev + dt * 2.0) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const iAB = 0.5 * defaultM * radiusM * radiusM;
  const rhoAB = Math.SQRT1_2 * radiusM;
  const iCD = 1.5 * defaultM * radiusM * radiusM;
  const rhoCD = Math.sqrt(1.5) * radiusM;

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
    const baseAxisX = sceneW * 0.5;
    const cy = isCompact ? h * 0.56 : h * 0.53;
    const cylR = (isCompact ? 48 : 60) * (radiusM / 0.2);
    const cylH = isCompact ? 175 : 210;
    const ellipY = cylR * 0.28;

    // Si gira alrededor de CD, la línea central del cilindro orbita alrededor de CD = baseAxisX + cylR?
    // Mantener la generatriz derecha fija en genX cuando axis === 'CD', y el centro en baseAxisX cuando axis === 'AB'
    const cylCenterX =
      axis === 'AB' ? baseAxisX : baseAxisX + cylR * (1 - Math.cos(spin)) * -1 + 0;
    const activeAxisX = axis === 'AB' ? baseAxisX : baseAxisX + cylR;
    const drawCenterX = axis === 'AB' ? baseAxisX : activeAxisX - cylR * Math.cos(spin);
    const apparentR = axis === 'AB' ? cylR : Math.max(8, Math.abs(cylR * Math.cos(spin)));

    ctx.save();
    const topY = cy - cylH / 2;
    const botY = cy + cylH / 2;

    // Cuerpo del cilindro (proyección 3D)
    const bodyGrad = ctx.createLinearGradient(drawCenterX - apparentR, cy, drawCenterX + apparentR, cy);
    if (isDark) {
      bodyGrad.addColorStop(0, 'rgba(30, 41, 59, 0.95)');
      bodyGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.28)');
      bodyGrad.addColorStop(1, 'rgba(15, 23, 42, 0.95)');
    } else {
      bodyGrad.addColorStop(0, 'rgba(203, 213, 225, 0.88)');
      bodyGrad.addColorStop(0.45, 'rgba(224, 242, 254, 0.95)');
      bodyGrad.addColorStop(1, 'rgba(148, 163, 184, 0.82)');
    }

    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(drawCenterX - apparentR, topY);
    ctx.lineTo(drawCenterX - apparentR, botY);
    ctx.ellipse(drawCenterX, botY, apparentR, ellipY, 0, Math.PI, 0, true);
    ctx.lineTo(drawCenterX + apparentR, topY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tapa superior
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(186, 230, 253, 0.9)';
    ctx.beginPath();
    ctx.ellipse(drawCenterX, topY, apparentR, ellipY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Marca de rotación en tapa superior para eje AB
    if (axis === 'AB') {
      const mx = drawCenterX + apparentR * Math.cos(spin);
      const my = topY + ellipY * Math.sin(spin);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(drawCenterX, topY);
      ctx.lineTo(mx, my);
      ctx.stroke();
    }

    // Eje AB (simetría central)
    ctx.strokeStyle = axis === 'AB' ? '#f59e0b' : isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.45)';
    ctx.lineWidth = axis === 'AB' ? 2.4 : 1.4;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(drawCenterX, topY - 40);
    ctx.lineTo(drawCenterX, botY + 40);
    ctx.stroke();

    // Eje CD (generatriz lateral derecha)
    const genX = axis === 'AB' ? baseAxisX + cylR : activeAxisX;
    ctx.strokeStyle = axis === 'CD' ? '#10b981' : isDark ? 'rgba(16, 185, 129, 0.45)' : 'rgba(5, 150, 105, 0.45)';
    ctx.lineWidth = axis === 'CD' ? 2.4 : 1.4;
    ctx.beginPath();
    ctx.moveTo(genX, topY - 40);
    ctx.lineTo(genX, botY + 40);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rótulos A-B y C-D bien separados
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('A', drawCenterX, topY - 50);
    ctx.fillText('B', drawCenterX, botY + 54);

    ctx.fillStyle = '#10b981';
    ctx.fillText('C', genX, topY - 50);
    ctx.fillText('D', genX, botY + 54);

    // Cota R en la base cuando se ve el radio completo
    if (apparentR > 24) {
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(drawCenterX, botY + 22);
      ctx.lineTo(drawCenterX + apparentR, botY + 22);
      ctx.stroke();
      ctx.fillStyle = '#a855f7';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText('R', drawCenterX + apparentR * 0.5, botY + 34);
    }

    // Cota altura h a la izquierda
    const hX = drawCenterX - apparentR - 22;
    ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hX, topY);
    ctx.lineTo(hX, botY);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('h', hX - 6, cy);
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
      ctx.fillText(`Cilindro Macizo — Eje ${axis}`, panelX + 14, panelY + 26);

      const rows = [
        { title: 'I respecto de AB (simetría)', val: `½ M R² = ${iAB.toFixed(3)} kg·m²`, color: '#f59e0b' },
        { title: 'Radio de giro ρ(AB)', val: `0,707 R = ${rhoAB.toFixed(3)} m`, color: '#f59e0b' },
        { title: 'Steiner d = R hacia CD', val: 'I(CD) = ½ M R² + M R²', color: '#38bdf8' },
        { title: 'I respecto de CD (generatriz)', val: `3/2 M R² = ${iCD.toFixed(3)} kg·m²`, color: '#10b981' },
        { title: 'Radio de giro ρ(CD)', val: `1,225 R = ${rhoCD.toFixed(3)} m`, color: '#10b981' },
        { title: 'Dependencia con altura h', val: 'Independiente de h', color: isDark ? '#94a3b8' : '#64748b' },
      ];
      rows.forEach((row, idx) => {
        const y = panelY + 62 + idx * 60;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.title, panelX + 14, y);
        ctx.fillStyle = row.color;
        ctx.font = 'bold 12.5px "JetBrains Mono", monospace';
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
      ctx.fillText(
        axis === 'AB' ? 'Eje AB: I=½MR² | ρ=0,707R' : 'Eje CD: I=1,5MR² | ρ=1,225R',
        w / 2,
        27
      );
      ctx.restore();
    }
    void cylCenterX;
  }, [isDark, resizeTick, axis, radiusM, spin, iAB, rhoAB, iCD, rhoCD]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(AB)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">½ M·R²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ρ(AB)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">0,707 R</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(CD)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">3/2 M·R²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ρ(CD)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">1,2247 R</span>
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
              setAxis('AB');
              setSpin(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              axis === 'AB'
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Eje AB
          </button>
          <button
            type="button"
            onClick={() => {
              setAxis('CD');
              setSpin(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              axis === 'CD'
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Generatriz CD
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setAxis('AB');
              setRadiusM(defaultR);
              setSpin(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>R={radiusM.toFixed(2)}m</span>
          <input
            type="range"
            min={0.12}
            max={0.28}
            step={0.02}
            value={radiusM}
            onChange={(e) => setRadiusM(Number(e.target.value))}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
