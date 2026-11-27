import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SphereRollingOffCylinderSimulationConfig } from '@/types/dinamica_rigido_s3_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawTextWithSub } from './rigidoS3Helpers';

interface Props {
  config?: SphereRollingOffCylinderSimulationConfig;
}

export const SphereRollingOffCylinderCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultR = config?.cylinderRadiusM ?? 1;
  const g = config?.gMs2 ?? 10;

  const [cylR, setCylR] = useState<number>(defaultR);
  const [phiDeg, setPhiDeg] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const phiDetachDeg = (Math.acos(10 / 17) * 180) / Math.PI; // 53.97°
  const phiClamped = Math.min(phiDetachDeg, Math.max(0.5, phiDeg));
  const phiRad = (phiClamped * Math.PI) / 180;

  const rSph = 0.22 * cylR;
  const distCenters = cylR + rSph;
  // (7/10) v^2 = g (R+r) (1 - cos phi) => N/mg = cos phi - (10/7)(1 - cos phi) = (17/7) cos phi - 10/7
  const vNow = Math.sqrt((10 / 7) * g * distCenters * (1 - Math.cos(phiRad)));
  const normalFrac = Math.max(0, (17 / 7) * Math.cos(phiRad) - 10 / 7);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhiDeg((prev) => {
        const next = prev + dt * 24;
        if (next >= phiDetachDeg) {
          setIsPlaying(false);
          return phiDetachDeg;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, phiDetachDeg]);

  const handleReset = () => {
    setIsPlaying(false);
    setCylR(defaultR);
    setPhiDeg(2);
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
        ? `Despegue esfera: φ = arccos(10/17) ≈ 54°`
        : `Esfera rodando desde la cima de un cilindro fijo (N = 0 en φ ≈ 53,97°)`,
      14,
      24
    );
    ctx.restore();

    const sceneW = isCompact ? w : w * 0.65;
    const cx = sceneW * 0.45;
    const cy = isCompact ? h * 0.72 : h * 0.74;
    const Rpx = isCompact ? Math.min(115, w * 0.34) : Math.min(156, h * 0.36);
    const rSphPx = Rpx * 0.22;

    // Semicilindro fijo
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(100, 116, 139, 0.22)' : 'rgba(203, 213, 225, 0.55)';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, Rpx, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Vertical de referencia y radio al ángulo φ
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy - Rpx - rSphPx - 20);
    ctx.stroke();
    ctx.setLineDash([]);

    const sx = cx + (Rpx + rSphPx) * Math.sin(phiRad);
    const sy = cy - (Rpx + rSphPx) * Math.cos(phiRad);

    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    // Arco φ
    ctx.beginPath();
    ctx.arc(cx, cy, Rpx * 0.45, -Math.PI / 2, -Math.PI / 2 + phiRad);
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`φ = ${phiClamped.toFixed(1)}°`, cx + Rpx * 0.16, cy - Rpx * 0.52);
    ctx.restore();

    // Esfera
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.30)' : 'rgba(14, 165, 233, 0.24)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(sx, sy, rSphPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    drawPointDot(ctx, sx, sy, '#38bdf8', '', 0, 0, isDark);

    // Peso mg vertical hacia abajo y Normal N radial hacia afuera
    drawVectorArrow(ctx, sx, sy, sx, sy + 42, '#f43f5e', 'mg', {
      labelPosition: 'below',
      labelOffset: 8,
    });
    if (normalFrac > 0.02) {
      const nLen = Math.max(14, normalFrac * 44);
      drawVectorArrow(
        ctx,
        sx,
        sy,
        sx + nLen * Math.sin(phiRad),
        sy - nLen * Math.cos(phiRad),
        '#10b981',
        `N = ${(normalFrac * 100).toFixed(0)}% mg`,
        {
          labelPosition: 'above',
          labelOffset: 8,
        }
      );
    } else {
      ctx.save();
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      if (isCompact) {
        ctx.textAlign = 'center';
        ctx.fillText('N = 0 (Despegue)', cx, cy + 26);
      } else {
        ctx.textAlign = 'left';
        ctx.fillText('N = 0 (Despegue)', sx + rSphPx + 10, sy - 10);
      }
      ctx.restore();
    }

    if (!isCompact) {
      const gx = sceneW + 22;
      const gw = w - gx - 24;
      const gyTop = 74;
      const gyBot = h * 0.68;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Reacción Normal N / (mg)', gx, 52);

      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gyTop);
      ctx.lineTo(gx, gyBot);
      ctx.lineTo(gx + gw, gyBot);
      ctx.stroke();

      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 30; i++) {
        const aDeg = (i / 30) * phiDetachDeg;
        const aRad = (aDeg * Math.PI) / 180;
        const nVal = Math.max(0, (17 / 7) * Math.cos(aRad) - 10 / 7);
        const px = gx + (aDeg / 60) * gw;
        const py = gyBot - nVal * (gyBot - gyTop - 16);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curX = gx + (phiClamped / 60) * gw;
      const curY = gyBot - normalFrac * (gyBot - gyTop - 16);
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(curX, curY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawTextWithSub(ctx, 'φ', 'desp', ' = arccos(10/17) ≈ 54°', gx, gyBot + 28, '#c084fc', 11, 'left');
    }
  }, [isDark, resizeTick, phiClamped, phiRad, phiDetachDeg, normalFrac]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ángulo φ</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{phiClamped.toFixed(2)}°</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Normal N / mg</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{normalFrac.toFixed(3)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez v(CM)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ángulo Despegue</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">53,97° (≈ 54°)</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (phiClamped >= phiDetachDeg - 0.5) setPhiDeg(2);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rodar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhiDeg(phiDetachDeg);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Despegue (54°)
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
            <span>φ={phiClamped.toFixed(1)}°</span>
            <input
              type="range"
              min={1}
              max={Number(phiDetachDeg.toFixed(2))}
              step={0.5}
              value={phiClamped}
              onChange={(e) => {
                setIsPlaying(false);
                setPhiDeg(Number(e.target.value));
              }}
              className="w-24 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
