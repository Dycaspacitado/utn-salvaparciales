import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PulleyRisingMassMaxHeightSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: PulleyRisingMassMaxHeightSimulationConfig;
}

export const PulleyRisingMassMaxHeightCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const r = config?.radiusM ?? 0.2;
  const inertia = config?.inertiaKgM2 ?? 0.8;
  const m = config?.massKg ?? 5.0;
  const defaultV0 = config?.v0Ms ?? 2.0;

  const [v0, setV0] = useState<number>(defaultV0);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const weight = m * g; // 50 N
  const iOverR2 = inertia / (r * r); // 20 kg
  const aDown = weight / (m + iOverR2); // 2 m/s² hacia abajo
  const tension = m * (g - aDown); // 40 N
  const tApex = v0 / aDown; // 1.0 s
  const hMax = (v0 * v0) / (2 * aDown); // 1.0 m

  useEffect(() => {
    setV0(defaultV0);
    setT(0);
    setIsPlaying(false);
  }, [defaultV0, r, inertia, m]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tApex) {
          setIsPlaying(false);
          return tApex;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tApex]);

  const yUp = v0 * t - 0.5 * aDown * t * t;
  const vCur = Math.max(0, v0 - aDown * t);
  const theta = -yUp / r; // sube desenrollando -> giro antihorario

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
    const cx = isCompact ? sceneW * 0.36 : sceneW * 0.46;
    const cy = isCompact ? h * 0.30 : h * 0.28;
    const pR = isCompact ? 46 : 56;

    ctx.save();
    // Soporte
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - pR - 26);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillRect(cx - 24, cy - pR - 32, 48, 7);

    // Polea
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, pR);
    grad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(224, 242, 254, 0.95)');
    grad.addColorStop(1, isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(186, 230, 253, 0.85)');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, pR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 1.5;
    for (let k = 0; k < 6; k++) {
      const ang = theta + (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + pR * Math.cos(ang), cy + pR * Math.sin(ang));
      ctx.stroke();
    }

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Escala vertical de ascenso (0 a hMax)
    const ropeX = cx + pR;
    const yBase = isCompact ? h * 0.78 : h * 0.76;
    const maxRisePx = 110;
    const blockY = yBase - (yUp / Math.max(0.1, hMax)) * maxRisePx;

    const ruleX = ropeX + (isCompact ? 46 : 66);
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(ruleX, yBase);
    ctx.lineTo(ruleX, yBase - maxRisePx);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ruleX - 6, yBase);
    ctx.lineTo(ruleX + 6, yBase);
    ctx.moveTo(ruleX - 6, yBase - maxRisePx);
    ctx.lineTo(ruleX + 6, yBase - maxRisePx);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('y = 0', ruleX, yBase + 16);
    ctx.fillText(`h = ${hMax.toFixed(2)} m`, ruleX, yBase - maxRisePx - 14);

    // Cuerda
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ropeX, cy);
    ctx.lineTo(ropeX, blockY);
    ctx.stroke();

    // Bloque
    const bw = 38;
    const bh = 30;
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : 'rgba(254, 243, 199, 0.95)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(ropeX - bw / 2, blockY, bw, bh, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#fde68a' : '#92400e';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('m', ropeX, blockY + 19);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`r = ${r.toFixed(1)} m`, cx, cy + pR + 22);
    ctx.restore();

    drawVectorArrow(ctx, ropeX, blockY, ropeX, blockY - 36, '#10b981', `T=${tension.toFixed(0)} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, ropeX, blockY + bh, ropeX, blockY + bh + 44, '#f43f5e', `P=${weight.toFixed(0)} N`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    if (vCur > 0.05) {
      drawVectorArrow(ctx, ropeX - 52, blockY + bh, ropeX - 52, blockY + bh - 38, '#38bdf8', `v=${vCur.toFixed(2)} m/s`, {
        labelPosition: 'left',
        labelOffset: 8,
        dashed: true,
      });
    }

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
      ctx.fillText('Ascenso con Polea (P12)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Inercia eq. (m + I/r²)', val: `${(m + iOverR2).toFixed(0)} kg`, color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'Desaceleración (a)', val: `${aDown.toFixed(2)} m/s² (↓)`, color: '#f43f5e' },
        { title: 'Tensión cuerda (T)', val: `${tension.toFixed(1)} N`, color: '#10b981' },
        { title: 'Altura máxima (h)', val: `${hMax.toFixed(2)} m`, color: '#f59e0b' },
        { title: 'Altura actual y(t)', val: `${yUp.toFixed(2)} m`, color: '#38bdf8' },
        { title: 'Velocidad v(t)', val: `${vCur.toFixed(2)} m/s`, color: '#a855f7' },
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
      ctx.fillText(`a=${aDown.toFixed(1)} m/s² | h=${hMax.toFixed(2)} m | v=${vCur.toFixed(2)} m/s`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, theta, yUp, vCur, r, hMax, m, iOverR2, aDown, tension, weight]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Desaceleración (a)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aDown.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura actual y(t)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{yUp.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura máxima (h)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{hMax.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v(t)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vCur.toFixed(2)} m/s</span>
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
            {isPlaying ? 'Pausar' : 'Subir'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setT(tApex);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
          >
            <FastForward className="w-3.5 h-3.5" />
            Ir a h máx
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setV0(defaultV0);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>v₀={v0.toFixed(1)}m/s</span>
          <input
            type="range"
            min={1}
            max={4}
            step={0.2}
            value={v0}
            onChange={(e) => {
              setIsPlaying(false);
              setT(0);
              setV0(Number(e.target.value));
            }}
            className="w-24 accent-amber-500"
          />
        </label>
      </div>
    </div>
  );
};
