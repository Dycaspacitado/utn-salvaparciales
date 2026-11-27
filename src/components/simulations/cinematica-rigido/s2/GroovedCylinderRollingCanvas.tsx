import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Compass } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { GroovedCylinderRollingSimulationConfig } from '@/types/cinematica_rigido_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc } from './rigidoS2Helpers';

interface Props {
  config?: GroovedCylinderRollingSimulationConfig;
}

export const GroovedCylinderRollingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultA = config?.innerRadiusCm ?? 2;
  const defaultB = config?.outerRadiusCm ?? 6;
  const defaultRpm = config?.freqRpm ?? 30;

  const [aCm, setACm] = useState<number>(defaultA);
  const [bCm, setBCm] = useState<number>(defaultB);
  const [rpm, setRpm] = useState<number>(defaultRpm);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showRadii, setShowRadii] = useState<boolean>(true);

  const PI = 3.14; // Canon UTN en guía P9 (3,14)
  const omega = (2 * PI * rpm) / 60; // pi = 3.14 s^-1 para 30 rpm
  const vO = omega * aCm; // 6.28 cm/s (+i)
  const vB = omega * (bCm + aCm); // 25.12 cm/s (+i)
  const vAx = omega * aCm; // 6.28 cm/s
  const vAy = -omega * aCm; // -6.28 cm/s
  const vAMag = Math.hypot(vAx, vAy); // 8.88 cm/s
  const vC = -omega * (bCm - aCm); // -12.56 cm/s (-i)

  const maxSimT = 1.6;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * 0.65;
        if (next >= maxSimT) {
          setIsPlaying(false);
          return maxSimT;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setACm(defaultA);
    setBCm(defaultB);
    setRpm(defaultRpm);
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

    // Escala: px por cm
    const pxPerCm = isCompact ? Math.min(13, w / 28) : Math.min(17.5, h / 25);
    const rodY = isCompact ? h * 0.56 : h * 0.58;
    const rInner = aCm * pxPerCm;
    const rOuter = bCm * pxPerCm;

    // Centro inicial y avance sin resbalar
    const startCx = isCompact ? w * 0.36 : w * 0.38;
    const dxPx = vO * timeS * pxPerCm * 0.55;
    const maxShift = isCompact ? w * 0.22 : w * 0.26;
    const shiftPx = Math.min(maxShift, dxPx);
    const cx = startCx + shiftPx;
    const cy = rodY - rInner;
    const theta = rInner > 0 ? shiftPx / rInner : 0;

    // Título y ejes pequeños (x, y)
    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact
        ? `Cilindro (a=${aCm}, b=${bCm} cm, ${rpm} rpm)`
        : `Cilindro escalonado (a=${aCm} cm, b=${bCm} cm, f=${rpm} rpm horario)`,
      14,
      24
    );
    ctx.restore();

    // Ejes de referencia x, y a la izquierda
    const axOx = isCompact ? 20 : 32;
    const axOy = rodY - rOuter - (isCompact ? 24 : 18);
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(axOx, axOy);
    ctx.lineTo(axOx + 30, axOy);
    ctx.moveTo(axOx, axOy);
    ctx.lineTo(axOx, axOy - 30);
    ctx.stroke();
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('x', axOx + 34, axOy + 3);
    ctx.textAlign = 'center';
    ctx.fillText('y', axOx, axOy - 38);
    ctx.restore();

    // Varilla rígida fija horizontal en y = rodY
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(20, rodY);
    ctx.lineTo(w - 20, rodY);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(isCompact ? 'Varilla fija' : 'Varilla rígida fija', w - 18, rodY + 14);
    ctx.restore();

    // Cilindro exterior (b)
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(14, 165, 233, 0.08)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ranura delgada interior (a)
    ctx.fillStyle = isDark ? 'rgba(192, 132, 252, 0.16)' : 'rgba(168, 85, 247, 0.12)';
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Radios giratorios para evidenciar la rotación horaria
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.30)';
    ctx.lineWidth = 1.2;
    for (let k = 0; k < 4; k++) {
      const ang = theta + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + rOuter * Math.cos(ang), cy + rOuter * Math.sin(ang));
      ctx.stroke();
    }
    ctx.restore();

    // Puntos instantáneos A, B, C y CIR
    const cirX = cx;
    const cirY = rodY;
    const bx = cx;
    const by = cy - rOuter;
    const ax = cx + rInner;
    const ay = cy;
    const cxPt = cx;
    const cyPt = cy + rOuter;

    if (showRadii) {
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cirX, cirY);
      ctx.lineTo(ax, ay);
      ctx.moveTo(cirX, cirY);
      ctx.lineTo(bx, by);
      ctx.moveTo(cirX, cirY);
      ctx.lineTo(cxPt, cyPt);
      ctx.stroke();
      ctx.restore();
    }

    drawRotationArc(ctx, cx, cy, rOuter + 14, true, -Math.PI * 0.68, Math.PI * 0.36, '#f59e0b');
    ctx.save();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`ω = ${omega.toFixed(2).replace('.', ',')} s⁻¹`, cx + rOuter * 0.72, cy - rOuter - 12);
    ctx.restore();

    drawCirMarker(ctx, cirX, cirY, 'CIR', -14, 12, isDark);
    drawPointDot(ctx, bx, by, '#10b981', 'B', -12, -8, isDark, 'right');
    drawPointDot(ctx, ax, ay, '#a855f7', 'A', 12, -10, isDark, 'left');
    drawPointDot(ctx, cxPt, cyPt, '#f43f5e', 'C', 12, 6, isDark, 'left');

    // Vectores de velocidad vB, vA, vC
    const scaleV = isCompact ? 3.2 : 4.2;
    drawVectorArrow(ctx, bx, by, bx + vB * scaleV, by, '#10b981', `v_B = ${vB.toFixed(2).replace('.', ',')} cm/s`, {
      labelPosition: 'above',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, ax, ay, ax + vAx * scaleV, ay - vAy * scaleV, '#a855f7', `v_A = ${vAMag.toFixed(2).replace('.', ',')} cm/s (-45°)`, {
      labelPosition: 'right',
      labelOffset: 12,
    });
    drawVectorArrow(ctx, cxPt, cyPt, cxPt + vC * scaleV, cyPt, '#f43f5e', `v_C = ${vC.toFixed(2).replace('.', ',')} cm/s`, {
      labelPosition: 'below',
      labelOffset: 10,
    });
  }, [isDark, resizeTick, aCm, bCm, rpm, timeS, showRadii, omega, vO, vB, vAx, vAy, vAMag, vC]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Punto B</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vB.toFixed(2).replace('.', ',')} cm/s i</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Punto A</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{vAMag.toFixed(2).replace('.', ',')} cm/s (-45°)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Punto C</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{vC.toFixed(2).replace('.', ',')} cm/s i</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω (horario) y vO</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(2).replace('.', ',')} s⁻¹ | {vO.toFixed(2).replace('.', ',')} cm/s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (timeS >= maxSimT - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rodar'}
          </button>
          <button
            onClick={() => setShowRadii((s) => !s)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            {showRadii ? 'Ocultar Radios CIR' : 'Ver Radios CIR'}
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
            <span>a={aCm}cm</span>
            <input
              type="range"
              min={1}
              max={4}
              step={1}
              value={aCm}
              onChange={(e) => {
                const nextA = Number(e.target.value);
                setACm(nextA);
                if (bCm <= nextA) setBCm(nextA + 2);
              }}
              className="w-16 accent-purple-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>b={bCm}cm</span>
            <input
              type="range"
              min={Math.max(4, aCm + 1)}
              max={9}
              step={1}
              value={bCm}
              onChange={(e) => setBCm(Number(e.target.value))}
              className="w-16 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>f={rpm}rpm</span>
            <input
              type="range"
              min={15}
              max={60}
              step={15}
              value={rpm}
              onChange={(e) => setRpm(Number(e.target.value))}
              className="w-16 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
