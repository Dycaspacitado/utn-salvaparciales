import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { AtwoodPulleySpringFrictionSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawEnergyBarsPanel, drawPolygonBlock, drawRotationArc, drawSpring } from './rigidoS3Helpers';

interface Props {
  config?: AtwoodPulleySpringFrictionSimulationConfig;
}

export const AtwoodPulleySpringFrictionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const M = config?.pulleyMassKg ?? 2;
  const m1 = config?.mass1Kg ?? 8;
  const m2 = config?.mass2Kg ?? 15;
  const k = config?.kNm ?? 20;
  const x0 = config?.x0M ?? 1;
  const heightM = config?.heightM ?? 4;

  const [withFriction, setWithFriction] = useState<boolean>(false);
  const [dropS, setDropS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const mEf = m1 + m2 + 0.5 * M; // 24 kg
  const lFrMax = -40; // J cuando se detiene justo al llegar al piso

  // Energías en función del descenso s de m2 (m1 sube s)
  const dUg = (m1 - m2) * g * dropS; // -70*s
  const dUe = 0.5 * k * ((x0 + dropS) * (x0 + dropS) - x0 * x0);
  const lFrNow = withFriction ? (lFrMax * dropS) / heightM : 0;
  const kNow = Math.max(0, -dUg - dUe + lFrNow);
  const vNow = Math.sqrt((2 * kNow) / mEf);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setDropS((prev) => {
        const next = prev + dt * 1.4;
        if (next >= heightM) {
          setIsPlaying(false);
          return heightM;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, heightM]);

  const handleReset = () => {
    setIsPlaying(false);
    setWithFriction(false);
    setDropS(0);
  };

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
    const isCompact = w < 620;

    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact
        ? `Atwood: m₁=${m1}kg, m₂=${m2}kg, M=${M}kg`
        : `Máquina de Atwood con polea cilíndrica (M = ${M} kg) y resorte (k = ${k} N/m)`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.64;
    const pulleyX = sceneW * 0.5;
    const pulleyY = isCompact ? 96 : 102;
    const pulleyR = isCompact ? 26 : 34;
    const floorY = isCompact ? h * 0.84 : h * 0.86;

    // Soporte fijo de la polea al techo
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pulleyX, 44);
    ctx.lineTo(pulleyX, pulleyY);
    ctx.moveTo(pulleyX - 30, 44);
    ctx.lineTo(pulleyX + 30, 44);
    ctx.stroke();
    ctx.restore();

    drawSurfaceWithHatching(ctx, 20, floorY, sceneW - 20, isDark, 'Piso horizontal (h = 0)');

    // Polea cilíndrica M
    const travelPx = floorY - (pulleyY + pulleyR + 68);
    const shiftPx = (dropS / heightM) * travelPx;
    const theta = shiftPx / pulleyR;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(245, 158, 11, 0.12)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pulleyX, pulleyY);
    ctx.lineTo(pulleyX + pulleyR * Math.cos(theta), pulleyY + pulleyR * Math.sin(theta));
    ctx.stroke();
    ctx.restore();

    drawRotationArc(ctx, pulleyX, pulleyY, pulleyR + 8, true, -Math.PI * 0.7, Math.PI * 0.75, '#f59e0b');

    // Masas m1 (izquierda, sube) y m2 (derecha, baja)
    const x1 = pulleyX - pulleyR;
    const x2 = pulleyX + pulleyR;
    const bw = isCompact ? 38 : 48;
    const bh = isCompact ? 30 : 36;

    const y2Top = pulleyY + pulleyR + 24 + shiftPx;
    const y1Top = floorY - 76 - shiftPx;

    // Cuerda
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, pulleyY);
    ctx.lineTo(x1, y1Top);
    ctx.moveTo(x2, pulleyY);
    ctx.lineTo(x2, y2Top);
    ctx.stroke();
    ctx.restore();

    // Resorte debajo de m1 atado al piso
    drawSpring(ctx, x1, y1Top + bh, x1, floorY, 7, 7, '#c084fc');

    drawPolygonBlock(
      ctx,
      x1 - bw / 2,
      y1Top,
      bw,
      bh,
      isDark ? 'rgba(56, 189, 248, 0.22)' : '#e0f2fe',
      '#38bdf8',
      `${m1} kg`,
      isDark ? '#f8fafc' : '#0369a1'
    );

    drawPolygonBlock(
      ctx,
      x2 - bw / 2,
      y2Top,
      bw,
      bh,
      isDark ? 'rgba(16, 185, 129, 0.22)' : '#d1fae5',
      '#10b981',
      `${m2} kg`,
      isDark ? '#f8fafc' : '#065f46'
    );

    if (vNow > 0.1) {
      drawVectorArrow(ctx, x2 + bw / 2 + 12, y2Top, x2 + bw / 2 + 12, y2Top + 34, '#10b981', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'right',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, x1 - bw / 2 - 12, y1Top + bh, x1 - bw / 2 - 12, y1Top + bh - 34, '#38bdf8', `v = ${vNow.toFixed(2)} m/s`, {
        labelPosition: 'left',
        labelOffset: 8,
      });
    }

    if (!isCompact) {
      drawEnergyBarsPanel(
        ctx,
        sceneW + 18,
        56,
        w - sceneW - 36,
        h - 90,
        'Balance Energético (J)',
        [
          { base: '|ΔE', sub: 'PG|', val: -dUg, color: '#38bdf8' },
          { base: 'ΔE', sub: 'PE', val: dUe, color: '#c084fc' },
          { base: 'E', sub: 'c,sist', val: kNow, color: '#10b981' },
          { base: '|L', sub: 'fr|', val: Math.abs(lFrNow), color: '#f43f5e' },
        ],
        280,
        'J',
        isDark
      );
    }
  }, [isDark, resizeTick, dropS, heightM, M, m1, m2, k, vNow, dUg, dUe, kNow, lFrNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso de m₂</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{dropS.toFixed(2)} / {heightM.toFixed(1)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez v₂</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Elongación x</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{(x0 + dropS).toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo L(fr) eje</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{lFrNow.toFixed(1)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (dropS >= heightM - 0.02) setDropS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Soltar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDropS(heightM);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Llegada al piso
          </button>
          <button
            onClick={() => setWithFriction((f) => !f)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              withFriction
                ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            {withFriction ? 'b) Con roce en eje' : 'a) Eje sin roce'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>Δy={dropS.toFixed(2)} m</span>
            <input
              type="range"
              min={0}
              max={heightM}
              step={0.05}
              value={dropS}
              onChange={(e) => {
                setIsPlaying(false);
                setDropS(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
