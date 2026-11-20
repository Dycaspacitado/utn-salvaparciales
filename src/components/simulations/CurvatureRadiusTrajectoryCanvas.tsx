import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CurvatureRadiusTrajectorySimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, CircleDot, Sparkles, Navigation } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface CurvatureRadiusTrajectoryCanvasProps {
  config?: CurvatureRadiusTrajectorySimulationConfig;
}

// Trigonometría de la guía: sen 37° = cos 53° = 0,6 y cos 37° = sen 53° = 0,8 (triángulo 3-4-5)
const notableCos = (deg: number) => (deg === 37 ? 0.8 : deg === 53 ? 0.6 : Math.cos((deg * Math.PI) / 180));
const notableSin = (deg: number) => (deg === 37 ? 0.6 : deg === 53 ? 0.8 : Math.sin((deg * Math.PI) / 180));

export const CurvatureRadiusTrajectoryCanvas: React.FC<CurvatureRadiusTrajectoryCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const v0 = config?.v0 ?? 60; // 60 m/s
  const angleDeg = config?.angleDeg ?? 53; // 53°
  const g = config?.gravity ?? 10; // 10 m/s^2

  const angleRad = (angleDeg * Math.PI) / 180;
  const v0x = v0 * notableCos(angleDeg); // 36 m/s
  const v0y = v0 * notableSin(angleDeg); // 48 m/s

  const tApogee = v0y / g; // 4.8 s
  const tImpact = 2 * tApogee; // 9.6 s
  const xApogee = v0x * tApogee; // 172.8 m
  const hMax = (v0y * v0y) / (2 * g); // 115.2 m
  const xRange = v0x * tImpact; // 345.6 m

  // Radios de curvatura canónicos de la cátedra
  const R_initial = (v0 * v0) / (g * notableCos(angleDeg)); // 600.0 m
  const R_apogee = (v0x * v0x) / g; // 129.6 m

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showOsculatingCircle, setShowOsculatingCircle] = useState<'both' | 'apogee' | 'initial' | 'none'>('both');
  const [activeTab, setActiveTab] = useState<'scenario' | 'radius-time' | 'accel-time'>('scenario');

  // Estado cinemático instantáneo
  const curT = Math.min(t, tImpact);
  const x = v0x * curT;
  const y = Math.max(0, v0y * curT - 0.5 * g * curT * curT);
  const vx = v0x;
  const vy = v0y - g * curT;
  const vMag = Math.sqrt(vx * vx + vy * vy);
  const thetaRad = Math.atan2(vy, vx);
  const thetaDeg = (thetaRad * 180) / Math.PI;

  // Aceleraciones intrínsecas instantáneas
  // an = g * cos(theta), at = -g * sin(theta)
  const an = g * Math.abs(Math.cos(thetaRad));
  const at = -g * Math.sin(thetaRad);
  const R_cur = an > 0.01 ? (vMag * vMag) / an : 9999;

  // Bucle de animación continuo
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * 0.8;
        if (next >= tImpact) {
          setIsPlaying(false);
          return tImpact;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tImpact]);

  // Dibujado del Canvas 1:1
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'scenario') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

    // Fondo técnico
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, isDark ? '#09111e' : '#f8fafc');
    grad.addColorStop(0.7, isDark ? '#0f1d33' : '#e2e8f0');
    grad.addColorStop(1, isDark ? '#08101d' : '#f8fafc');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Mapeo físico:
    // X físico: de -30 m a 380 m
    // Y físico: de -40 m a 160 m (para dar espacio al círculo osculador del vértice)
    const physXMin = -30;
    const physXMax = 380;
    const physYMin = -30;
    const physYMax = 150;

    const padLeft = width < 420 ? 44 : 60;
    const padRight = width < 420 ? 22 : 45;
    const padBottom = 45;
    const padTop = 30;

    const plotW = width - padLeft - padRight;
    const plotH = height - padBottom - padTop;

    const toScreenX = (xM: number) => padLeft + ((xM - physXMin) / (physXMax - physXMin)) * plotW;
    const toScreenY = (yM: number) => height - padBottom - ((yM - physYMin) / (physYMax - physYMin)) * plotH;

    const groundY = toScreenY(0);

    // Suelo
    ctx.fillStyle = '#102319';
    ctx.fillRect(0, groundY, width, height - groundY);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Grilla métrica horizontal cada 50 m
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(148, 163, 184, 0.25)';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';

    for (let xm = 0; xm <= 350; xm += 50) {
      const sx = toScreenX(xm);
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(sx, padTop);
      ctx.lineTo(sx, groundY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(`${xm}m`, sx, groundY + 16);
    }

    // Grilla vertical cada 40 m
    ctx.textAlign = 'right';
    for (let ym = 40; ym <= 120; ym += 40) {
      const sy = toScreenY(ym);
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(padLeft, sy);
      ctx.lineTo(width - padRight, sy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(`${ym}m`, padLeft - 8, sy + 3);
    }

    // Dibujo de Círculo Osculador en el Vértice (R = 129.6 m)
    // El centro está en (xApogee, hMax - R_apogee) = (172.8, 115.2 - 129.6) = (172.8, -14.4 m)
    if (showOsculatingCircle === 'both' || showOsculatingCircle === 'apogee') {
      const cApogeeX = toScreenX(xApogee);
      const cApogeeY = toScreenY(hMax - R_apogee);
      // Radio en píxeles
      const rPixApogee = (R_apogee / (physYMax - physYMin)) * plotH;

      ctx.strokeStyle = 'rgba(236, 72, 153, 0.4)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cApogeeX, cApogeeY, rPixApogee, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Radio trazado hacia el vértice
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cApogeeX, cApogeeY);
      ctx.lineTo(toScreenX(xApogee), toScreenY(hMax));
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f472b6' : '#db2777';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      const rVertLbl = `R vértice = ${R_apogee.toFixed(1)} m`;
      const rVertTw = ctx.measureText(rVertLbl).width;
      ctx.fillText(
        rVertLbl,
        Math.max(rVertTw / 2 + 8, Math.min(width - rVertTw / 2 - 8, cApogeeX)),
        toScreenY(hMax) + 20
      );
    }

    // Trayectoria parabólica completa
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    const pts = 80;
    for (let i = 0; i <= pts; i++) {
      const stepT = (i / pts) * tImpact;
      const px = v0x * stepT;
      const py = Math.max(0, v0y * stepT - 0.5 * g * stepT * stepT);
      const sx = toScreenX(px);
      const sy = toScreenY(py);
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Estela recorrida
    if (curT > 0) {
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const nSteps = 50;
      for (let i = 0; i <= nSteps; i++) {
        const ct = (i / nSteps) * curT;
        const px = v0x * ct;
        const py = Math.max(0, v0y * ct - 0.5 * g * ct * ct);
        const sx = toScreenX(px);
        const sy = toScreenY(py);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    // Vértice destacado
    const vSX = toScreenX(xApogee);
    const vSY = toScreenY(hMax);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(vSX, vSY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#fef08a' : '#b45309';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    const vertLbl = `Vértice (h = ${hMax.toFixed(1)}m)`;
    const vertTw = ctx.measureText(vertLbl).width;
    ctx.fillText(
      vertLbl,
      Math.max(vertTw / 2 + 8, Math.min(width - vertTw / 2 - 8, vSX)),
      Math.max(16, vSY - 10)
    );

    // Partícula instantánea
    const pSX = toScreenX(x);
    const pSY = toScreenY(y);

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pSX, pSY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dibujar vectores intrínsecos en la partícula:
    // Vector velocidad v (tangente)
    const vLenPix = 36;
    const vEndX = pSX + vLenPix * Math.cos(-thetaRad);
    const vEndY = pSY + vLenPix * Math.sin(-thetaRad);

    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pSX, pSY);
    ctx.lineTo(vEndX, vEndY);
    ctx.stroke();

    // Vector gravedad g (vertical hacia abajo)
    const gLenPix = 28;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pSX, pSY);
    ctx.lineTo(pSX, pSY + gLenPix);
    ctx.stroke();

    // Componente normal a_n (hacia el centro de curvatura)
    const anLenPix = (an / g) * gLenPix;
    const normalAngle = -thetaRad + Math.PI / 2; // Normal hacia abajo de la curva
    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pSX, pSY);
    ctx.lineTo(pSX + anLenPix * Math.cos(normalAngle), pSY + anLenPix * Math.sin(normalAngle));
    ctx.stroke();

    ctx.font = 'bold 9px monospace';
    const anLbl = `aₙ = ${an.toFixed(1)} m/s²`;
    const anTw = ctx.measureText(anLbl).width;
    const anRight = pSX + 16 + anTw <= width - 8;
    ctx.textAlign = anRight ? 'left' : 'right';
    ctx.fillStyle = isDark ? '#ec4899' : '#be185d';
    const anLblY = y < 8 ? pSY - 4 : Math.min(height - 10, pSY + 22);
    ctx.fillText(anLbl, anRight ? pSX + 18 : pSX - 16, anLblY);

    const vLbl = `v = ${vMag.toFixed(1)} m/s`;
    const vTw = ctx.measureText(vLbl).width;
    const vRight = vEndX + 4 + vTw <= width - 8;
    ctx.textAlign = vRight ? 'left' : 'right';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.fillText(vLbl, vRight ? vEndX + 4 : vEndX - 6, Math.max(14, vEndY - 4));
  }, [t, showOsculatingCircle, activeTab, curT, x, y, vMag, thetaRad, an, at, R_cur, isDark, resizeTick]);
  return (
    <div className="w-full space-y-4">
      {/* Pestañas */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-neutral-800 pb-2">
        <div className="flex flex-wrap items-center gap-1">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'scenario'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Escenario 1:1 (Círculo Osculador & Trayectoria)
          </button>
          <button
            onClick={() => setActiveTab('radius-time')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'radius-time'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Radio de Curvatura R(t)
          </button>
          <button
            onClick={() => setActiveTab('accel-time')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'accel-time'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Aceleración Normal an(t)
          </button>
        </div>

        {/* Toggle de círculo osculador */}
        {activeTab === 'scenario' && (
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setShowOsculatingCircle(showOsculatingCircle === 'both' ? 'none' : 'both')}
              className={`px-2.5 py-1 rounded-lg font-medium text-[11px] flex items-center gap-1 ${
                showOsculatingCircle !== 'none'
                  ? 'bg-pink-50 dark:bg-pink-950 text-pink-700 dark:text-pink-300 border border-pink-300 font-bold'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <CircleDot className="w-3 h-3 text-pink-500" />
              Círculo Osculador Vértice (129,6 m)
            </button>
          </div>
        )}
      </div>

      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Badges superiores fuera del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Navigation className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
              v₀ = 60 m/s (53°)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-pink-700 dark:text-pink-300 text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <CircleDot className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
              <span>R<sub>inicial</sub> = 600 m | R<sub>vértice</sub> = 129,6 m</span>
            </span>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Barra de Controles y Eventos */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-neutral-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pausar' : 'Animar Proyectil'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(0);
                  }}
                  className="p-2 rounded-xl bg-white dark:bg-[#1a1f26] border border-slate-200 dark:border-neutral-800 hover:bg-slate-100 text-slate-700 dark:text-neutral-300 transition-all"
                  title="Reiniciar"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Botones de Eventos Canónicos */}
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(0);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950 text-[#0284c7] font-semibold hover:bg-sky-100 border border-sky-200"
                >
                  Origen: t = 0 (R = 600 m)
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(tApogee);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-pink-50 dark:bg-pink-950 text-pink-700 dark:text-pink-300 font-semibold hover:bg-pink-100 border border-pink-200"
                >
                  Vértice: t = 4,8 s (R = 129,6 m)
                </button>
              </div>
            </div>

            {/* Slider de tiempo */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-neutral-400">
                <span>Tiempo: t = {t.toFixed(2)} s</span>
                <span>Vuelo total: {tImpact.toFixed(2)} s</span>
              </div>
              <input
                type="range"
                min="0"
                max={tImpact}
                step="0.05"
                value={t}
                onChange={(e) => {
                  setIsPlaying(false);
                  setT(parseFloat(e.target.value));
                }}
                className="w-full accent-black dark:accent-amber-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-lg"
              />
            </div>
          </div>

          {/* Telemetría Intrínseca */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-sky-200 dark:border-sky-900/40 shadow-sm space-y-1">
              <span className="text-slate-600 dark:text-slate-400">Velocidad Instantánea:</span>
              <p className="font-mono font-bold text-slate-800 dark:text-slate-200 text-sm">
                |v| = {vMag.toFixed(1)} m/s ({thetaDeg.toFixed(1)}°)
              </p>
              <p className="text-[11px] text-slate-500">
                vx = {vx.toFixed(1)} m/s | vy = {vy.toFixed(1)} m/s
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-pink-200 dark:border-pink-900/40 shadow-sm space-y-1">
              <span className="text-pink-600 dark:text-pink-400 font-bold">Aceleración Normal an:</span>
              <p className="font-mono font-bold text-pink-700 dark:text-pink-300 text-sm">
                an = g·cos(θ) = {an.toFixed(2)} m/s²
              </p>
              <p className="text-[11px] text-slate-500">
                En el vértice: an = g = 10,0 m/s²
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-amber-200 dark:border-amber-900/40 shadow-sm space-y-1">
              <span className="text-amber-600 dark:text-amber-400 font-bold">Radio de Curvatura R = v²/an:</span>
              <p className="font-mono font-bold text-amber-700 dark:text-amber-300 text-sm">
                R = {R_cur > 2000 ? '∞' : `${R_cur.toFixed(1)} m`}
              </p>
              <p className="text-[11px] text-slate-500">
                Mínimo en vértice: <strong>129,6 m</strong>
              </p>
            </div>
          </div>
        </div>
      ) : activeTab === 'radius-time' ? (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Evolución del Radio de Curvatura R(t) = v(t)² / an(t)
          </h4>
          <p className="text-xs text-slate-500 dark:text-neutral-400">
            El radio de curvatura es simétrico respecto al vértice. Comienza en 600 m, desciende hasta su mínimo
            absoluto de 129,6 m en el apogeo (t = 4,8 s) y vuelve a crecer hasta 600 m al reimpactar en el piso.
          </p>
          <KinematicGraphPlot
            config={{
              xLabel: 'Tiempo t (segundos)',
              yLabel: 'Radio R (metros)',
              tMin: 0,
              tMax: 9.6,
              yMin: 100,
              yMax: 650,
              curves: [
                {
                  id: 'radius-curve',
                  name: 'R(t) = v(t)² / [g·cos(θ)]',
                  color: '#ec4899',
                  fn: (curTime) => {
                    const cVy = v0y - g * curTime;
                    const cV = Math.sqrt(v0x * v0x + cVy * cVy);
                    const cAn = g * (v0x / cV);
                    return (cV * cV) / cAn;
                  },
                  katexFormula: 'R(t) = \\frac{v^2(t)}{a_n(t)}',
                },
              ],
              keyPoints: [
                { t: 0, val: 600, label: 'R inicial (600 m)', color: '#38bdf8' },
                { t: 4.8, val: 129.6, label: 'R mín en Vértice (129,6 m)', color: '#ec4899' },
                { t: 9.6, val: 600, label: 'R final (600 m)', color: '#38bdf8' },
              ],
            }}
          />
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Aceleración Normal an(t) = g · cos(θ)
          </h4>
          <KinematicGraphPlot
            config={{
              xLabel: 'Tiempo t (segundos)',
              yLabel: 'an (m/s²)',
              tMin: 0,
              tMax: 9.6,
              yMin: 5,
              yMax: 11,
              curves: [
                {
                  id: 'an-curve',
                  name: 'an(t) = g·(vx / v(t))',
                  color: '#38bdf8',
                  fn: (curTime) => {
                    const cVy = v0y - g * curTime;
                    const cV = Math.sqrt(v0x * v0x + cVy * cVy);
                    return g * (v0x / cV);
                  },
                  katexFormula: 'a_n(t) = g \\cos\\theta',
                },
              ],
              keyPoints: [
                { t: 0, val: 6.0, label: 'aₙ inicial (6,0 m/s²)', color: '#38bdf8' },
                { t: 4.8, val: 10.0, label: 'aₙ máx = g (10,0 m/s²)', color: '#fbbf24' },
                { t: 9.6, val: 6.0, label: 'aₙ final (6,0 m/s²)', color: '#38bdf8' },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
