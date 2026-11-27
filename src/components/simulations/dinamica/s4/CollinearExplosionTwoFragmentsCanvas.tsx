import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { CollinearExplosionTwoFragmentsSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: CollinearExplosionTwoFragmentsSimulationConfig;
}

export const CollinearExplosionTwoFragmentsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const M = config?.totalMassKg ?? 10;
  const v0 = config?.v0Ms ?? 1;
  const deltaEc = config?.deltaEcJ ?? 20;

  const mFrag = M / 2; // 5 kg
  const ec0 = 0.5 * M * v0 * v0; // 5 J
  const ecFinal = ec0 + deltaEc; // 25 J
  // v1 + v2 = 2 v0 = 2; v1^2 + v2^2 = 10 => v1 = 3 m/s, v2 = -1 m/s
  const v1 = 3;
  const v2 = -1;

  const tExp = 1.5;
  const tMax = 4.0;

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
          const next = prev + dt * 0.9;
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

  const exploded = time >= tExp;
  const xCM = v0 * time;
  const x1 = exploded ? v0 * tExp + v1 * (time - tExp) : xCM;
  const x2 = exploded ? v0 * tExp + v2 * (time - tExp) : xCM;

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

    const padX = isCompact ? 26 : 50;
    const xMin = -2.2;
    const xMax = 10.2;
    const toPx = (xm: number) => padX + ((xm - xMin) / (xMax - xMin)) * (w - padX * 2);
    const axisY = Math.round(h * 0.56);

    // Eje de movimiento sin fuerzas exteriores
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, axisY);
    ctx.lineTo(w - 16, axisY);
    ctx.stroke();

    // Ticks de 0 m a 10 m
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    for (let gx = -2; gx <= 10; gx += 2) {
      const px = toPx(gx);
      ctx.beginPath();
      ctx.moveTo(px, axisY - 5);
      ctx.lineTo(px, axisY + 5);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText(`${gx} m`, px, axisY + 20);
    }

    // Marca del Centro de Masa (CM) siempre a vCM = 1 m/s
    const cmPx = toPx(xCM);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#c084fc';
    ctx.beginPath();
    ctx.moveTo(cmPx, axisY - 64);
    ctx.lineTo(cmPx, axisY + 38);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(cmPx, axisY, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillText(`CM (${xCM.toFixed(1)} m, vCM = 1 m/s)`, cmPx, axisY + 48);

    if (!exploded) {
      const cx = toPx(xCM);
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, axisY, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('10 kg', cx, axisY);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textBaseline = 'bottom';
      ctx.fillText('v0 = +1 m/s →', cx, axisY - 28);
    } else {
      // Destello en punto de explosión
      const expPx = toPx(v0 * tExp);
      if (time - tExp < 0.35) {
        ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.beginPath();
        ctx.arc(expPx, axisY, 26, 0, Math.PI * 2);
        ctx.fill();
      }

      const p1 = toPx(x1);
      const p2 = toPx(x2);

      // Fragmento 2 (-1 m/s)
      ctx.fillStyle = '#f43f5e';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p2, axisY, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('5 kg', p2, axisY);
      ctx.fillStyle = isDark ? '#fb7185' : '#be123c';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textBaseline = 'bottom';
      ctx.fillText('← v2 = -1 m/s', p2, axisY - 22);

      // Fragmento 1 (+3 m/s)
      ctx.fillStyle = '#10b981';
      ctx.strokeStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p1, axisY, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('5 kg', p1, axisY);
      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textBaseline = 'bottom';
      ctx.fillText('v1 = +3 m/s →', p1, axisY - 22);
    }

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Explosión interna colineal (ΔEc = +20 J, p = 10 N·s cte)', 14, 12);
  }, [time, exploded, xCM, x1, x2, isDark, resizeTick]);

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
          <span className="text-slate-500 dark:text-slate-400 block">Estado</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{exploded ? 'Post-explosión' : 'Compacto'}</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Velocidades (m1, m2)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {exploded ? `${v1} m/s y ${v2} m/s` : `${v0} m/s`}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Momento total p</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {exploded ? mFrag * v1 + mFrag * v2 : M * v0} kg·m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Energía cinética</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {exploded ? `${ecFinal} J` : `${ec0} J`} (+20 J)
          </span>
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
              setTime(tExp);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            Explosión
          </button>
        </div>
      </div>
    </div>
  );
};
