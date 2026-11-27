import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { MotorEfficiencyVerticalLiftSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: MotorEfficiencyVerticalLiftSimulationConfig;
}

export const MotorEfficiencyVerticalLiftCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 80;
  const v = config?.speedMs ?? 0.3;
  const wattsPerHp = config?.wattsPerHp ?? 745;
  const g = config?.gravity ?? 10;

  const [effPct, setEffPct] = useState<number>(Math.round((config?.efficiency ?? 0.75) * 100));
  const [yM, setYM] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const eff = effPct / 100;
  const weightN = m * g; // 800 N
  const pUtilW = weightN * v; // 240 W
  const pMotorW = pUtilW / eff; // 320 W
  const pMotorHp = pMotorW / wattsPerHp; // 0.4295 HP ~ 0.43 HP

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      setYM((prev) => {
        const next = prev + v * dt * 2.0;
        if (next >= 3) {
          setIsPlaying(false);
          return 3;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, v]);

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

    const cx = W * 0.34;
    const motorY = H * 0.16;
    const floorY = H * 0.86;
    const startY = floorY - 26;
    const pxPerM = (startY - (motorY + 60)) / 3;
    const loadY = startY - yM * pxPerM;

    ctx.save();
    // Motor arriba
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - 34, motorY - 20, 68, 40, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MOTOR', cx, motorY);

    // Cable
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, motorY + 20);
    ctx.lineTo(cx, loadY - 24);
    ctx.stroke();

    // Carga (hombre 80 kg)
    ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(cx - 26, loadY - 24, 52, 42, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText(`${m} kg`, cx, loadY - 3);

    // Piso
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.12, floorY);
    ctx.lineTo(W * 0.56, floorY);
    ctx.stroke();

    // Balance de Potencia a la derecha
    const isNarrow = W < 440;
    const barBase = floorY;
    const barMaxH = isNarrow ? H * 0.48 : H * 0.58;
    const maxWRef = 600;
    const bx0 = isNarrow ? W * 0.72 : W * 0.64;
    const barW = isNarrow ? 28 : 36;
    const pLostW = pMotorW - pUtilW;

    const bhTotal = Math.min(barMaxH, (pMotorW / maxWRef) * barMaxH);
    const bhUtil = (pUtilW / pMotorW) * bhTotal;
    const bhLost = bhTotal - bhUtil;

    ctx.fillStyle = '#10b981';
    ctx.fillRect(bx0, barBase - bhUtil, barW, bhUtil);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(bx0, barBase - bhTotal, barW, bhLost);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    if (isNarrow) {
      ctx.textAlign = 'center';
      ctx.fillText(`Útil: ${pUtilW.toFixed(0)}W`, bx0 + barW / 2, barBase - bhTotal - 18);
      ctx.fillStyle = '#ef4444';
      ctx.fillText(`Pérd: ${pLostW.toFixed(0)}W`, bx0 + barW / 2, barBase - bhTotal - 6);
    } else {
      ctx.textAlign = 'left';
      ctx.fillText(`P útil: ${pUtilW.toFixed(0)} W`, bx0 + barW + 8, barBase - bhUtil / 2);
      ctx.fillText(`Pérdida: ${pLostW.toFixed(0)} W`, bx0 + barW + 8, barBase - bhUtil - bhLost / 2);
    }
    ctx.restore();

    drawVectorArrow(ctx, cx, loadY - 24, cx, loadY - 62, '#10b981', `T = ${weightN} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, cx, loadY + 18, cx, loadY + 52, '#ef4444', `P = ${weightN} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
  }, [yM, effPct, pUtilW, pMotorW, weightN, m, isDark, resizeTick]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0 w-full sm:w-auto">
          <Sliders className="w-3.5 h-3.5 text-sky-500 shrink-0" />
          <span className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Rendimiento η:
          </span>
          <input
            type="range"
            min="40"
            max="100"
            step="5"
            value={effPct}
            onChange={(e) => setEffPct(parseInt(e.target.value, 10))}
            className="flex-1 min-w-[72px] accent-sky-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 w-10 text-right shrink-0">
            {effPct}%
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (yM >= 2.98) setYM(0);
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Elevar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setEffPct(75);
              setYM(0);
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
            <Activity className="w-3 h-3 text-sky-500" /> Potencia útil
          </span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{pUtilW.toFixed(0)} W</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Potencia motor (W)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{pMotorW.toFixed(1)} W</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Potencia motor (HP)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{pMotorHp.toFixed(2)} HP</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Velocidad constante</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{v} m/s (1 HP = 745 W)</span>
        </div>
      </div>
    </div>
  );
};
