import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DoubleInclinePulleyCylinderSimulationConfig } from '@/types/dinamica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSceneTitle, drawTextWithSub, drawWheelBody } from './drS2Helpers';

interface Props {
  config?: DoubleInclinePulleyCylinderSimulationConfig;
}

export const DoubleInclinePulleyCylinderCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 10;
  const m2 = config?.m2Kg ?? 5;
  const mp = config?.mpKg ?? 20;
  const alpha1 = config?.alpha1Deg ?? 53;
  const alpha2 = config?.alpha2Deg ?? 37;
  const defaultMu1 = config?.mu1 ?? 0.1;
  const defaultMu2 = config?.mu2 ?? 0.2;

  const [mu1, setMu1] = useState<number>(defaultMu1);
  const [mu2, setMu2] = useState<number>(defaultMu2);
  const [v0, setV0] = useState<number>(5.12); // m/s inicial descendiendo m2 -> frena en exactamente 2 s
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'scene' | 'dcl'>('scene');

  const g = 10;
  // Terna 3-4-5 exacta para 53° y 37°
  const sin1 = Math.abs(alpha1 - 53) < 0.1 ? 0.8 : Math.sin((alpha1 * Math.PI) / 180);
  const cos1 = Math.abs(alpha1 - 53) < 0.1 ? 0.6 : Math.cos((alpha1 * Math.PI) / 180);
  const sin2 = Math.abs(alpha2 - 37) < 0.1 ? 0.6 : Math.sin((alpha2 * Math.PI) / 180);
  const cos2 = Math.abs(alpha2 - 37) < 0.1 ? 0.8 : Math.cos((alpha2 * Math.PI) / 180);

  const p1x = m1 * g * sin1; // 80 N
  const p2x = m2 * g * sin2; // 30 N
  const fr1 = mu1 * m1 * g * cos1; // 6 N
  const fr2 = mu2 * m2 * g * cos2; // 8 N
  const ipEq = 0.5 * mp; // 10 kg
  // Sentido positivo: m2 bajando, m1 subiendo
  const aSigned = (p2x - fr2 - p1x - fr1) / (m1 + m2 + ipEq); // -64/25 = -2.56 m/s^2
  const aMag = Math.abs(aSigned);
  const tStop = aSigned < 0 ? v0 / aMag : 2.5;
  const tClamped = Math.min(tStop, Math.max(0, timeS));
  const vNow = Math.max(0, v0 + aSigned * tClamped);
  const sNow = Math.max(0, v0 * tClamped + 0.5 * aSigned * tClamped * tClamped);
  const maxS = aSigned < 0 ? (v0 * v0) / (2 * aMag) : v0 * tStop + 0.5 * aSigned * tStop * tStop;

  const T1 = p1x + fr1 + m1 * aSigned; // 60.4 N
  const T2 = p2x - fr2 - m2 * aSigned; // 34.8 N

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [mu1, mu2, v0]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt;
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
    setMu1(defaultMu1);
    setMu2(defaultMu2);
    setV0(5.12);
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

    drawSceneTitle(
      ctx,
      isCompact
        ? `P17: a₂ = ${aMag.toFixed(2)} m/s² (frenando)`
        : `Doble plano inclinado + polea cilíndrica (m₂ desciende frenando)`,
      isCompact,
      isDark
    );

    if (viewMode === 'scene') {
      const groundY = isCompact ? h * 0.78 : h * 0.80;
      const apexX = w * 0.44;
      const apexY = isCompact ? h * 0.28 : h * 0.24;
      const H = groundY - apexY;
      const rad1 = (alpha1 * Math.PI) / 180;
      const rad2 = (alpha2 * Math.PI) / 180;
      const leftX = Math.max(24, apexX - H / Math.tan(rad1));
      const rightX = Math.min(w - 24, apexX + H / Math.tan(rad2));

      drawSurfaceWithHatching(ctx, 14, groundY, w - 14, isDark, '');

      // Cuña doble
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.34)' : 'rgba(203, 213, 225, 0.45)';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(leftX, groundY);
      ctx.lineTo(apexX, apexY);
      ctx.lineTo(rightX, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ángulos en la base
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(leftX, groundY, 24, -rad1, 0, false);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rightX, groundY, 24, Math.PI, Math.PI + rad2, false);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`${alpha1}°`, leftX + 28, groundY - 10);
      ctx.textAlign = 'right';
      ctx.fillText(`${alpha2}°`, rightX - 28, groundY - 10);
      ctx.restore();

      // Polea en el vértice
      const pulleyR = isCompact ? 18 : 22;
      const pulleyX = apexX;
      const pulleyY = apexY - pulleyR * 0.45;
      const thetaPulley = sNow * 2.5;
      drawWheelBody(ctx, pulleyX, pulleyY, pulleyR, thetaPulley, isDark, '#f59e0b', 4);
      drawPointDot(ctx, pulleyX, pulleyY, '#f59e0b', '', 0, 0, isDark);

      // Posición normalizada de los bloques sobre sus rampas
      const frac = maxS > 0 ? sNow / maxS : 0;
      const len1 = Math.hypot(apexX - leftX, H);
      const len2 = Math.hypot(rightX - apexX, H);
      const u1x = (apexX - leftX) / len1;
      const u1y = (apexY - groundY) / len1; // hacia arriba del plano 1
      const n1x = u1y; // normal hacia afuera (arriba-izq)
      const n1y = -u1x;

      const u2x = (rightX - apexX) / len2;
      const u2y = (groundY - apexY) / len2; // hacia abajo del plano 2
      const n2x = u2y; // normal hacia afuera (arriba-der)
      const n2y = -u2x;

      const d1 = len1 * (0.40 + 0.25 * frac);
      const d2 = len2 * (0.35 + 0.25 * frac);
      const bw = isCompact ? 34 : 42;
      const bh = isCompact ? 24 : 28;

      const b1x = leftX + u1x * d1 + n1x * (bh / 2);
      const b1y = groundY + u1y * d1 + n1y * (bh / 2);
      const b2x = apexX + u2x * d2 + n2x * (bh / 2);
      const b2y = apexY + u2y * d2 + n2y * (bh / 2);

      // Cuerda tangente a la polea
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(b1x + u1x * (bw / 2), b1y + u1y * (bw / 2));
      ctx.lineTo(pulleyX + n1x * pulleyR, pulleyY + n1y * pulleyR);
      ctx.moveTo(pulleyX + n2x * pulleyR, pulleyY + n2y * pulleyR);
      ctx.lineTo(b2x - u2x * (bw / 2), b2y - u2y * (bw / 2));
      ctx.stroke();
      ctx.restore();

      // Dibujo Bloque 1
      ctx.save();
      ctx.translate(b1x, b1y);
      ctx.rotate(Math.atan2(u1y, u1x));
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.24)' : 'rgba(14, 165, 233, 0.20)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
      ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁', 0, 0);
      ctx.restore();

      // Dibujo Bloque 2
      ctx.save();
      ctx.translate(b2x, b2y);
      ctx.rotate(Math.atan2(u2y, u2x));
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.24)' : 'rgba(16, 185, 129, 0.20)';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
      ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂', 0, 0);
      ctx.restore();

      // Vectores cinemáticos separados del cuerpo (carril paralelo exterior)
      if (vNow > 0.08) {
        drawVectorArrow(
          ctx,
          b1x + n1x * 34,
          b1y + n1y * 34,
          b1x + n1x * 34 + u1x * 40,
          b1y + n1y * 34 + u1y * 40,
          '#10b981',
          'v_1',
          { labelPosition: 'above', labelOffset: 8 }
        );
        drawVectorArrow(
          ctx,
          b2x + n2x * 34,
          b2y + n2y * 34,
          b2x + n2x * 34 + u2x * 40,
          b2y + n2y * 34 + u2y * 40,
          '#10b981',
          'v_2',
          { labelPosition: 'above', labelOffset: 8 }
        );
      }
      drawVectorArrow(
        ctx,
        b2x + n2x * 54,
        b2y + n2y * 54,
        b2x + n2x * 54 - u2x * 38,
        b2y + n2y * 54 - u2y * 38,
        '#f43f5e',
        `a_2 = ${aMag.toFixed(2)}`,
        { labelPosition: 'right', labelOffset: 10 }
      );

      // Etiquetas μ1 y μ2 despejadas bajo cada plano
      drawTextWithSub(ctx, 'μ', '1', ` = ${mu1.toFixed(1)}`, (leftX + apexX) / 2, groundY + 18, isDark ? '#94a3b8' : '#475569', 10.5, 'center');
      drawTextWithSub(ctx, 'μ', '2', ` = ${mu2.toFixed(1)}`, (apexX + rightX) / 2, groundY + 18, isDark ? '#94a3b8' : '#475569', 10.5, 'center');
      drawTextWithSub(ctx, 'm', 'p', ` = ${mp} kg (I = ½ mp r²)`, pulleyX, pulleyY - pulleyR - 14, isDark ? '#fbbf24' : '#b45309', 10.5, 'center');
    } else {
      // VISTA DCL DESACOPLADO DE m1, POLEA Y m2
      const col1X = w * 0.20;
      const col2X = w * 0.50;
      const col3X = w * 0.80;
      const midY = h * 0.54;

      // DCL m1
      ctx.save();
      ctx.translate(col1X, midY);
      ctx.rotate(-0.42);
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.fillRect(-18, -14, 36, 28);
      ctx.strokeRect(-18, -14, 36, 28);
      ctx.restore();
      drawVectorArrow(ctx, col1X, midY, col1X + 44, midY - 22, '#f59e0b', `T_1=${T1.toFixed(1)}N`, { labelPosition: 'above' });
      drawVectorArrow(ctx, col1X, midY, col1X - 42, midY + 21, '#f43f5e', 'P_1x+f_r1', { labelPosition: 'below' });
      drawVectorArrow(ctx, col1X, midY, col1X - 20, midY - 40, '#a855f7', 'N_1', { labelPosition: 'left' });
      drawTextWithSub(ctx, 'DCL m', '1', '', col1X, h * 0.18, '#38bdf8', 12, 'center');

      // DCL Polea
      drawWheelBody(ctx, col2X, midY, 26, 0, isDark, '#f59e0b', 4);
      drawVectorArrow(ctx, col2X - 24, midY, col2X - 54, midY + 28, '#f59e0b', 'T_1', { labelPosition: 'left' });
      drawVectorArrow(ctx, col2X + 24, midY, col2X + 54, midY + 28, '#10b981', 'T_2', { labelPosition: 'right' });
      drawRotationArc(ctx, col2X, midY, 38, false, -Math.PI * 0.75, Math.PI * 0.55, '#f43f5e');
      drawTextWithSub(ctx, 'Polea (T', '1', ' > T₂)', col2X, h * 0.18, '#f59e0b', 12, 'center');

      // DCL m2
      ctx.save();
      ctx.translate(col3X, midY);
      ctx.rotate(0.42);
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.16)';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.fillRect(-18, -14, 36, 28);
      ctx.strokeRect(-18, -14, 36, 28);
      ctx.restore();
      drawVectorArrow(ctx, col3X, midY, col3X - 42, midY - 21, '#10b981', `T_2=${T2.toFixed(1)}N`, { labelPosition: 'above' });
      drawVectorArrow(ctx, col3X, midY, col3X - 28, midY - 32, '#ef4444', 'f_r2', { labelPosition: 'left' });
      drawVectorArrow(ctx, col3X, midY, col3X + 40, midY + 20, '#f43f5e', 'P_2x', { labelPosition: 'below' });
      drawTextWithSub(ctx, 'DCL m', '2', '', col3X, h * 0.18, '#10b981', 12, 'center');
    }
  }, [isDark, resizeTick, viewMode, m1, m2, mp, alpha1, alpha2, mu1, mu2, aMag, sNow, maxS, vNow, T1, T2]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración |a₂|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aMag.toFixed(2)} m/s² (frena)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad actual v(t)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vNow.toFixed(2)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensiones T₁ / T₂</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{T1.toFixed(1)} / {T2.toFixed(1)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t / t_det</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{tClamped.toFixed(2)} / {tStop.toFixed(2)} s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= tStop - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(tStop);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Detención
          </button>
          <button
            onClick={() => setViewMode((v) => (v === 'scene' ? 'dcl' : 'scene'))}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {viewMode === 'scene' ? 'Ver DCL Cuerpos' : 'Montaje 1:1'}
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
            <span>μ₁={mu1.toFixed(1)}</span>
            <input type="range" min={0} max={0.4} step={0.1} value={mu1} onChange={(e) => setMu1(Number(e.target.value))} className="w-16 accent-sky-500" />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>μ₂={mu2.toFixed(1)}</span>
            <input type="range" min={0} max={0.4} step={0.1} value={mu2} onChange={(e) => setMu2(Number(e.target.value))} className="w-16 accent-emerald-500" />
          </label>
        </div>
      </div>
    </div>
  );
};
