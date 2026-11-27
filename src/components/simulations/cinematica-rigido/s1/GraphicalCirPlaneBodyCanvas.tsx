import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { GraphicalCirPlaneBodySimulationConfig } from '@/types/cinematica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: GraphicalCirPlaneBodySimulationConfig;
}

interface Pt {
  x: number;
  y: number;
}

const CASE_DATA = {
  a: {
    title: 'Caso a): Eje Instantáneo de Rotación (CIR) interior al cuerpo',
    cir: { x: 24, y: 12 },
    q: { x: -12, y: -50 },
    p: { x: -42, y: 54 },
    omegaPos: { x: 96, y: -108 },
    cirLabelAlign: 'left' as const,
    contour: [
      { x: -95, y: -38 },
      { x: -32, y: -74 },
      { x: 42, y: -62 },
      { x: 96, y: -12 },
      { x: 84, y: 56 },
      { x: 16, y: 88 },
      { x: -64, y: 78 },
      { x: -102, y: 22 },
    ],
  },
  b: {
    title: 'Caso b): Eje Instantáneo de Rotación (CIR) exterior al cuerpo',
    cir: { x: -32, y: -92 },
    q: { x: 46, y: -22 },
    p: { x: -32, y: 42 },
    omegaPos: { x: 98, y: -112 },
    cirLabelAlign: 'right' as const,
    contour: [
      { x: -98, y: -18 },
      { x: -28, y: -44 },
      { x: 74, y: -48 },
      { x: 102, y: 6 },
      { x: 68, y: 64 },
      { x: -24, y: 72 },
      { x: -92, y: 60 },
      { x: -108, y: 18 },
    ],
  },
};

function rotateAround(pt: Pt, origin: Pt, angRad: number): Pt {
  const dx = pt.x - origin.x;
  const dy = pt.y - origin.y;
  const c = Math.cos(angRad);
  const s = Math.sin(angRad);
  return {
    x: origin.x + dx * c - dy * s,
    y: origin.y + dx * s + dy * c,
  };
}

function drawRightAngleMark(
  ctx: CanvasRenderingContext2D,
  vertex: Pt,
  dir1: Pt,
  dir2: Pt,
  size: number,
  color: string
) {
  const l1 = Math.hypot(dir1.x, dir1.y) || 1;
  const l2 = Math.hypot(dir2.x, dir2.y) || 1;
  const u1 = { x: (dir1.x / l1) * size, y: (dir1.y / l1) * size };
  const u2 = { x: (dir2.x / l2) * size, y: (dir2.y / l2) * size };
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(vertex.x + u1.x, vertex.y + u1.y);
  ctx.lineTo(vertex.x + u1.x + u2.x, vertex.y + u1.y + u2.y);
  ctx.lineTo(vertex.x + u2.x, vertex.y + u2.y);
  ctx.stroke();
  ctx.restore();
}

export const GraphicalCirPlaneBodyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultCase = config?.defaultCase ?? 'a';
  const [activeCase, setActiveCase] = useState<'a' | 'b'>(defaultCase);
  const [step, setStep] = useState<number>(4);
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setActiveCase(defaultCase);
    setStep(4);
    setPhase(0);
    setIsPlaying(false);
  }, [defaultCase]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((prev) => (prev + dt * 1.8) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setStep(4);
    setPhase(0);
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
    const sceneW = isCompact ? w : w * 0.65;
    const centerX = sceneW * 0.5;
    const centerY = isCompact ? h * 0.50 : h * 0.56;
    const scale = isCompact ? Math.min(w / 320, h / 380) * 0.95 : Math.min(sceneW / 320, h / 320) * 1.05;

    const data = CASE_DATA[activeCase];
    // Oscilación virtual infinitesimal alrededor del CIR en sentido antihorario (negativo en canvas)
    const virtAngle = isPlaying ? -0.14 * Math.sin(phase) : 0;

    const toCanvas = (pt: Pt): Pt => ({
      x: centerX + pt.x * scale,
      y: centerY + pt.y * scale,
    });

    const cirC = toCanvas(data.cir);
    const qRot = rotateAround(data.q, data.cir, virtAngle);
    const pRot = rotateAround(data.p, data.cir, virtAngle);
    const qC = toCanvas(qRot);
    const pC = toCanvas(pRot);

    // Velocidad tangencial en sentido antihorario físico (ω saliente):
    // En canvas: (r_y, -r_x)
    const rQ = { x: qC.x - cirC.x, y: qC.y - cirC.y };
    const rP = { x: pC.x - cirC.x, y: pC.y - cirC.y };
    const vQVec = { x: rQ.y, y: -rQ.x };
    const vPVec = { x: rP.y, y: -rP.x };

    const norm = (v: Pt, len: number): Pt => {
      const m = Math.hypot(v.x, v.y) || 1;
      return { x: (v.x / m) * len, y: (v.y / m) * len };
    };

    const vQLen = Math.min(64, Math.max(40, Math.hypot(rQ.x, rQ.y) * 0.58));
    const vPLen = Math.min(68, Math.max(40, Math.hypot(rP.x, rP.y) * 0.58));
    const vQDraw = norm(vQVec, vQLen);
    const vPDraw = norm(vPVec, vPLen);

    // Cuerpo rígido plano (contorno cerrado suave)
    ctx.save();
    const rotContour = data.contour.map((pt) => toCanvas(rotateAround(pt, data.cir, virtAngle)));
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(14, 165, 233, 0.12)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    rotContour.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Símbolo de vector saliente ω (punto con círculo)
    const omC = toCanvas(data.omegaPos);
    ctx.strokeStyle = '#f59e0b';
    ctx.fillStyle = '#f59e0b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(omC.x, omC.y, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(omC.x, omC.y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('ω (saliente)', omC.x - 15, omC.y);

    // Recta perpendicular a vQ (Paso >= 2)
    if (step >= 2) {
      const rqLen = Math.hypot(rQ.x, rQ.y) || 1;
      const ux = rQ.x / rqLen;
      const uy = rQ.y / rqLen;
      ctx.strokeStyle = isDark ? 'rgba(168, 85, 247, 0.78)' : 'rgba(126, 34, 206, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(qC.x + ux * 34, qC.y + uy * 34);
      ctx.lineTo(cirC.x - ux * 24, cirC.y - uy * 24);
      ctx.stroke();
      ctx.setLineDash([]);
      drawRightAngleMark(ctx, qC, { x: cirC.x - qC.x, y: cirC.y - qC.y }, vQDraw, 9, '#a855f7');
    }

    // Recta perpendicular a vP (Paso >= 3)
    if (step >= 3) {
      const rpLen = Math.hypot(rP.x, rP.y) || 1;
      const ux = rP.x / rpLen;
      const uy = rP.y / rpLen;
      ctx.strokeStyle = isDark ? 'rgba(16, 185, 129, 0.78)' : 'rgba(5, 150, 105, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(pC.x + ux * 34, pC.y + uy * 34);
      ctx.lineTo(cirC.x - ux * 24, cirC.y - uy * 24);
      ctx.stroke();
      ctx.setLineDash([]);
      drawRightAngleMark(ctx, pC, { x: cirC.x - pC.x, y: cirC.y - pC.y }, vPDraw, 9, '#10b981');
    }

    // Intersección EIR / CIR (Paso >= 4)
    if (step >= 4) {
      // Arcos instantáneos alrededor del CIR para mostrar rotación pura instantánea
      ctx.strokeStyle = isDark ? 'rgba(244, 63, 94, 0.28)' : 'rgba(225, 29, 72, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(cirC.x, cirC.y, Math.hypot(rQ.x, rQ.y), Math.atan2(rQ.y, rQ.x) - 0.35, Math.atan2(rQ.y, rQ.x) + 0.35);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cirC.x, cirC.y, Math.hypot(rP.x, rP.y), Math.atan2(rP.y, rP.x) - 0.35, Math.atan2(rP.y, rP.x) + 0.35);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#f43f5e';
      ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cirC.x, cirC.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = data.cirLabelAlign;
      ctx.fillText(
        activeCase === 'a' ? 'CIR (interior)' : 'CIR (exterior)',
        data.cirLabelAlign === 'right' ? cirC.x - 10 : cirC.x + 10,
        cirC.y - 8
      );
    }

    // Puntos Q y P
    [
      { pt: qC, label: 'Q', color: '#a855f7', dx: 10, dy: -10 },
      { pt: pC, label: 'P', color: '#10b981', dx: -14, dy: -10 },
    ].forEach((item) => {
      ctx.fillStyle = item.color;
      ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(item.pt.x, item.pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(item.label, item.pt.x + item.dx, item.pt.y + item.dy);
    });
    ctx.restore();

    // Vectores de velocidad vQ y vP
    drawVectorArrow(ctx, qC.x, qC.y, qC.x + vQDraw.x, qC.y + vQDraw.y, '#a855f7', 'v_Q', {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, pC.x, pC.y, pC.x + vPDraw.x, pC.y + vPDraw.y, '#10b981', 'v_P', {
      labelPosition: 'end',
      labelOffset: 10,
    });

    // Panel explicativo del método gráfico
    if (!isCompact) {
      const pX = sceneW + 8;
      const pW = w - pX - 14;
      const pY = 20;
      const pH = h - 40;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.84)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(pX, pY, pW, pH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = pW < 235 ? 'bold 11px "JetBrains Mono", monospace' : 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(pW < 235 ? `EIR — Caso ${activeCase})` : `Construcción del EIR — Caso ${activeCase})`, pX + 12, pY + 26);

      const stepsText = [
        { s: 1, t: '1. Datos iniciales', d: 'Velocidades vQ, vP y giro ω (⊙)', c: '#f59e0b' },
        { s: 2, t: '2. Normal por Q', d: 'Recta perpendicular a vQ desde Q', c: '#a855f7' },
        { s: 3, t: '3. Normal por P', d: 'Recta perpendicular a vP desde P', c: '#10b981' },
        {
          s: 4,
          t: '4. Intersección = CIR',
          d: activeCase === 'a' ? 'Cruce interior al sólido (v = 0)' : 'Cruce exterior al sólido (v = 0)',
          c: '#f43f5e',
        },
      ];
      const maxDescW = Math.max(80, pW - 24);
      stepsText.forEach((st, idx) => {
        const y = pY + 64 + idx * 82;
        const active = step >= st.s;
        ctx.fillStyle = active ? st.c : isDark ? '#475569' : '#94a3b8';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillText(st.t, pX + 12, y);
        ctx.fillStyle = active ? (isDark ? '#cbd5e1' : '#334155') : isDark ? '#475569' : '#94a3b8';
        ctx.font = '10px "JetBrains Mono", monospace';

        // Word-wrap para paneles estrechos (p.ej. 800px)
        const words = st.d.split(' ');
        const lines: string[] = [];
        let cur = '';
        for (const word of words) {
          const test = cur ? `${cur} ${word}` : word;
          if (ctx.measureText(test).width > maxDescW && cur) {
            lines.push(cur);
            cur = word;
          } else {
            cur = test;
          }
        }
        if (cur) lines.push(cur);
        lines.forEach((ln, li) => {
          ctx.fillText(ln, pX + 12, y + 18 + li * 14);
        });
      });
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 34, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        `Caso ${activeCase}) · Paso ${step}/4 · CIR ${activeCase === 'a' ? 'interior' : 'exterior'}`,
        w / 2,
        27
      );
      ctx.restore();
    }
  }, [isDark, resizeTick, activeCase, step, phase, isPlaying]);

  return (
    <div
      data-sim-container="true"
      className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3"
    >
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs"
      >
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Caso activo</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">Caso {activeCase})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Ubicación del EIR</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">
            {activeCase === 'a' ? 'Interior al sólido' : 'Exterior al sólido'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Sentido de ω</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">Saliente ⊙ (antihorario)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Construcción gráfica</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">Paso {step} de 4</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              setStep(4);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rotar en CIR'}
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setPhase(0);
                setActiveCase('a');
              }}
              className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                activeCase === 'a'
                  ? 'bg-sky-500 text-slate-950 border-sky-500 font-bold'
                  : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-slate-300 dark:border-neutral-700'
              }`}
            >
              Caso a)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setPhase(0);
                setActiveCase('b');
              }}
              className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                activeCase === 'b'
                  ? 'bg-sky-500 text-slate-950 border-sky-500 font-bold'
                  : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-slate-300 dark:border-neutral-700'
              }`}
            >
              Caso b)
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {[1, 2, 3, 4].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setPhase(0);
                setStep(s);
              }}
              className={`px-2 py-1 rounded text-xs font-mono font-semibold border transition-colors ${
                step === s
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/50'
                  : 'bg-slate-200/60 dark:bg-neutral-800 text-slate-600 dark:text-neutral-300 border-slate-300 dark:border-neutral-700'
              }`}
            >
              Paso {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
