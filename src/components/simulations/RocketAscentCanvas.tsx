import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RocketAscentSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Rocket, Flame, Compass, Globe } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface RocketAscentCanvasProps {
  config: RocketAscentSimulationConfig;
}

export const RocketAscentCanvas: React.FC<RocketAscentCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos
  const tBurn = config.burnTime ?? 60.0; // 60 s de combustión
  const aBurn = config.burnAcceleration ?? 19.5; // a = 19.5 m/s²
  const g = config.gravity ?? 10.0; // g = 10 m/s²

  // Cinemática en el instante de agotamiento de combustible t = 60 s:
  // v1 = aBurn * tBurn = 19.5 * 60 = 1170 m/s
  // y1 = 0.5 * aBurn * tBurn^2 = 0.5 * 19.5 * 3600 = 35100 m
  const vBurnout = aBurn * tBurn; // 1170 m/s
  const yBurnout = 0.5 * aBurn * tBurn * tBurn; // 35100 m

  // Tiempo adicional de subida hasta anularse la velocidad:
  // tSub = vBurnout / g = 1170 / 10 = 117 s
  // tApex = 60 + 117 = 177 s
  const tApex = tBurn + vBurnout / g; // 177.0 s

  // Altura máxima alcanzada (apogeo):
  // deltaY = vBurnout^2 / (2 * g) = 1170^2 / 20 = 68445 m
  // hMax = 35100 + 68445 = 103545 m (103.545 km)
  const hMax = yBurnout + (vBurnout * vBurnout) / (2 * g); // 103545 m

  // Tiempo de caída libre desde hMax hasta el suelo (y = 0):
  // hMax = 0.5 * g * tFall^2 => tFall = sqrt(2 * hMax / g) = sqrt(20709) ≈ 143.906 s
  // tTotal = 177 + 143.906 ≈ 320.906 s
  const tFallFromApex = Math.sqrt((2 * hMax) / g);
  const tTotal = tApex + tFallFromApex; // ~320.906 s

  const tSimMax = 330.0;

  // Estado
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graph_y'>('scenario');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(5); // 5x por defecto para recorrer 320s con fluidez

  // Cálculo del estado cinemático instantáneo
  const rocketState = useMemo(() => {
    let y = 0;
    let v = 0;
    let a = 0;
    let phase: 'ready' | 'burn' | 'coasting' | 'falling' | 'ground' = 'ready';

    if (t <= 0) {
      // Reposo absoluto en plataforma de despegue
      a = 0;
      v = 0;
      y = 0;
      phase = 'ready';
    } else if (t <= tBurn) {
      // Fase 1: Motor encendido (MRUV acelerado)
      a = aBurn;
      v = aBurn * t;
      y = 0.5 * aBurn * t * t;
      phase = 'burn';
    } else if (t <= tApex) {
      // Fase 2: Vuelo libre ascendente (MRUV bajo gravedad)
      a = -g;
      const dt = t - tBurn;
      v = vBurnout - g * dt;
      y = yBurnout + vBurnout * dt - 0.5 * g * dt * dt;
      phase = 'coasting';
    } else if (t <= tTotal) {
      // Fase 3: Vuelo libre descendente (caída libre)
      a = -g;
      const dtApex = t - tApex;
      v = -g * dtApex;
      y = Math.max(0, hMax - 0.5 * g * dtApex * dtApex);
      phase = 'falling';
    } else {
      // Impacto en tierra
      a = 0;
      v = 0;
      y = 0;
      phase = 'ground';
    }

    return { y, v, a, phase };
  }, [t, tBurn, aBurn, g, vBurnout, yBurnout, tApex, hMax, tTotal]);

  // Bucle de animación (solo corre mientras está en Play)
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp: number | null = null;

    const loop = (timestamp: number) => {
      if (lastStamp === null) lastStamp = timestamp;
      const dt = (timestamp - lastStamp) / 1000;
      lastStamp = timestamp;

      setT((prev) => {
        const next = prev + dt * playbackSpeed;
        if (next >= tSimMax) {
          setIsPlaying(false);
          return tSimMax;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed]);

  // Dibujado del canvas de lanzamiento vertical y atmósfera
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'scenario') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    const w = rect.width;
    const h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isCompact = w < 460;
    const groundPy = h - 48;
    const topPy = 44;
    const flightH = groundPy - topPy;

    const toPy = (altMeters: number) => groundPy - (Math.min(altMeters, hMax) / hMax) * flightH;

    // 1. Fondo atmosférico dual Claro/Oscuro
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (isDark) {
      skyGrad.addColorStop(0, '#020308');
      skyGrad.addColorStop(0.22, '#070b19');
      skyGrad.addColorStop(0.45, '#131b38');
      skyGrad.addColorStop(0.72, '#1e3a8a');
      skyGrad.addColorStop(0.92, '#0369a1');
      skyGrad.addColorStop(1, '#0c4a6e');
    } else {
      skyGrad.addColorStop(0, '#e2e8f0');
      skyGrad.addColorStop(0.25, '#e0f2fe');
      skyGrad.addColorStop(0.65, '#bae6fd');
      skyGrad.addColorStop(1, '#7dd3fc');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    if (isDark) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      for (let i = 0; i < 55; i++) {
        const starX = (Math.sin(i * 193) * 0.5 + 0.5) * w;
        const starY = (Math.cos(i * 73) * 0.5 + 0.5) * (groundPy * 0.45);
        const starR = i % 3 === 0 ? 1.4 : 0.8;
        ctx.beginPath();
        ctx.arc(starX, starY, starR, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Curvatura terrestre
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, h * 3.5, h * 3, Math.PI * 1.35, Math.PI * 1.65);
    ctx.stroke();
    ctx.restore();

    // Capas Atmosféricas (separadas; 103.545 km encima de su línea, 100 km debajo de la suya)
    const layers = isCompact
      ? [
          { altKm: 0, label: '0 km', color: isDark ? '#10b981' : '#047857', key: true, below: false },
          { altKm: 35.1, label: '35,1 km (Fin comb.)', color: isDark ? '#f59e0b' : '#b45309', key: true, below: false },
          { altKm: 85, label: '85 km (Mesosfera)', color: isDark ? '#c084fc' : '#6d28d9', key: false, below: false },
          { altKm: 100, label: '100 km (Kármán)', color: isDark ? '#f472b6' : '#be185d', key: true, below: true },
          { altKm: 103.545, label: 'h máx = 103,55 km', color: isDark ? '#fb7185' : '#be123c', key: true, below: false },
        ]
      : [
          { altKm: 0, label: '0 km (Suelo / Plataforma)', color: isDark ? '#10b981' : '#047857', key: true, below: false },
          { altKm: 12, label: '12 km (Límite Troposfera)', color: isDark ? '#7dd3fc' : '#0369a1', key: false, below: false },
          { altKm: 35.1, label: '35,1 km (Fin comb.: v = 1170 m/s)', color: isDark ? '#f59e0b' : '#b45309', key: true, below: false },
          { altKm: 50, label: '50 km (Límite Estratosfera)', color: isDark ? '#a5b4fc' : '#4338ca', key: false, below: false },
          { altKm: 85, label: '85 km (Límite Mesosfera)', color: isDark ? '#c084fc' : '#6d28d9', key: false, below: false },
          { altKm: 100, label: '100 km (Línea de Kármán - Espacio)', color: isDark ? '#f472b6' : '#be185d', key: true, below: true },
          { altKm: 103.545, label: 'h máx = 103,55 km (Apogeo t = 177 s)', color: isDark ? '#fb7185' : '#be123c', key: true, below: false },
        ];

    const lineLeft = isCompact ? 10 : 20;
    const lineRight = w - (isCompact ? 10 : 20);

    layers.forEach((l) => {
      const py = toPy(l.altKm * 1000);
      ctx.strokeStyle = l.key ? l.color : isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(51, 65, 85, 0.25)';
      ctx.lineWidth = l.key ? 1.5 : 1;
      if (l.key) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(lineLeft, py);
      ctx.lineTo(lineRight, py);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = l.color;
      ctx.font = l.key ? (isCompact ? 'bold 9px monospace' : 'bold 10px monospace') : '9px monospace';
      ctx.textAlign = 'left';
      const ly = l.below ? Math.min(groundPy - 12, py + 12) : Math.max(16, py - 5);
      ctx.fillText(l.label, lineLeft + 4, ly);
    });

    // 2. Plataforma de Lanzamiento en Tierra (y = 0)
    ctx.fillStyle = isDark ? '#1e293b' : '#334155';
    ctx.fillRect(0, groundPy, w, h - groundPy);
    ctx.fillStyle = '#059669';
    ctx.fillRect(0, groundPy - 3, w, 4);

    // Torre de servicio a la derecha para no cruzar textos izquierdos
    const padX = isCompact ? Math.round(w * 0.58) : Math.round(w * 0.68);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(padX - 30, groundPy - 42, 14, 42);
    for (let diag = groundPy - 42; diag < groundPy; diag += 10) {
      ctx.beginPath();
      ctx.moveTo(padX - 30, diag);
      ctx.lineTo(padX - 16, diag + 10);
      ctx.stroke();
    }
    ctx.fillStyle = '#475569';
    ctx.fillRect(padX - 16, groundPy - 8, 32, 8);

    // 3. Posición vertical del cohete
    const rocketPy = Math.max(topPy + 6, toPy(rocketState.y));
    const rocketPx = padX;

    // Estela de humo y fuego
    if (t > 0 && rocketState.phase !== 'ground') {
      const trailGrad = ctx.createLinearGradient(rocketPx, rocketPy, rocketPx, groundPy);
      if (rocketState.phase === 'burn') {
        trailGrad.addColorStop(0, 'rgba(249, 115, 22, 0.9)');
        trailGrad.addColorStop(0.3, 'rgba(234, 179, 8, 0.6)');
        trailGrad.addColorStop(0.8, 'rgba(255, 255, 255, 0.3)');
        trailGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        trailGrad.addColorStop(0, 'rgba(148, 163, 184, 0.45)');
        trailGrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
      }
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = rocketState.phase === 'burn' ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(rocketPx, groundPy - 10);
      ctx.lineTo(rocketPx, rocketPy + 15);
      ctx.stroke();
    }

    drawRealisticRocket(ctx, rocketPx, rocketPy, rocketState.v, rocketState.phase, t, w, groundPy);

    // Pulso / Halo en eventos clave
    if (Math.abs(t - tBurn) < 1.5) {
      drawEventGlow(
        ctx,
        rocketPx,
        rocketPy,
        isDark ? '#f59e0b' : '#b45309',
        isCompact ? 'Fin comb. (60s)' : '¡Fin de combustible! (60s, 35,1 km)',
        w,
        groundPy
      );
    } else if (Math.abs(t - tApex) < 2.0) {
      drawEventGlow(
        ctx,
        rocketPx,
        rocketPy,
        isDark ? '#fb7185' : '#be123c',
        isCompact ? 'Apogeo 103,5km' : '¡APOGEO! h = 103 545 m (177s)',
        w,
        groundPy
      );
    } else if (Math.abs(t - tTotal) < 2.0) {
      drawEventGlow(
        ctx,
        rocketPx,
        groundPy,
        isDark ? '#34d399' : '#047857',
        isCompact ? 'Impacto (320,9s)' : '¡Impacto en suelo! (320,9 s)',
        w,
        groundPy
      );
    }
  }, [t, rocketState, tBurn, tApex, tTotal, hMax, activeTab, isDark, resizeTick]);

  // Dibujado del halo y cartel de evento
  const drawEventGlow = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    text: string,
    canvasW: number,
    groundPy: number
  ) => {
    ctx.save();
    const glow = ctx.createRadialGradient(x, y, 5, x, y, 50);
    glow.addColorStop(0, `${color}66`);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 50, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.font = canvasW < 440 ? 'bold 10px system-ui' : 'bold 11.5px system-ui';
    ctx.textAlign = 'center';
    const tw = ctx.measureText(text).width;
    const cx = Math.max(tw / 2 + 8, Math.min(canvasW - tw / 2 - 8, x));
    const cy = Math.max(20, Math.min(groundPy - 16, y - 30));
    ctx.fillText(text, cx, cy);
    ctx.restore();
  };

  // Cohete realista vectorial
  const drawRealisticRocket = (
    ctx: CanvasRenderingContext2D,
    px: number,
    py: number,
    v: number,
    phase: 'ready' | 'burn' | 'coasting' | 'falling' | 'ground',
    time: number,
    canvasW: number,
    groundPy: number
  ) => {
    ctx.save();
    ctx.translate(px, py);

    // Orientación aerodinámica:
    // Subiendo o vértice: apunta hacia arriba (0 rad)
    // Cabeceo suave alrededor del apogeo (tApex ± 3 s)
    // Cayendo: invertido hacia abajo (π rad)
    let rotAngle = 0;
    if (time > tApex - 3 && time < tApex + 3) {
      const progress = (time - (tApex - 3)) / 6;
      rotAngle = progress * Math.PI;
    } else if (time >= tApex + 3) {
      rotAngle = Math.PI;
    }
    ctx.rotate(rotAngle);

    const bodyW = 12;
    const bodyH = 36;

    // Llamarada del motor activa sólo en fase 'burn'
    if (phase === 'burn') {
      const flameLen = 22 + Math.sin(Date.now() / 30) * 6;

      // Llamarada exterior naranja
      const flameGrad = ctx.createLinearGradient(0, bodyH / 2, 0, bodyH / 2 + flameLen);
      flameGrad.addColorStop(0, '#f97316');
      flameGrad.addColorStop(0.5, '#eab308');
      flameGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(-bodyW * 0.45, bodyH / 2);
      ctx.lineTo(bodyW * 0.45, bodyH / 2);
      ctx.lineTo(0, bodyH / 2 + flameLen);
      ctx.closePath();
      ctx.fill();

      // Núcleo brillante azul/blanco
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-bodyW * 0.2, bodyH / 2);
      ctx.lineTo(bodyW * 0.2, bodyH / 2);
      ctx.lineTo(0, bodyH / 2 + flameLen * 0.45);
      ctx.closePath();
      ctx.fill();
    }

    // Fuselaje principal (aluminio blanco metálico con sombras)
    const fuseGrad = ctx.createLinearGradient(-bodyW / 2, 0, bodyW / 2, 0);
    fuseGrad.addColorStop(0, '#94a3b8');
    fuseGrad.addColorStop(0.3, '#f8fafc');
    fuseGrad.addColorStop(0.8, '#cbd5e1');
    fuseGrad.addColorStop(1, '#64748b');
    ctx.fillStyle = fuseGrad;

    // Cuerpo cilíndrico
    ctx.fillRect(-bodyW / 2, -bodyH / 2 + 10, bodyW, bodyH - 10);

    // Cono de la ojiva superior
    ctx.fillStyle = '#ef4444'; // Cúpula roja
    ctx.beginPath();
    ctx.moveTo(-bodyW / 2, -bodyH / 2 + 10);
    ctx.lineTo(bodyW / 2, -bodyH / 2 + 10);
    ctx.lineTo(0, -bodyH / 2 - 4);
    ctx.closePath();
    ctx.fill();

    // Aletas estabilizadoras laterales
    ctx.fillStyle = '#dc2626';
    // Aleta izquierda
    ctx.beginPath();
    ctx.moveTo(-bodyW / 2, bodyH / 2 - 12);
    ctx.lineTo(-bodyW / 2 - 8, bodyH / 2 + 2);
    ctx.lineTo(-bodyW / 2, bodyH / 2 - 2);
    ctx.closePath();
    ctx.fill();
    // Aleta derecha
    ctx.beginPath();
    ctx.moveTo(bodyW / 2, bodyH / 2 - 12);
    ctx.lineTo(bodyW / 2 + 8, bodyH / 2 + 2);
    ctx.lineTo(bodyW / 2, bodyH / 2 - 2);
    ctx.closePath();
    ctx.fill();

    // Tobera del motor inferior
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(-bodyW * 0.35, bodyH / 2);
    ctx.lineTo(bodyW * 0.35, bodyH / 2);
    ctx.lineTo(bodyW * 0.45, bodyH / 2 + 4);
    ctx.lineTo(-bodyW * 0.45, bodyH / 2 + 4);
    ctx.closePath();
    ctx.fill();

    // Restaurar transformaciones para etiquetas
    ctx.restore();
    ctx.save();
    ctx.translate(px, py);

    // Etiqueta lateral con altitud y velocidad (en lado derecho si entra, sino izquierdo para no salirse)
    ctx.restore();
    ctx.save();
    const altTxt = `y = ${(rocketState.y / 1000).toFixed(2)} km`;
    const velTxt = `v = ${v.toFixed(0)} m/s`;
    ctx.font = 'bold 10px monospace';
    const maxW = Math.max(ctx.measureText(altTxt).width, ctx.measureText(velTxt).width);
    const fitsRight = px + 18 + maxW <= canvasW - 8;
    const nearTowerLeft = !fitsRight && py >= groundPy - 56;
    const lblX = fitsRight ? px + 18 : nearTowerLeft ? px - 36 : px - 18;
    const lblAlign = fitsRight ? 'left' : 'right';
    const safeY = Math.max(28, Math.min(groundPy - 18, py));

    ctx.textAlign = lblAlign;
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText(altTxt, lblX, safeY - 4);
    ctx.fillStyle = v >= 0 ? (isDark ? '#34d399' : '#047857') : isDark ? '#f87171' : '#b91c1c';
    ctx.font = 'bold 9.5px monospace';
    ctx.fillText(velTxt, lblX, safeY + 9);

    ctx.restore();
  };
  return (
    <div className="w-full bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
      {/* Cabecera con selector de Pestañas */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Ascenso de Cohete: Fase Propulsada y Tiro Vertical Libre
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Fase 1: a = 19,5 m/s² (1 min) | Fase 2: Partícula libre con g = 10 m/s² | h<sub>máx</sub> = 103 545 m
          </p>
        </div>

        {/* Botones de Pestañas */}
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('scenario')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'scenario'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              🚀 Escenario de Vuelo
            </button>
            <button
              onClick={() => setActiveTab('graph_y')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graph_y'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              📈 Gráfica Altura y(t)
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'scenario' ? (
        <div className="flex flex-col gap-3">
          {/* Insignias de fase y capa atmosférica fuera del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/85 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-mono"
          >
            <div>
              {rocketState.phase === 'ready' ? (
                <span className="text-slate-700 dark:text-slate-300 font-semibold flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400 shrink-0" />
                  Listo para despegue (Plataforma de lanzamiento)
                </span>
              ) : rocketState.phase === 'burn' ? (
                <span className="text-amber-700 dark:text-amber-300 font-semibold flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 animate-bounce shrink-0" />
                  Fase 1: Propulsión activa (a = +19,5 m/s²)
                </span>
              ) : rocketState.phase === 'coasting' ? (
                <span className="text-sky-700 dark:text-cyan-300 font-semibold flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400 shrink-0" />
                  Fase 2: Ascenso inercial libre (a = -10 m/s²)
                </span>
              ) : rocketState.phase === 'falling' ? (
                <span className="text-rose-700 dark:text-rose-300 font-semibold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400 shrink-0" />
                  Fase 3: Caída libre balística (a = -10 m/s²)
                </span>
              ) : (
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                  Fin del Vuelo: Impacto en Tierra
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 text-sky-700 dark:text-cyan-300 font-semibold">
              <Globe className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400 shrink-0" />
              <span>
                {rocketState.y < 12000
                  ? 'Troposfera'
                  : rocketState.y < 50000
                  ? 'Estratosfera'
                  : rocketState.y < 85000
                  ? 'Mesosfera'
                  : rocketState.y < 100000
                  ? 'Termosfera'
                  : 'Espacio Exterior (Kármán)'}
              </span>
            </div>
          </div>

          {/* Canvas */}
          <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#060a14] transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Telemetría */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-cyan-500/30">
              <span className="text-[11px] font-semibold text-sky-700 dark:text-cyan-400 block mb-1">
                🏔️ Altitud y
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div className="text-base font-bold text-sky-700 dark:text-cyan-300">
                  {(rocketState.y / 1000).toFixed(2)} km
                </div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">{rocketState.y.toFixed(0)} m</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-amber-500/30">
              <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 block mb-1">
                ⚡ Velocidad v
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div className="text-base font-bold text-amber-700 dark:text-amber-300">
                  {rocketState.v.toFixed(1)} m/s
                </div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">
                  {(rocketState.v * 3.6).toFixed(0)} km/h (Mach {(Math.abs(rocketState.v) / 340).toFixed(1)})
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-purple-500/30">
              <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-400 block mb-1">
                🚀 Aceleración a
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div className="text-base font-bold text-purple-700 dark:text-purple-300">
                  {rocketState.a > 0 ? `+${rocketState.a.toFixed(1)}` : rocketState.a.toFixed(1)} m/s²
                </div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">
                  {rocketState.phase === 'ready'
                    ? 'En reposo en plataforma'
                    : rocketState.phase === 'burn'
                    ? 'Motor encendido'
                    : 'Gravedad pura g = 10'}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-emerald-500/30">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 block mb-1">
                ⏱️ Tiempo de Vuelo
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div className="text-base font-bold text-emerald-700 dark:text-emerald-300">{t.toFixed(1)} s</div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">
                  {Math.floor(t / 60)}m {Math.floor(t % 60)}s (Total: 320,9 s)
                </div>
              </div>
            </div>
          </div>

          {/* Controles de Reproducción y Saltos Clave */}
          <div className="flex flex-col gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md hover:shadow-cyan-500/20"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? 'Pausar' : 'Simular'}
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(0);
                  }}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                  title="Reiniciar a t = 0"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setPlaybackSpeed(
                      playbackSpeed === 1 ? 5 : playbackSpeed === 5 ? 10 : playbackSpeed === 10 ? 20 : 1
                    )
                  }
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold"
                  title="Velocidad de reproducción"
                >
                  {playbackSpeed}x
                </button>
              </div>

              {/* Botones de Salto Directo a Hitos */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => {
                    setT(0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
                >
                  t = 0 s
                </button>
                <button
                  onClick={() => {
                    setT(tBurn);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 dark:hover:bg-amber-900 border border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  🔥 t = 60 s (Fin combustible)
                </button>
                <button
                  onClick={() => {
                    setT(tApex);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900 border border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  🚀 t = 177 s (Apogeo máx)
                </button>
                <button
                  onClick={() => {
                    setT(tTotal);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  💥 t = 320,9 s (Impacto)
                </button>
              </div>
            </div>

            {/* Slider de tiempo */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">0s</span>
              <input
                type="range"
                min={0}
                max={tSimMax}
                step={0.5}
                value={t}
                onChange={(e) => {
                  setT(parseFloat(e.target.value));
                  setIsPlaying(false);
                }}
                className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{tSimMax}s</span>
            </div>
          </div>
        </div>
      ) : (
        /* Gráfico Oficial Altura y(t) */
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Oficial Cartesiano: Altura y(t) vs Tiempo',
              xLabel: 't (s)',
              yLabel: 'Altura y (m)',
              tMin: 0,
              tMax: 330,
              yMin: 0,
              yMax: 110000,
              curves: [
                {
                  id: 'rocket_height',
                  name: 'Altura del Cohete y(t)',
                  color: '#38bdf8',
                  katexFormula: 'y(t)',
                  fn: (time: number) => {
                    if (time <= 60) {
                      return 0.5 * 19.5 * time * time;
                    } else if (time <= 177) {
                      const dt = time - 60;
                      return 35100 + 1170 * dt - 5 * dt * dt;
                    } else if (time <= 320.906) {
                      const dtApex = time - 177;
                      return Math.max(0, 103545 - 5 * dtApex * dtApex);
                    }
                    return 0;
                  },
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Despegue desde el reposo (0s, 0m)',
                  color: '#10b981',
                },
                {
                  t: 60,
                  val: 35100,
                  label: '🔥 Fin comb. (60s, 35,1 km)',
                  color: '#f59e0b',
                },
                {
                  t: 177,
                  val: 103545,
                  label: '🚀 Apogeo (177s, 103,5 km)',
                  color: '#f43f5e',
                },
                {
                  t: 320.9,
                  val: 0,
                  label: '💥 Caída al suelo (320,9s, 0m)',
                  color: '#34d399',
                },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
