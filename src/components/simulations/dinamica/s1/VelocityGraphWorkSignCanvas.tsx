import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { VelocityGraphWorkSignSimulationConfig } from '@/types/dinamica_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: VelocityGraphWorkSignSimulationConfig;
}

export const VelocityGraphWorkSignCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const vMax = config?.vMaxMs ?? 6;
  const [timeNorm, setTimeNorm] = useState<number>(0.5); // 0..4 (AB:0-1, BC:1-2, CD:2-3, DE:3-4)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const getKinematics = (tau: number) => {
    if (tau <= 1) {
      return {
        seg: 'AB',
        v: vMax * tau,
        a: 1,
        signLabel: 'L(AB) > 0 (+)',
        reason: '|v| aumenta (ΔEc > 0)',
        posNorm: 0.5 * tau * tau, // max 0.5
      };
    }
    if (tau <= 2) {
      return {
        seg: 'BC',
        v: vMax,
        a: 0,
        signLabel: 'L(BC) = 0',
        reason: 'v constante (ΔEc = 0)',
        posNorm: 0.5 + (tau - 1), // 0.5..1.5
      };
    }
    if (tau <= 3) {
      const u = tau - 2;
      return {
        seg: 'CD',
        v: vMax * (1 - u),
        a: -1,
        signLabel: 'L(CD) < 0 (-)',
        reason: '|v| disminuye (ΔEc < 0)',
        posNorm: 1.5 + (u - 0.5 * u * u), // 1.5..2.0
      };
    }
    const u = tau - 3;
    return {
      seg: 'DE',
      v: -vMax * u,
      a: -1,
      signLabel: 'L(DE) > 0 (+)',
      reason: '|v| aumenta en -x (ΔEc > 0)',
      posNorm: 2.0 - 0.5 * u * u, // 2.0..1.5
    };
  };

  const kin = getKinematics(timeNorm);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeNorm((prev) => {
        const next = prev + dt * 0.65;
        if (next >= 4) {
          setIsPlaying(false);
          return 4;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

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

    // Gráfico v(t) igual al de la guía (A, B, C, D, E)
    const gx0 = isNarrow ? 34 : 58;
    const gw = w - gx0 - (isNarrow ? 24 : 44);
    const gyTop = 26;
    const gyBot = isNarrow ? h * 0.56 : h * 0.60;
    const gyZero = (gyTop + gyBot) / 2;
    const ampY = (gyBot - gyTop) * 0.42;

    const mapX = (tau: number) => gx0 + (tau / 4) * gw;
    const mapY = (vVal: number) => gyZero - (vVal / vMax) * ampY;

    // Resaltado del intervalo activo
    const segIndex = Math.min(3, Math.floor(timeNorm === 4 ? 3.99 : timeNorm));
    const segColors = ['rgba(16,185,129,0.14)', 'rgba(148,163,184,0.14)', 'rgba(244,63,94,0.14)', 'rgba(16,185,129,0.14)'];
    ctx.save();
    ctx.fillStyle = segColors[segIndex];
    ctx.fillRect(mapX(segIndex), gyTop, mapX(segIndex + 1) - mapX(segIndex), gyBot - gyTop);

    // Ejes
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx0, gyTop);
    ctx.lineTo(gx0, gyBot);
    ctx.moveTo(gx0, gyZero);
    ctx.lineTo(gx0 + gw + 8, gyZero);
    ctx.stroke();

    // Curva A-B-C-D-E
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mapX(0), mapY(0));
    ctx.lineTo(mapX(1), mapY(vMax));
    ctx.lineTo(mapX(2), mapY(vMax));
    ctx.lineTo(mapX(3), mapY(0));
    ctx.lineTo(mapX(4), mapY(-vMax));
    ctx.stroke();

    // Guías punteadas de B, C, E como en el PDF
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    [
      [1, vMax],
      [2, vMax],
      [4, -vMax],
    ].forEach(([tx, tv]) => {
      ctx.beginPath();
      ctx.moveTo(mapX(tx), mapY(tv));
      ctx.lineTo(mapX(tx), gyZero);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Puntos A, B, C, D, E
    const labels = [
      { n: 'A', tx: 0, dx: -10, dy: 14 },
      { n: 'B', tx: 1, dx: 0, dy: 14 },
      { n: 'C', tx: 2, dx: 0, dy: 14 },
      { n: 'D', tx: 3, dx: 6, dy: 14 },
      { n: 'E', tx: 4, dx: 0, dy: -10 },
    ];
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    labels.forEach((pt) => {
      ctx.fillText(pt.n, mapX(pt.tx) + pt.dx, gyZero + pt.dy);
    });
    ctx.fillText('v', gx0 - 12, gyTop + 8);
    ctx.fillText('t', gx0 + gw + 14, gyZero + 4);

    // Cursor
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(mapX(timeNorm), mapY(kin.v), 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Signo badge arriba a la derecha
    ctx.fillStyle = kin.seg === 'BC' ? '#94a3b8' : kin.seg === 'CD' ? '#f43f5e' : '#10b981';
    ctx.textAlign = 'right';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillText(kin.signLabel, gx0 + gw, gyTop + 10);
    ctx.restore();

    // Pista rectilínea inferior
    const trackY = h * 0.85;
    drawSurfaceWithHatching(ctx, 20, trackY, w - 20, isDark, `Tramo ${kin.seg}: ${kin.reason}`);
    const blockW = isNarrow ? 38 : 46;
    const blockH = isNarrow ? 26 : 30;
    const bx = gx0 + (kin.posNorm / 2.2) * (gw - blockW);
    const by = trackY - blockH;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, blockW, blockH, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    if (Math.abs(kin.v) > 0.2) {
      drawVectorArrow(ctx, bx + blockW / 2, by - 10, bx + blockW / 2 + kin.v * 7, by - 10, '#38bdf8', 'v', {
        labelPosition: 'above',
        labelOffset: 8,
      });
    }
    if (kin.a !== 0) {
      drawVectorArrow(ctx, bx + blockW / 2, by + blockH / 2, bx + blockW / 2 + kin.a * 42, by + blockH / 2, '#f43f5e', 'F', {
        labelPosition: 'below',
        labelOffset: 10,
      });
    }
  }, [isDark, resizeTick, timeNorm, vMax, kin]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Intervalo Actual</span>
          <span className="font-bold text-slate-800 dark:text-neutral-100">Tramo {kin.seg}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Signo de F y v</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            F:{kin.a > 0 ? '+' : kin.a < 0 ? '-' : '0'} | v:{kin.v > 0.05 ? '+' : kin.v < -0.05 ? '-' : '0'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Signo del Trabajo</span>
          <span className={`font-bold ${kin.seg === 'BC' ? 'text-slate-500' : kin.seg === 'CD' ? 'text-rose-500' : 'text-emerald-500'}`}>
            {kin.signLabel}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Criterio ΔEc</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{kin.reason}</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => {
              if (timeNorm >= 4) setTimeNorm(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Recorrer'}
          </button>
          {[
            { label: 'AB (+)', val: 0.5 },
            { label: 'BC (0)', val: 1.5 },
            { label: 'CD (-)', val: 2.5 },
            { label: 'DE (+)', val: 3.5 },
          ].map((btn) => (
            <button
              key={btn.label}
              onClick={() => {
                setIsPlaying(false);
                setTimeNorm(btn.val);
              }}
              className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-sky-500/20"
            >
              {btn.label}
            </button>
          ))}
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeNorm(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>t={timeNorm.toFixed(2)}</span>
          <input
            type="range"
            min={0}
            max={4}
            step={0.05}
            value={timeNorm}
            onChange={(e) => {
              setIsPlaying(false);
              setTimeNorm(Number(e.target.value));
            }}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
