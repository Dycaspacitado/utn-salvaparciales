import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { CartVerticalDropRoughStopSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: CartVerticalDropRoughStopSimulationConfig;
}

export const CartVerticalDropRoughStopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mCart = config?.cartMassKg ?? 50;
  const v0 = config?.v0Ms ?? 80;
  const vAfter = config?.vAfterMs ?? 40;
  const stopDist = config?.stopDistanceM ?? 100;
  const g = 10;

  const mLoad = (mCart * v0) / vAfter - mCart; // 50 kg
  const muK = (vAfter * vAfter) / (2 * g * stopDist); // 0.8
  const decel = muK * g; // 8 m/s^2
  const tStop = vAfter / decel; // 5 s

  // Fase 1: 0..1 s (liso a 80 m/s, cae el bulto en t = 1 s)
  // Fase 2: 1..2 s (liso a 40 m/s con bulto encima)
  // Fase 3: 2..7 s (rugoso 100 m hasta detenerse)
  const tDrop = 1.0;
  const tRoughStart = 2.0;
  const tMax = tRoughStart + tStop; // 7 s

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 1.4;
          if (next >= tMax) {
            setIsPlaying(false);
            return tMax;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tMax]);

  const getState = (t: number) => {
    if (t < tDrop) {
      return { x: -120 + 80 * t, v: v0, hasLoad: false, phase: 'liso1' as const, dRough: 0 };
    }
    if (t < tRoughStart) {
      return { x: -40 + 40 * (t - tDrop), v: vAfter, hasLoad: true, phase: 'liso2' as const, dRough: 0 };
    }
    const tr = Math.min(tStop, t - tRoughStart);
    const dRough = vAfter * tr - 0.5 * decel * tr * tr;
    const vCur = Math.max(0, vAfter - decel * tr);
    return { x: dRough, v: vCur, hasLoad: true, phase: tr >= tStop ? ('stop' as const) : ('rugoso' as const), dRough };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth || 800;
    const h = canvas.clientHeight || 360;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isCompact = w < 480;
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const floorY = Math.round(h * 0.66);
    const padX = isCompact ? 24 : 46;
    const xMin = -135;
    const xMax = 115;
    const toPx = (xm: number) => padX + ((xm - xMin) / (xMax - xMin)) * (w - padX * 2);

    const pDrop = toPx(-40);
    const pRough = toPx(0);
    const pEnd = toPx(100);

    // Tramo liso (azul) y tramo rugoso (rojo)
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.beginPath();
    ctx.moveTo(16, floorY);
    ctx.lineTo(pRough, floorY);
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#f43f5e' : '#e11d48';
    ctx.beginPath();
    ctx.moveTo(pRough, floorY);
    ctx.lineTo(w - 16, floorY);
    ctx.stroke();

    // Rugosidad en tramo rugoso
    ctx.lineWidth = 1.2;
    for (let x = pRough; x <= w - 20; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x, floorY);
      ctx.lineTo(x + 4, floorY + 7);
      ctx.lineTo(x + 8, floorY);
      ctx.stroke();
    }

    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText('Tramo liso (μ = 0)', (16 + pRough) / 2, floorY + 22);
    ctx.fillStyle = isDark ? '#fb7185' : '#be123c';
    ctx.fillText('Tramo rugoso (100 m, μc = 0,8)', (pRough + pEnd) / 2, floorY + 22);

    // Líneas guía
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? 'rgba(251,191,36,0.5)' : 'rgba(217,119,6,0.5)';
    ctx.beginPath();
    ctx.moveTo(pDrop, floorY - 120);
    ctx.lineTo(pDrop, floorY + 8);
    ctx.moveTo(pEnd, floorY - 90);
    ctx.lineTo(pEnd, floorY + 8);
    ctx.stroke();
    ctx.restore();

    const st = getState(time);
    const cx = toPx(st.x);
    const cw = isCompact ? 50 : 62;
    const ch = 36;

    // Móvil 50 kg
    ctx.fillStyle = isDark ? '#1e40af' : '#2563eb';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - cw / 2, floorY - ch - 8, cw, ch, 5);
    ctx.fill();
    ctx.stroke();

    // Ruedas
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.beginPath();
    ctx.arc(cx - cw * 0.28, floorY - 5, 5, 0, Math.PI * 2);
    ctx.arc(cx + cw * 0.28, floorY - 5, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-sans-serif, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('50 kg', cx, floorY - ch / 2 - 8);

    // Bulto m = 50 kg (cae verticalmente en pDrop)
    const loadW = isCompact ? 30 : 36;
    const loadH = 20;
    const loadX = st.hasLoad ? cx : pDrop;
    const loadY = st.hasLoad
      ? floorY - ch - 11 - loadH
      : floorY - ch - 11 - loadH - Math.max(0, (tDrop - time) * 80);

    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(loadX - loadW / 2, loadY, loadW, loadH, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 10px ui-sans-serif, sans-serif';
    ctx.fillText('m=50', loadX, loadY + loadH / 2);

    // Etiqueta velocidad sobre el móvil
    ctx.fillStyle = isDark ? '#34d399' : '#059669';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`v = ${st.v.toFixed(1)} m/s`, cx, Math.min(loadY, floorY - ch - 12) - 10);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Depósito vertical de bulto (px = cte) + Frenado en 100 m', 14, 12);
  }, [time, isDark, resizeTick]);

  const st = getState(time);

  return (
    <div data-sim-container="true" className="w-full flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Masa del bulto (a)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{mLoad.toFixed(0)} kg</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Coef. roce μc (b)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{muK.toFixed(1)}</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Velocidad actual</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{st.v.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Recorrido rugoso</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{st.dRough.toFixed(1)} m / 100 m</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (time >= tMax) setTime(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = {time.toFixed(2)} s</span>
          <input
            type="range"
            min={0}
            max={tMax}
            step={0.05}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer"
          />
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(tDrop);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            Bulto
          </button>
        </div>
      </div>
    </div>
  );
};
