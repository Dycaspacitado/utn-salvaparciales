import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ObliquePushWorkFrictionSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: ObliquePushWorkFrictionSimulationConfig;
}

export const ObliquePushWorkFrictionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const weightN = config?.weightN ?? 260;
  const defaultDist = config?.distanceM ?? 10;
  const angleVertDeg = config?.angleFromVerticalDeg ?? 53;
  const defaultMu = config?.muK ?? 0.25;

  const [muK, setMuK] = useState<number>(defaultMu);
  const [distTarget, setDistTarget] = useState<number>(defaultDist);
  const [posM, setPosM] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showDcl, setShowDcl] = useState<boolean>(false);

  // Física canónica: sin53 = 0.8, cos53 = 0.6
  const sinA = angleVertDeg === 53 ? 0.8 : Math.sin((angleVertDeg * Math.PI) / 180);
  const cosA = angleVertDeg === 53 ? 0.6 : Math.cos((angleVertDeg * Math.PI) / 180);

  // v = cte => Fx - fr = 0 => F*sin53 = muK * (P + F*cos53) => F = muK*P / (sin53 - muK*cos53)
  const denom = Math.max(0.05, sinA - muK * cosA);
  const forceF = (muK * weightN) / denom;
  const normalN = weightN + forceF * cosA;
  const frictionN = muK * normalN;

  const workP = 0;
  const workN = 0;
  const workFr = -frictionN * posM;
  const workF = forceF * sinA * posM;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const speedVis = 2.5; // m/s constante visual

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPosM((prev) => {
        const next = prev + speedVis * dt;
        if (next >= distTarget) {
          setIsPlaying(false);
          return distTarget;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, distTarget]);

  const handleReset = () => {
    setIsPlaying(false);
    setPosM(0);
    setMuK(defaultMu);
    setDistTarget(defaultDist);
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

    const isNarrow = w < 620;
    const sceneW = isNarrow ? w : w * 0.68;
    const groundY = isNarrow ? h * 0.62 : h * 0.72;
    const padX = isNarrow ? 34 : 52;
    const trackLenPx = Math.max(120, sceneW - padX * 2 - 58);

    // Piso horizontal con rayado
    drawSurfaceWithHatching(ctx, 18, groundY, sceneW - 18, isDark, 'Piso horizontal rugoso (v = cte)');

    // Regla de distancia
    const startX = padX;
    const endX = startX + trackLenPx;
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(startX, groundY + 14);
    ctx.lineTo(endX, groundY + 14);
    ctx.moveTo(startX, groundY + 9);
    ctx.lineTo(startX, groundY + 19);
    ctx.moveTo(endX, groundY + 9);
    ctx.lineTo(endX, groundY + 19);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`d = ${posM.toFixed(1)} / ${distTarget.toFixed(0)} m`, (startX + endX) / 2, groundY + 26);
    ctx.restore();

    // Bloque
    const blockW = isNarrow ? 50 : 62;
    const blockH = isNarrow ? 38 : 46;
    const frac = distTarget > 0 ? posM / distTarget : 0;
    const bx = startX + frac * (trackLenPx - blockW);
    const by = groundY - blockH;
    const cx = bx + blockW / 2;
    const cy = by + blockH / 2;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.20)' : '#e0f2fe';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, blockW, blockH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0369a1';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${weightN} N`, cx, cy);
    ctx.restore();

    // Línea vertical punteada de referencia para los 53°
    const refTopY = by - 58;
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, refTopY);
    ctx.lineTo(cx, by + 4);
    ctx.stroke();
    ctx.restore();

    // Empuje F entrando hacia abajo-derecha con ángulo 53° respecto de la vertical
    const fArrowLen = isNarrow ? 56 : 72;
    const rad = (angleVertDeg * Math.PI) / 180;
    // La fuerza empuja al bloque desde arriba-izquierda hacia abajo-derecha
    const fFromX = cx - Math.sin(rad) * fArrowLen;
    const fFromY = by - Math.cos(rad) * fArrowLen;
    drawVectorArrow(ctx, fFromX, fFromY, cx - 4, by + 2, '#f43f5e', `F = ${forceF.toFixed(0)} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });

    // Arco de ángulo 53° respecto a la vertical
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // Desde vertical hacia arriba (-PI/2) hacia dirección desde la cual viene F (-PI/2 - rad)
    ctx.arc(cx, by, 26, -Math.PI / 2 - rad, -Math.PI / 2);
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${angleVertDeg}°`, cx - 10, by - 30);
    ctx.restore();

    // Vectores de fuerza (P, N, fr)
    const pLen = isNarrow ? 36 : 46;
    drawVectorArrow(ctx, cx, groundY, cx, groundY + pLen, '#a855f7', `P = ${weightN} N`, {
      labelPosition: 'right',
      labelOffset: 10,
    });

    const nLen = Math.min(72, Math.max(36, (normalN / weightN) * pLen));
    drawVectorArrow(ctx, cx + 10, by, cx + 10, by - nLen, '#10b981', `N = ${normalN.toFixed(0)} N`, {
      labelPosition: 'right',
      labelOffset: 12,
    });

    drawVectorArrow(ctx, bx, groundY - 6, bx - (isNarrow ? 36 : 48), groundY - 6, '#f97316', `fr = ${frictionN.toFixed(0)} N`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    if (showDcl) {
      // Descomposición de F en el centro
      drawVectorArrow(ctx, cx, cy, cx + 38, cy, '#38bdf8', `Fx = ${(forceF * sinA).toFixed(0)} N`, {
        dashed: true,
        labelPosition: 'below',
        labelOffset: 10,
      });
    }

    // Panel de barras de trabajo (derecha en desktop, arriba compacto en móvil)
    if (!isNarrow) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 18;
      const panelH = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.78)' : 'rgba(255, 255, 255, 0.88)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Trabajo Mecánico L (J)', panelX + 12, panelY + 22);

      const bars = [
        { label: 'L(P)', val: workP, color: '#a855f7' },
        { label: 'L(N)', val: workN, color: '#10b981' },
        { label: 'L(fr)', val: workFr, color: '#f97316' },
        { label: 'L(F)', val: workF, color: '#f43f5e' },
      ];
      const maxAbs = Math.max(100, frictionN * distTarget);
      const midX = panelX + panelW * 0.56;
      const maxBarW = panelW * 0.34;
      bars.forEach((b, idx) => {
        const y = panelY + 56 + idx * 52;
        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(b.label, panelX + 12, y);

        // Eje cero
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(midX, y - 14);
        ctx.lineTo(midX, y + 14);
        ctx.stroke();

        const bw = (b.val / maxAbs) * maxBarW;
        ctx.fillStyle = b.color;
        if (bw >= 0) {
          ctx.fillRect(midX, y - 8, Math.max(2, bw), 16);
        } else {
          ctx.fillRect(midX + bw, y - 8, Math.abs(bw), 16);
        }

        ctx.fillStyle = b.color;
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`${b.val.toFixed(0)} J`, panelX + 12, y + 18);
      });
      ctx.restore();
    } else {
      // Leyenda superior compacta en móvil
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.82)' : 'rgba(255, 255, 255, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 34, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`L(P)=0 J  |  L(N)=0 J  |  L(fr)=${workFr.toFixed(0)} J`, w / 2, 30);
      ctx.restore();
    }
  }, [isDark, resizeTick, posM, distTarget, muK, weightN, angleVertDeg, forceF, normalN, frictionN, workP, workN, workFr, workF, sinA, showDcl]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo del Peso (LP)</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">0 J (⊥ Δx)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo de Normal (LN)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">0 J (N = {normalN.toFixed(0)} N)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo de Roce (Lfr)</span>
          <span className="font-bold text-orange-600 dark:text-orange-400">{workFr.toFixed(0)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Fuerza Empuje F (v=cte)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{forceF.toFixed(1)} N</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (posM >= distTarget) setPosM(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Deslizar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPosM(distTarget);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            d = {distTarget} m
          </button>
          <button
            onClick={() => setShowDcl((s) => !s)}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {showDcl ? 'Ocultar Fx' : 'Ver Fx'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>μc={muK.toFixed(2)}</span>
            <input
              type="range"
              min={0.1}
              max={0.5}
              step={0.05}
              value={muK}
              onChange={(e) => setMuK(parseFloat(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>d={distTarget}m</span>
            <input
              type="range"
              min={4}
              max={20}
              step={1}
              value={distTarget}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                setDistTarget(v);
                setPosM((p) => Math.min(p, v));
              }}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
