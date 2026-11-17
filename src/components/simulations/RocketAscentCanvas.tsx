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

  // Bucle de animación
  useEffect(() => {
    let animId: number;
    let lastStamp: number | null = null;

    const loop = (timestamp: number) => {
      if (lastStamp === null) lastStamp = timestamp;
      const dt = (timestamp - lastStamp) / 1000;
      lastStamp = timestamp;

      if (isPlaying) {
        setT((prev) => {
          const next = prev + dt * playbackSpeed;
          if (next >= tSimMax) {
            setIsPlaying(false);
            return tSimMax;
          }
          return next;
        });
      }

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

    // Bounding Box vertical:
    // Suelo y = 0 en Y = h - 65px
    // Apogeo y = 103545m en Y = 70px
    const groundPy = h - 60;
    const topPy = 65;
    const flightH = groundPy - topPy;

    // Convertidor de altitud en metros a píxeles Y
    const toPy = (altMeters: number) => groundPy - (Math.min(altMeters, hMax) / hMax) * flightH;

    // 1. Fondo de la atmósfera según la altitud del cohete
    // Gradiente dinámico vertical que simula las capas de la Tierra
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, isDark ? '#020308' : '#f8fafc'); // Espacio exterior (negro estrellado)
    skyGrad.addColorStop(0.2, isDark ? '#070b19' : '#f8fafc'); // Termosfera
    skyGrad.addColorStop(0.45, isDark ? '#131b38' : '#f1f5f9'); // Mesosfera
    skyGrad.addColorStop(0.7, '#1e3a8a'); // Estratosfera
    skyGrad.addColorStop(0.9, '#38bdf8'); // Troposfera
    skyGrad.addColorStop(1, '#bae6fd'); // Aire cerca del suelo
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Estrellas en el espacio superior (Y < flightH * 0.45)
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 60; i++) {
      const starX = (Math.sin(i * 193) * 0.5 + 0.5) * w;
      const starY = (Math.cos(i * 73) * 0.5 + 0.5) * (groundPy * 0.48);
      const starR = (i % 3 === 0 ? 1.5 : 0.8) * (Math.sin(Date.now() / 400 + i) * 0.3 + 0.7);
      ctx.beginPath();
      ctx.arc(starX, starY, Math.max(0.5, starR), 0, Math.PI * 2);
      ctx.fill();
    }

    // Curvatura terrestre visible en la estratosfera y espacio
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, h * 3.5, h * 3, Math.PI * 1.35, Math.PI * 1.65);
    ctx.stroke();
    ctx.restore();

    // Capas Atmosféricas marcadas con líneas horizontales punteadas
    const layers = [
      { altKm: 0, label: '0 km (Suelo / Plataforma)', color: '#10b981' },
      { altKm: 12, label: '12 km (Límite Troposfera)', color: '#38bdf8' },
      { altKm: 35.1, label: '35,1 km (Fin Combustible: v = 1170 m/s)', color: '#f59e0b', key: true },
      { altKm: 50, label: '50 km (Límite Estratosfera)', color: '#818cf8' },
      { altKm: 85, label: '85 km (Límite Mesosfera)', color: '#c084fc' },
      { altKm: 100, label: '100 km (Línea de Kármán - Límite del Espacio)', color: '#ec4899', key: true },
      { altKm: 103.545, label: 'h_máx = 103,55 km (Apogeo t = 177 s)', color: '#f43f5e', key: true },
    ];

    layers.forEach((l) => {
      const py = toPy(l.altKm * 1000);
      ctx.strokeStyle = l.key ? l.color : 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = l.key ? 1.5 : 1;
      if (l.key) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(35, py);
      ctx.lineTo(w - 35, py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Etiqueta lateral
      ctx.fillStyle = l.key ? l.color : 'rgba(226, 232, 240, 0.7)';
      ctx.font = l.key ? 'bold 10px monospace' : '9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(l.label, 45, py - 4);
    });

    // 2. Plataforma de Lanzamiento en Tierra (y = 0)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, groundPy, w, h - groundPy);
    // Superficie de césped / base
    ctx.fillStyle = '#059669';
    ctx.fillRect(0, groundPy - 3, w, 4);

    // Torre de servicio / Gantry
    const padX = w * 0.48;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    // Estructura reticulada
    ctx.strokeRect(padX - 35, groundPy - 45, 16, 45);
    for (let diag = groundPy - 45; diag < groundPy; diag += 10) {
      ctx.beginPath();
      ctx.moveTo(padX - 35, diag);
      ctx.lineTo(padX - 19, diag + 10);
      ctx.stroke();
    }
    // Deflector de llamas
    ctx.fillStyle = '#334155';
    ctx.fillRect(padX - 18, groundPy - 8, 36, 8);

    // 3. Posición vertical del cohete
    const rocketPy = toPy(rocketState.y);
    const rocketPx = padX;

    // Estela de humo y fuego (Trail vertical)
    if (t > 0 && rocketState.phase !== 'ground') {
      const trailGrad = ctx.createLinearGradient(rocketPx, rocketPy, rocketPx, groundPy);
      if (rocketState.phase === 'burn') {
        trailGrad.addColorStop(0, 'rgba(249, 115, 22, 0.9)');
        trailGrad.addColorStop(0.3, 'rgba(234, 179, 8, 0.6)');
        trailGrad.addColorStop(0.8, 'rgba(255, 255, 255, 0.3)');
        trailGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        trailGrad.addColorStop(0, 'rgba(148, 163, 184, 0.4)');
        trailGrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
      }
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = rocketState.phase === 'burn' ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(rocketPx, groundPy - 10);
      ctx.lineTo(rocketPx, rocketPy + 15);
      ctx.stroke();
    }

    // Dibujar Cohete Vectorial Realista
    drawRealisticRocket(
      ctx,
      rocketPx,
      rocketPy,
      rocketState.v,
      rocketState.phase,
      t
    );

    // Pulso / Halo en eventos clave
    if (Math.abs(t - tBurn) < 1.5) {
      // Evento: Fin de combustión
      drawEventGlow(ctx, rocketPx, rocketPy, '#f59e0b', '¡Fin de combustible! (t = 60s, y = 35,1 km)');
    } else if (Math.abs(t - tApex) < 2.0) {
      // Evento: Apogeo
      drawEventGlow(ctx, rocketPx, rocketPy, '#f43f5e', '¡APOGEO MÁXIMO! h = 103545 m (t = 177s)');
    } else if (Math.abs(t - tTotal) < 2.0) {
      // Evento: Impacto en tierra
      drawEventGlow(ctx, rocketPx, groundPy, '#34d399', '¡Impacto en el suelo! (t = 320,9 s)');
    }
  }, [t, rocketState, tBurn, tApex, tTotal, hMax, activeTab, isDark, resizeTick]);

  // Dibujado del halo y cartel de evento
  const drawEventGlow = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    text: string
  ) => {
    ctx.save();
    const pulse = Math.sin(Date.now() / 120) * 0.3 + 0.7;
    const glow = ctx.createRadialGradient(x, y, 5, x, y, 55);
    glow.addColorStop(0, `${color}99`);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 55, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.font = 'bold 12px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(text, x, y - 28);
    ctx.restore();
  };

  // Cohete realista vectorial
  const drawRealisticRocket = (
    ctx: CanvasRenderingContext2D,
    px: number,
    py: number,
    v: number,
    phase: 'ready' | 'burn' | 'coasting' | 'falling' | 'ground',
    time: number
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

    // Etiqueta lateral con altitud y velocidad
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`y = ${(rocketState.y / 1000).toFixed(2)} km`, 18, -4);
    ctx.fillStyle = v >= 0 ? '#34d399' : '#f87171';
    ctx.font = '9px monospace';
    ctx.fillText(`v = ${v.toFixed(0)} m/s`, 18, 9);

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
            Fase 1: a = 19,5 m/s² (1 min) | Fase 2: Partícula libre con g = 10 m/s² | h_máx = 103545 m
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
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-200'
              }`}
            >
              🚀 Escenario de Vuelo
            </button>
            <button
              onClick={() => setActiveTab('graph_y')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graph_y'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-200'
              }`}
            >
              📈 Gráfica Altura y(t)
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'scenario' ? (
        <div className="flex flex-col gap-4">
          {/* Canvas */}
          <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#060a14] transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Insignia de fase del vuelo */}
            <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700/60 text-xs font-mono text-slate-700 dark:text-slate-300 shadow-lg">
              {rocketState.phase === 'ready' ? (
                <span className="text-slate-700 dark:text-slate-300 font-semibold flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
                  Listo para despegue (Plataforma de lanzamiento)
                </span>
              ) : rocketState.phase === 'burn' ? (
                <span className="text-amber-700 dark:text-amber-300 font-semibold flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 animate-bounce" />
                  Fase 1: Propulsión activa (a = +19,5 m/s²)
                </span>
              ) : rocketState.phase === 'coasting' ? (
                <span className="text-sky-700 dark:text-cyan-300 font-semibold flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
                  Fase 2: Ascenso inercial libre (a = -10 m/s²)
                </span>
              ) : rocketState.phase === 'falling' ? (
                <span className="text-rose-700 dark:text-rose-300 font-semibold flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400" />
                  Fase 3: Caída libre balística (a = -10 m/s²)
                </span>
              ) : (
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                  Fin del Vuelo: Impacto en Tierra
                </span>
              )}
            </div>

            {/* Insignia de capa atmosférica */}
            <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700/60 text-xs font-mono text-sky-700 dark:text-cyan-300 shadow-lg">
              <Globe className="w-3.5 h-3.5 inline mr-1 text-sky-700 dark:text-cyan-400" />
              {rocketState.y < 12000
                ? 'Troposfera'
                : rocketState.y < 50000
                ? 'Estratosfera'
                : rocketState.y < 85000
                ? 'Mesosfera'
                : rocketState.y < 100000
                ? 'Termosfera'
                : '🚀 Espacio Exterior (Línea de Kármán superada)'}
            </div>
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
                  className="px-2.5 py-1 rounded-lg bg-amber-950/60 hover:bg-amber-900 border border-amber-500/40 text-amber-700 dark:text-amber-300 text-xs font-bold transition-colors"
                >
                  🔥 t = 60 s (Fin combustible)
                </button>
                <button
                  onClick={() => {
                    setT(tApex);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs font-bold transition-colors"
                >
                  🚀 t = 177 s (Apogeo máx)
                </button>
                <button
                  onClick={() => {
                    setT(tTotal);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-colors"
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
                  label: '🔥 Agotamiento de combustible (60s, 35100m, v = 1170 m/s)',
                  color: '#f59e0b',
                },
                {
                  t: 177,
                  val: 103545,
                  label: '🚀 Apogeo y Altura Máxima (177s, 103545m)',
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
