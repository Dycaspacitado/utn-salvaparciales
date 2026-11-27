import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PulleyForceVsHangingMassSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: PulleyForceVsHangingMassSimulationConfig;
}

export const PulleyForceVsHangingMassCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultM = config?.hangingMassKg ?? 2.0;
  const defaultR = config?.radiusM ?? 0.2;
  const defaultMp = config?.pulleyMassKg ?? 4.0;

  const [mKg, setMKg] = useState<number>(defaultM);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const g = 10;
  const Q = mKg * g;
  const I = 0.5 * defaultMp * defaultR * defaultR; // I = 0.5 * 4 * 0.04 = 0.08 kg m²
  const iOverR2 = I / (defaultR * defaultR); // = 2 kg
  const aCaseA = (Q * defaultR * defaultR) / I; // Q / (I/r²)
  const aCaseB = Q / (mKg + iOverR2);
  const tensionB = (iOverR2 * Q) / (mKg + iOverR2);
  const tMax = Math.min(1.5, Math.sqrt((2 * 1.4) / Math.max(1, aCaseA)));

  useEffect(() => {
    setMKg(defaultM);
    setT(0);
    setIsPlaying(false);
  }, [defaultM, defaultR, defaultMp]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, tMax]);

  const yA = 0.5 * aCaseA * t * t;
  const yB = 0.5 * aCaseB * t * t;
  const thetaA = yA / defaultR;
  const thetaB = yB / defaultR;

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
    const sceneW = isCompact ? w : w * 0.64;
    const cy = isCompact ? h * 0.31 : h * 0.29;
    const pR = isCompact ? 34 : 42;
    const leftCx = sceneW * 0.27;
    const rightCx = sceneW * 0.73;

    const drawPulleySetup = (cx: number, theta: number, title: string, accent: string) => {
      ctx.save();
      // Soporte superior
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - pR - 26);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
      ctx.fillRect(cx - 22, cy - pR - 32, 44, 7);

      // Disco de polea
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, pR);
      grad.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(224, 242, 254, 0.95)');
      grad.addColorStop(1, isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(186, 230, 253, 0.85)');
      ctx.fillStyle = grad;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, pR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Radios rotantes (giro horario por cuerda a la derecha -> +theta)
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.45)';
      ctx.lineWidth = 1.4;
      for (let k = 0; k < 4; k++) {
        const a = theta + (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + pR * Math.cos(a), cy + pR * Math.sin(a));
        ctx.stroke();
      }

      // Eje
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      // Título superior
      ctx.fillStyle = accent;
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(title, cx, cy - pR - 44);
      ctx.restore();
    };

    drawPulleySetup(leftCx, thetaA, 'Caso a) Fuerza Q', '#f59e0b');
    drawPulleySetup(rightCx, thetaB, 'Caso b) Masa colgante', '#38bdf8');

    // Escala visual de descenso
    const pxPerM = isCompact ? 76 : 92;
    const ropeStartY = cy;
    const ropeBaseLen = 78;

    // Caso A: cuerda tirada por fuerza directa Q
    const ropeEndYA = ropeStartY + ropeBaseLen + Math.min(105, yA * pxPerM);
    const ropeXA = leftCx + pR;
    ctx.save();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ropeXA, ropeStartY);
    ctx.lineTo(ropeXA, ropeEndYA);
    ctx.stroke();
    ctx.restore();

    drawVectorArrow(ctx, ropeXA, ropeEndYA, ropeXA, ropeEndYA + 56, '#f43f5e', `Q=${Q.toFixed(0)} N`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, ropeXA - pR * 2 - 22, cy + 20, ropeXA - pR * 2 - 22, cy + 78, '#f59e0b', `a=${aCaseA.toFixed(1)} m/s²`, {
      labelPosition: 'end',
      labelOffset: 10,
      dashed: true,
    });

    // Caso B: cuerda con bloque de masa m (peso Q = mg, tensión T)
    const blockY = ropeStartY + ropeBaseLen + Math.min(105, yB * pxPerM);
    const ropeXB = rightCx + pR;
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ropeXB, ropeStartY);
    ctx.lineTo(ropeXB, blockY);
    ctx.stroke();

    // Bloque m
    const bw = 34;
    const bh = 28;
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(186, 230, 253, 0.9)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(ropeXB - bw / 2, blockY, bw, bh, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('m', ropeXB, blockY + 17);
    ctx.restore();

    // Fuerzas sobre el bloque B (T arriba al costado, Q abajo)
    drawVectorArrow(ctx, ropeXB, blockY, ropeXB, blockY - 38, '#10b981', `T=${tensionB.toFixed(1)} N`, {
      labelPosition: 'left',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, ropeXB, blockY + bh, ropeXB, blockY + bh + 52, '#f43f5e', `Q=${Q.toFixed(0)} N`, {
      labelPosition: 'end',
      labelOffset: 10,
    });
    drawVectorArrow(ctx, ropeXB - pR * 2 - 22, cy + 20, ropeXB - pR * 2 - 22, cy + 62, '#38bdf8', `a=${aCaseB.toFixed(1)} m/s²`, {
      labelPosition: 'end',
      labelOffset: 10,
      dashed: true,
    });

    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 18;
      const panelH = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.93)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Fuerza Q vs Masa (P9)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Peso / Fuerza Q = m·g', val: `${Q.toFixed(1)} N`, color: '#f43f5e' },
        { title: 'Masa equivalente I/r²', val: `${iOverR2.toFixed(1)} kg`, color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'a) Aceleración (Q·r²/I)', val: `${aCaseA.toFixed(2)} m/s²`, color: '#f59e0b' },
        { title: 'b) Aceleración Q/(m+I/r²)', val: `${aCaseB.toFixed(2)} m/s²`, color: '#38bdf8' },
        { title: 'b) Tensión cuerda (T < Q)', val: `${tensionB.toFixed(2)} N`, color: '#10b981' },
        { title: 'Desplazamiento Δy(a / b)', val: `${yA.toFixed(2)}m / ${yB.toFixed(2)}m`, color: '#a855f7' },
      ];
      rows.forEach((row, idx) => {
        const y = panelY + 62 + idx * 60;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.title, panelX + 14, y);
        ctx.fillStyle = row.color;
        ctx.font = 'bold 12.5px "JetBrains Mono", monospace';
        ctx.fillText(row.val, panelX + 14, y + 20);
      });
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, h - 42, w - 24, 32, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`aₐ=${aCaseA.toFixed(1)} m/s² | aᵦ=${aCaseB.toFixed(1)} m/s² | T=${tensionB.toFixed(1)} N`, w / 2, h - 26);
      ctx.restore();
    }
  }, [isDark, resizeTick, mKg, t, yA, yB, thetaA, thetaB, Q, iOverR2, aCaseA, aCaseB, tensionB]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Caso a) a = Qr²/I</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{aCaseA.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Caso b) a = Q/(m+I/r²)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{aCaseB.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tensión T (caso b)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{tensionB.toFixed(2)} N</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo (t)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{t.toFixed(2)} s</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Comparar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMKg(defaultM);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>m={mKg.toFixed(1)}kg (Q={Q.toFixed(0)}N)</span>
          <input
            type="range"
            min={1}
            max={5}
            step={0.5}
            value={mKg}
            onChange={(e) => {
              setIsPlaying(false);
              setT(0);
              setMKg(Number(e.target.value));
            }}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
};
