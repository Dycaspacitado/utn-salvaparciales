import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CylinderInclineTangentRopeSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: CylinderInclineTangentRopeSimulationConfig;
}

export const CylinderInclineTangentRopeCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultAngle = config?.angleDeg ?? 37;
  const defaultMass = config?.massKg ?? 10;

  const [angleDeg, setAngleDeg] = useState<number>(defaultAngle);
  const [massKg, setMassKg] = useState<number>(defaultMass);
  const [muStatic, setMuStatic] = useState<number>(0.45);
  const [viewMode, setViewMode] = useState<'montaje' | 'dcl'>('montaje');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [slipTime, setSlipTime] = useState<number>(0);

  const g = 10;
  const rad = (angleDeg * Math.PI) / 180;
  const sinA = Math.sin(rad);
  const cosA = Math.cos(rad);
  const muMin = 0.5 * Math.tan(rad);
  const tensionN = 0.5 * massKg * g * sinA;
  const normalN = massKg * g * cosA;
  const frMaxN = muStatic * normalN;
  const inEquilibrium = muStatic + 1e-6 >= muMin;

  // Si desliza (muStatic < muMin), el cilindro gira en el lugar (la cuerda impide traslación del borde superior? No: al deslizar, v_CM = 0 y gira, o desenrolla? Si la cuerda es inextensible y fija arriba, la velocidad del punto superior es 0, por lo que si gira horario, CM baja: v_CM = omega*r).
  // Con cuerda tensa fija arriba, v_sup = 0 => v_CM = omega*r (rueda respecto al borde superior), aunque si desliza sobre el plano en x_CM se mueve hacia abajo.
  const slipAccel = inEquilibrium ? 0 : (2 / 3) * g * (sinA - 2 * muStatic * cosA);
  const maxSlipT = 1.6;
  const tNow = inEquilibrium ? 0 : Math.min(maxSlipT, slipTime);
  const sSlip = 0.5 * Math.max(0, slipAccel) * tNow * tNow;
  const thetaSlip = sSlip / 0.35;

  useEffect(() => {
    setSlipTime(0);
    setIsPlaying(false);
  }, [angleDeg, massKg, muStatic]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setSlipTime((prev) => {
        if (inEquilibrium) {
          setIsPlaying(false);
          return 0;
        }
        const next = prev + dt;
        if (next >= maxSlipT) {
          setIsPlaying(false);
          return maxSlipT;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, inEquilibrium]);

  const handleReset = () => {
    setIsPlaying(false);
    setAngleDeg(defaultAngle);
    setMassKg(defaultMass);
    setMuStatic(0.45);
    setSlipTime(0);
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

    // Título superior izquierdo
    drawTextWithSub(
      ctx,
      viewMode === 'montaje' ? 'Montaje 1:1 — α = ' : 'DCL Canónico — μ',
      viewMode === 'montaje' ? '' : 'e,mín',
      viewMode === 'montaje' ? `${angleDeg}°  |  ${inEquilibrium ? 'EQUILIBRIO' : 'DESLIZA'}` : ` = 0,5·tan(${angleDeg}°) = ${muMin.toFixed(3)}`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 10.5 : 12,
      'left'
    );

    if (viewMode === 'montaje') {
      const baseLeftX = isCompact ? 32 : 76;
      const baseRightX = isCompact ? w - 32 : w * 0.62;
      const baseY = isCompact ? h * 0.80 : h * 0.82;
      const runPx = baseRightX - baseLeftX;
      const maxRise = h * 0.56;
      const risePx = Math.min(maxRise, runPx * Math.tan(rad));
      const actualRun = risePx / Math.tan(rad);
      const topX = baseRightX;
      const topY = baseY - risePx;
      const leftX = topX - actualRun;

      // Plano inclinado (polígono cerrado)
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.35)' : 'rgba(203, 213, 225, 0.45)';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(leftX, baseY);
      ctx.lineTo(topX, baseY);
      ctx.lineTo(topX, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Arco del ángulo alfa
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(leftX, baseY, 42, -rad, 0);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`α=${angleDeg}°`, leftX + 48, baseY - 12);

      // Anclaje superior de la cuerda
      const ux = Math.cos(rad);
      const uy = -Math.sin(rad); // subiendo por el plano
      const nx = -Math.sin(rad);
      const ny = -Math.cos(rad); // normal saliente hacia arriba-izquierda

      const slopeLen = Math.hypot(actualRun, risePx);
      const cylR = isCompact ? 34 : 44;
      const sAlong = Math.max(cylR * 1.4, Math.min(slopeLen * 0.62, slopeLen * 0.45 - (sSlip * 30)));
      const contactX = leftX + ux * sAlong;
      const contactY = baseY + uy * sAlong;
      const cmX = contactX + nx * cylR;
      const cmY = contactY + ny * cylR;

      // Punto de tangencia superior de la cuerda
      const topTanX = cmX + nx * cylR;
      const topTanY = cmY + ny * cylR;
      const anchorX = leftX + ux * (slopeLen * 0.94) + nx * (2 * cylR);
      const anchorY = baseY + uy * (slopeLen * 0.94) + ny * (2 * cylR);

      // Poste anclaje en la cima
      const postBaseX = leftX + ux * (slopeLen * 0.94);
      const postBaseY = baseY + uy * (slopeLen * 0.94);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(postBaseX, postBaseY);
      ctx.lineTo(anchorX + nx * 8, anchorY + ny * 8);
      ctx.stroke();

      // Cuerda tangente superior
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(topTanX, topTanY);
      ctx.lineTo(anchorX, anchorY);
      ctx.stroke();

      // Cilindro
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.14)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cmX, cmY, cylR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Radios del cilindro
      ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
      ctx.lineWidth = 1.4;
      for (let k = 0; k < 4; k++) {
        const ang = thetaSlip + (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(cmX, cmY);
        ctx.lineTo(cmX + (cylR - 3) * Math.cos(ang), cmY + (cylR - 3) * Math.sin(ang));
        ctx.stroke();
      }
      ctx.restore();

      drawPointDot(ctx, cmX, cmY, '#38bdf8', 'CM', -12, -10, isDark, 'right');

      // Vectores de fuerza separados en cuadrantes libres
      const fScale = isCompact ? 0.65 : 0.85;
      const tLen = Math.max(36, tensionN * fScale);
      const pLen = Math.max(54, massKg * g * fScale);
      const nLen = Math.max(46, normalN * fScale);

      drawVectorArrow(ctx, topTanX, topTanY, topTanX + ux * tLen, topTanY + uy * tLen, '#f59e0b', `T = ${tensionN.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 12,
      });
      drawVectorArrow(ctx, contactX, contactY, contactX + ux * tLen, contactY + uy * tLen, '#10b981', `f_r = ${Math.min(tensionN, frMaxN).toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 12,
      });
      drawVectorArrow(ctx, cmX, cmY, cmX, cmY + pLen, '#f43f5e', `P = ${(massKg * g).toFixed(0)} N`, {
        labelPosition: 'end',
        labelOffset: 12,
      });
      drawVectorArrow(ctx, contactX, contactY, contactX + nx * nLen, contactY + ny * nLen, '#a855f7', `N = ${normalN.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 12,
      });

      if (!inEquilibrium && tNow > 0.02) {
        drawRotationArc(ctx, cmX, cmY, cylR * 0.6, false, -Math.PI * 0.6, Math.PI * 0.7, '#f43f5e');
      }

      // Panel comparativo derecho en escritorio (sin rectángulos envolventes)
      if (!isCompact) {
        const px0 = w * 0.67;
        const barW = w - px0 - 28;
        const barY = 140;

        ctx.save();
        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Condición de equilibrio estático', px0, 66);

        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.fillText('∑M(CM) = 0  ⇒  fr = T = ½ M·g·sen α', px0, 92);
        ctx.fillText('fr ≤ μe · N  ⇒  μe ≥ 0,5·tan α', px0, 112);

        const maxMu = 1.0;
        ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.fillRect(px0, barY, barW, 16);

        const fillFrac = Math.min(1, muStatic / maxMu);
        ctx.fillStyle = inEquilibrium ? '#10b981' : '#f43f5e';
        ctx.fillRect(px0, barY, barW * fillFrac, 16);

        const minX = px0 + Math.min(1, muMin / maxMu) * barW;
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(minX, barY - 8);
        ctx.lineTo(minX, barY + 24);
        ctx.stroke();
        ctx.restore();

        drawTextWithSub(ctx, 'μ', 'e,mín', ` = ${muMin.toFixed(3)}`, minX, barY + 38, '#f59e0b', 10.5, 'center');
        drawTextWithSub(ctx, 'μ', 'e', ` actual = ${muStatic.toFixed(2)} (${inEquilibrium ? 'Sostiene' : 'Insuficiente'})`, px0, barY + 66, inEquilibrium ? '#10b981' : '#f43f5e', 11, 'left');
      }
    } else {
      // Vista DCL Canónico (ejes paralelos y perpendiculares al plano)
      const cx = w * 0.5;
      const cy = h * 0.54;
      const cylR = isCompact ? 56 : 72;

      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.35)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([5, 5]);
      // Eje X' a lo largo del plano
      const ux = Math.cos(rad);
      const uy = -Math.sin(rad);
      const nx = -Math.sin(rad);
      const ny = -Math.cos(rad);
      ctx.beginPath();
      ctx.moveTo(cx - ux * 150, cy - uy * 150);
      ctx.lineTo(cx + ux * 150, cy + uy * 150);
      ctx.moveTo(cx - nx * 130, cy - ny * 130);
      ctx.lineTo(cx + nx * 130, cy + ny * 130);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(14, 165, 233, 0.12)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, cylR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      const contactX = cx - nx * cylR;
      const contactY = cy - ny * cylR;
      const topX = cx + nx * cylR;
      const topY = cy + ny * cylR;

      drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -10, 0, isDark, 'right');

      drawVectorArrow(ctx, topX, topY, topX + ux * 78, topY + uy * 78, '#f59e0b', `T = ${tensionN.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 14,
      });
      drawVectorArrow(ctx, contactX, contactY, contactX + ux * 78, contactY + uy * 78, '#10b981', `f_r = ${Math.min(tensionN, frMaxN).toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 14,
      });
      drawVectorArrow(ctx, contactX, contactY, contactX + nx * 92, contactY + ny * 92, '#a855f7', `N = ${normalN.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 14,
      });
      drawVectorArrow(ctx, cx, cy, cx, cy + 104, '#f43f5e', `P = ${(massKg * g).toFixed(0)} N`, {
        labelPosition: 'end',
        labelOffset: 14,
      });
    }
  }, [isDark, resizeTick, viewMode, angleDeg, massKg, muStatic, muMin, tensionN, normalN, frMaxN, inEquilibrium, rad, sSlip, thetaSlip, tNow]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">μₑ mínimo (0,5·tan α)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{muMin.toFixed(3)}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión T = fᵣ</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{tensionN.toFixed(2)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Normal N</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{normalN.toFixed(2)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Estado del Cilindro</span>
          <span className={`font-bold ${inEquilibrium ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {inEquilibrium ? 'Equilibrio (a = 0)' : 'Desliza (μₑ < μₘᵢₙ)'}
          </span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (inEquilibrium) setMuStatic(Number(Math.max(0.05, muMin - 0.1).toFixed(2)));
              setSlipTime(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Probar Deslizamiento'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setSlipTime(0);
              setMuStatic(Number(muMin.toFixed(3)));
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Fijar μₑ mínimo
          </button>
          <button
            onClick={() => setViewMode((v) => (v === 'montaje' ? 'dcl' : 'montaje'))}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {viewMode === 'montaje' ? 'Vista DCL' : 'Montaje 1:1'}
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
            <span>α={angleDeg}°</span>
            <input
              type="range"
              min={20}
              max={60}
              step={1}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-20 accent-purple-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>μₑ={muStatic.toFixed(2)}</span>
            <input
              type="range"
              min={0.05}
              max={0.95}
              step={0.05}
              value={muStatic}
              onChange={(e) => setMuStatic(Number(e.target.value))}
              className="w-20 accent-emerald-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>M={massKg}kg</span>
            <input
              type="range"
              min={2}
              max={20}
              step={2}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
