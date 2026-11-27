import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PointMassRodTorqueSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: PointMassRodTorqueSimulationConfig;
}

export const PointMassRodTorqueCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM = config?.massKg ?? 0.1;
  const defaultL = config?.lengthM ?? 1.0;
  const defaultF = config?.forceN ?? 1.0;
  const defaultRps = config?.targetRps ?? 5.0;

  const [forceN, setForceN] = useState<number>(defaultF);
  const [massG, setMassG] = useState<number>(Math.round(defaultM * 1000));
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const massKg = massG / 1000;
  const inertiaA = massKg * defaultL * defaultL;
  const torque = forceN * defaultL;
  const gamma = torque / inertiaA;
  const omegaTarget = 2 * Math.PI * defaultRps;
  const tTarget = omegaTarget / gamma;
  const tMax = Math.max(tTarget * 1.15, 4);

  useEffect(() => {
    setForceN(defaultF);
    setMassG(Math.round(defaultM * 1000));
    setT(0);
    setIsPlaying(false);
  }, [defaultF, defaultM, defaultL, defaultRps]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tTarget) {
          setIsPlaying(false);
          return tTarget;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tTarget]);

  const omega = gamma * t;
  const theta = 0.5 * gamma * t * t;
  const freqRps = omega / (2 * Math.PI);

  const handleReset = () => {
    setIsPlaying(false);
    setForceN(defaultF);
    setMassG(Math.round(defaultM * 1000));
    setT(0);
  };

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
    const ax = sceneW * 0.5;
    const ay = isCompact ? h * 0.56 : h * 0.52;
    const rodPx = isCompact ? Math.min(w * 0.28, h * 0.24) : Math.min(sceneW * 0.31, h * 0.31);

    // Plano horizontal XY y círculo de trayectoria
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(2, 132, 199, 0.25)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(ax, ay, rodPx, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Ejes de referencia x, y en plano horizontal
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(100, 116, 139, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ax - rodPx - 28, ay);
    ctx.lineTo(ax + rodPx + 28, ay);
    ctx.moveTo(ax, ay - rodPx - 28);
    ctx.lineTo(ax, ay + rodPx + 28);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('x', ax + rodPx + 18, ay - 8);
    ctx.fillText('y', ax + 8, ay - rodPx - 18);

    // Posición de la masa m (rotación antihoraria: ángulo canvas = -theta)
    const ang = -theta;
    const mx = ax + rodPx * Math.cos(ang);
    const my = ay + rodPx * Math.sin(ang);

    // Varilla sin masa
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(mx, my);
    ctx.stroke();

    // Articulación A (pivote fijo)
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(ax, ay, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('A (pivote)', ax - 12, ay + 18);

    // Masa puntual m en el extremo
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fde68a' : '#92400e';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`m = ${massG} g`, mx - Math.sin(ang) * 26, my + Math.cos(ang) * 26);

    // Etiqueta longitud L sobre punto medio desplazado perpendicularmente
    const midX = (ax + mx) * 0.5;
    const midY = (ay + my) * 0.5;
    const nx = Math.sin(ang);
    const ny = -Math.cos(ang);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillText(`L = ${defaultL.toFixed(1)} m`, midX - nx * 16, midY - ny * 16);
    ctx.restore();

    // Vector fuerza constante F perpendicular a la varilla (sentido antihorario)
    const fLen = Math.min(72, Math.max(36, forceN * 42));
    const tx = Math.sin(ang);
    const ty = -Math.cos(ang);
    drawVectorArrow(ctx, mx, my, mx + tx * fLen, my + ty * fLen, '#f43f5e', `F = ${forceN.toFixed(1)} N`, {
      labelPosition: 'end',
      labelOffset: 14,
    });

    // Vector aceleración tangencial paralelo en carril exterior
    const atx = mx + Math.cos(ang) * 18;
    const aty = my + Math.sin(ang) * 18;
    drawVectorArrow(ctx, atx, aty, atx + tx * 46, aty + ty * 46, '#38bdf8', `γ = ${gamma.toFixed(1)} s⁻²`, {
      labelPosition: 'end',
      labelOffset: 12,
      dashed: true,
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
      ctx.fillText('Dinámica Rotacional (P1)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Momento de inercia (Iₐ)', val: `${inertiaA.toFixed(3)} kg·m²`, color: '#38bdf8' },
        { title: 'Momento M(A) = F·L', val: `${torque.toFixed(2)} N·m`, color: '#f43f5e' },
        { title: 'Aceleración angular (γ)', val: `${gamma.toFixed(2)} s⁻²`, color: '#f59e0b' },
        { title: 'Velocidad angular ω(t)', val: `${omega.toFixed(2)} s⁻¹`, color: '#10b981' },
        { title: 'Frecuencia f(t)', val: `${freqRps.toFixed(2)} / ${defaultRps} r.p.s.`, color: '#a855f7' },
        { title: 'Tiempo objetivo (5 rps)', val: `${tTarget.toFixed(2)} s`, color: isDark ? '#e2e8f0' : '#0f172a' },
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
      ctx.fillText(`γ=${gamma.toFixed(1)} s⁻² | ω=${omega.toFixed(1)} s⁻¹ | f=${freqRps.toFixed(2)} rps`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, theta, forceN, massG, defaultL, defaultRps, inertiaA, torque, gamma, omega, freqRps, tTarget]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo (t)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{t.toFixed(2)} s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración (γ)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{gamma.toFixed(2)} s⁻²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Frecuencia (f)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{freqRps.toFixed(2)} r.p.s.</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Instante 5 r.p.s.</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{tTarget.toFixed(2)} s</span>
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
            {isPlaying ? 'Pausar' : 'Impulsar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(tTarget);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            <FastForward className="w-3.5 h-3.5" />
            Ir a 5 r.p.s.
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>t={t.toFixed(2)}s</span>
            <input
              type="range"
              min={0}
              max={tMax}
              step={0.02}
              value={t}
              onChange={(e) => {
                setIsPlaying(false);
                setT(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>F={forceN.toFixed(1)}N</span>
            <input
              type="range"
              min={0.5}
              max={2.5}
              step={0.1}
              value={forceN}
              onChange={(e) => setForceN(Number(e.target.value))}
              className="w-20 accent-rose-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
