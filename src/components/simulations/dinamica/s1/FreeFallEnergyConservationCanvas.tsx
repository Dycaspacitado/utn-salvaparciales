import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { FreeFallEnergyConservationSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: FreeFallEnergyConservationSimulationConfig;
}

export const FreeFallEnergyConservationCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mKg = config?.massKg ?? 10;
  const h0 = config?.initialHeightM ?? 20;
  const hMid = config?.intermediateHeightM ?? 15;
  const g = 10;

  const [heightM, setHeightM] = useState<number>(h0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const emTotal = mKg * g * h0; // 2000 J
  const epCur = mKg * g * heightM;
  const ecCur = Math.max(0, emTotal - epCur);
  const vCur = Math.sqrt((2 * ecCur) / mKg);
  const timeTotal = Math.sqrt((2 * h0) / g); // 2 s

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    // Avanzar usando t actual derivado de heightM
    let curT = Math.sqrt((2 * (h0 - heightM)) / g);
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      curT = Math.min(timeTotal, curT + dt);
      const nextH = Math.max(0, h0 - 0.5 * g * curT * curT);
      setHeightM(nextH);
      if (nextH <= 0) {
        setIsPlaying(false);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, h0, timeTotal]); // eslint-disable-line react-hooks/exhaustive-deps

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
    const isNarrow = w < 620;

    const sceneW = isNarrow ? w * 0.54 : w * 0.55;
    const groundY = h - 42;
    const topY = 32;
    const mapY = (hm: number) => groundY - (hm / h0) * (groundY - topY);

    drawSurfaceWithHatching(ctx, 18, groundY, sceneW - 16, isDark, 'Suelo (h = 0 m)');

    // Regla de alturas
    const ruleX = isNarrow ? 42 : 76;
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ruleX, topY);
    ctx.lineTo(ruleX, groundY);
    ctx.stroke();

    [0, 5, 10, 15, 20].forEach((hm) => {
      const y = mapY(hm);
      ctx.beginPath();
      ctx.moveTo(ruleX - 6, y);
      ctx.lineTo(ruleX + 6, y);
      ctx.stroke();
      ctx.fillStyle = hm === hMid ? '#fbbf24' : isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${hm}m`, ruleX - 10, y + 3);
    });
    ctx.restore();

    // Cuerpo cayendo
    const bodyX = ruleX + (isNarrow ? 58 : 96);
    const bodyY = mapY(heightM) - 12;

    ctx.save();
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(bodyX, bodyY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${mKg}kg`, bodyX, bodyY);
    ctx.restore();

    if (vCur > 0.2) {
      drawVectorArrow(ctx, bodyX, bodyY + 14, bodyX, bodyY + 14 + Math.min(60, vCur * 2.5), '#10b981', `v=${vCur.toFixed(1)} m/s`, {
        labelPosition: 'right',
        labelOffset: 8,
      });
    }

    // Panel de barras energéticas (siempre visible a la derecha!)
    const px = sceneW + 8;
    const pw = w - px - 12;
    const py = 20;
    const ph = h - 40;
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.8)' : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = `bold ${isNarrow ? 10 : 11}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('Energía (J)', px + pw / 2, py + 22);

    const barAreaH = ph - 76;
    const barBaseY = py + ph - 32;
    const barW = Math.min(34, (pw - 36) / 3);
    const cols = [
      { lbl: 'Ec', val: ecCur, c: '#10b981' },
      { lbl: 'Ep', val: epCur, c: '#38bdf8' },
      { lbl: 'Em', val: emTotal, c: '#fbbf24' },
    ];
    cols.forEach((col, i) => {
      const bx = px + 14 + i * ((pw - 28 - barW) / 2);
      const bh = (col.val / emTotal) * barAreaH;
      ctx.fillStyle = col.c;
      ctx.fillRect(bx, barBaseY - bh, barW, bh);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.fillText(col.lbl, bx + barW / 2, barBaseY + 14);
      ctx.fillStyle = col.c;
      ctx.fillText(`${(col.val / 1000).toFixed(1)}k`, bx + barW / 2, barBaseY - bh - 8);
    });
    ctx.restore();
  }, [isDark, resizeTick, heightM, h0, hMid, mKg, ecCur, epCur, emTotal, vCur]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura h</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{heightM.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Potencial Ep</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{epCur.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Cinética Ec</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{ecCur.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{vCur.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => {
              if (heightM <= 0) setHeightM(h0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setHeightM(hMid);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
          >
            h = 15 m (c)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setHeightM(0);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
          >
            h = 0 m (a, b)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setHeightM(h0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>h={heightM.toFixed(1)} m</span>
          <input
            type="range"
            min={0}
            max={h0}
            step={0.5}
            value={heightM}
            onChange={(e) => {
              setIsPlaying(false);
              setHeightM(Number(e.target.value));
            }}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
