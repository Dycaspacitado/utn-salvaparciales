import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclinePulleySpringBlockSimulationConfig } from '@/types/dinamica_rigido_s4_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawPointDot, drawRotationArc, drawSpringCoil, drawTextWithSub } from './rigidoS4Helpers';

interface Props {
  config?: InclinePulleySpringBlockSimulationConfig;
}

export const InclinePulleySpringBlockCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM1 = config?.blockMassKg ?? 1;
  const defaultM = config?.pulleyMassKg ?? 2;
  const angleDeg = config?.angleDeg ?? 37;
  const defaultK = config?.springK ?? 16;
  const targetD = config?.displacementM ?? 0.5;

  const [m1Kg, setM1Kg] = useState<number>(defaultM1);
  const [pulleyMKg, setPulleyMKg] = useState<number>(defaultM);
  const [springK, setSpringK] = useState<number>(defaultK);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const sin37 = angleDeg === 37 ? 0.6 : Math.sin((angleDeg * Math.PI) / 180);
  const cos37 = angleDeg === 37 ? 0.8 : Math.cos((angleDeg * Math.PI) / 180);
  const mEff = m1Kg + 0.5 * pulleyMKg;
  const dEq = (m1Kg * g * sin37) / springK; // 0.375 m
  const dMax = 2 * dEq; // 0.75 m
  const omegaOsc = Math.sqrt(springK / mEff); // 2*sqrt(2) ~ 2.828 s^-1
  const periodS = (2 * Math.PI) / omegaOsc;

  // Instante exacto en el que d = 0.5 m (en el primer descenso)
  const ratioTarget = Math.max(-1, Math.min(1, 1 - targetD / Math.max(1e-6, dEq)));
  const tTarget = Math.acos(ratioTarget) / omegaOsc;

  const dNow = dEq * (1 - Math.cos(omegaOsc * timeS));
  const vNow = dEq * omegaOsc * Math.sin(omegaOsc * timeS);
  const ugDelta = -m1Kg * g * dNow * sin37;
  const ueNow = 0.5 * springK * dNow * dNow;
  const ecBlock = 0.5 * m1Kg * vNow * vNow;
  const ecPulley = 0.25 * pulleyMKg * vNow * vNow;

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [m1Kg, pulleyMKg, springK]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((prev) => {
        const next = prev + dt;
        return next > periodS ? next - periodS : next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, periodS]);

  const handleReset = () => {
    setIsPlaying(false);
    setM1Kg(defaultM1);
    setPulleyMKg(defaultM);
    setSpringK(defaultK);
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
      isCompact ? 'Plano 37° + Polea + Resorte' : 'Plano liso 37° + Polea cilíndrica + Resorte (k = ',
      '',
      isCompact ? '' : `${springK} N/m)`,
      16,
      24,
      isDark ? '#e2e8f0' : '#0f172a',
      isCompact ? 9.5 : 12,
      'left'
    );

    const sceneW = isCompact ? w : w * 0.65;
    const baseY = isCompact ? h * 0.78 : h * 0.80;
    const leftX = isCompact ? 34 : 58;
    const apexX = sceneW * 0.66;
    const runPx = apexX - leftX;
    const risePx = runPx * (sin37 / cos37);
    const apexY = baseY - risePx;

    // Plano inclinado
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.35)' : 'rgba(203, 213, 225, 0.45)';
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(leftX, baseY);
    ctx.lineTo(apexX, baseY);
    ctx.lineTo(apexX, apexY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Arco de 37°
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(leftX, baseY, 38, -Math.atan2(risePx, runPx), 0);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${angleDeg}°`, leftX + 43, baseY - 10);

    // Polea en el vértice superior
    const pulleyR = isCompact ? 20 : 25;
    const pulleyX = apexX + 10;
    const pulleyY = apexY - pulleyR * 0.7;

    // Soporte de polea
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(pulleyX, pulleyY);
    ctx.stroke();

    // Posición del bloque m1 bajando por el plano
    const ux = -cos37; // hacia abajo por el plano
    const uy = sin37;
    const nx = -sin37; // normal saliente
    const ny = -cos37;

    const pxPerM = isCompact ? 115 : 145;
    const s0Px = 68;
    const sNowPx = s0Px + dNow * pxPerM;
    const blockW = isCompact ? 34 : 42;
    const blockH = isCompact ? 24 : 28;

    const basePtX = apexX + ux * sNowPx;
    const basePtY = apexY + uy * sNowPx;
    const blockCx = basePtX + nx * (blockH / 2);
    const blockCy = basePtY + ny * (blockH / 2);

    // Cuerda paralela al plano desde bloque a tangente superior de la polea
    const ropeStartX = blockCx - ux * (blockW / 2);
    const ropeStartY = blockCy - uy * (blockW / 2);
    const tanInX = pulleyX + nx * pulleyR;
    const tanInY = pulleyY + ny * pulleyR;

    // Cuerda vertical del lado derecho de la polea al resorte
    const tanOutX = pulleyX + pulleyR;
    const tanOutY = pulleyY;
    const anchorSpringX = tanOutX;
    const anchorSpringY = baseY;
    const hookNaturalY = pulleyY + 95;
    const hookNowY = hookNaturalY - dNow * pxPerM;

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ropeStartX, ropeStartY);
    ctx.lineTo(tanInX, tanInY);
    ctx.moveTo(tanOutX, tanOutY);
    ctx.lineTo(anchorSpringX, hookNowY);
    ctx.stroke();

    // Resorte anclado abajo al piso
    drawSpringCoil(ctx, anchorSpringX, hookNowY, anchorSpringX, anchorSpringY, 9, 9, '#10b981');

    // Base del resorte
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(anchorSpringX - 24, anchorSpringY);
    ctx.lineTo(anchorSpringX + 24, anchorSpringY);
    ctx.stroke();

    // Polea cilíndrica M
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.14)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const thetaPulley = -(dNow * pxPerM) / pulleyR;
    ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 4; i++) {
      const a = thetaPulley + (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(pulleyX, pulleyY);
      ctx.lineTo(pulleyX + (pulleyR - 3) * Math.cos(a), pulleyY + (pulleyR - 3) * Math.sin(a));
      ctx.stroke();
    }

    // Bloque m1 (dibujado como polígono rotado sin fillRect)
    const hw = blockW / 2;
    const hh = blockH / 2;
    const corners = [
      { x: blockCx - ux * hw - nx * hh, y: blockCy - uy * hw - ny * hh },
      { x: blockCx + ux * hw - nx * hh, y: blockCy + uy * hw - ny * hh },
      { x: blockCx + ux * hw + nx * hh, y: blockCy + uy * hw + ny * hh },
      { x: blockCx - ux * hw + nx * hh, y: blockCy - uy * hw + ny * hh },
    ];
    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.22)' : 'rgba(245, 158, 11, 0.18)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(corners[i].x, corners[i].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawPointDot(ctx, pulleyX, pulleyY, '#38bdf8', `M=${pulleyMKg}kg`, 0, -pulleyR - 12, isDark, 'center', 10.5);
    drawTextWithSub(ctx, 'm', '1', ` = ${m1Kg}kg`, blockCx + nx * (hh + 14), blockCy + ny * (hh + 14), isDark ? '#fcd34d' : '#b45309', 10.5, 'center');

    if (Math.abs(vNow) > 0.08) {
      const signV = vNow >= 0 ? 1 : -1;
      const vLen = Math.max(22, Math.abs(vNow) * 32);
      drawVectorArrow(
        ctx,
        blockCx + ux * signV * 10,
        blockCy + uy * signV * 10,
        blockCx + ux * signV * (10 + vLen),
        blockCy + uy * signV * (10 + vLen),
        '#10b981',
        `v = ${Math.abs(vNow).toFixed(2)} m/s`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawRotationArc(ctx, pulleyX, pulleyY, pulleyR + 8, signV < 0, -Math.PI * 0.6, Math.PI * 0.5, '#38bdf8');
    }

    // Marca de referencia d = 0 y d = 0.5 m
    drawTextWithSub(ctx, 'x', 'e', ` = ${dNow.toFixed(2)} m`, anchorSpringX + 16, (hookNowY + anchorSpringY) / 2, '#10b981', 10.5, 'left');

    // Panel energético derecho en escritorio
    if (!isCompact) {
      const gx = sceneW + 24;
      const gw = w - gx - 24;
      const zeroY = h * 0.56;
      const maxE = Math.max(3, Math.abs(m1Kg * g * dMax * sin37));
      const barScale = (h * 0.34) / maxE;

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Balance Energético (ΔE = 0)', gx, 64);

      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx, zeroY);
      ctx.lineTo(gx + gw, zeroY);
      ctx.stroke();

      const items = [
        { label: 'ΔEPG', val: ugDelta, color: '#f43f5e' },
        { label: 'EPE', val: ueNow, color: '#10b981' },
        { label: 'Ec(m1)', val: ecBlock, color: '#f59e0b' },
        { label: 'Ec(M)', val: ecPulley, color: '#38bdf8' },
      ];
      const bw = Math.min(34, (gw - 24) / 4 - 8);
      items.forEach((it, idx) => {
        const bx = gx + 10 + idx * ((gw - 16) / 4);
        const bh = Math.abs(it.val) * barScale;
        const by = it.val >= 0 ? zeroY - bh : zeroY;
        ctx.fillStyle = it.color;
        ctx.fillRect(bx, by, bw, Math.max(2, bh));

        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(it.label, bx + bw / 2, zeroY + (it.val >= 0 ? 14 : -8));
        ctx.fillText(`${it.val.toFixed(2)}J`, bx + bw / 2, it.val >= 0 ? by - 8 : by + bh + 12);
      });
      ctx.restore();
    }
  }, [isDark, resizeTick, dNow, vNow, m1Kg, pulleyMKg, springK, angleDeg, sin37, cos37, ugDelta, ueNow, ecBlock, ecPulley, dMax]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Descenso d / Estiramiento</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{dNow.toFixed(3)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Rapidez |v| del bloque</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{Math.abs(vNow).toFixed(3)} m/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Energía Elástica E<sub>PE</sub></span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{ueNow.toFixed(2)} J</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ec total (m₁ + Polea)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{(ecBlock + ecPulley).toFixed(2)} J</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              if (targetD <= dMax) setTimeS(tTarget);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Saltar a d = 0,50 m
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
            <span>t={timeS.toFixed(2)}s</span>
            <input
              type="range"
              min={0}
              max={Number(periodS.toFixed(2))}
              step={0.02}
              value={timeS}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeS(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>m₁={m1Kg}kg</span>
            <input
              type="range"
              min={1}
              max={4}
              step={0.5}
              value={m1Kg}
              onChange={(e) => setM1Kg(Number(e.target.value))}
              className="w-16 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>k={springK}</span>
            <input
              type="range"
              min={10}
              max={32}
              step={2}
              value={springK}
              onChange={(e) => setSpringK(Number(e.target.value))}
              className="w-16 accent-emerald-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
