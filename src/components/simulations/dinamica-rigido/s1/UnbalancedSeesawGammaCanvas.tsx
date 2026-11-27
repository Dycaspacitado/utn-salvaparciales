import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { UnbalancedSeesawGammaSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: UnbalancedSeesawGammaSimulationConfig;
}

export const UnbalancedSeesawGammaCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const arm = config?.halfLengthM ?? 2.0;
  const defaultM1 = config?.mass1Kg ?? 40;
  const defaultM2 = config?.mass2Kg ?? 30;

  const [m1Kg, setM1Kg] = useState<number>(defaultM1);
  const [m2Kg, setM2Kg] = useState<number>(defaultM2);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const torque = (m1Kg - m2Kg) * g * arm; // positivo antihorario si m1 > m2
  const inertia = (m1Kg + m2Kg) * arm * arm;
  const gamma = torque / inertia;
  const maxAngle = (22 * Math.PI) / 180;
  const tStop = Math.abs(gamma) > 1e-4 ? Math.sqrt((2 * maxAngle) / Math.abs(gamma)) : 2.0;

  useEffect(() => {
    setM1Kg(defaultM1);
    setM2Kg(defaultM2);
    setT(0);
    setIsPlaying(false);
  }, [defaultM1, defaultM2, arm]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tStop) {
          setIsPlaying(false);
          return tStop;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tStop]);

  // En t=0 parte horizontal; antihorario es ángulo canvas negativo
  const theta = 0.5 * gamma * t * t;
  const omega = gamma * t;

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
    const groundY = isCompact ? h * 0.74 : h * 0.72;
    const pivotY = groundY - 76;
    const halfPx = isCompact ? Math.min(w * 0.34, 125) : Math.min(sceneW * 0.34, 145);

    drawSurfaceWithHatching(ctx, 20, groundY, sceneW - 20, isDark, 'Suelo horizontal');

    // Pedestal central del sube y baja
    ctx.save();
    ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, pivotY);
    ctx.lineTo(cx - 18, groundY);
    ctx.lineTo(cx + 18, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tabla rotada un ángulo físico theta (antihorario => canvas angle = -theta)
    const ang = -theta;
    const lx = cx - halfPx * Math.cos(ang);
    const ly = pivotY - halfPx * Math.sin(ang);
    const rx = cx + halfPx * Math.cos(ang);
    const ry = pivotY + halfPx * Math.sin(ang);

    ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(rx, ry);
    ctx.stroke();

    // Pivote
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx, pivotY, 6, 0, Math.PI * 2);
    ctx.fill();

    // Masas en extremos
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(lx, ly - 15, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(rx, ry - 13, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#fde68a' : '#92400e';
    ctx.fillText(`m₁=${m1Kg}kg`, lx, ly - 36);
    ctx.fillStyle = isDark ? '#a7f3d0' : '#065f46';
    ctx.fillText(`m₂=${m2Kg}kg`, rx, ry - 32);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`a = ${arm} m`, (lx + cx) * 0.5, (ly + pivotY) * 0.5 - 16);
    ctx.fillText(`b = ${arm} m`, (rx + cx) * 0.5, (ry + pivotY) * 0.5 - 16);
    ctx.restore();

    // Pesos y reacción en pivote
    drawVectorArrow(ctx, lx, ly + 4, lx, ly + 62, '#f43f5e', `P_1=${m1Kg * g} N`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, rx, ry + 4, rx, ry + 48, '#f43f5e', `P_2=${m2Kg * g} N`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, cx, pivotY - 4, cx, pivotY - 62, '#38bdf8', 'N', {
      labelPosition: 'end',
      labelOffset: 10,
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
      ctx.fillText('Sube y Baja (P8)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Momento neto ∑M(O)', val: `${torque.toFixed(0)} N·m`, color: '#f43f5e' },
        { title: 'Inercia I(O) = (m₁+m₂)a²', val: `${inertia.toFixed(0)} kg·m²`, color: '#38bdf8' },
        { title: 'Aceleración angular |γ|', val: `${Math.abs(gamma).toFixed(3)} s⁻²`, color: '#f59e0b' },
        { title: 'Velocidad angular |ω(t)|', val: `${Math.abs(omega).toFixed(2)} s⁻¹`, color: '#10b981' },
        { title: 'Ángulo inclinado θ(t)', val: `${((Math.abs(theta) * 180) / Math.PI).toFixed(1)}°`, color: '#a855f7' },
        { title: 'Tiempo transcurrido', val: `${t.toFixed(2)} s`, color: isDark ? '#cbd5e1' : '#334155' },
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
      ctx.fillText(`M=${torque} N·m | I=${inertia} kg·m² | |γ|=${Math.abs(gamma).toFixed(2)} s⁻²`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, m1Kg, m2Kg, arm, t, theta, omega, torque, inertia, gamma]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Momento ∑M(O)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{torque.toFixed(0)} N·m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Inercia I</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{inertia.toFixed(0)} kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración |γ|</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{Math.abs(gamma).toFixed(3)} s⁻²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">|ω| actual</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{Math.abs(omega).toFixed(2)} s⁻¹</span>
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
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setM1Kg(defaultM1);
              setM2Kg(defaultM2);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>m₁={m1Kg}kg</span>
            <input
              type="range"
              min={20}
              max={60}
              step={5}
              value={m1Kg}
              onChange={(e) => {
                setIsPlaying(false);
                setT(0);
                setM1Kg(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>m₂={m2Kg}kg</span>
            <input
              type="range"
              min={20}
              max={60}
              step={5}
              value={m2Kg}
              onChange={(e) => {
                setIsPlaying(false);
                setT(0);
                setM2Kg(Number(e.target.value));
              }}
              className="w-20 accent-emerald-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
