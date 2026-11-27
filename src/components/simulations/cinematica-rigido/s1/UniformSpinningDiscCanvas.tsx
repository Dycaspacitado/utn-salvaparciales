import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { UniformSpinningDiscSimulationConfig } from '@/types/cinematica_rigido_s1_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: UniformSpinningDiscSimulationConfig;
}

export const UniformSpinningDiscCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultDiamCm = config?.diameterCm ?? 30;
  const defaultRpm = config?.rpm ?? 78;

  const [rpm, setRpm] = useState<number>(defaultRpm);
  const [radiusFrac, setRadiusFrac] = useState<number>(1.0);
  const [thetaRad, setThetaRad] = useState<number>(Math.PI / 6);
  const [elapsedS, setElapsedS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setRpm(defaultRpm);
    setRadiusFrac(1.0);
    setThetaRad(Math.PI / 6);
    setElapsedS(0);
    setIsPlaying(false);
  }, [defaultDiamCm, defaultRpm]);

  // Magnitudes físicas canónicas (R en cm y m)
  const radiusCm = (defaultDiamCm / 2) * radiusFrac;
  const radiusM = radiusCm / 100;
  const freqHz = rpm / 60;
  const omega = 2 * Math.PI * freqHz;
  const vTanCmS = omega * radiusCm;
  const vTanMS = vTanCmS / 100;
  const aNormalMS2 = omega * omega * radiusM;
  const aTanMS2 = 0;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setElapsedS((prev) => prev + dt);
      setThetaRad((prev) => (prev + omega * dt) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, omega]);

  const handleReset = () => {
    setIsPlaying(false);
    setRpm(defaultRpm);
    setRadiusFrac(1.0);
    setThetaRad(Math.PI / 6);
    setElapsedS(0);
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
    const sceneW = isCompact ? w : w * 0.62;
    const cx = sceneW * 0.5;
    const cy = isCompact ? h * 0.54 : h * 0.52;
    const maxR = isCompact ? Math.min(w * 0.25, h * 0.23) : Math.min(sceneW * 0.28, h * 0.30);

    // Disco rígido
    ctx.save();
    const grad = ctx.createRadialGradient(cx, cy, maxR * 0.08, cx, cy, maxR);
    if (isDark) {
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
    } else {
      grad.addColorStop(0, 'rgba(14, 165, 233, 0.16)');
      grad.addColorStop(1, 'rgba(224, 242, 254, 0.85)');
    }
    ctx.fillStyle = grad;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Radios / rayos del disco que rotan con thetaRad (antihorario en plano físico => ángulo canvas = -thetaRad)
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.38)' : 'rgba(100, 116, 139, 0.35)';
    ctx.lineWidth = 1.2;
    for (let k = 0; k < 6; k++) {
      const a = -thetaRad + (k * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + maxR * Math.cos(a), cy + maxR * Math.sin(a));
      ctx.stroke();
    }

    // Eje de rotación O en el centro
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Arco de giro antihorario y símbolo saliente (ω) fuera del disco
    const omegaArcR = maxR + 18;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, omegaArcR, -Math.PI * 0.82, -Math.PI * 0.56);
    ctx.stroke();
    const tipAng = -Math.PI * 0.82;
    const tipX = cx + omegaArcR * Math.cos(tipAng);
    const tipY = cy + omegaArcR * Math.sin(tipAng);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX + 8, tipY - 3);
    ctx.lineTo(tipX + 4, tipY + 6);
    ctx.closePath();
    ctx.fill();

    // Etiqueta ω arriba-izquierda fuera del disco
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`ω = ${omega.toFixed(2)} rad/s`, cx - maxR * 0.72, cy - maxR - 28);

    // Punto P seleccionado sobre el disco
    const pAngle = -thetaRad;
    const rPx = maxR * radiusFrac;
    const px = cx + rPx * Math.cos(pAngle);
    const py = cy + rPx * Math.sin(pAngle);

    // Radio r destacado hacia P
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.setLineDash([]);

    // Trayectoria circular de P si r < R
    if (radiusFrac < 0.99) {
      ctx.strokeStyle = isDark ? 'rgba(52, 211, 153, 0.35)' : 'rgba(16, 185, 129, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Punto P
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Etiqueta de diámetro abajo del disco
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`D = ${defaultDiamCm} cm  |  r = ${radiusCm.toFixed(1)} cm`, cx, cy + maxR + 30);
    ctx.restore();

    // Vector velocidad tangencial v (perpendicular al radio en sentido antihorario)
    // En canvas: radio es (cos(pAngle), sin(pAngle)), antihorario es (+sin(pAngle), -cos(pAngle))
    const vLen = Math.min(76, Math.max(30, (vTanMS / 2.2) * 58));
    const tx = Math.sin(pAngle);
    const ty = -Math.cos(pAngle);
    drawVectorArrow(ctx, px, py, px + tx * vLen, py + ty * vLen, '#10b981', `v = ${vTanCmS.toFixed(1)} cm/s`, {
      labelPosition: 'end',
      labelOffset: 12,
    });

    // Vector aceleración normal an (hacia el centro O)
    const anLen = Math.min(rPx - 10, Math.max(24, (aNormalMS2 / 25) * 48));
    if (anLen >= 16) {
      const nx = -Math.cos(pAngle);
      const ny = -Math.sin(pAngle);
      drawVectorArrow(ctx, px, py, px + nx * anLen, py + ny * anLen, '#f43f5e', `a_n = ${aNormalMS2.toFixed(2)} m/s²`, {
        labelPosition: 'end',
        labelOffset: 12,
      });
    }

    // Panel de telemetría interno
    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 20;
      const panelH = h - 40;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.84)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('MCU — Cinemática del Disco', panelX + 14, panelY + 26);

      const rows = [
        { title: 'Frecuencia (f)', val: `${rpm} rpm = ${freqHz.toFixed(2)} Hz`, color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'Velocidad angular (ω)', val: `${omega.toFixed(2)} rad/s`, color: '#f59e0b' },
        { title: 'Velocidad tangencial (v)', val: `${vTanCmS.toFixed(2)} cm/s`, color: '#10b981' },
        { title: 'Aceleración normal', val: `${aNormalMS2.toFixed(2)} m/s²`, color: '#f43f5e' },
        { title: 'Aceleración tangencial', val: `${aTanMS2} m/s² (ω = cte)`, color: '#38bdf8' },
        { title: 'Período (T = 1/f)', val: `${(1 / freqHz).toFixed(3)} s`, color: isDark ? '#94a3b8' : '#64748b' },
      ];

      rows.forEach((row, idx) => {
        const y = panelY + 64 + idx * 62;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.title, panelX + 14, y);
        ctx.fillStyle = row.color;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(row.val, panelX + 14, y + 20);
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
        `ω=${omega.toFixed(2)} s⁻¹ | v=${vTanCmS.toFixed(1)} cm/s | aₙ=${aNormalMS2.toFixed(1)} m/s²`,
        w / 2,
        27
      );
      ctx.restore();
    }
  }, [isDark, resizeTick, thetaRad, rpm, radiusFrac, defaultDiamCm, radiusCm, freqHz, omega, vTanCmS, aNormalMS2, aTanMS2]);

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
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad angular (ω)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(2)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad tangencial (v)</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{vTanCmS.toFixed(2)} cm/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración normal</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{aNormalMS2.toFixed(2)} m/s²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración tangencial</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">0 m/s² (t = {elapsedS.toFixed(1)} s)</span>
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
            {isPlaying ? 'Pausar' : 'Girar'}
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

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>f={rpm} rpm</span>
            <input
              type="range"
              min={30}
              max={150}
              step={6}
              value={rpm}
              onChange={(e) => setRpm(Number(e.target.value))}
              className="w-24 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>r={radiusCm.toFixed(1)} cm</span>
            <input
              type="range"
              min={0.3}
              max={1.0}
              step={0.1}
              value={radiusFrac}
              onChange={(e) => setRadiusFrac(Number(e.target.value))}
              className="w-24 accent-sky-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
