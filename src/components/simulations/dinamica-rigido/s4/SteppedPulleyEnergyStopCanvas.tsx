import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SteppedPulleyEnergyStopSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: SteppedPulleyEnergyStopSimulationConfig;
}

export const SteppedPulleyEnergyStopCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 1;
  const m2 = config?.m2Kg ?? 20;
  const defaultMu = config?.muK ?? 0.1;
  const m3 = config?.m3Kg ?? 60;
  const r3 = config?.r3M ?? 0.4;
  const m4 = config?.m4Kg ?? 30;
  const r4 = config?.r4M ?? 0.2;
  const defaultW0 = config?.omega0RadS ?? 3;

  const [muK, setMuK] = useState<number>(defaultMu);
  const [omega0, setOmega0] = useState<number>(defaultW0);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const i3 = 0.5 * m3 * r3 * r3; // 4.8 kg m^2
  const i4 = 0.5 * m4 * r4 * r4; // 0.6 kg m^2
  const iEq = i3 + i4 + m1 * r4 * r4 + m2 * r3 * r3; // 8.64 kg m^2
  const ec0 = 0.5 * iEq * omega0 * omega0; // 38.88 J
  const gammaMag = Math.max(0.05, (muK * m2 * g * r3 - m1 * g * r4) / iEq);
  const tStop = omega0 / gammaMag; // 4.32 s
  const hStop = ec0 / Math.max(0.1, 2 * muK * m2 * g - m1 * g); // 1.296 m

  const tClamped = Math.max(0, Math.min(tStop, timeS));
  const omegaNow = Math.max(0, omega0 - gammaMag * tClamped);
  const thetaNow = omega0 * tClamped - 0.5 * gammaMag * tClamped * tClamped;
  const hNow = thetaNow * r4;
  const d2Now = thetaNow * r3;
  const ecNow = 0.5 * iEq * omegaNow * omegaNow;
  const lFrNow = -muK * m2 * g * d2Now;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [muK, omega0]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt * (tStop / 2.6);
        if (next >= tStop) {
          setIsPlaying(false);
          return tStop;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tStop]);

  const handleReset = () => {
    setIsPlaying(false);
    setMuK(defaultMu);
    setOmega0(defaultW0);
    setTimeS(0);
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

    drawTextWithSub(
      ctx,
      isCompact ? 'Polea Escalonada: h = ' : 'Polea Escalonada (P16 por Energía) — ΔE',
      isCompact ? '' : 'M',
      isCompact ? `${hNow.toFixed(2)} m` : ` = L(fr)  |  h = ${hNow.toFixed(3)} / ${hStop.toFixed(3)} m`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const tableY = h * 0.44;
    const pulleyX = isCompact ? w * 0.72 : w * 0.56;
    const pulleyY = tableY - 26;
    const r3Px = isCompact ? 42 : 54;
    const r4Px = r3Px * (r4 / r3);
    const pxPerM = isCompact ? 34 : 44;

    drawSurfaceWithHatching(ctx, 20, tableY, pulleyX - r3Px - 16, isDark, `Mesa horizontal (μc = ${muK.toFixed(2)})`);

    // Bloque m2 moviéndose hacia la izquierda (en dirección opuesta a la polea)
    const b2W = isCompact ? 50 : 62;
    const b2H = isCompact ? 34 : 40;
    const b2X0 = pulleyX - r3Px - 90;
    const b2X = Math.max(36, b2X0 - d2Now * pxPerM);
    const b2Y = tableY - b2H;

    ctx.save();
    // Bloque m2 (polígono cerrado)
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.22)' : 'rgba(245, 158, 11, 0.18)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(b2X, b2Y);
    ctx.lineTo(b2X + b2W, b2Y);
    ctx.lineTo(b2X + b2W, b2Y + b2H);
    ctx.lineTo(b2X, b2Y + b2H);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cuerda horizontal desde m2 hasta borde inferior o superior del cilindro 3 (enrollado en cima de R3)
    const rope2Y = pulleyY - r3Px;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(b2X + b2W, b2Y + b2H * 0.35);
    ctx.lineTo(pulleyX, rope2Y);
    ctx.stroke();

    // Cilindro exterior 3 (R3 = 0.4 m)
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.15)' : 'rgba(14, 165, 233, 0.14)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, r3Px, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cilindro interior 4 (R4 = 0.2 m)
    ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.22)' : 'rgba(168, 85, 247, 0.18)';
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, r4Px, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rayos rotatorios
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      const a = -thetaNow + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(pulleyX, pulleyY);
      ctx.lineTo(pulleyX + (r3Px - 3) * Math.cos(a), pulleyY + (r3Px - 3) * Math.sin(a));
      ctx.stroke();
    }

    // Cuerda vertical de m1 desde lado derecho de cilindro 4 (R4)
    const m1X = pulleyX + r4Px;
    const m1Y0 = pulleyY + 80;
    const m1Y = Math.min(h - 46, m1Y0 + hNow * pxPerM);
    const m1Size = 24;

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(m1X, pulleyY);
    ctx.lineTo(m1X, m1Y);
    ctx.stroke();

    // Masa m1
    ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.24)' : 'rgba(16, 185, 129, 0.18)';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(m1X - m1Size / 2, m1Y);
    ctx.lineTo(m1X + m1Size / 2, m1Y);
    ctx.lineTo(m1X + m1Size / 2, m1Y + m1Size);
    ctx.lineTo(m1X - m1Size / 2, m1Y + m1Size);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, pulleyX, pulleyY, '#38bdf8', 'O', -r3Px - 8, -r3Px - 8, isDark, 'right', 10.5);
    drawTextWithSub(ctx, 'm', '2', `=${m2}kg`, b2X + b2W / 2, b2Y - 12, '#f59e0b', 10.5, 'center');
    drawTextWithSub(ctx, 'm', '1', `=${m1}kg`, m1X + 18, m1Y + m1Size / 2, '#10b981', 10.5, 'left');

    if (omegaNow > 0.05) {
      drawRotationArc(ctx, pulleyX, pulleyY, r3Px + 10, false, -Math.PI * 0.25, Math.PI * 0.5, '#38bdf8');
      drawVectorArrow(ctx, b2X + b2W / 2, tableY, b2X + b2W / 2 + 44, tableY, '#f43f5e', `f_r = ${(muK * m2 * g).toFixed(0)} N`, {
        labelPosition: 'below',
        labelOffset: 10,
      });
    }

    // Balance de energía en escritorio
    if (!isCompact) {
      const gx = w * 0.72;
      const gw = w - gx - 24;
      const baseY = h * 0.78;
      const maxH = h * 0.44;
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Teorema Trabajo-Energía', gx, 58);

      const bars = [
        { label: 'Ec₀', val: ec0, color: '#38bdf8' },
        { label: 'Ec(t)', val: ecNow, color: '#10b981' },
        { label: '|L(fr)|', val: Math.abs(lFrNow), color: '#f43f5e' },
      ];
      const bw = Math.min(38, (gw - 16) / 3 - 8);
      bars.forEach((b, i) => {
        const bx = gx + 8 + i * (gw / 3);
        const bh = Math.max(4, (b.val / Math.max(1, ec0)) * maxH);
        const by = baseY - bh;
        ctx.fillStyle = b.color;
        ctx.fillRect(bx, by, bw, bh);

        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, bx + bw / 2, baseY + 14);
        ctx.fillText(`${b.val.toFixed(1)}J`, bx + bw / 2, by - 9);
      });
      ctx.restore();
    }
  }, [isDark, resizeTick, hNow, hStop, d2Now, thetaNow, omegaNow, muK, m1, m2, r3, r4, ec0, ecNow, lFrNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Altura descendida h</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{hNow.toFixed(3)} / {hStop.toFixed(3)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vel. angular ω</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{omegaNow.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ec del sistema</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{ecNow.toFixed(2)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Trabajo rozamiento</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{lFrNow.toFixed(2)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tStop - 0.02) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Frenar Sistema'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(tStop);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Detención (ω = 0)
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
            <span>t={tClamped.toFixed(2)}s</span>
            <input
              type="range"
              min={0}
              max={Number(tStop.toFixed(2))}
              step={0.05}
              value={tClamped}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeS(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>ω₀={omega0}</span>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={omega0}
              onChange={(e) => setOmega0(Number(e.target.value))}
              className="w-16 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>μc={muK.toFixed(2)}</span>
            <input
              type="range"
              min={0.1}
              max={0.25}
              step={0.05}
              value={muK}
              onChange={(e) => setMuK(Number(e.target.value))}
              className="w-16 accent-rose-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
