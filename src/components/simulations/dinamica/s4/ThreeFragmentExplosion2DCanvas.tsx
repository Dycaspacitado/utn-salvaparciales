import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { ThreeFragmentExplosion2DSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: ThreeFragmentExplosion2DSimulationConfig;
}

export const ThreeFragmentExplosion2DCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const M = config?.totalMassKg ?? 6;
  const m1 = config?.m1Kg ?? 2;
  const v1 = config?.v1Ms ?? 25;
  const m2 = config?.m2Kg ?? 3;
  const v2 = config?.v2Ms ?? 15;
  const m3 = M - m1 - m2; // 1 kg

  // Eje +x = dirección de la masa mayor m2 = 3 kg; eje +y = dirección de m1 = 2 kg
  const p2x = m2 * v2; // 45 N s
  const p1y = m1 * v1; // 50 N s
  const v3x = -p2x / m3; // -45 m/s
  const v3y = -p1y / m3; // -50 m/s
  const v3Mag = Math.hypot(v3x, v3y); // 67.27 m/s
  const angleDeg = (Math.atan2(v3y, v3x) * 180) / Math.PI; // -131.99° ≈ -132°
  const ecTotal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2 + 0.5 * m3 * (v3x * v3x + v3y * v3y); // 3225 J = 3.225 kJ

  const [time, setTime] = useState<number>(0); // 0..1.4 s; explosión en t = 0.25 s
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const tExp = 0.25;
  const tMax = 1.4;

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * 0.65;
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

  const exploded = time >= tExp;
  const dt = Math.max(0, time - tExp);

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

    const ox = Math.round(w * 0.54);
    const oy = Math.round(h * 0.5);
    const scale = Math.min(w, h) / 130;
    const toPx = (wx: number, wy: number) => ({ x: ox + wx * scale, y: oy - wy * scale });

    // Ejes cartesianos
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(20, oy);
    ctx.lineTo(w - 20, oy);
    ctx.moveTo(ox, h - 18);
    ctx.lineTo(ox, 20);
    ctx.stroke();

    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'right';
    ctx.fillText('+x (masa mayor 3 kg)', w - 16, oy - 8);
    ctx.textAlign = 'left';
    ctx.fillText('+y (masa 2 kg)', ox + 8, 28);

    // Arco ángulo -132° respecto a +x
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, oy, 36, 0, -Math.atan2(v3y, v3x), false);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('α = -132°', ox + 38, oy + 26);

    if (!exploded) {
      ctx.fillStyle = '#38bdf8';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ox, oy, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('6 kg', ox, oy);
    } else {
      const p1 = toPx(0, v1 * dt);
      const p2 = toPx(v2 * dt, 0);
      const p3 = toPx(v3x * dt, v3y * dt);

      // Guías punteadas
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      ctx.strokeStyle = '#f43f5e';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(p3.x, p3.y);
      ctx.stroke();
      ctx.restore();

      const drawFrag = (px: number, py: number, r: number, col: string, lbl: string, tag: string, tx: number, ty: number) => {
        ctx.fillStyle = col;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px ui-sans-serif, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, px, py);

        ctx.fillStyle = col;
        ctx.font = 'bold 10.5px ui-monospace, monospace';
        ctx.fillText(tag, Math.max(66, Math.min(w - 66, tx)), Math.max(18, Math.min(h - 14, ty)));
      };

      drawFrag(p1.x, p1.y, 12, '#0284c7', '2kg', 'v1 = 25 m/s', p1.x + 48, p1.y);
      drawFrag(p2.x, p2.y, 14, '#d97706', '3kg', 'v2 = 15 m/s', p2.x, p2.y - 24);
      drawFrag(p3.x, p3.y, 10, '#e11d48', '1kg', 'v3 ≈ 67,27 m/s', p3.x - 52, p3.y + 18);
    }

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Explosión en 3 trozos desde el reposo (Σp = 0, ΔEc = 3,23 kJ)', 14, 12);
  }, [time, exploded, dt, isDark, resizeTick, v1, v2, v3x, v3y]);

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
          <span className="text-slate-500 dark:text-slate-400 block">Masa 3er trozo</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{m3} kg</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Módulo |v3|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{v3Mag.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Dirección α</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{angleDeg.toFixed(1)}° ≈ -132°</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">ΔEc sistema</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {(ecTotal / 1000).toFixed(2)} kJ ({ecTotal.toFixed(0)} J)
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
