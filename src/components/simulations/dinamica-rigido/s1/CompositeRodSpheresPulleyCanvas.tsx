import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CompositeRodSpheresPulleySimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: CompositeRodSpheresPulleySimulationConfig;
}

export const CompositeRodSpheresPulleyCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const L = config?.rodLengthM ?? 1.0;
  const mv = config?.rodMassKg ?? 1.2;
  const rSphere = config?.sphereRadiusM ?? 0.2;
  const me = config?.sphereMassKg ?? 0.1;
  const rp = config?.pulleyRadiusM ?? 0.1;
  const mp = config?.pulleyMassKg ?? 0.5;
  const defaultF = config?.forceN ?? 20;

  const [forceN, setForceN] = useState<number>(defaultF);
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const dSphere = L / 2 + rSphere; // 0.7 m
  const iRod = (1 / 12) * mv * L * L; // 0.1 kg m²
  const iPulley = 0.5 * mp * rp * rp; // 0.0025 kg m²
  const iSpheres = 2 * ((2 / 5) * me * rSphere * rSphere + me * dSphere * dSphere); // 0.1012 kg m²
  const iTotal = iRod + iPulley + iSpheres; // 0.2037 kg m²
  const mTotal = mv + mp + 2 * me; // 1.9 kg
  const rg = Math.sqrt(iTotal / mTotal); // 0.3274 m
  const torque = forceN * rp;
  const gamma = torque / iTotal;

  useEffect(() => {
    setForceN(defaultF);
    setT(0);
    setIsPlaying(false);
  }, [defaultF]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - lastTs) / 1000);
      lastTs = now;
      setT((prev) => {
        const next = prev + dt;
        if (next >= 2.5) {
          setIsPlaying(false);
          return 2.5;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const omega = gamma * t;
  const theta = 0.5 * gamma * t * t;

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
    const sceneW = isCompact ? w : w * 0.62;
    const cx = sceneW * 0.5;
    const cy = isCompact ? h * 0.57 : h * 0.54;
    const scale = isCompact ? Math.min(w * 0.36, 155) : Math.min(sceneW * 0.38, 175); // px per meter

    const halfRodPx = (L / 2) * scale;
    const rSphPx = rSphere * scale;
    const dSphPx = dSphere * scale;
    const rPulPx = Math.max(14, rp * scale);

    ctx.save();
    // Eje central perpendicular
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.3)' : 'rgba(100, 116, 139, 0.3)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, dSphPx, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Conjunto rotante (varilla + esferas) con ángulo theta (antihorario -> -theta)
    const ang = -theta;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    // Varilla
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 8;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(cx - halfRodPx * cosA, cy - halfRodPx * sinA);
    ctx.lineTo(cx + halfRodPx * cosA, cy + halfRodPx * sinA);
    ctx.stroke();

    // Dos esferas unidas en los extremos de la varilla (centros a d = L/2 + r)
    [-1, 1].forEach((sgn) => {
      const sx = cx + sgn * dSphPx * cosA;
      const sy = cy + sgn * dSphPx * sinA;
      const sGrad = ctx.createRadialGradient(sx - rSphPx * 0.3, sy - rSphPx * 0.3, 3, sx, sy, rSphPx);
      sGrad.addColorStop(0, '#fde68a');
      sGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = sGrad;
      ctx.strokeStyle = isDark ? '#0f172a' : '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, rSphPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Centro de cada esfera
      ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Polea cilíndrica central de radio rp
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.32)' : 'rgba(14, 165, 233, 0.25)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, rPulPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cruz interna de la polea para ver el giro
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - rPulPx * cosA, cy - rPulPx * sinA);
    ctx.lineTo(cx + rPulPx * cosA, cy + rPulPx * sinA);
    ctx.stroke();

    // Centro / eje O
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    // Cuerda tangente en el borde superior o inferior (fuerza horizontal a la derecha en borde inferior -> giro antihorario)
    const ropeY = cy + rPulPx;
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, ropeY);
    ctx.lineTo(cx + 68, ropeY);
    ctx.stroke();

    // Rótulo cota d = 0,7 m abajo
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`d = L/2 + r = ${dSphere.toFixed(1)} m  |  M = ${mTotal.toFixed(1)} kg`, cx, cy + dSphPx + rSphPx + 22);
    ctx.restore();

    // Vector fuerza F = 20 N
    drawVectorArrow(ctx, cx + 68, ropeY, cx + 126, ropeY, '#f43f5e', `F = ${forceN.toFixed(0)} N`, {
      labelPosition: 'end',
      labelOffset: 12,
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
      ctx.fillText('Pieza Compuesta (P6)', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Varilla + Polea', val: `${iRod.toFixed(2)} + ${iPulley.toFixed(4)} kg·m²`, color: '#38bdf8' },
        { title: '2 Esferas (d = 0,7 m)', val: `${iSpheres.toFixed(4)} kg·m²`, color: '#f59e0b' },
        { title: 'Inercia total (I)', val: `${iTotal.toFixed(4)} kg·m²`, color: '#10b981' },
        { title: 'Radio de giro (RG)', val: `${rg.toFixed(3)} m`, color: '#a855f7' },
        { title: 'Momento M(O) = F·rp', val: `${torque.toFixed(2)} N·m`, color: '#f43f5e' },
        { title: 'Aceleración angular γ', val: `${gamma.toFixed(3)} s⁻²`, color: isDark ? '#e2e8f0' : '#0f172a' },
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
      ctx.roundRect(12, 10, w - 24, 34, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`I=${iTotal.toFixed(4)} | RG=${rg.toFixed(3)}m | γ=${gamma.toFixed(2)}s⁻²`, w / 2, 27);
      ctx.restore();
    }
  }, [isDark, resizeTick, theta, forceN, L, rSphere, rp, dSphere, mTotal, iRod, iPulley, iSpheres, iTotal, rg, torque, gamma]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I total</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{iTotal.toFixed(4)} kg·m²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Radio de giro RG</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{rg.toFixed(3)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración (γ)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{gamma.toFixed(3)} s⁻²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ω(t = {t.toFixed(2)}s)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(2)} s⁻¹</span>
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
            {isPlaying ? 'Pausar' : 'Acelerar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setForceN(defaultF);
              setT(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>F={forceN.toFixed(0)}N</span>
          <input
            type="range"
            min={5}
            max={40}
            step={1}
            value={forceN}
            onChange={(e) => setForceN(Number(e.target.value))}
            className="w-24 accent-rose-500"
          />
        </label>
      </div>
    </div>
  );
};
