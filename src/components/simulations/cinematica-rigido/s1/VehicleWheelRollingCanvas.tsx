import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { VehicleWheelRollingSimulationConfig } from '@/types/cinematica_rigido_s1_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';

interface Props {
  config?: VehicleWheelRollingSimulationConfig;
}

const PI_UTN = 3.14;

export const VehicleWheelRollingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const diameterM = config?.diameterM ?? 1;
  const cruiseSpeedMs = config?.cruiseSpeedMs ?? 5;
  const accelRevs = config?.accelRevolutions ?? 20;
  const accelTimeS = config?.accelTimeS ?? 10;
  const radiusM = diameterM / 2; // 0.5 m

  const [mode, setMode] = useState<'cruise' | 'accel'>('cruise');
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setMode('cruise');
    setTimeS(0);
    setIsPlaying(false);
  }, [diameterM, cruiseSpeedMs, accelRevs, accelTimeS]);

  const maxTimeS = mode === 'cruise' ? 5.0 : accelTimeS;

  // Cálculos físicos según régimen seleccionado
  const gammaAccel = (2 * (2 * PI_UTN * accelRevs)) / (accelTimeS * accelTimeS); // 2.512 s^-2
  const omega = mode === 'cruise' ? cruiseSpeedMs / radiusM : gammaAccel * timeS;
  const omegaDegS = (omega * 180) / PI_UTN;
  const vCmMs = omega * radiusM;
  const aTangMs2 = mode === 'cruise' ? 0 : gammaAccel * radiusM; // 1.256 m/s^2
  const thetaRad = mode === 'cruise' ? omega * timeS : 0.5 * gammaAccel * timeS * timeS;
  const distanceM = radiusM * thetaRad;
  const revs = thetaRad / (2 * PI_UTN);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt;
        if (next >= maxTimeS) {
          setIsPlaying(false);
          return maxTimeS;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, maxTimeS]);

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
    const roadY = isCompact ? h * 0.58 : h * 0.66;
    const sceneW = isCompact ? w : w * 0.64;

    // Carretera horizontal con rayado
    drawSurfaceWithHatching(
      ctx,
      16,
      roadY,
      sceneW - 16,
      isDark,
      isCompact ? 'Carretera (sin deslizamiento)' : 'Carretera horizontal (rodadura sin deslizamiento)'
    );

    // Rueda de diámetro D = 1 m
    const wheelR = isCompact ? Math.min(w * 0.16, h * 0.14) : Math.min(sceneW * 0.17, h * 0.21);
    const wheelCx = sceneW * 0.45;
    const wheelCy = roadY - wheelR;

    // Marcas móviles en la carretera (escala 1 m = 2*wheelR px) para visualizar el avance sin salir del lienzo
    const pxPerMeter = wheelR / radiusM;
    const scrollPx = (distanceM * pxPerMeter) % 80;
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    for (let x = 24 + (80 - scrollPx); x < sceneW - 24; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, roadY - 4);
      ctx.lineTo(x, roadY + 6);
      ctx.stroke();
    }

    // Neumático exterior y llanta interior
    ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.72)' : 'rgba(203, 213, 225, 0.55)';
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.lineWidth = Math.max(8, wheelR * 0.14);
    ctx.beginPath();
    ctx.arc(wheelCx, wheelCy, wheelR - 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(wheelCx, wheelCy, wheelR * 0.68, 0, Math.PI * 2);
    ctx.stroke();

    // Rayos girando en sentido horario (avanza hacia la derecha => ángulo canvas = +thetaRad)
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2.2;
    for (let k = 0; k < 5; k++) {
      const a = thetaRad + (k * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.moveTo(wheelCx, wheelCy);
      ctx.lineTo(wheelCx + wheelR * 0.66 * Math.cos(a), wheelCy + wheelR * 0.66 * Math.sin(a));
      ctx.stroke();
    }

    // Marca de referencia en banda de rodadura
    const refA = thetaRad - Math.PI / 2;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(wheelCx + (wheelR - 3) * Math.cos(refA), wheelCy + (wheelR - 3) * Math.sin(refA), 5, 0, Math.PI * 2);
    ctx.fill();

    // Punto de contacto CIR (I) con vI = 0
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(wheelCx, roadY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Centro CM
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(wheelCx, wheelCy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Arco de rotación horario (ω) arriba de la rueda
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(wheelCx, wheelCy, wheelR + 14, -Math.PI * 0.72, -Math.PI * 0.28);
    ctx.stroke();
    const tipX = wheelCx + (wheelR + 14) * Math.cos(-Math.PI * 0.28);
    const tipY = wheelCy + (wheelR + 14) * Math.sin(-Math.PI * 0.28);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX - 8, tipY - 2);
    ctx.lineTo(tipX - 3, tipY - 7);
    ctx.closePath();
    ctx.fill();

    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`ω = ${omega.toFixed(2)} rad/s (${omegaDegS.toFixed(1)} °/s)`, wheelCx, wheelCy - wheelR - 26);

    // Rótulo CIR debajo del punto de contacto para no tocar la llanta
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('CIR (v = 0)', wheelCx, roadY + 21);
    ctx.restore();

    // Vectores de velocidad y aceleración en el eje CM y tope superior
    if (vCmMs > 0.05) {
      const vLen = Math.min(82, Math.max(24, (vCmMs / 13) * 76));
      drawVectorArrow(ctx, wheelCx, wheelCy, wheelCx + vLen, wheelCy, '#10b981', `v = ${vCmMs.toFixed(2)} m/s`, {
        labelPosition: 'below',
        labelOffset: 10,
      });

      drawVectorArrow(
        ctx,
        wheelCx,
        wheelCy - wheelR,
        wheelCx + Math.min(100, vLen * 1.4),
        wheelCy - wheelR,
        '#a855f7',
        `2v = ${(2 * vCmMs).toFixed(2)} m/s`,
        {
          labelPosition: 'above',
          labelOffset: 10,
        }
      );
    }

    if (mode === 'accel') {
      drawVectorArrow(
        ctx,
        wheelCx,
        wheelCy - 18,
        wheelCx + 48,
        wheelCy - 18,
        '#38bdf8',
        `a_t = ${aTangMs2.toFixed(3)} m/s²`,
        {
          labelPosition: 'above',
          labelOffset: 8,
        }
      );
    }

    // Panel lateral (desktop) o barra superior (móvil)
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
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(mode === 'cruise' ? 'Parte (a): Crucero MCU' : 'Partes (b)-(c): Arranque MCUV', pX + 12, pY + 26);

      const items = [
        { k: 'Diámetro / Radio', v: `D = ${diameterM} m (R = ${radiusM} m)`, c: isDark ? '#cbd5e1' : '#334155' },
        { k: 'Velocidad centro (v)', v: `${vCmMs.toFixed(2)} m/s`, c: '#10b981' },
        { k: 'Velocidad angular (ω)', v: `${omega.toFixed(2)} rad/s`, c: '#f59e0b' },
        { k: 'En grados/seg', v: `${omegaDegS.toFixed(2)} °/s`, c: '#fbbf24' },
        { k: 'Aceleración angular (γ)', v: mode === 'cruise' ? '0 s⁻²' : `${gammaAccel.toFixed(3)} s⁻²`, c: '#f43f5e' },
        { k: 'Aceleración tangencial', v: `${aTangMs2.toFixed(3)} m/s²`, c: '#38bdf8' },
        { k: 'Avance (x / vueltas)', v: `${distanceM.toFixed(1)} m (${revs.toFixed(1)} rev)`, c: isDark ? '#94a3b8' : '#64748b' },
      ];
      items.forEach((it, idx) => {
        const y = pY + 56 + idx * 54;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillText(it.k, pX + 12, y);
        ctx.fillStyle = it.c;
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.fillText(it.v, pX + 12, y + 18);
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
        `ω=${omega.toFixed(2)} rad/s | v=${vCmMs.toFixed(2)} m/s | ${revs.toFixed(1)} rev`,
        w / 2,
        27
      );
      ctx.restore();
    }
  }, [isDark, resizeTick, mode, timeS, thetaRad, omega, omegaDegS, vCmMs, aTangMs2, gammaAccel, distanceM, revs, diameterM, radiusM]);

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
          <span className="font-bold text-amber-600 dark:text-amber-400">{omega.toFixed(2)} rad/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">En grados por seg</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{omegaDegS.toFixed(2)} °/s</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración angular (γ)</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{mode === 'cruise' ? '0 s⁻²' : `${gammaAccel.toFixed(3)} s⁻²`}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Acel. tangencial / Vueltas</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{aTangMs2.toFixed(3)} m/s² ({revs.toFixed(1)} rev)</span>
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
              if (timeS >= maxTimeS) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rodar'}
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setMode('cruise');
                setTimeS(0);
              }}
              className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                mode === 'cruise'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-bold'
                  : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-slate-300 dark:border-neutral-700'
              }`}
            >
              a) Crucero 5 m/s
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setMode('accel');
                setTimeS(accelTimeS);
              }}
              className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                mode === 'accel'
                  ? 'bg-sky-500 text-slate-950 border-sky-500 font-bold'
                  : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-slate-300 dark:border-neutral-700'
              }`}
            >
              b-c) Arranque 20 rev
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

        <label className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>t={timeS.toFixed(1)} s</span>
          <input
            type="range"
            min={0}
            max={maxTimeS}
            step={0.1}
            value={timeS}
            onChange={(e) => {
              setIsPlaying(false);
              setTimeS(Number(e.target.value));
            }}
            className="w-32 sm:w-40 accent-amber-500"
          />
        </label>
      </div>
    </div>
  );
};
