import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Compass } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SlidingLadderKinematicsSimulationConfig } from '@/types/cinematica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc } from './rigidoS2Helpers';

interface Props {
  config?: SlidingLadderKinematicsSimulationConfig;
}

export const SlidingLadderKinematicsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const lengthM = config?.lengthM ?? 5;
  const defaultH = config?.heightAM ?? 3;
  const defaultVA = config?.vADownMs ?? 3;

  const [heightA, setHeightA] = useState<number>(defaultH);
  const [vADown, setVADown] = useState<number>(defaultVA);
  const [showCirLines, setShowCirLines] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const yA = Math.min(lengthM - 0.5, Math.max(0.8, heightA));
  const xB = Math.sqrt(Math.max(0.1, lengthM * lengthM - yA * yA)); // 4 m cuando yA=3
  const xC = xB / 2; // 2 m
  const yC = yA / 2; // 1.5 m

  // Método CIR: CIR = (xB, yA); ω = vA / xB (antihorario +k)
  const omega = vADown / xB; // 3/4 = 0.75 s^-1
  const vBx = omega * yA; // 2.25 m/s
  const vCx = vBx / 2; // 1.125 m/s
  const vCy = -vADown / 2; // -1.5 m/s
  const vCMag = Math.hypot(vCx, vCy); // 1.875 m/s

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setHeightA((prev) => {
        const next = prev - vADown * 0.32 * dt;
        if (next <= 0.8) {
          setIsPlaying(false);
          return 0.8;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, vADown]);

  const handleReset = () => {
    setIsPlaying(false);
    setHeightA(defaultH);
    setVADown(defaultVA);
    setShowCirLines(true);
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

    // Origen en esquina inferior izquierda (pared x=0, piso y=0)
    const ox = isCompact ? 56 : 92;
    const oy = isCompact ? h * 0.76 : h * 0.78;
    const maxW = w - ox - (isCompact ? 52 : 95);
    const maxH = oy - 68;
    const scale = Math.min(maxW / lengthM, maxH / lengthM);

    const toPx = (xm: number, ym: number) => ({
      x: ox + xm * scale,
      y: oy - ym * scale,
    });

    const pO = toPx(0, 0);
    const pA = toPx(0, yA);
    const pB = toPx(xB, 0);
    const pC = toPx(xC, yC);
    const pCir = toPx(xB, yA);

    // Título superior
    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact
        ? `Escalera ${lengthM}m | hA=${yA.toFixed(1).replace('.', ',')}m | xB=${xB.toFixed(1).replace('.', ',')}m`
        : `Escalera L = ${lengthM} m | hA = ${yA.toFixed(2).replace('.', ',')} m | xB = ${xB.toFixed(2).replace('.', ',')} m`,
      14,
      24
    );
    ctx.restore();

    // Piso horizontal con rayado
    drawSurfaceWithHatching(ctx, ox - 16, oy, w - 24, isDark, 'Piso horizontal (eje x)');

    // Pared vertical lisa con rayado izquierdo
    ctx.save();
    ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox, 44);
    ctx.stroke();

    ctx.lineWidth = 1;
    for (let y = oy; y >= 50; y -= 12) {
      ctx.beginPath();
      ctx.moveTo(ox, y);
      ctx.lineTo(ox - 8, y + 8);
      ctx.stroke();
    }
    ctx.fillStyle = isDark ? '#a1a1aa' : '#64748b';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Pared lisa', ox + 10, 56);
    ctx.restore();

    // Trayectoria circular del punto medio C (radio L/2)
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(192, 132, 252, 0.35)' : 'rgba(147, 51, 234, 0.25)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(pO.x, pO.y, (lengthM / 2) * scale, -Math.PI / 2, 0);
    ctx.stroke();
    ctx.restore();

    // Líneas perpendiculares hacia el CIR
    if (showCirLines) {
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pCir.x, pCir.y);
      ctx.moveTo(pB.x, pB.y);
      ctx.lineTo(pCir.x, pCir.y);
      ctx.moveTo(pC.x, pC.y);
      ctx.lineTo(pCir.x, pCir.y);
      ctx.stroke();
      ctx.restore();

      drawCirMarker(ctx, pCir.x, pCir.y, `CIR (${xB.toFixed(2).replace('.', ',')}; ${yA.toFixed(2).replace('.', ',')})`, 12, -10, isDark);
      drawRotationArc(ctx, pCir.x, pCir.y, 20, false, Math.PI * 0.7, Math.PI * 0.5, '#f59e0b');
    }

    // Escalera homogénea AB
    ctx.save();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#bae6fd' : '#e0f2fe';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.stroke();
    ctx.restore();

    // Puntos A, C, B
    drawPointDot(ctx, pA.x, pA.y, '#f43f5e', 'A', -14, -10, isDark, 'right');
    drawPointDot(ctx, pC.x, pC.y, '#a855f7', 'C', -12, -12, isDark, 'right');
    drawPointDot(ctx, pB.x, pB.y, '#10b981', 'B', 12, -12, isDark, 'left');

    // Vectores de velocidad vA, vB, vC
    const vScale = isCompact ? 16 : 22;
    drawVectorArrow(ctx, pA.x, pA.y, pA.x, pA.y + vADown * vScale, '#f43f5e', `v_A = ${vADown.toFixed(1).replace('.', ',')} m/s`, {
      labelPosition: 'right',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, pB.x, pB.y, pB.x + vBx * vScale, pB.y, '#10b981', `v_B = ${vBx.toFixed(2).replace('.', ',')} m/s`, {
      labelPosition: 'above',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, pC.x, pC.y, pC.x + vCx * vScale, pC.y - vCy * vScale, '#a855f7', `v_C = ${vCMag.toFixed(3).replace('.', ',')} m/s`, {
      labelPosition: 'end',
      labelOffset: 12,
    });
  }, [isDark, resizeTick, lengthM, yA, xB, xC, yC, vADown, vBx, vCx, vCy, vCMag, showCirLines]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Extremo B</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {vBx.toFixed(2).replace('.', ',')} m/s i
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Punto Medio C</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {vCx.toFixed(3).replace('.', ',')} i {vCy.toFixed(2).replace('.', ',')} j m/s
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Módulo |vC|</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {vCMag.toFixed(3).replace('.', ',')} m/s
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω instantánea y CIR</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {omega.toFixed(2).replace('.', ',')} s⁻¹ | ({xB.toFixed(2).replace('.', ',')}; {yA.toFixed(2).replace('.', ',')}) m
          </span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (yA <= 0.85) setHeightA(4.5);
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
              setHeightA(defaultH);
              setVADown(defaultVA);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Instante h = 3 m
          </button>
          <button
            onClick={() => setShowCirLines((s) => !s)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            {showCirLines ? 'Ocultar CIR' : 'Ver CIR'}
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
            <span>hA={yA.toFixed(1)}m</span>
            <input
              type="range"
              min={1.0}
              max={4.5}
              step={0.5}
              value={yA}
              onChange={(e) => {
                setIsPlaying(false);
                setHeightA(Number(e.target.value));
              }}
              className="w-20 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>|vA|={vADown}m/s</span>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={vADown}
              onChange={(e) => setVADown(Number(e.target.value))}
              className="w-16 accent-rose-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
