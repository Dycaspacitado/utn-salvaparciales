import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { TwoCartsCollisionModesSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: TwoCartsCollisionModesSimulationConfig;
}

export const TwoCartsCollisionModesCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 5;
  const m2 = config?.m2Kg ?? 20;
  const v10 = config?.v10Ms ?? 20;
  const v20 = config?.v20Ms ?? -10;

  const ecInit = 0.5 * m1 * v10 * v10 + 0.5 * m2 * v20 * v20; // 2000 J

  const cases = {
    a: { label: 'a) Elástico', v1f: -28, v2f: 2, ecF: 2000, dEc: 0 },
    b: { label: "b) v'1 = -20 m/s", v1f: -20, v2f: 0, ecF: 1000, dEc: -1000 },
    c: { label: "c) v'2 = +0,5 m/s", v1f: -22, v2f: 0.5, ecF: 1212.5, dEc: -787.5 },
  } as const;

  const [activeCase, setActiveCase] = useState<'a' | 'b' | 'c'>('a');
  const [time, setTime] = useState<number>(0); // 0..2 s, choque en t = 1 s
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const tCol = 1.0;
  const tMax = 2.0;

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 0.7;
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
  }, [isPlaying]);

  const cur = cases[activeCase];
  const post = time >= tCol;
  const x1 = !post ? -v10 * (tCol - time) : cur.v1f * (time - tCol);
  const x2 = !post ? -v20 * (tCol - time) : cur.v2f * (time - tCol);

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

    const trackY = Math.round(h * 0.56);
    const padX = isCompact ? 24 : 46;
    const xMin = -32;
    const xMax = 14;
    const toPx = (xm: number) => padX + ((xm - xMin) / (xMax - xMin)) * (w - padX * 2);

    // Vía rectilínea
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(16, trackY);
    ctx.lineTo(w - 16, trackY);
    ctx.stroke();

    // Origen choque x = 0
    const colPx = toPx(0);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(colPx, trackY - 75);
    ctx.lineTo(colPx, trackY + 25);
    ctx.stroke();
    ctx.restore();

    const drawCart = (xm: number, wPx: number, hPx: number, color: string, label: string, vLabel: string, vColor: string) => {
      const px = toPx(xm);
      ctx.fillStyle = color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(px - wPx / 2, trackY - hPx - 6, wPx, hPx, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
      ctx.beginPath();
      ctx.arc(px - wPx * 0.28, trackY - 4, 4, 0, Math.PI * 2);
      ctx.arc(px + wPx * 0.28, trackY - 4, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, px, trackY - hPx / 2 - 6);

      ctx.fillStyle = vColor;
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textBaseline = 'bottom';
      ctx.fillText(vLabel, Math.max(54, Math.min(w - 54, px)), trackY - hPx - 14);
    };

    const v1Cur = post ? cur.v1f : v10;
    const v2Cur = post ? cur.v2f : v20;

    drawCart(
      x1 - (Math.abs(x1 - x2) < 2.2 ? 1.3 : 0),
      isCompact ? 38 : 44,
      26,
      '#2563eb',
      '5 kg',
      `v1 = ${v1Cur} m/s`,
      isDark ? '#38bdf8' : '#0369a1'
    );
    drawCart(
      x2 + (Math.abs(x1 - x2) < 2.2 ? 1.5 : 0),
      isCompact ? 50 : 60,
      32,
      '#d97706',
      '20 kg',
      `v2 = ${v2Cur} m/s`,
      isDark ? '#fbbf24' : '#b45309'
    );

    // Barra energética superior
    const boxW = isCompact ? w - 28 : 210;
    const boxX = isCompact ? 14 : w - boxW - 14;
    const boxY = isCompact ? 34 : 14;
    ctx.fillStyle = isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.94)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, isCompact ? 42 : 50, 6);
    ctx.fill();
    ctx.stroke();

    const ecCur = post ? cur.ecF : ecInit;
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`Ec = ${ecCur} J (ΔEc = ${post ? cur.dEc : 0} J)`, boxX + 8, boxY + (isCompact ? 6 : 8));
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.fillRect(boxX + 8, boxY + (isCompact ? 24 : 29), boxW - 16, 10);
    ctx.fillStyle = cur.dEc === 0 ? '#10b981' : '#f43f5e';
    ctx.fillRect(boxX + 8, boxY + (isCompact ? 24 : 29), (boxW - 16) * (ecCur / ecInit), 10);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 13}px ui-sans-serif, sans-serif`;
    ctx.fillText(
      isCompact ? `${cur.label} · P = -100 N·s` : `${cur.label} · Momento total P = -100 N·s cte`,
      14,
      12
    );
  }, [time, post, x1, x2, cur, isDark, resizeTick, v10, v20, ecInit]);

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
          <span className="text-slate-500 dark:text-slate-400 block">v&apos;1 final</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{cur.v1f} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">v&apos;2 final</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{cur.v2f} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Variación ΔEc</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{cur.dEc} J</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">¿Conserva Ec?</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {cur.dEc === 0 ? 'Sí (Elástico)' : 'No (Inelástico)'}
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

        <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          {(['a', 'b', 'c'] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                setIsPlaying(false);
                setActiveCase(k);
                setTime(0);
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                activeCase === k ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {cases[k].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[140px]">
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
        </div>
      </div>
    </div>
  );
};
