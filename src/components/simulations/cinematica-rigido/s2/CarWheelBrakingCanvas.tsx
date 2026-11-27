import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Eye } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CarWheelBrakingSimulationConfig } from '@/types/cinematica_rigido_s2_sims';
import { drawSurfaceWithHatching, drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS2Helpers';

interface Props {
  config?: CarWheelBrakingSimulationConfig;
}

export const CarWheelBrakingCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultSpeedKmh = config?.speedKmh ?? 72;
  const diameterM = config?.diameterM ?? 0.8;
  const defaultRevs = config?.revolutionsToStop ?? 40;

  const [speedKmh, setSpeedKmh] = useState<number>(defaultSpeedKmh);
  const [revs, setRevs] = useState<number>(defaultRevs);
  const [timeS, setTimeS] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'road' | 'wheel'>('road');

  const R = diameterM / 2; // 0.4 m
  const v0 = speedKmh / 3.6; // 20 m/s
  const omega0 = v0 / R; // 50 s^-1
  const deltaTheta = 2 * Math.PI * revs; // 80*pi rad
  const gammaMag = (omega0 * omega0) / (2 * deltaTheta); // ~4.9736 s^-2
  const stopDist = R * deltaTheta; // ~100.53 m
  const stopTime = omega0 / gammaMag; // ~10.053 s

  const tClamped = Math.min(stopTime, Math.max(0, timeS));
  const omegaNow = Math.max(0, omega0 - gammaMag * tClamped);
  const vNow = omegaNow * R;
  const thetaNow = omega0 * tClamped - 0.5 * gammaMag * tClamped * tClamped;
  const distNow = R * thetaNow;
  const revsNow = thetaNow / (2 * Math.PI);

  useEffect(() => {
    setTimeS(0);
    setIsPlaying(false);
  }, [speedKmh, revs]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    // Escala temporal visual (~2.5 s reales de animación para todo el frenado)
    const timeScale = stopTime / 3.2;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setTimeS((prev) => {
        const next = prev + dt * timeScale;
        if (next >= stopTime) {
          setIsPlaying(false);
          return stopTime;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, stopTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSpeedKmh(defaultSpeedKmh);
    setRevs(defaultRevs);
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

    if (viewMode === 'road') {
      const sceneW = isCompact ? w : w * 0.64;
      const groundY = isCompact ? h * 0.60 : h * 0.66;
      const padX = isCompact ? 34 : 52;
      const trackPx = Math.max(130, sceneW - padX * 2 - 40);

      drawSurfaceWithHatching(ctx, 14, groundY, sceneW - 14, isDark, 'Calzada horizontal (rodadura sin resbalar)');

      // Regla de distancia recorrida
      const startX = padX + 24;
      const endX = startX + trackPx;
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(startX, groundY + 14);
      ctx.lineTo(endX, groundY + 14);
      ctx.moveTo(startX, groundY + 9);
      ctx.lineTo(startX, groundY + 19);
      ctx.moveTo(endX, groundY + 9);
      ctx.lineTo(endX, groundY + 19);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`x = ${distNow.toFixed(1)} / ${stopDist.toFixed(1)} m`, (startX + endX) / 2, groundY + 26);
      ctx.restore();

      // Posición del automóvil (sin usar fillRect para la carrocería: trazado poligonal)
      const frac = stopDist > 0 ? distNow / stopDist : 0;
      const carLen = isCompact ? 86 : 112;
      const carLeft = startX - carLen * 0.25 + frac * (trackPx - carLen * 0.5);
      const wheelR = isCompact ? 15 : 19;
      const rearX = carLeft + carLen * 0.23;
      const frontX = carLeft + carLen * 0.77;
      const axleY = groundY - wheelR;

      // Estela de frenado
      if (frac > 0.01) {
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(248, 113, 113, 0.45)' : 'rgba(220, 38, 38, 0.35)';
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(startX, groundY - 1);
        ctx.lineTo(frontX, groundY - 1);
        ctx.stroke();
        ctx.restore();
      }

      // Silueta del automóvil
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(14, 165, 233, 0.16)';
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(carLeft, axleY - 4);
      ctx.lineTo(carLeft + 4, axleY - 22);
      ctx.lineTo(carLeft + carLen * 0.26, axleY - 24);
      ctx.lineTo(carLeft + carLen * 0.40, axleY - 42);
      ctx.lineTo(carLeft + carLen * 0.72, axleY - 42);
      ctx.lineTo(carLeft + carLen * 0.86, axleY - 22);
      ctx.lineTo(carLeft + carLen, axleY - 16);
      ctx.lineTo(carLeft + carLen, axleY - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Ruedas con radios giratorios
      for (const wx of [rearX, frontX]) {
        ctx.save();
        ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
        ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(wx, axleY, wheelR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.lineWidth = 1.4;
        for (let k = 0; k < 4; k++) {
          const ang = thetaNow + (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(wx, axleY);
          ctx.lineTo(wx + (wheelR - 3) * Math.cos(ang), axleY + (wheelR - 3) * Math.sin(ang));
          ctx.stroke();
        }
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(wx, axleY, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Flechas de vCM y desaceleración aCM arriba de la silueta
      if (vNow > 0.2) {
        const vPx = Math.max(26, (vNow / Math.max(1, v0)) * (isCompact ? 54 : 74));
        drawVectorArrow(ctx, frontX, axleY - 56, frontX + vPx, axleY - 56, '#10b981', `v = ${vNow.toFixed(1)} m/s`, {
          labelPosition: 'above',
          labelOffset: 10,
        });
      }
      if (tClamped < stopTime - 0.02) {
        drawVectorArrow(ctx, rearX + 12, axleY - 56, rearX - (isCompact ? 26 : 38), axleY - 56, '#f43f5e', 'γ (frena)', {
          labelPosition: 'above',
          labelOffset: 10,
        });
      }

      // Título de escena superior izquierdo
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact
          ? `R=${R.toFixed(1)}m | Vueltas: ${revsNow.toFixed(1)}/${revs}`
          : `D = ${diameterM.toFixed(1)} m (R = ${R.toFixed(1)} m)  |  Vueltas: ${revsNow.toFixed(1)} / ${revs}`,
        14,
        24
      );
      ctx.restore();

      // Gráfico ω(t) en el panel derecho en escritorio (sin rectángulo envolvente para evitar cortes)
      if (!isCompact) {
        const gx0 = sceneW + 38;
        const gw = w - gx0 - 24;
        const gyTop = 58;
        const gyBot = groundY;
        const gh = gyBot - gyTop;

        ctx.save();
        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
        ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Velocidad angular ω(t)', gx0, 28);

        // Ejes
        ctx.strokeStyle = isDark ? '#64748b' : '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gyTop);
        ctx.lineTo(gx0, gyBot);
        ctx.lineTo(gx0 + gw, gyBot);
        ctx.stroke();

        // Curva lineal ω(t) = ω0 - |γ|t
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(gx0, gyTop + 16);
        ctx.lineTo(gx0 + gw - 12, gyBot);
        ctx.stroke();

        // Relleno sutil bajo recta (área = Δθ = 2π·n)
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(14, 165, 233, 0.12)';
        ctx.beginPath();
        ctx.moveTo(gx0, gyBot);
        ctx.lineTo(gx0, gyTop + 16);
        ctx.lineTo(gx0 + gw - 12, gyBot);
        ctx.closePath();
        ctx.fill();

        // Punto actual en la gráfica
        const px = gx0 + (stopTime > 0 ? (tClamped / stopTime) * (gw - 12) : 0);
        const py = gyBot - (omega0 > 0 ? (omegaNow / omega0) * (gh - 16) : 0);
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`ω₀=${omega0.toFixed(0)}`, gx0 - 10, gyTop + 16);
        drawTextWithSub(ctx, 't', 'f', ` = ${stopTime.toFixed(2)} s`, gx0 + gw - 24, gyBot + 16, isDark ? '#94a3b8' : '#475569', 10, 'center');
        ctx.textAlign = 'center';
        ctx.fillStyle = '#38bdf8';
        ctx.font = '9.5px "JetBrains Mono", monospace';
        ctx.fillText(`Área = ${(2 * revs).toFixed(0)}π rad`, gx0 + gw * 0.34, gyBot - gh * 0.18);
        ctx.restore();
      }
    } else {
      // VISTA ZOOM: Rueda individual + CIR + velocidades
      const cx = w * 0.48;
      const groundY = isCompact ? h * 0.74 : h * 0.78;
      const wheelR = isCompact ? 78 : 108;
      const cy = groundY - wheelR;

      drawSurfaceWithHatching(ctx, 20, groundY, w - 20, isDark, 'Punto de contacto = CIR (v = 0)');

      // Rueda ampliada
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(14, 165, 233, 0.07)';
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Radios giratorios
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      for (let k = 0; k < 6; k++) {
        const ang = thetaNow + (k * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + wheelR * Math.cos(ang), cy + wheelR * Math.sin(ang));
        ctx.stroke();
      }

      // Radio vertical R
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, groundY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`R = ${R.toFixed(1)} m`, cx - 8, cy + wheelR * 0.5);
      ctx.restore();

      // Arco de rotación ω horario y γ antihorario
      if (omegaNow > 0.1) {
        drawRotationArc(ctx, cx, cy, wheelR * 0.62, true, -Math.PI * 0.75, Math.PI * 0.5, '#f59e0b');
        ctx.save();
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`ω = ${omegaNow.toFixed(1)} s⁻¹`, cx + wheelR * 0.35, cy - wheelR * 0.42);
        ctx.restore();
      }
      drawRotationArc(ctx, cx, cy, wheelR * 0.42, false, Math.PI * 0.75, Math.PI * 0.45, '#f43f5e');
      ctx.save();
      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`|γ| = ${gammaMag.toFixed(2)} s⁻²`, cx - wheelR * 0.32, cy + wheelR * 0.25);
      ctx.restore();

      drawPointDot(ctx, cx, cy, '#38bdf8', 'CM', -14, -12, isDark, 'right');
      drawCirMarker(ctx, cx, groundY, 'CIR (v = 0)', 14, -12, isDark);

      const scaleV = isCompact ? 55 : 90;
      const vLen = Math.max(16, (vNow / Math.max(1, v0)) * scaleV);
      if (vNow > 0.2) {
        drawVectorArrow(ctx, cx, cy, cx + vLen, cy, '#38bdf8', `v_CM = ${vNow.toFixed(1)} m/s`, {
          labelPosition: 'right',
          labelOffset: 10,
        });
        drawVectorArrow(ctx, cx, cy - wheelR, cx + vLen * 1.45, cy - wheelR, '#10b981', `v_sup = ${(2 * vNow).toFixed(1)} m/s`, {
          labelPosition: 'above',
          labelOffset: 10,
        });
      }

      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = `bold ${isCompact ? 11 : 12.5}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'left';
      drawTextWithSub(ctx, 'v', 'CM', ` = ω·R  |  ω = ${omegaNow.toFixed(1)} s⁻¹`, 16, 24, isDark ? '#e2e8f0' : '#0f172a', isCompact ? 10.5 : 12, 'left');
      ctx.restore();
    }
  }, [isDark, resizeTick, viewMode, distNow, stopDist, tClamped, stopTime, thetaNow, omegaNow, omega0, vNow, v0, R, diameterM, revs, revsNow, gammaMag]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Angular |ω|</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{omegaNow.toFixed(2)} / {omega0.toFixed(1)} s⁻¹</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Aceleración Angular |γ|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">{gammaMag.toFixed(2)} s⁻² (≈ {Math.round(gammaMag)})</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Distancia Frenado |x|</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">{distNow.toFixed(2)} / {stopDist.toFixed(2)} m</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Tiempo t / tf</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{tClamped.toFixed(2)} / {stopTime.toFixed(2)} s</span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => {
              if (tClamped >= stopTime - 0.01) setTimeS(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Frenar'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTimeS(stopTime);
            }}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors"
          >
            Detención (40 vueltas)
          </button>
          <button
            onClick={() => setViewMode((v) => (v === 'road' ? 'wheel' : 'road'))}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {viewMode === 'road' ? 'Zoom Rueda y CIR' : 'Vista Auto en Ruta'}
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
            <span>t={tClamped.toFixed(1)}s</span>
            <input
              type="range"
              min={0}
              max={Number(stopTime.toFixed(2))}
              step={0.05}
              value={tClamped}
              onChange={(e) => {
                setIsPlaying(false);
                setTimeS(Number(e.target.value));
              }}
              className="w-20 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>v₀={speedKmh} km/h</span>
            <input
              type="range"
              min={36}
              max={108}
              step={18}
              value={speedKmh}
              onChange={(e) => setSpeedKmh(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>n={revs} vtas</span>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={revs}
              onChange={(e) => setRevs(Number(e.target.value))}
              className="w-20 accent-emerald-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
