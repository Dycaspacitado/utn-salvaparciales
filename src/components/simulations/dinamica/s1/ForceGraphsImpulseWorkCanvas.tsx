import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ForceGraphsImpulseWorkSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: ForceGraphsImpulseWorkSimulationConfig;
}

export const ForceGraphsImpulseWorkCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 15;
  const v0 = config?.v0Ms ?? 5;

  const [tab, setTab] = useState<'impulse' | 'work'>('impulse');
  const [param, setParam] = useState<number>(6); // t in [0,6] for impulse, x in [0,10] for work
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const maxParam = tab === 'impulse' ? 6 : 10;
  const clamped = Math.max(0, Math.min(maxParam, param));

  // Cálculos exactos para ambos incisos
  const calcState = () => {
    if (tab === 'impulse') {
      const t = clamped;
      const f = t <= 3 ? 30 : 30 * (1 - (t - 3) / 3);
      const impulse = t <= 3 ? 30 * t : 90 + 0.5 * (30 + f) * (t - 3);
      const v = v0 + impulse / m;
      return { f, integral: impulse, v, labelX: 't (s)', unitInt: 'N·s' };
    } else {
      const x = clamped;
      const f = x <= 5 ? 200 : 200 * (1 - (x - 5) / 5);
      const work = x <= 5 ? 200 * x : 1000 + 0.5 * (200 + f) * (x - 5);
      const ec = 0.5 * m * v0 * v0 + work;
      const v = Math.sqrt((2 * ec) / m);
      return { f, integral: work, v, labelX: 'x (m)', unitInt: 'J' };
    }
  };

  const state = calcState();

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const rate = tab === 'impulse' ? 1.5 : 2.5;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setParam((prev) => {
        const next = prev + rate * dt;
        if (next >= maxParam) {
          setIsPlaying(false);
          return maxParam;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tab, maxParam]);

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

    // Layout: gráfico arriba (o izquierda), pista con bloque de 15 kg abajo
    const gx0 = isNarrow ? 44 : 64;
    const gw = w - gx0 - (isNarrow ? 22 : 40);
    const gyTop = 28;
    const gy0 = isNarrow ? h * 0.52 : h * 0.56;
    const gh = gy0 - gyTop;

    const fMax = tab === 'impulse' ? 30 : 200;
    const midXVal = tab === 'impulse' ? 3 : 5;
    const mapX = (val: number) => gx0 + (val / maxParam) * gw;
    const mapY = (fVal: number) => gy0 - (fVal / (fMax * 1.15)) * gh;

    // Área sombreada hasta clamped
    ctx.save();
    ctx.fillStyle = tab === 'impulse' ? 'rgba(251, 191, 36, 0.25)' : 'rgba(16, 185, 129, 0.25)';
    ctx.beginPath();
    ctx.moveTo(gx0, gy0);
    ctx.lineTo(gx0, mapY(fMax));
    if (clamped <= midXVal) {
      ctx.lineTo(mapX(clamped), mapY(fMax));
      ctx.lineTo(mapX(clamped), gy0);
    } else {
      ctx.lineTo(mapX(midXVal), mapY(fMax));
      ctx.lineTo(mapX(clamped), mapY(state.f));
      ctx.lineTo(mapX(clamped), gy0);
    }
    ctx.closePath();
    ctx.fill();

    // Ejes
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx0, gyTop - 8);
    ctx.lineTo(gx0, gy0);
    ctx.lineTo(gx0 + gw + 8, gy0);
    ctx.stroke();

    // Curva trapecio completa del PDF
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(gx0, mapY(fMax));
    ctx.lineTo(mapX(midXVal), mapY(fMax));
    ctx.lineTo(mapX(maxParam), mapY(0));
    ctx.stroke();

    // Punteado vertical en quiebre
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(mapX(midXVal), mapY(fMax));
    ctx.lineTo(mapX(midXVal), gy0);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cursor actual
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(mapX(clamped), mapY(state.f), 5, 0, Math.PI * 2);
    ctx.fill();

    // Etiquetas ejes
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('F (N)', gx0 + 6, gyTop - 6);
    ctx.textAlign = 'right';
    ctx.fillText(`${fMax}`, gx0 - 6, mapY(fMax) + 4);
    ctx.fillText('0', gx0 - 6, gy0 + 4);
    ctx.fillText(state.labelX, gx0 + gw, gy0 + 16);

    ctx.textAlign = 'center';
    ctx.fillText(`${midXVal}`, mapX(midXVal), gy0 + 14);
    ctx.fillText(`${maxParam}`, mapX(maxParam), gy0 + 14);

    // Leyenda dentro del gráfico
    ctx.fillStyle = tab === 'impulse' ? '#fbbf24' : '#10b981';
    ctx.textAlign = 'right';
    ctx.fillText(
      `${tab === 'impulse' ? 'I' : 'L'} = ${state.integral.toFixed(1)} ${state.unitInt}`,
      gx0 + gw - 8,
      gyTop + 12
    );
    ctx.restore();

    // Pista horizontal lisa inferior con bloque de 15 kg
    const groundY = h * 0.84;
    drawSurfaceWithHatching(ctx, 20, groundY, w - 20, isDark, 'Mesa horizontal sin rozamiento (v₀ = 5 m/s)');
    const blockW = isNarrow ? 46 : 56;
    const blockH = isNarrow ? 30 : 36;
    const progress = clamped / maxParam;
    const bx = gx0 + progress * (gw - blockW);
    const by = groundY - blockH;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, blockW, blockH, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${m} kg`, bx + blockW / 2, by + blockH / 2);
    ctx.restore();

    if (state.f > 0.5) {
      drawVectorArrow(ctx, bx + blockW, by + blockH / 2, bx + blockW + 46, by + blockH / 2, '#f43f5e', `F=${state.f.toFixed(0)} N`, {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
    drawVectorArrow(ctx, bx + blockW / 2, by - 12, bx + blockW / 2 + 25 + state.v * 2.2, by - 12, '#10b981', `v=${state.v.toFixed(2)} m/s`, {
      labelPosition: 'above',
      labelOffset: 8,
    });
  }, [isDark, resizeTick, tab, clamped, maxParam, state, m]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">{tab === 'impulse' ? 'Instante t' : 'Posición x'}</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">{clamped.toFixed(2)} {tab === 'impulse' ? 's' : 'm'}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza F</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{state.f.toFixed(1)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">{tab === 'impulse' ? 'Impulso I (Área)' : 'Trabajo L (Área)'}</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{state.integral.toFixed(1)} {state.unitInt}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad v</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{state.v.toFixed(2)} m/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setTab('impulse');
              setIsPlaying(false);
              setParam(6);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'impulse' ? 'bg-amber-500 text-slate-950' : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300'
            }`}
          >
            a) F(t) Impulso
          </button>
          <button
            onClick={() => {
              setTab('work');
              setIsPlaying(false);
              setParam(10);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              tab === 'work' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300'
            }`}
          >
            b) F(x) Trabajo
          </button>
          <button
            onClick={() => {
              if (clamped >= maxParam) setParam(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-500 hover:bg-sky-600 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Animar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setParam(tab === 'impulse' ? 3 : 5);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            {tab === 'impulse' ? 't=3s' : 'x=5m'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setParam(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>{tab === 'impulse' ? 't' : 'x'}={clamped.toFixed(1)}</span>
          <input
            type="range"
            min={0}
            max={maxParam}
            step={0.1}
            value={clamped}
            onChange={(e) => {
              setIsPlaying(false);
              setParam(Number(e.target.value));
            }}
            className="w-28 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
