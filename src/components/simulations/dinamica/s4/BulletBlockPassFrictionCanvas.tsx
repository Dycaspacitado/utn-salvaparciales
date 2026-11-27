import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { BulletBlockPassFrictionSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: BulletBlockPassFrictionSimulationConfig;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  label: string,
  isDark: boolean,
  labelAbove = true
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 4) return;
  const angle = Math.atan2(dy, dx);
  const head = 9;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = 'bold 11px ui-monospace, monospace';
    const tw = ctx.measureText(label).width;
    const pw = tw + 10;
    const ph = 18;
    const w = ctx.canvas.clientWidth || 800;
    const h = ctx.canvas.clientHeight || 360;
    const rawCx = (x1 + x2) / 2;
    const rawCy = labelAbove ? Math.min(y1, y2) - 14 : Math.max(y1, y2) + 14;
    const px = Math.max(6, Math.min(w - pw - 6, rawCx - pw / 2));
    const py = Math.max(6, Math.min(h - ph - 6, rawCy - ph / 2));

    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px + pw / 2, py + ph / 2);
  }
  ctx.restore();
}

export const BulletBlockPassFrictionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mBullet = config?.bulletMassKg ?? 0.005;
  const mBlock = config?.blockMassKg ?? 1;
  const vBullet0 = config?.bulletV0Ms ?? 500;
  const vBlock0 = config?.blockV0Ms ?? -10;
  const vBulletF = config?.bulletVfMs ?? 100;
  const muK = config?.muK ?? 0.2;
  const g = 10;

  // Conservación de p: m_b v_b0 + M v_M0 = m_b v_bf + M v_Mf
  const vBlockAfter = (mBullet * vBullet0 + mBlock * vBlock0 - mBullet * vBulletF) / mBlock; // -8 m/s
  const decel = muK * g; // 2 m/s^2
  const tStop = Math.abs(vBlockAfter) / decel; // 4 s
  const stopDist = (vBlockAfter * vBlockAfter) / (2 * decel); // 16 m

  const tPre = 1.0; // tiempo visual previo al impacto
  const tTotal = tPre + tStop; // 5 s

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showVectors, setShowVectors] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;

    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 1.1;
          if (next >= tTotal) {
            setIsPlaying(false);
            return tTotal;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tTotal]);

  const getState = (t: number) => {
    if (t < tPre) {
      const rem = tPre - t;
      // Bloque moviéndose hacia la izquierda (-10 m/s) y bala hacia la derecha (+500 m/s en escala comprimida)
      const blockX = 10 * rem; // en t=0 está en +10 m respecto al origen del impacto
      const bulletX = -18 * rem; // escala visual previa
      return { phase: 'previo' as const, blockX, blockV: vBlock0, bulletX, bulletV: vBullet0 };
    }
    const tb = Math.min(tStop, t - tPre);
    const blockX = vBlockAfter * tb + 0.5 * decel * tb * tb; // negativo hacia la izquierda hasta -16 m
    const blockV = Math.min(0, vBlockAfter + decel * tb);
    const bulletX = (t - tPre) * 14; // abandona hacia +x
    return {
      phase: t >= tTotal ? ('detenido' as const) : ('frenado' as const),
      blockX,
      blockV,
      bulletX,
      bulletV: vBulletF,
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

    // Grilla sutil
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.06)';
    ctx.lineWidth = 1;
    for (let gx = 32; gx < w; gx += 32) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    const padX = isCompact ? 24 : 52;
    const worldMin = -18;
    const worldMax = 14;
    const toPx = (xm: number) => padX + ((xm - worldMin) / (worldMax - worldMin)) * (w - padX * 2);
    const floorY = Math.round(h * 0.65);

    // Superficie con rozamiento
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(16, floorY);
    ctx.lineTo(w - 16, floorY);
    ctx.stroke();

    ctx.lineWidth = 1;
    for (let hx = 20; hx <= w - 20; hx += 12) {
      ctx.beginPath();
      ctx.moveTo(hx, floorY);
      ctx.lineTo(hx - 7, floorY + 8);
      ctx.stroke();
    }

    // Marcas de distancia: -16 m (parada) y 0 m (choque)
    const impactPx = toPx(0);
    const stopPx = toPx(-stopDist);

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.beginPath();
    ctx.moveTo(impactPx, floorY - 88);
    ctx.lineTo(impactPx, floorY + 26);
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
    ctx.beginPath();
    ctx.moveTo(stopPx, floorY - 88);
    ctx.lineTo(stopPx, floorY + 26);
    ctx.stroke();
    ctx.restore();

    // Cota Δx = 16 m
    const cotaY = floorY + 26;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(stopPx, cotaY);
    ctx.lineTo(impactPx, cotaY);
    ctx.stroke();

    ctx.font = `bold ${isCompact ? 10 : 11}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText('Δx = 16 m', (stopPx + impactPx) / 2, cotaY + 16);

    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText('Parada (-16 m)', Math.max(54, stopPx), floorY + 56);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText('Choque (0 m)', impactPx, floorY + 56);

    // Estado actual
    const st = getState(time);
    const blockPx = toPx(st.blockX);
    const bw = isCompact ? 38 : 48;
    const bh = isCompact ? 34 : 42;

    // Bloque M = 1 kg
    ctx.fillStyle = isDark ? '#1e3a8a' : '#2563eb';
    ctx.strokeStyle = isDark ? '#93c5fd' : '#1d4ed8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(blockPx - bw / 2, floorY - bh, bw, bh, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${isCompact ? 10 : 11}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('1 kg', blockPx, floorY - bh / 2);

    // Bala m = 5 g
    const bulletPx = Math.max(12, Math.min(w - 12, toPx(st.bulletX)));
    const bulletPy = floorY - bh / 2;
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(bulletPx, bulletPy, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (showVectors) {
      if (Math.abs(st.blockV) > 0.1) {
        const vLen = isCompact ? 36 : 50;
        drawArrow(
          ctx,
          blockPx,
          floorY - bh - 12,
          blockPx - vLen,
          floorY - bh - 12,
          isDark ? '#34d399' : '#059669',
          `vM = ${Math.abs(st.blockV).toFixed(1)} m/s`,
          isDark,
          true
        );
      }

      if (st.phase === 'frenado') {
        drawArrow(
          ctx,
          blockPx + bw / 2,
          floorY - 12,
          blockPx + bw / 2 + (isCompact ? 38 : 54),
          floorY - 12,
          isDark ? '#fb7185' : '#e11d48',
          'Froz = 2 N',
          isDark,
          false
        );
      }

      if (bulletPx > 35 && bulletPx < w - 35) {
        drawArrow(
          ctx,
          bulletPx,
          bulletPy - 16,
          bulletPx + (isCompact ? 34 : 46),
          bulletPy - 16,
          isDark ? '#fbbf24' : '#d97706',
          st.phase === 'previo' ? 'vb0 = 500 m/s' : 'vbf = 100 m/s',
          isDark,
          true
        );
      }
    }

    // Encabezado
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      st.phase === 'previo'
        ? '1) Instante previo al impacto frontal'
        : st.phase === 'frenado'
        ? '2) Bala atraviesa y bloque frena con rozamiento (μc = 0,2)'
        : '3) Bloque detenido tras recorrer Δx = 16 m',
      14,
      14
    );
  }, [time, isDark, showVectors, resizeTick, stopDist]);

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
          <span className="text-slate-500 dark:text-slate-400 block">Fase</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {st.phase === 'previo' ? 'Previo al choque' : st.phase === 'frenado' ? 'Frenado (μc = 0,2)' : 'Detenido'}
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v bloque</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{st.blockV.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v post-choque</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{vBlockAfter.toFixed(1)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Distancia frenado</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">
            {st.phase === 'previo' ? '0.00 m' : `${Math.abs(st.blockX).toFixed(2)} m`} / {stopDist.toFixed(0)} m
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (time >= tTotal) setTime(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
          <button
            onClick={() => setShowVectors((v) => !v)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {showVectors ? 'Ocultar vectores' : 'Ver vectores'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0 w-full sm:w-auto">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">t = {time.toFixed(2)} s</span>
          <input
            type="range"
            min={0}
            max={tTotal}
            step={0.05}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="flex-1 min-w-[72px] accent-sky-500 cursor-pointer"
          />
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(tPre);
            }}
            className="px-2 py-1 text-[11px] font-mono rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap"
          >
            Choque
          </button>
        </div>
      </div>
    </div>
  );
};
