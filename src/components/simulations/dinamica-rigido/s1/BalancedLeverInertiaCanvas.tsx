import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BalancedLeverInertiaSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: BalancedLeverInertiaSimulationConfig;
}

export const BalancedLeverInertiaCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM1 = config?.mass1Kg ?? 40;
  const defaultM2 = config?.mass2Kg ?? 30;
  const [m1Kg, setM1Kg] = useState<number>(defaultM1);
  const [m2Kg, setM2Kg] = useState<number>(defaultM2);

  useEffect(() => {
    setM1Kg(defaultM1);
    setM2Kg(defaultM2);
  }, [defaultM1, defaultM2]);

  // Equilibrio estático: m1 * a = m2 * b, a + b = L => a = m2/(m1+m2) L, b = m1/(m1+m2) L
  const fracA = m2Kg / (m1Kg + m2Kg);
  const fracB = m1Kg / (m1Kg + m2Kg);
  const iCoeff = m1Kg * fracA * fracA + m2Kg * fracB * fracB; // (m1*m2)/(m1+m2) L²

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
    const barPx = isCompact ? Math.min(w * 0.68, 250) : Math.min(sceneW * 0.68, 290);
    const xLeft = sceneW * 0.5 - barPx * 0.5;
    const xRight = xLeft + barPx;
    const barY = isCompact ? h * 0.52 : h * 0.5;
    const pivotX = xLeft + barPx * fracA;

    ctx.save();
    // Eje AA perpendicular
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(pivotX, barY - 100);
    ctx.lineTo(pivotX, barY + 95);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', pivotX, barY - 108);
    ctx.fillText('A', pivotX, barY + 110);

    // Apoyo triangular bajo el pivote
    ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pivotX, barY + 6);
    ctx.lineTo(pivotX - 16, barY + 34);
    ctx.lineTo(pivotX + 16, barY + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Barra sin peso
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#1e293b';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(xLeft, barY);
    ctx.lineTo(xRight, barY);
    ctx.stroke();

    // Masas m1 y m2
    const r1 = 10 + Math.sqrt(m1Kg) * 0.9;
    const r2 = 10 + Math.sqrt(m2Kg) * 0.9;

    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(xLeft, barY - r1 - 2, r1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(xRight, barY - r2 - 2, r2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fde68a' : '#92400e';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`m₁=${m1Kg}kg`, xLeft, barY - r1 * 2 - 12);

    ctx.fillStyle = isDark ? '#a7f3d0' : '#065f46';
    ctx.fillText(`m₂=${m2Kg}kg`, xRight, barY - r2 * 2 - 12);

    // Cotas de brazos a y b
    const dimY = barY - 46;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(xLeft, dimY);
    ctx.lineTo(pivotX - 4, dimY);
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`a=${fracA.toFixed(3)}L`, (xLeft + pivotX) * 0.5, dimY - 10);

    ctx.strokeStyle = '#10b981';
    ctx.beginPath();
    ctx.moveTo(pivotX + 4, dimY);
    ctx.lineTo(xRight, dimY);
    ctx.stroke();
    ctx.fillStyle = '#10b981';
    ctx.fillText(`b=${fracB.toFixed(3)}L`, (pivotX + xRight) * 0.5, dimY - 10);
    ctx.restore();

    // Fuerzas: P1, P2 y reacción N en apoyo
    const g = 10;
    drawVectorArrow(ctx, xLeft, barY + 6, xLeft, barY + 68, '#f43f5e', `P_1=${m1Kg * g} N`, {
      labelPosition: 'end',
      labelOffset: 12,
    });
    drawVectorArrow(ctx, xRight, barY + 6, xRight, barY + 54, '#f43f5e', `P_2=${m2Kg * g} N`, {
      labelPosition: 'end',
      labelOffset: 12,
    });
    drawVectorArrow(ctx, pivotX, barY - 4, pivotX, barY - 68, '#38bdf8', `N=${(m1Kg + m2Kg) * g} N`, {
      labelPosition: 'end',
      labelOffset: 12,
    });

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
      ctx.fillText('Equilibrio e Inercia (P7)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Condición ∑M(AA) = 0', val: `${m1Kg}·a = ${m2Kg}·b`, color: '#38bdf8' },
        { title: 'Brazo izquierdo (a)', val: `${fracA.toFixed(4)} L (3/7 L)`, color: '#f59e0b' },
        { title: 'Brazo derecho (b)', val: `${fracB.toFixed(4)} L (4/7 L)`, color: '#10b981' },
        { title: 'Aporte m₁·a²', val: `${(m1Kg * fracA * fracA).toFixed(2)} kg·L²`, color: '#f59e0b' },
        { title: 'Aporte m₂·b²', val: `${(m2Kg * fracB * fracB).toFixed(2)} kg·L²`, color: '#10b981' },
        { title: 'Inercia total I(AA)', val: `${iCoeff.toFixed(2)} kg·L²`, color: '#f43f5e' },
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
      ctx.fillText(`a=${fracA.toFixed(3)}L | b=${fracB.toFixed(3)}L | I=${iCoeff.toFixed(2)} kg·L²`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, m1Kg, m2Kg, fracA, fracB, iCoeff]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Brazo a</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{fracA.toFixed(3)} L</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Brazo b</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{fracB.toFixed(3)} L</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Reacción N</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{(m1Kg + m2Kg) * 10} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(AA)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{iCoeff.toFixed(2)} kg·L²</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <button
          type="button"
          onClick={() => {
            setM1Kg(defaultM1);
            setM2Kg(defaultM2);
          }}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset (40 / 30 kg)
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>m₁={m1Kg}kg</span>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={m1Kg}
              onChange={(e) => setM1Kg(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>m₂={m2Kg}kg</span>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={m2Kg}
              onChange={(e) => setM2Kg(Number(e.target.value))}
              className="w-20 accent-emerald-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
