import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DualArrowsComplementarySimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, LineChart, Target, Compass, Sparkles } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface DualArrowsComplementaryCanvasProps {
  config?: DualArrowsComplementarySimulationConfig;
}

// Trigonometría de la guía: sen 37° = cos 53° = 0,6 y cos 37° = sen 53° = 0,8 (triángulo 3-4-5)
const notableCos = (deg: number) => (deg === 37 ? 0.8 : deg === 53 ? 0.6 : Math.cos((deg * Math.PI) / 180));
const notableSin = (deg: number) => (deg === 37 ? 0.6 : deg === 53 ? 0.8 : Math.sin((deg * Math.PI) / 180));

export const DualArrowsComplementaryCanvas: React.FC<DualArrowsComplementaryCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del problema 19 de la cátedra UTN
  const v0 = config?.v0 ?? 50; // 50 m/s
  const alphaDeg = config?.alphaDeg ?? 37; // 37°
  const betaDeg = config?.betaDeg ?? 53; // 53°
  const g = config?.gravity ?? 10; // 10 m/s^2

  const alphaRad = (alphaDeg * Math.PI) / 180;
  const betaRad = (betaDeg * Math.PI) / 180;

  // Flecha 1 (37°): cos 37° = 0.8, sen 37° = 0.6
  const v0x1 = v0 * notableCos(alphaDeg); // 40 m/s
  const v0y1 = v0 * notableSin(alphaDeg); // 30 m/s
  const tApogee1 = v0y1 / g; // 3.0 s
  const hMax1 = config?.h1Max ?? (v0y1 * v0y1) / (2 * g); // 45 m
  const tImpact1 = config?.tFlight1 ?? 2 * tApogee1; // 6.0 s

  // Flecha 2 (53°): cos 53° = 0.6, sen 53° = 0.8
  const v0x2 = v0 * notableCos(betaDeg); // 30 m/s
  const v0y2 = v0 * notableSin(betaDeg); // 40 m/s
  const tApogee2 = v0y2 / g; // 4.0 s
  const hMax2 = config?.h2Max ?? (v0y2 * v0y2) / (2 * g); // 80 m
  const tImpact2 = config?.tFlight2 ?? 2 * tApogee2; // 8.0 s

  const range = config?.range ?? 240; // 240 m

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [filterView, setFilterView] = useState<'both' | 'arrow1' | 'arrow2'>('both');
  const [activeTab, setActiveTab] = useState<'scenario' | 'trajectory' | 'height-time' | 'vy-time'>('scenario');

  // Cálculos cinemáticos instantáneos
  const getArrow1State = (time: number) => {
    const activeTime = Math.min(time, tImpact1);
    const x = v0x1 * activeTime;
    const y = Math.max(0, v0y1 * activeTime - 0.5 * g * activeTime * activeTime);
    const vx = v0x1;
    const vy = time >= tImpact1 ? -v0y1 : v0y1 - g * activeTime;
    const vMag = Math.sqrt(vx * vx + vy * vy);
    const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
    const status = time >= tImpact1 ? 'Impactó (6 s)' : time < tApogee1 ? 'Ascendiendo' : 'Descendiendo';
    return { x, y, vx, vy, vMag, angle, status, isFlying: time < tImpact1 };
  };

  const getArrow2State = (time: number) => {
    const activeTime = Math.min(time, tImpact2);
    const x = v0x2 * activeTime;
    const y = Math.max(0, v0y2 * activeTime - 0.5 * g * activeTime * activeTime);
    const vx = v0x2;
    const vy = time >= tImpact2 ? -v0y2 : v0y2 - g * activeTime;
    const vMag = Math.sqrt(vx * vx + vy * vy);
    const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
    const status = time >= tImpact2 ? 'Impactó (8 s)' : time < tApogee2 ? 'Ascendiendo' : 'Descendiendo';
    return { x, y, vx, vy, vMag, angle, status, isFlying: time < tImpact2 };
  };

  const a1 = getArrow1State(t);
  const a2 = getArrow2State(t);

  // Bucle de animación continuo
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * playbackSpeed;
        if (next >= tImpact2) {
          setIsPlaying(false);
          return tImpact2;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, tImpact2]);

  // Dibujado del Canvas con resolución nítida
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

    // Fondo degradado cielo diurno / técnico
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, isDark ? '#0c1729' : '#f8fafc');
    sky.addColorStop(0.7, isDark ? '#13233d' : '#f1f5f9');
    sky.addColorStop(1, isDark ? '#0b1324' : '#f8fafc');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // Mapeo físico:
    // X físico: de -25 m a 275 m (total 300 m)
    // Y físico: de 0 m a 95 m (total 95 m)
    const physXMin = -25;
    const physXMax = 275;
    const physYMax = 95;

    const padLeft = 55;
    const padRight = 45;
    const padBottom = 48;
    const padTop = 35;

    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padBottom - padTop;

    const toScreenX = (xM: number) => padLeft + ((xM - physXMin) / (physXMax - physXMin)) * plotWidth;
    const toScreenY = (yM: number) => height - padBottom - (yM / physYMax) * plotHeight;

    const groundY = toScreenY(0);

    // Suelo verde técnico
    ctx.fillStyle = '#11291f';
    ctx.fillRect(0, groundY, width, height - groundY);

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Grilla métrica horizontal cada 40 m
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';

    for (let xM = 0; xM <= 240; xM += 40) {
      const sx = toScreenX(xM);
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(sx, padTop);
      ctx.lineTo(sx, groundY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillText(`${xM}m`, sx, groundY + 16);
    }

    // Grilla vertical cada 20 m
    ctx.textAlign = 'right';
    for (let yM = 20; yM <= 80; yM += 20) {
      const sy = toScreenY(yM);
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(padLeft, sy);
      ctx.lineTo(width - padRight, sy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillText(`${yM}m`, padLeft - 8, sy + 3);
    }

    // Eje vertical en x = 120 m (Eje de simetría común de ambas parábolas)
    const symX = toScreenX(120);
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(100, 116, 139, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(symX, toScreenY(85));
    ctx.lineTo(symX, groundY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? 'rgba(226, 232, 240, 0.7)' : 'rgba(51, 65, 85, 0.85)';
    ctx.font = '9px monospace';
    ctx.textAlign = 'center';
    const symLbl = width < 420 ? 'Eje Simetría (x = 120 m)' : 'Eje de Simetría Común (x = 120 m)';
    const symTw = ctx.measureText(symLbl).width;
    ctx.fillText(
      symLbl,
      Math.max(symTw / 2 + 8, Math.min(width - symTw / 2 - 8, symX)),
      Math.max(14, toScreenY(87))
    );

    // Dibujo del punto de lanzamiento (Ballesta / Arquero en x = 0)
    const origX = toScreenX(0);
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(origX, groundY - 6, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    const origLbl = 'Punto de Disparo (0, 0)';
    const origTw = ctx.measureText(origLbl).width;
    ctx.fillText(origLbl, Math.max(origTw / 2 + 8, origX), groundY + 30);

    // Dibujo del blanco común (Diana a 240 m)
    const targetX = toScreenX(range);
    // Soporte diana
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(targetX, groundY);
    ctx.lineTo(targetX, groundY - 24);
    ctx.stroke();

    // Disco de diana
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(targetX, groundY - 24, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(targetX, groundY - 24, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(targetX, groundY - 24, 2, 0, Math.PI * 2);
    ctx.fill();

    // Banderín en la diana
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(`Blanco Común (${range} m)`, targetX, groundY + 30);

    // Función para dibujar trayectoria completa de una flecha
    const drawTrajectory = (v0x: number, v0y: number, color: string, label: string, hMax: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();

      const numPoints = 80;
      for (let i = 0; i <= numPoints; i++) {
        const xPhys = (i / numPoints) * range;
        const timeAtX = xPhys / v0x;
        const yPhys = Math.max(0, v0y * timeAtX - 0.5 * g * timeAtX * timeAtX);
        const sx = toScreenX(xPhys);
        const sy = toScreenY(yPhys);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Cota de altura máxima
      const apogeeX = toScreenX(120);
      const apogeeY = toScreenY(hMax);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(apogeeX, apogeeY, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${label} (h = ${hMax}m)`, apogeeX, apogeeY - 8);
    };

    // Trazo de estela recorrida hasta el tiempo t
    const drawTrail = (v0x: number, v0y: number, tFlight: number, maxT: number, color: string) => {
      const activeT = Math.min(t, tFlight);
      if (activeT <= 0) return;

      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      const steps = 60;
      for (let i = 0; i <= steps; i++) {
        const curT = (i / steps) * activeT;
        const xPhys = v0x * curT;
        const yPhys = Math.max(0, v0y * curT - 0.5 * g * curT * curT);
        const sx = toScreenX(xPhys);
        const sy = toScreenY(yPhys);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    };

    // Dibujar Flecha física con punta y plumas
    const drawPhysicalArrow = (
      xPhys: number,
      yPhys: number,
      angleDeg: number,
      color: string,
      arrowNum: number,
      isFlying: boolean
    ) => {
      const sx = toScreenX(xPhys);
      const sy = toScreenY(yPhys);
      const rad = (-angleDeg * Math.PI) / 180; // En canvas Y crece hacia abajo

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(rad);

      // Astil de la flecha
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(8, 0);
      ctx.stroke();

      // Punta de la flecha (triángulo)
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(6, -4);
      ctx.lineTo(6, 4);
      ctx.closePath();
      ctx.fill();

      // Plumas traseras
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(-12, -4);
      ctx.moveTo(-16, 0);
      ctx.lineTo(-12, 4);
      ctx.stroke();

      ctx.restore();

      // Halo de energía si está en vuelo
      if (isFlying) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Etiqueta flotante (escalonada si ambas están en origen t = 0)
      ctx.fillStyle = color;
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      const arrowLbl = `Flecha ${arrowNum}`;
      const arrowTw = ctx.measureText(arrowLbl).width;
      const arrowYOff = !isFlying && arrowNum === 2 ? -28 : -14;
      ctx.fillText(
        arrowLbl,
        Math.max(arrowTw / 2 + 8, Math.min(width - arrowTw / 2 - 8, sx)),
        Math.max(16, sy + arrowYOff)
      );
    };

    // 1. Dibujar trayectorias teóricas
    if (filterView === 'both' || filterView === 'arrow1') {
      drawTrajectory(v0x1, v0y1, 'rgba(56, 189, 248, 0.4)', 'Flecha 1 (α = 37°)', hMax1);
      drawTrail(v0x1, v0y1, tImpact1, t, '#38bdf8');
      drawPhysicalArrow(a1.x, a1.y, a1.angle, '#38bdf8', 1, a1.isFlying);
    }

    if (filterView === 'both' || filterView === 'arrow2') {
      drawTrajectory(v0x2, v0y2, 'rgba(245, 158, 11, 0.4)', 'Flecha 2 (β = 53°)', hMax2);
      drawTrail(v0x2, v0y2, tImpact2, t, '#f59e0b');
      drawPhysicalArrow(a2.x, a2.y, a2.angle, '#f59e0b', 2, a2.isFlying);
    }
  }, [t, filterView, activeTab, a1, a2, isDark, resizeTick]);
  return (
    <div className="w-full space-y-4">
      {/* Selector de pestañas */}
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
            Escenario 1:1 (Lanzamiento Dual)
          </button>
          <button
            onClick={() => setActiveTab('trajectory')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'trajectory'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Trayectorias Y(X)
          </button>
          <button
            onClick={() => setActiveTab('height-time')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'height-time'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Altura Y(t)
          </button>
          <button
            onClick={() => setActiveTab('vy-time')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'vy-time'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Velocidad Vy(t)
          </button>
        </div>

        {/* Filtro de flechas */}
        {activeTab === 'scenario' && (
          <div className="flex items-center gap-1 text-xs">
            <span className="text-slate-600 dark:text-slate-400 text-[11px] font-mono mr-1">Ver:</span>
            <button
              onClick={() => setFilterView('both')}
              className={`px-2 py-1 rounded-lg font-medium text-[11px] ${
                filterView === 'both'
                  ? 'bg-slate-200 dark:bg-neutral-700 text-slate-900 dark:text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800'
              }`}
            >
              Ambas
            </button>
            <button
              onClick={() => setFilterView('arrow1')}
              className={`px-2 py-1 rounded-lg font-medium text-[11px] text-[#0284c7] ${
                filterView === 'arrow1'
                  ? 'bg-[#eff6ff] dark:bg-sky-950/60 font-bold border border-sky-300'
                  : 'hover:bg-sky-50 dark:hover:bg-sky-950/30'
              }`}
            >
              Flecha 1 (37°)
            </button>
            <button
              onClick={() => setFilterView('arrow2')}
              className={`px-2 py-1 rounded-lg font-medium text-[11px] text-[#f59e0b] ${
                filterView === 'arrow2'
                  ? 'bg-amber-50 dark:bg-amber-950/60 font-bold border border-amber-300'
                  : 'hover:bg-amber-50 dark:hover:bg-amber-950/30'
              }`}
            >
              Flecha 2 (53°)
            </button>
          </div>
        )}
      </div>

      {/* Vista principal: Canvas o Gráficos */}
      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Badges superiores fuera del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
              Alcance común: {range} m
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
              37° + 53° = 90° (Complementarios)
            </span>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Barra de Controles y Eventos */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-neutral-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Botones Play/Pausa/Reset */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pausar' : 'Disparar Ballestas'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(0);
                  }}
                  className="p-2 rounded-xl bg-white dark:bg-[#1a1f26] border border-slate-200 dark:border-neutral-800 hover:bg-slate-100 text-slate-700 dark:text-neutral-300 transition-all"
                  title="Reiniciar simulación"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Velocidad */}
                <div className="flex items-center bg-white dark:bg-[#1a1f26] border border-slate-200 dark:border-neutral-800 rounded-xl p-0.5 text-[11px]">
                  {[0.5, 1, 1.5].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2 py-1 rounded-lg font-bold transition-all ${
                        playbackSpeed === spd
                          ? 'bg-slate-200 dark:bg-neutral-700 text-slate-900 dark:text-white'
                          : 'text-slate-500 dark:text-neutral-400 hover:text-slate-800'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Botones de Salto a Eventos Clave */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(tApogee1);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-[#0284c7] font-semibold hover:bg-sky-100 transition-all"
                >
                  Vértice 1 (t = 3 s)
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(tApogee2);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[#d97706] font-semibold hover:bg-amber-100 transition-all"
                >
                  Vértice 2 (t = 4 s)
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(tImpact1);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold hover:bg-emerald-100 transition-all"
                >
                  Impacto 1 (t = 6 s)
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(tImpact2);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 font-semibold hover:bg-purple-100 transition-all"
                >
                  Impacto 2 (t = 8 s)
                </button>
              </div>
            </div>

            {/* Scrubber de tiempo */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-neutral-400">
                <span>Tiempo transcurrido: t = {t.toFixed(2)} s</span>
                <span>Tiempo total del vuelo 2: t₂ = 8.00 s</span>
              </div>
              <input
                type="range"
                min="0"
                max={tImpact2}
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

          {/* Telemetría Comparativa en Tiempo Real */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Tarjeta Flecha 1 */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-sky-200 dark:border-sky-900/40 shadow-sm space-y-2">
              <div className="flex items-center justify-between border-b border-sky-100 dark:border-sky-900/30 pb-2">
                <span className="font-bold text-xs text-[#0284c7] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" />
                  Flecha 1 (Tiro Rasante α = 37°)
                </span>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950 text-[#0284c7]">
                  {a1.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Posición X:</span>
                  <p className="font-mono font-bold text-slate-800 dark:text-slate-200">{a1.x.toFixed(1)} m</p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Altura Y:</span>
                  <p className="font-mono font-bold text-slate-800 dark:text-slate-200">{a1.y.toFixed(1)} m</p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Velocidad Vx / Vy:</span>
                  <p className="font-mono text-slate-700 dark:text-slate-300">
                    {a1.vx.toFixed(0)} / {a1.vy.toFixed(1)} m/s
                  </p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Módulo |V| e Inclinación:</span>
                  <p className="font-mono text-slate-700 dark:text-slate-300">
                    {a1.vMag.toFixed(1)} m/s ({a1.angle.toFixed(1)}°)
                  </p>
                </div>
              </div>
              <div className="pt-1 border-t border-slate-100 dark:border-neutral-800 text-[11px] text-slate-500 dark:text-neutral-400">
                Altura máx: <strong className="text-sky-600 dark:text-sky-400">45 m</strong> | Vuelo total:{' '}
                <strong className="text-sky-600 dark:text-sky-400">6.0 s</strong>
              </div>
            </div>

            {/* Tarjeta Flecha 2 */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-amber-200 dark:border-amber-900/40 shadow-sm space-y-2">
              <div className="flex items-center justify-between border-b border-amber-100 dark:border-amber-900/30 pb-2">
                <span className="font-bold text-xs text-[#d97706] flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                  Flecha 2 (Tiro Elevado β = 53°)
                </span>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-[#d97706]">
                  {a2.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Posición X:</span>
                  <p className="font-mono font-bold text-slate-800 dark:text-slate-200">{a2.x.toFixed(1)} m</p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Altura Y:</span>
                  <p className="font-mono font-bold text-slate-800 dark:text-slate-200">{a2.y.toFixed(1)} m</p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Velocidad Vx / Vy:</span>
                  <p className="font-mono text-slate-700 dark:text-slate-300">
                    {a2.vx.toFixed(0)} / {a2.vy.toFixed(1)} m/s
                  </p>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">Módulo |V| e Inclinación:</span>
                  <p className="font-mono text-slate-700 dark:text-slate-300">
                    {a2.vMag.toFixed(1)} m/s ({a2.angle.toFixed(1)}°)
                  </p>
                </div>
              </div>
              <div className="pt-1 border-t border-slate-100 dark:border-neutral-800 text-[11px] text-slate-500 dark:text-neutral-400">
                Altura máx: <strong className="text-amber-600 dark:text-amber-400">80 m</strong> | Vuelo total:{' '}
                <strong className="text-amber-600 dark:text-amber-400">8.0 s</strong>
              </div>
            </div>
          </div>
        </div>
      ) : activeTab === 'trajectory' ? (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Comparación de Trayectorias Parabólicas: Y₁(X) vs Y₂(X)
          </h4>
          <p className="text-xs text-slate-500 dark:text-neutral-400">
            Ambas trayectorias son parábolas que comparten exactamente las mismas raíces: x = 0 y x = 240 m.
            La flecha con mayor elevación (β = 53°) alcanza casi el doble de altura (80 m vs 45 m), pero su proyección horizontal aterriza en el mismo objetivo debido a que los ángulos son complementarios [sen(2α) = sen(2β)].
          </p>
          <KinematicGraphPlot
            config={{
              xLabel: 'X (metros)',
              yLabel: 'Y (metros)',
              tMin: 0,
              tMax: 260,
              yMin: 0,
              yMax: 90,
              curves: [
                {
                  id: 'arrow1-traj',
                  name: 'Flecha 1 (α = 37°)',
                  color: '#0284c7',
                  fn: (x) => (x >= 0 && x <= 240 ? (v0y1 / v0x1) * x - (g / (2 * v0x1 * v0x1)) * x * x : 0),
                  katexFormula: 'Y_1(X)',
                },
                {
                  id: 'arrow2-traj',
                  name: 'Flecha 2 (β = 53°)',
                  color: '#d97706',
                  fn: (x) => (x >= 0 && x <= 240 ? (v0y2 / v0x2) * x - (g / (2 * v0x2 * v0x2)) * x * x : 0),
                  katexFormula: 'Y_2(X)',
                },
              ],
              keyPoints: [
                { t: 120, val: 45, label: 'Vértice 1 (120 m, 45 m)', color: '#0284c7' },
                { t: 120, val: 80, label: 'Vértice 2 (120 m, 80 m)', color: '#d97706' },
                { t: 240, val: 0, label: 'Impacto Común (240 m)', color: '#10b981' },
              ],
            }}
          />
        </div>
      ) : activeTab === 'height-time' ? (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Evolución Temporal de la Altura: Y₁(t) y Y₂(t)
          </h4>
          <KinematicGraphPlot
            config={{
              xLabel: 'Tiempo t (segundos)',
              yLabel: 'Altura Y (metros)',
              tMin: 0,
              tMax: 9,
              yMin: 0,
              yMax: 90,
              curves: [
                {
                  id: 'arrow1-y',
                  name: 'Y₁(t) — Cae a t = 6 s',
                  color: '#0284c7',
                  fn: (curT) => (curT <= 6 ? Math.max(0, 30 * curT - 5 * curT * curT) : 0),
                  katexFormula: 'Y_1(t)',
                },
                {
                  id: 'arrow2-y',
                  name: 'Y₂(t) — Cae a t = 8 s',
                  color: '#d97706',
                  fn: (curT) => (curT <= 8 ? Math.max(0, 40 * curT - 5 * curT * curT) : 0),
                  katexFormula: 'Y_2(t)',
                },
              ],
              keyPoints: [
                { t: 3, val: 45, label: 'h máx 1 (3 s, 45 m)', color: '#0284c7' },
                { t: 4, val: 80, label: 'h máx 2 (4 s, 80 m)', color: '#d97706' },
                { t: 6, val: 0, label: 'Impacto 1 (6 s, 0 m)', color: '#0284c7' },
                { t: 8, val: 0, label: 'Impacto 2 (8 s, 0 m)', color: '#d97706' },
              ],
            }}
          />
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Velocidad Vertical: Vy₁(t) vs Vy₂(t)
          </h4>
          <p className="text-xs text-slate-500 dark:text-neutral-400">
            Ambas rectas tienen exactamente la misma pendiente negativa impuesta por la aceleración de la gravedad:
            ay = -g = -10 m/s². La flecha 1 anula su componente vertical en t = 3 s, mientras que la flecha 2 lo hace en t = 4 s.
          </p>
          <KinematicGraphPlot
            config={{
              xLabel: 'Tiempo t (segundos)',
              yLabel: 'Vy (m/s)',
              tMin: 0,
              tMax: 9,
              yMin: -45,
              yMax: 45,
              curves: [
                {
                  id: 'arrow1-vy',
                  name: 'Vy₁(t) = 30 - 10t',
                  color: '#0284c7',
                  fn: (curT) => (curT <= 6 ? 30 - 10 * curT : -30),
                  katexFormula: 'v_{y1}(t)',
                },
                {
                  id: 'arrow2-vy',
                  name: 'Vy₂(t) = 40 - 10t',
                  color: '#d97706',
                  fn: (curT) => (curT <= 8 ? 40 - 10 * curT : -40),
                  katexFormula: 'v_{y2}(t)',
                },
              ],
              keyPoints: [
                { t: 3, val: 0, label: 'Vy1 = 0 (t = 3 s)', color: '#0284c7' },
                { t: 4, val: 0, label: 'Vy2 = 0 (t = 4 s)', color: '#d97706' },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
