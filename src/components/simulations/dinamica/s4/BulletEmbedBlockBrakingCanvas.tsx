import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { BulletEmbedBlockBrakingSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: BulletEmbedBlockBrakingSimulationConfig;
}

export const BulletEmbedBlockBrakingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mBlock = config?.blockMassKg ?? 498;
  const mBullet = config?.bulletMassKg ?? 2;
  const vBlock0 = config?.blockV0Ms ?? 2;
  const vBullet0 = config?.bulletV0Ms ?? -98;
  const muK = config?.muK ?? 0.2;
  const g = 10;

  const mTot = mBlock + mBullet; // 500 kg
  const vf = (mBlock * vBlock0 + mBullet * vBullet0) / mTot; // 1.6 m/s
  const decel = muK * g; // 2 m/s^2
  const stopDist = (vf * vf) / (2 * decel); // 0.64 m = 64 cm
  const tStop = vf / decel; // 0.8 s

  const tPre = 0.5;
  const tMax = tPre + tStop; // 1.3 s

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
          const next = prev + dt * 0.45;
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

  const getSimState = (t: number) => {
    if (t < tPre) {
      const rem = tPre - t;
      return {
        phase: 'previo' as const,
        xBlock: -vBlock0 * rem * 0.12, // escala visual pre-impacto
        xBullet: 0.45 * (rem / tPre),
        vCurrent: vBlock0,
        distAfter: 0,
        tAfter: 0,
      };
    }
    const ta = Math.min(tStop, t - tPre);
    const dist = vf * ta - 0.5 * decel * ta * ta;
    const vCur = Math.max(0, vf - decel * ta);
    return {
      phase: ta >= tStop ? ('detenido' as const) : ('frenando' as const),
      xBlock: dist,
      xBullet: dist,
      vCurrent: vCur,
      distAfter: dist,
      tAfter: ta,
    };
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
    const padX = isCompact ? 34 : 64;
    const worldMin = -0.25;
    const worldMax = 0.9;
    const toPx = (xm: number) => padX + ((xm - worldMin) / (worldMax - worldMin)) * (w - padX * 2);

    // Piso con rayado
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(16, floorY);
    ctx.lineTo(w - 16, floorY);
    ctx.stroke();

    ctx.lineWidth = 1;
    for (let x = 20; x <= w - 20; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, floorY);
      ctx.lineTo(x - 7, floorY + 8);
      ctx.stroke();
    }

    const pImpact = toPx(0);
    const pStop = toPx(stopDist);

    // Marcadores 0 cm y 64 cm
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.beginPath();
    ctx.moveTo(pImpact, floorY - 90);
    ctx.lineTo(pImpact, floorY + 26);
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#10b981' : '#059669';
    ctx.beginPath();
    ctx.moveTo(pStop, floorY - 90);
    ctx.lineTo(pStop, floorY + 26);
    ctx.stroke();
    ctx.restore();

    // Cota d = 0,64 m = 64 cm
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(pImpact, floorY + 24);
    ctx.lineTo(pStop, floorY + 24);
    ctx.stroke();

    ctx.font = `bold ${isCompact ? 10 : 11}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText('d = 0,64 m (64 cm)', (pImpact + pStop) / 2, floorY + 42);

    const st = getSimState(time);
    const bx = toPx(st.xBlock);
    const bw = isCompact ? 62 : 76;
    const bh = isCompact ? 44 : 54;

    // Bloque 498 kg
    ctx.fillStyle = isDark ? '#334155' : '#475569';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx - bw / 2, floorY - bh, bw, bh, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${isCompact ? 10 : 11}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(st.phase === 'previo' ? '498 kg' : '500 kg', bx, floorY - bh / 2);

    // Proyectil 2 kg
    const pxBullet = st.phase === 'previo' ? toPx(st.xBullet) : bx + bw / 2 - 12;
    const pyBullet = floorY - bh / 2;
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(pxBullet, pyBullet, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (st.phase === 'previo') {
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('2 kg (-98 m/s ←)', Math.min(w - 72, pxBullet), pyBullet - 20);
      ctx.fillStyle = isDark ? '#34d399' : '#059669';
      ctx.fillText('v0 = +2 m/s →', bx, floorY - bh - 16);
    } else {
      ctx.fillStyle = st.phase === 'detenido' ? '#10b981' : '#38bdf8';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(
        st.phase === 'detenido' ? 'Detenido (v = 0, t = 0,8 s)' : `v = ${st.vCurrent.toFixed(2)} m/s →`,
        bx,
        floorY - bh - 16
      );
    }

    // Barra comparativa Trabajo-Energía (en parte superior derecha)
    const barW = isCompact ? 130 : 185;
    const barX = w - barW - 14;
    const barY = 16;
    const ecRatio = st.phase === 'previo' ? 1 : Math.pow(st.vCurrent / vf, 2);
    ctx.fillStyle = isDark ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, 48, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Ec = ${(640 * ecRatio).toFixed(0)} J / 640 J`, barX + 8, barY + 8);

    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.fillRect(barX + 8, barY + 28, barW - 16, 10);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(barX + 8, barY + 28, (barW - 16) * Math.max(0, ecRatio), 10);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.fillText('Choque plástico + Frenado por Trabajo y Energía', 14, 14);
  }, [time, isDark, resizeTick, stopDist, vf]);

  const st = getSimState(time);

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
          <span className="text-slate-500 dark:text-slate-400 block">v conjunto inicial</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">1,60 m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v actual</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{st.vCurrent.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Distancia (L = ΔEc)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {(st.distAfter * 100).toFixed(1)} cm / 64 cm
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Tiempo (I = Δp)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{st.tAfter.toFixed(2)} s / 0,80 s</span>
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
            step={0.02}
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
              setTime(tPre);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            Impacto
          </button>
        </div>
      </div>
    </div>
  );
};
