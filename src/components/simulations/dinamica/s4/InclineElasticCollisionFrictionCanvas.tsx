import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { InclineElasticCollisionFrictionSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: InclineElasticCollisionFrictionSimulationConfig;
}

export const InclineElasticCollisionFrictionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 2;
  const m2 = config?.m2Kg ?? 3;
  const angleDeg = config?.angleDeg ?? 37;
  const v10 = config?.v10Ms ?? 5;
  const d1 = config?.smoothDistM ?? 0.75;
  const d2 = config?.roughDistM ?? 0.5;
  const g = 10;
  const sinA = 0.6;
  const cosA = 0.8;

  // Fase 1: m1 sube 0.75 m sin roce -> a1 = -g*sin37 = -6 m/s^2
  const a1 = -g * sinA;
  const v1Pre = Math.sqrt(v10 * v10 + 2 * a1 * d1); // 4 m/s
  const t1 = (v1Pre - v10) / a1; // 1/6 s ≈ 0.1667 s

  // Choque elástico: v2f = 2*m1/(m1+m2)*v1Pre = 3.2 m/s, v1f = (m1-m2)/(m1+m2)*v1Pre = -0.8 m/s
  const v2Post = ((2 * m1) / (m1 + m2)) * v1Pre; // 3.2 m/s
  const v1Post = ((m1 - m2) / (m1 + m2)) * v1Pre; // -0.8 m/s

  // Fase 2: m2 sube 0.50 m con roce μc = 0.53 -> a2 = -g*(sin37 + 0.53*cos37) = -10.24 m/s^2
  const muK = (0.5 * v2Post * v2Post - g * d2 * sinA) / (g * d2 * cosA); // 0.53
  const a2 = -g * (sinA + muK * cosA); // -10.24 m/s^2
  const t2 = -v2Post / a2; // 0.3125 s
  const tMax = t1 + t2; // 0.4792 s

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
          const next = prev + dt * 0.28;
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

  const collided = time >= t1;
  const s1 = !collided
    ? v10 * time + 0.5 * a1 * time * time
    : Math.max(0, d1 + v1Post * (time - t1) + 0.5 * a1 * Math.pow(time - t1, 2));
  const v1Cur = !collided ? v10 + a1 * time : v1Post + a1 * (time - t1);

  const dt2 = Math.max(0, Math.min(t2, time - t1));
  const s2 = collided ? d1 + v2Post * dt2 + 0.5 * a2 * dt2 * dt2 : d1;
  const v2Cur = collided ? Math.max(0, v2Post + a2 * dt2) : 0;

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

    // Plano inclinado 37°
    const baseLeftX = isCompact ? 38 : 95;
    const baseBottomY = Math.round(h * 0.84);
    const rampLenPx = Math.min(w * 0.72, h * 0.96);
    const totalMeters = 1.45;
    const pxPerM = rampLenPx / totalMeters;

    const ux = cosA;
    const uy = -sinA;
    const nx = -sinA;
    const ny = -cosA;

    const ptAt = (s: number, offN = 0) => ({
      x: baseLeftX + s * pxPerM * ux + offN * nx,
      y: baseBottomY + s * pxPerM * uy + offN * ny,
    });

    const pTop = ptAt(totalMeters);
    const pCol = ptAt(d1);
    const pEnd2 = ptAt(d1 + d2);

    // Relleno del plano inclinado
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(baseLeftX, baseBottomY);
    ctx.lineTo(pTop.x, pTop.y);
    ctx.lineTo(pTop.x, baseBottomY);
    ctx.closePath();
    ctx.fill();

    // Superficie lisa (0 .. 0.75 m)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(baseLeftX, baseBottomY);
    ctx.lineTo(pCol.x, pCol.y);
    ctx.stroke();

    // Superficie rugosa (0.75 .. 1.45 m)
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(pCol.x, pCol.y);
    ctx.lineTo(pTop.x, pTop.y);
    ctx.stroke();

    // Ángulo 37°
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(baseLeftX, baseBottomY, 44, -Math.atan2(sinA, cosA), 0);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.fillText(`${angleDeg}°`, baseLeftX + 52, baseBottomY - 12);

    // Marcadores 75 cm y 50 cm
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
    const pColOut = ptAt(d1, 46);
    const pEndOut = ptAt(d1 + d2, 46);
    ctx.beginPath();
    ctx.moveTo(pCol.x, pCol.y);
    ctx.lineTo(pColOut.x, pColOut.y);
    ctx.moveTo(pEnd2.x, pEnd2.y);
    ctx.lineTo(pEndOut.x, pEndOut.y);
    ctx.stroke();
    ctx.restore();

    const pMid1 = ptAt(d1 * 0.45, -18);
    const pMid2 = ptAt(d1 + d2 * 0.55, -18);
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText('75 cm (sin roce)', pMid1.x + 28, pMid1.y + 12);
    ctx.fillStyle = isDark ? '#fb7185' : '#be123c';
    ctx.fillText('50 cm (μc = 0,53)', pMid2.x + 36, pMid2.y + 16);

    // Dibujar bloques rotados -37°
    const drawBlock = (sPos: number, label: string, color: string, bw: number, bh: number) => {
      const center = ptAt(sPos, bh / 2);
      ctx.save();
      ctx.translate(center.x, center.y);
      ctx.rotate(-Math.atan2(sinA, cosA));
      ctx.fillStyle = color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 0);
      ctx.restore();
    };

    drawBlock(s1 - 0.04, '2 kg', '#2563eb', isCompact ? 26 : 32, isCompact ? 20 : 24);
    drawBlock(s2 + 0.04, '3 kg', '#d97706', isCompact ? 30 : 36, isCompact ? 24 : 28);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Plano inclinado 37°: tramo liso + choque elástico + tramo rugoso', 14, 12);
  }, [s1, s2, isDark, resizeTick, angleDeg, d1, d2]);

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
          <span className="text-slate-500 dark:text-slate-400 block">v1 pre / post choque</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">4,0 / -0,8 m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v2 post choque</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">3,20 m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v1 / v2 actual</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {v1Cur.toFixed(2)} / {v2Cur.toFixed(2)} m/s
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Coeficiente μc</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{muK.toFixed(2)}</span>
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
            step={0.01}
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
              setTime(t1);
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
