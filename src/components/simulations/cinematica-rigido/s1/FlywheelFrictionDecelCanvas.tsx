import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { FlywheelFrictionDecelSimulationConfig } from '@/types/cinematica_rigido_s1_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';

interface Props {
  config?: FlywheelFrictionDecelSimulationConfig;
}

export const FlywheelFrictionDecelCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const initialRpm = config?.initialRpm ?? 120;
  const retention = config?.retentionAt60s ?? 0.8;
  const targetTimeS = config?.targetTimeS ?? 210;

  // Desaceleración constante: en t = 60 s, ω = retention * ω0 => γ = -(1 - retention) * ω0 / 60
  const gammaRpmPerS = -((1 - retention) * initialRpm) / 60; // -0.4 rpm/s = -24 min^-2
  const stopTimeS = Math.abs(gammaRpmPerS) > 1e-6 ? initialRpm / Math.abs(gammaRpmPerS) : 300; // 300 s

  const [timeS, setTimeS] = useState<number>(targetTimeS);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setTimeS(targetTimeS);
    setIsPlaying(false);
  }, [initialRpm, retention, targetTimeS]);

  const currentRpm = Math.max(0, initialRpm + gammaRpmPerS * timeS);
  const currentOmegaRadS = (currentRpm * 2 * Math.PI) / 60;
  // n(t) = (ω0_rps * t) + 0.5 * (γ_rps2) * t^2
  const omega0Rps = initialRpm / 60;
  const gammaRps2 = gammaRpmPerS / 60;
  const revolutions = omega0Rps * timeS + 0.5 * gammaRps2 * timeS * timeS;
  const thetaRad = revolutions * 2 * Math.PI;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const simSpeed = 24; // 24 s físicos por segundo real (~12.5 s para recorrer 300 s)

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * simSpeed;
        if (next >= stopTimeS) {
          setIsPlaying(false);
          return stopTimeS;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, stopTimeS]);

  const handleReset = () => {
    setIsPlaying(false);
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
    const wheelCenterX = isCompact ? w * 0.5 : w * 0.25;
    const wheelCenterY = isCompact ? h * 0.30 : h * 0.50;
    const wheelR = isCompact ? Math.min(w * 0.19, h * 0.15) : Math.min(w * 0.16, h * 0.26);

    // Dibujo del volante de inercia y sus apoyos con rozamiento
    ctx.save();
    // Base y soportes de apoyo
    const baseY = wheelCenterY + wheelR + 24;
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(wheelCenterX - wheelR * 0.85, baseY, wheelR * 1.7, 12, 4);
    ctx.fill();
    ctx.stroke();

    // Soportes laterales del eje
    ctx.fillStyle = isDark ? '#475569' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(wheelCenterX - 18, baseY);
    ctx.lineTo(wheelCenterX - 7, wheelCenterY + 6);
    ctx.lineTo(wheelCenterX + 7, wheelCenterY + 6);
    ctx.lineTo(wheelCenterX + 18, baseY);
    ctx.closePath();
    ctx.fill();

    // Llanta pesada del volante
    ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
    ctx.lineWidth = Math.max(7, wheelR * 0.16);
    ctx.beginPath();
    ctx.arc(wheelCenterX, wheelCenterY, wheelR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.08)' : 'rgba(245, 158, 11, 0.10)';
    ctx.beginPath();
    ctx.arc(wheelCenterX, wheelCenterY, wheelR - 4, 0, Math.PI * 2);
    ctx.fill();

    // Rayos girando según thetaRad
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    for (let k = 0; k < 4; k++) {
      const ang = -thetaRad + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(wheelCenterX, wheelCenterY);
      ctx.lineTo(wheelCenterX + (wheelR - 6) * Math.cos(ang), wheelCenterY + (wheelR - 6) * Math.sin(ang));
      ctx.stroke();
    }

    // Marca de color en la llanta para seguir el giro
    const markX = wheelCenterX + wheelR * Math.cos(-thetaRad);
    const markY = wheelCenterY + wheelR * Math.sin(-thetaRad);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(markX, markY, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Cojinete / apoyo central con indicador de rozamiento
    ctx.fillStyle = currentRpm > 0 ? '#f43f5e' : '#64748b';
    ctx.beginPath();
    ctx.arc(wheelCenterX, wheelCenterY, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Rótulos claros fuera del volante
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`ω(t) = ${currentRpm.toFixed(1)} min⁻¹`, wheelCenterX, wheelCenterY - wheelR - 18);

    ctx.fillStyle = isDark ? '#fda4af' : '#be123c';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillText(
      currentRpm > 0 ? 'Roce en apoyos: γ = -24 min⁻²' : 'Volante detenido (ω = 0)',
      wheelCenterX,
      baseY + 28
    );
    ctx.restore();

    // Gráfico ω(t) vs t
    const gX = isCompact ? 46 : w * 0.50;
    const gY = isCompact ? h * 0.58 : 42;
    const gW = isCompact ? w - 64 : w * 0.45;
    const gH = isCompact ? h * 0.31 : h - 98;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.84)' : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (isCompact) {
      ctx.roundRect(10, gY - 26, w - 20, gH + 58, 10);
    } else {
      ctx.roundRect(gX - 42, gY - 26, gW + 58, gH + 62, 10);
    }
    ctx.fill();
    ctx.stroke();

    // Título del gráfico
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = isCompact ? 'bold 10px "JetBrains Mono", monospace' : 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(isCompact ? 'ω(t) — Área = vueltas' : 'Velocidad angular ω(t) — Área = n vueltas', isCompact ? 22 : gX, gY - 8);

    const toPxX = (t: number) => gX + (t / stopTimeS) * gW;
    const toPxY = (rpmVal: number) => gY + gH - (rpmVal / initialRpm) * gH;

    // Área sombreada hasta t actual (representa las vueltas dadas)
    if (timeS > 0.5) {
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.18)';
      ctx.beginPath();
      ctx.moveTo(toPxX(0), toPxY(0));
      ctx.lineTo(toPxX(0), toPxY(initialRpm));
      ctx.lineTo(toPxX(timeS), toPxY(currentRpm));
      ctx.lineTo(toPxX(timeS), toPxY(0));
      ctx.closePath();
      ctx.fill();
    }

    // Ejes
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gX, gY);
    ctx.lineTo(gX, gY + gH);
    ctx.lineTo(gX + gW, gY + gH);
    ctx.stroke();

    // Recta teórica completa
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(toPxX(0), toPxY(initialRpm));
    ctx.lineTo(toPxX(stopTimeS), toPxY(0));
    ctx.stroke();

    // Puntos de referencia: 60 s (80%) y 210 s (consulta)
    const milestones = [
      { t: 60, rpm: initialRpm * retention, label: '60s', color: '#a855f7' },
      { t: targetTimeS, rpm: Math.max(0, initialRpm + gammaRpmPerS * targetTimeS), label: `${targetTimeS}s`, color: '#10b981' },
    ];
    milestones.forEach((m) => {
      const mx = toPxX(m.t);
      const my = toPxY(m.rpm);
      ctx.strokeStyle = m.color;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(mx, gY + gH);
      ctx.lineTo(mx, my);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(mx, my, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cursor temporal actual
    const cxPt = toPxX(timeS);
    const cyPt = toPxY(currentRpm);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cxPt, cyPt, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Etiquetas de ejes
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${initialRpm}`, gX - 6, toPxY(initialRpm) + 4);
    ctx.fillText('0', gX - 6, gY + gH + 3);
    ctx.textAlign = 'center';
    ctx.fillText('0s', gX, gY + gH + 15);
    ctx.fillText('60s', toPxX(60), gY + gH + 15);
    ctx.fillText(`${targetTimeS}s`, toPxX(targetTimeS), gY + gH + 15);
    ctx.fillText(`${stopTimeS.toFixed(0)}s`, toPxX(stopTimeS), gY + gH + 15);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`n = ${revolutions.toFixed(1)} vueltas`, gX + gW, gY + 14);
    ctx.restore();
  }, [isDark, resizeTick, thetaRad, currentRpm, timeS, initialRpm, retention, targetTimeS, stopTimeS, gammaRpmPerS, revolutions]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo (t)</span>
          <span className="font-bold text-slate-800 dark:text-slate-100">{timeS.toFixed(1)} s ({(timeS / 60).toFixed(2)} min)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad angular (ω)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{currentRpm.toFixed(1)} min⁻¹ ({currentOmegaRadS.toFixed(2)} s⁻¹)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración angular (γ)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">-24 min⁻² (-0,042 s⁻²)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Vueltas reales (n)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{revolutions.toFixed(1)} vueltas</span>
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
              if (timeS >= stopTimeS) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTimeS(60);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30 hover:bg-purple-500/25 transition-colors"
          >
            t = 60 s (80%)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setTimeS(targetTimeS);
            }}
            className="px-2 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
          >
            t = {targetTimeS} s
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>t={timeS.toFixed(0)} s</span>
          <input
            type="range"
            min={0}
            max={stopTimeS}
            step={1}
            value={timeS}
            onChange={(e) => {
              setIsPlaying(false);
              setTimeS(Number(e.target.value));
            }}
            className="w-32 sm:w-44 accent-amber-500"
          />
        </label>
      </div>
    </div>
  );
};
