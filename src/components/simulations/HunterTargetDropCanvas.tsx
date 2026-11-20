import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HunterTargetDropSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Target, Sparkles, Crosshair } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface HunterTargetDropCanvasProps {
  config?: HunterTargetDropSimulationConfig;
}

export const HunterTargetDropCanvas: React.FC<HunterTargetDropCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const d = config?.treeDistance ?? 40; // 40 m
  const baseH = config?.branchHeight ?? 30; // 30 m
  const baseV0 = config?.v0Bullet ?? 50; // 50 m/s
  const g = config?.gravity ?? 10; // 10 m/s^2

  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1); // Inciso b: v0 o 2v0
  const [branchMultiplier, setBranchMultiplier] = useState<1 | 2>(1); // Inciso c: h o 2h
  const [activeTab, setActiveTab] = useState<'scenario' | 'trajectory' | 'height-time'>('scenario');
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const currentH = baseH * branchMultiplier;
  const currentV0 = baseV0 * speedMultiplier;

  // Ángulo de puntería directa: tan(alpha) = currentH / d
  const aimAngleRad = Math.atan2(currentH, d);
  const aimAngleDeg = (aimAngleRad * 180) / Math.PI;

  const v0x = currentV0 * Math.cos(aimAngleRad);
  const v0y = currentV0 * Math.sin(aimAngleRad);

  // Tiempo de impacto: cuando la bala alcanza x = d
  const tImpact = d / v0x;
  // Altura del impacto en el instante de colisión
  const yImpact = Math.max(0, currentH - 0.5 * g * tImpact * tImpact);

  // Estado cinemático instantáneo
  const curT = Math.min(t, tImpact);
  const bulletX = v0x * curT;
  const bulletY = Math.max(0, v0y * curT - 0.5 * g * curT * curT);
  const targetX = d;
  const targetY = Math.max(0, currentH - 0.5 * g * curT * curT);
  const hasImpacted = t >= tImpact;

  // Animación continua
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * 1.0;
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

    // Fondo degradado
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, isDark ? '#09152b' : '#f8fafc');
    sky.addColorStop(0.7, isDark ? '#122544' : '#f1f5f9');
    sky.addColorStop(1, isDark ? '#0c1a2e' : '#f8fafc');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // Mapeo físico:
    // X físico: de -8 m a 52 m (60 m total)
    // Y físico: de 0 m a 75 m (para cubrir 2h = 60 m)
    const physXMin = -8;
    const physXMax = 52;
    const physYMax = Math.max(70, currentH + 15);

    const padLeft = width < 420 ? 38 : 55;
    const padRight = width < 420 ? 28 : 45;
    const padBottom = 48;
    const padTop = 30;

    const plotW = width - padLeft - padRight;
    const plotH = height - padBottom - padTop;

    const toScreenX = (xM: number) => padLeft + ((xM - physXMin) / (physXMax - physXMin)) * plotW;
    const toScreenY = (yM: number) => height - padBottom - (yM / physYMax) * plotH;

    const groundY = toScreenY(0);

    // Suelo
    ctx.fillStyle = '#143022';
    ctx.fillRect(0, groundY, width, height - groundY);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Grilla métrica
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(148, 163, 184, 0.25)';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';

    for (let xm = 0; xm <= 40; xm += 10) {
      const sx = toScreenX(xm);
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(sx, padTop);
      ctx.lineTo(sx, groundY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(`${xm}m`, sx, groundY + 16);
    }

    ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.7)' : '#334155';
    ctx.textAlign = 'right';
    for (let ym = 10; ym <= currentH; ym += 10) {
      const sy = toScreenY(ym);
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(padLeft, sy);
      ctx.lineTo(width - padRight, sy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(`${ym}m`, padLeft - 6, Math.max(14, sy + 3));
    }

    // Dibujo del Árbol en x = d
    const treeBaseSX = toScreenX(d);
    // Tronco
    ctx.fillStyle = '#78350f';
    ctx.fillRect(treeBaseSX - 8, toScreenY(currentH), 16, groundY - toScreenY(currentH));
    // Rama extendida
    ctx.fillStyle = '#92400e';
    ctx.fillRect(treeBaseSX - 28, toScreenY(currentH), 28, 8);
    // Copa del árbol (follaje verde)
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.arc(treeBaseSX, toScreenY(currentH) - 20, 26, 0, Math.PI * 2);
    ctx.arc(treeBaseSX - 15, toScreenY(currentH) - 10, 18, 0, Math.PI * 2);
    ctx.arc(treeBaseSX + 15, toScreenY(currentH) - 10, 18, 0, Math.PI * 2);
    ctx.fill();

    // Línea de puntería recta láser (sin gravedad: hacia donde apuntaba el rifle)
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(toScreenX(0), groundY);
    ctx.lineTo(toScreenX(d), toScreenY(currentH));
    ctx.stroke();
    ctx.setLineDash([]);

    // Línea vertical de caída del blanco
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(toScreenX(d), toScreenY(currentH));
    ctx.lineTo(toScreenX(d), groundY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Trayectoria parabólica teórica del proyectil
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    const pts = 60;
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

    // Posición del cazador (Rifle en el origen)
    const hSX = toScreenX(0);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(hSX, groundY - 6, 6, 0, Math.PI * 2);
    ctx.fill();
    // Cañón del rifle apuntando en ángulo
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hSX, groundY - 6);
    ctx.lineTo(hSX + 18 * Math.cos(aimAngleRad), groundY - 6 - 18 * Math.sin(aimAngleRad));
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#f8fafc';
    ctx.font = 'bold 10px sans-serif';
    const hunterLbl = `Cazador (α = ${aimAngleDeg.toFixed(1)}°)`;
    const hunterTw = ctx.measureText(hunterLbl).width;
    ctx.textAlign = 'center';
    ctx.fillText(hunterLbl, Math.max(hunterTw / 2 + 8, Math.min(width - hunterTw / 2 - 8, hSX)), groundY + 28);

    // Blanco / Gato en caída libre
    const gSX = toScreenX(targetX);
    const gSY = toScreenY(targetY);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(gSX, gSY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.font = 'bold 10px sans-serif';
    const targetLbl = hasImpacted ? '¡IMPACTO!' : 'Blanco (Gato)';
    const targetTw = ctx.measureText(targetLbl).width;
    const fitsRightTarget = gSX + 12 + targetTw <= width - 8;
    ctx.textAlign = fitsRightTarget ? 'left' : 'right';
    ctx.fillText(targetLbl, fitsRightTarget ? gSX + 12 : gSX - 12, Math.max(16, gSY + 4));

    // Proyectil / Bala
    const bSX = toScreenX(bulletX);
    const bSY = toScreenY(bulletY);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(bSX, bSY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Si hubo colisión, dibujar destello
    if (hasImpacted) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.beginPath();
      ctx.arc(gSX, gSY, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isDark ? '#fef08a' : '#b45309';
      ctx.lineWidth = 2;
      for (let k = 0; k < 8; k++) {
        const theta = (k * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(gSX + 8 * Math.cos(theta), gSY + 8 * Math.sin(theta));
        ctx.lineTo(gSX + 16 * Math.cos(theta), gSY + 16 * Math.sin(theta));
        ctx.stroke();
      }
    }
  }, [t, speedMultiplier, branchMultiplier, activeTab, curT, bulletX, bulletY, targetX, targetY, hasImpacted, currentH, aimAngleRad, aimAngleDeg, v0x, v0y, tImpact, isDark, resizeTick]);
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
            Escenario 1:1 (Cazador vs Blanco en Caída)
          </button>
          <button
            onClick={() => setActiveTab('trajectory')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'trajectory'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Trayectoria Y(X)
          </button>
          <button
            onClick={() => setActiveTab('height-time')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'height-time'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Caída Sincronizada Y(t)
          </button>
        </div>

        {/* Variaciones de Incisos (v0 vs 2v0, h vs 2h) */}
        <div className="flex items-center gap-2 text-xs">
          {/* Velocidad */}
          <div className="flex items-center bg-slate-100 dark:bg-neutral-800 rounded-xl p-0.5">
            <button
              onClick={() => {
                setSpeedMultiplier(1);
                setIsPlaying(false);
                setT(0);
              }}
              className={`px-2 py-1 rounded-lg font-bold text-[11px] ${
                speedMultiplier === 1
                  ? 'bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              v₀ ({baseV0} m/s)
            </button>
            <button
              onClick={() => {
                setSpeedMultiplier(2);
                setIsPlaying(false);
                setT(0);
              }}
              className={`px-2 py-1 rounded-lg font-bold text-[11px] ${
                speedMultiplier === 2
                  ? 'bg-sky-50 dark:bg-sky-950 text-[#0066cc] dark:text-sky-400 border border-sky-300 shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              2v₀ ({baseV0 * 2} m/s)
            </button>
          </div>

          {/* Altura de Rama */}
          <div className="flex items-center bg-slate-100 dark:bg-neutral-800 rounded-xl p-0.5">
            <button
              onClick={() => {
                setBranchMultiplier(1);
                setIsPlaying(false);
                setT(0);
              }}
              className={`px-2 py-1 rounded-lg font-bold text-[11px] ${
                branchMultiplier === 1
                  ? 'bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              Rama h ({baseH}m)
            </button>
            <button
              onClick={() => {
                setBranchMultiplier(2);
                setIsPlaying(false);
                setT(0);
              }}
              className={`px-2 py-1 rounded-lg font-bold text-[11px] ${
                branchMultiplier === 2
                  ? 'bg-amber-50 dark:bg-amber-950 text-[#d97706] border border-amber-300 shadow-xs'
                  : 'text-slate-500'
              }`}
            >
              Rama 2h ({baseH * 2}m)
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Badges superiores fuera del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Crosshair className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
              Puntería Directa: tan(α) = {branchMultiplier === 1 ? 'h/d' : '2h/d'} ({aimAngleDeg.toFixed(1)}°)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
              <span>Impacto Garantizado (y<sub>bala</sub> = y<sub>gato</sub>)</span>
            </span>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Barra de Controles */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-neutral-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pausar' : 'Disparar y Soltar Blanco'}</span>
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

              {/* Salto al impacto */}
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setT(tImpact);
                }}
                className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-all"
              >
                🎯 Saltar al Impacto (t = {tImpact.toFixed(3)} s)
              </button>
            </div>

            {/* Scrubber */}
            <div className="space-y-1">
              <div className="flex flex-wrap justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-neutral-400">
                <span>Tiempo: t = {t.toFixed(3)} s</span>
                <span>Impacto en: t = {tImpact.toFixed(3)} s</span>
              </div>
              <input
                type="range"
                min="0"
                max={tImpact}
                step="0.01"
                value={t}
                onChange={(e) => {
                  setIsPlaying(false);
                  setT(parseFloat(e.target.value));
                }}
                className="w-full accent-black dark:accent-amber-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-lg"
              />
            </div>
          </div>

          {/* Telemetría comparativa */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-sky-200 dark:border-sky-900/40 shadow-sm space-y-2">
              <span className="font-bold text-xs text-[#0284c7] flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" />
                Bala del Cazador
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-600 dark:text-slate-400">Posición X:</span>
                  <p className="font-mono font-bold">{bulletX.toFixed(1)} m</p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400">Altura Y:</span>
                  <p className="font-mono font-bold">{bulletY.toFixed(1)} m</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-amber-200 dark:border-amber-900/40 shadow-sm space-y-2">
              <span className="font-bold text-xs text-[#d97706] flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                Blanco (Gato en Caída Libre)
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-600 dark:text-slate-400">Posición X:</span>
                  <p className="font-mono font-bold">{targetX.toFixed(1)} m</p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400">Altura Y:</span>
                  <p className="font-mono font-bold">{targetY.toFixed(1)} m</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : activeTab === 'trajectory' ? (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Trayectoria del Proyectil y Línea de Caída del Blanco
          </h4>
          <KinematicGraphPlot
            config={{
              xLabel: 'X (metros)',
              yLabel: 'Y (metros)',
              tMin: 0,
              tMax: 50,
              yMin: 0,
              yMax: currentH + 10,
              curves: [
                {
                  id: 'bullet-traj',
                  name: 'Trayectoria Bala Y(X)',
                  color: '#38bdf8',
                  fn: (x) => (x <= d ? (v0y / v0x) * x - (g / (2 * v0x * v0x)) * x * x : 0),
                  katexFormula: 'Y(X)',
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: 'Disparo (0, 0)', color: '#38bdf8' },
                { t: d, val: yImpact, label: `Impacto (${d} m, ${yImpact.toFixed(1)} m)`, color: '#ef4444' },
                { t: d, val: currentH, label: `Rama (${d} m, ${currentH} m)`, color: '#f59e0b' },
              ],
            }}
          />
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Alturas Sincronizadas: Y<sub>bala</sub>(t) vs Y<sub>gato</sub>(t)
          </h4>
          <KinematicGraphPlot
            config={{
              xLabel: 'Tiempo t (segundos)',
              yLabel: 'Altura Y (metros)',
              tMin: 0,
              tMax: tImpact * 1.2,
              yMin: 0,
              yMax: currentH + 5,
              curves: [
                {
                  id: 'bullet-y',
                  name: 'Y bala(t) = v₀y·t - ½g·t²',
                  color: '#38bdf8',
                  fn: (curTime) => (curTime <= tImpact ? Math.max(0, v0y * curTime - 0.5 * g * curTime * curTime) : 0),
                  katexFormula: 'Y_{\\text{bala}}(t)',
                },
                {
                  id: 'target-y',
                  name: 'Y gato(t) = h - ½g·t²',
                  color: '#f59e0b',
                  fn: (curTime) => (curTime <= tImpact ? Math.max(0, currentH - 0.5 * g * curTime * curTime) : 0),
                  katexFormula: 'Y_{\\text{gato}}(t)',
                },
              ],
              keyPoints: [
                { t: tImpact, val: yImpact, label: `Intersección común (t = ${tImpact.toFixed(2)} s)`, color: '#ef4444' },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
