import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BoatRiverCrossingSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Waves, Sparkles, Navigation } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface BoatRiverCrossingCanvasProps {
  config?: BoatRiverCrossingSimulationConfig;
}

type CrossingMode = 'still-water' | 'drift-crossing' | 'straight-crossing';

export const BoatRiverCrossingCanvas: React.FC<BoatRiverCrossingCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const riverWidth = config?.riverWidthM ?? 54; // 54 m
  const vBoat = config?.vBoatMs ?? 1.8; // 1.8 m/s
  const driftDistance = config?.driftDistanceM ?? 15; // 15 m

  // Cálculos canónicos oficiales
  const tStillWater = riverWidth / vBoat; // 30 s
  const tDrift = riverWidth / vBoat; // 30 s
  const vCurrent = driftDistance / tDrift; // 0.5 m/s

  // Cruce compensado hacia B:
  // sin(beta) = vCurrent / vBoat = 0.5 / 1.8 = 5/18 ≈ 0.2778
  const sinBeta = vCurrent / vBoat;
  const betaRad = Math.asin(sinBeta); // ≈ 0.2815 rad ≈ 16.13°
  const betaDeg = (betaRad * 180) / Math.PI; // 16.1°
  const vyCompensated = Math.sqrt(vBoat * vBoat - vCurrent * vCurrent); // ≈ 1.729 m/s
  const tCompensated = riverWidth / vyCompensated; // ≈ 31.23 s

  const [mode, setMode] = useState<CrossingMode>('drift-crossing');
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'trajectory-graph'>('scenario');

  // Tiempo máximo según el modo
  const currentMaxTime =
    mode === 'still-water' ? tStillWater : mode === 'drift-crossing' ? tDrift : tCompensated;

  // Estado cinemático según el modo
  const curT = Math.min(t, currentMaxTime);
  let boatX = 0;
  let boatY = 0;
  let aimAngleRad = 0; // 0 = hacia arriba (+Y)
  let vNetX = 0;
  let vNetY = 0;

  if (mode === 'still-water') {
    boatX = 0;
    boatY = vBoat * curT;
    aimAngleRad = 0;
    vNetX = 0;
    vNetY = vBoat;
  } else if (mode === 'drift-crossing') {
    boatX = vCurrent * curT;
    boatY = vBoat * curT;
    aimAngleRad = 0; // remero apunta al norte
    vNetX = vCurrent;
    vNetY = vBoat;
  } else if (mode === 'straight-crossing') {
    // remero apunta a la izquierda con ángulo beta
    boatX = 0;
    boatY = vyCompensated * curT;
    aimAngleRad = -betaRad; // hacia la izquierda (aguas arriba)
    vNetX = 0;
    vNetY = vyCompensated;
  }

  // Loop de animación continua
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * 1.5;
        if (next >= currentMaxTime) {
          setIsPlaying(false);
          return currentMaxTime;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, currentMaxTime]);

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

    // Mapeo métrico:
    // Y: 0 m (orilla A) a 54 m (orilla B)
    // X: de -20 m a +35 m
    const physXMin = -22;
    const physXMax = 38;
    const physYMin = -6;
    const physYMax = 60;

    const padLeft = 45;
    const padRight = 35;
    const padBottom = 45;
    const padTop = 35;

    const plotW = width - padLeft - padRight;
    const plotH = height - padBottom - padTop;

    const toScreenX = (xM: number) => padLeft + ((xM - physXMin) / (physXMax - physXMin)) * plotW;
    const toScreenY = (yM: number) => height - padBottom - ((yM - physYMin) / (physYMax - physYMin)) * plotH;

    const bankBottomY = toScreenY(0);
    const bankTopY = toScreenY(riverWidth);

    // 1. Río (Agua en movimiento)
    const waterGrad = ctx.createLinearGradient(0, bankTopY, 0, bankBottomY);
    waterGrad.addColorStop(0, '#0284c7');
    waterGrad.addColorStop(0.5, '#0369a1');
    waterGrad.addColorStop(1, '#075985');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, bankTopY, width, bankBottomY - bankTopY);

    // Ondas y flechas de corriente del agua
    if (mode !== 'still-water') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 1.5;
      const currentShift = (vCurrent * 25 * t) % 60;
      for (let yM = 10; yM < riverWidth; yM += 12) {
        const rowY = toScreenY(yM);
        for (let xM = physXMin; xM < physXMax; xM += 15) {
          const arrowX = toScreenX(xM) + currentShift;
          if (arrowX > 20 && arrowX < width - 20) {
            ctx.beginPath();
            ctx.moveTo(arrowX, rowY);
            ctx.lineTo(arrowX + 14, rowY);
            ctx.lineTo(arrowX + 10, rowY - 3);
            ctx.moveTo(arrowX + 14, rowY);
            ctx.lineTo(arrowX + 10, rowY + 3);
            ctx.stroke();
          }
        }
      }
    }

    // 2. Orilla Inferior (Punto A)
    ctx.fillStyle = '#14532d'; // Césped oscuro
    ctx.fillRect(0, bankBottomY, width, height - bankBottomY);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, bankBottomY);
    ctx.lineTo(width, bankBottomY);
    ctx.stroke();

    // 3. Orilla Superior (Puntos B y C)
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, 0, width, bankTopY);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, bankTopY);
    ctx.lineTo(width, bankTopY);
    ctx.stroke();

    // 4. PUNTOS CLAVE A, B, C
    const scrAX = toScreenX(0);
    const scrAY = bankBottomY;
    const scrBX = toScreenX(0);
    const scrBY = bankTopY;
    const scrCX = toScreenX(driftDistance);
    const scrCY = bankTopY;

    // Punto A (Partida)
    const isCompact = width < 440;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(scrAX, scrAY, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.font = isCompact ? 'bold 11px monospace' : 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A (0 m)', scrAX, scrAY + 30);

    // Punto B (Frente exacto) — alineado a la izquierda de B para no cruzarse con C
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(scrBX, scrBY, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'right';
    ctx.fillText(isCompact ? 'B (0,54)' : 'B (0, 54 m)', Math.max(76, scrBX - 6), scrBY - 10);

    // Punto C (Deriva 15 m) — alineado a la derecha de C para separar de B
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(scrCX, scrCY, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'left';
    const cLbl = isCompact ? 'C (+15,54)' : 'C (+15 m, 54 m)';
    const cTw = ctx.measureText(cLbl).width;
    ctx.fillText(cLbl, Math.min(width - cTw - 8, scrCX + 6), scrBY - 10);

    // Línea discontinua AB y BC
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(scrAX, scrAY);
    ctx.lineTo(scrBX, scrBY);
    ctx.lineTo(scrCX, scrCY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cota de distancia de deriva d = 15 m
    ctx.fillStyle = '#fcd34d';
    ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
    ctx.textAlign = 'center';
    const driftLbl = 'd = 15 m (deriva)';
    const driftTw = ctx.measureText(driftLbl).width;
    ctx.fillText(
      driftLbl,
      Math.max(driftTw / 2 + 8, Math.min(width - driftTw / 2 - 8, (scrBX + scrCX) / 2)),
      Math.max(14, scrBY - 26)
    );

    // 5. TRAYECTORIA HISTÓRICA DEL BOTE
    ctx.strokeStyle = mode === 'drift-crossing' ? '#f59e0b' : '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(scrAX, scrAY);
    ctx.lineTo(toScreenX(boatX), toScreenY(boatY));
    ctx.stroke();

    // 6. DIBUJAR BOTE CON REMERO
    const scrBoatX = toScreenX(boatX);
    const scrBoatY = toScreenY(boatY);

    ctx.save();
    ctx.translate(scrBoatX, scrBoatY);
    // Ángulo de orientación del bote: aimAngleRad (0 es hacia arriba)
    ctx.rotate(aimAngleRad);

    // Casco del bote
    ctx.fillStyle = '#b45309'; // Madera
    ctx.strokeStyle = isDark ? '#fef08a' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 18, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();

    // Remero
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, 2 * Math.PI);
    ctx.fill();

    // Remos
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(14, 0);
    ctx.stroke();

    ctx.restore();

    // 7. TRIÁNGULO DE VELOCIDADES EN PANTALLA
    // Vector de velocidad del bote respecto al agua (vb/a = 1.8 m/s en dirección del remado)
    const arrowScale = 22;
    const vBoatScrX = scrBoatX + vBoat * arrowScale * Math.sin(aimAngleRad);
    const vBoatScrY = scrBoatY - vBoat * arrowScale * Math.cos(aimAngleRad);

    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(scrBoatX, scrBoatY);
    ctx.lineTo(vBoatScrX, vBoatScrY);
    ctx.stroke();

    // Vector de corriente (vc = 0.5 m/s horizontal a la derecha)
    if (mode !== 'still-water') {
      const vCurrEndX = vBoatScrX + vCurrent * arrowScale;
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vBoatScrX, vBoatScrY);
      ctx.lineTo(vCurrEndX, vBoatScrY);
      ctx.stroke();

      // Vector neto resultante respecto de Tierra
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(scrBoatX, scrBoatY);
      ctx.lineTo(vCurrEndX, vBoatScrY);
      ctx.stroke();
    }
  }, [t, mode, activeTab, boatX, boatY, aimAngleRad, vBoat, vCurrent, riverWidth, driftDistance, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setT(0);
  };

  const handleJumpToEnd = () => {
    setIsPlaying(false);
    setT(currentMaxTime);
  };
  return (
    <div className="w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 text-slate-900 dark:text-slate-100 shadow-xl space-y-5">
      {/* Cabecera y Selector de Vista */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
              <Waves className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Cruce de Río con Corriente y Deriva
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Ancho a = 54 m • Bote vb = 1,8 m/s • Corriente vc = 0,5 m/s • Deriva d = 15 m
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Escenario Fluvial 1:1
          </button>
          <button
            onClick={() => setActiveTab('trajectory-graph')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'trajectory-graph'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Trayectoria Y(X)
          </button>
        </div>
      </div>

      {/* Selector de Modo de Cruce (Incisos a, b/c/d, e) */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5 mr-1">
          <Navigation className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
          Régimen de Cruce:
        </span>
        <button
          onClick={() => {
            setMode('still-water');
            setT(0);
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            mode === 'still-water'
              ? 'bg-sky-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-750'
          }`}
        >
          a) Agua en Reposo (t = 30 s)
        </button>
        <button
          onClick={() => {
            setMode('drift-crossing');
            setT(0);
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            mode === 'drift-crossing'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-750'
          }`}
        >
          b-d) Perpendicular con Deriva a C (t = 30 s, d = 15 m)
        </button>
        <button
          onClick={() => {
            setMode('straight-crossing');
            setT(0);
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            mode === 'straight-crossing'
              ? 'bg-emerald-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-750'
          }`}
        >
          e) Rumbo Compensado a B (β = 16,1°, t = 31,2 s)
        </button>
      </div>

      {/* Visualización */}
      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Telemetría fuera del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-sky-500/40 font-mono text-xs text-sky-700 dark:text-sky-400">
              t: {curT.toFixed(1)} / {currentMaxTime.toFixed(1)} s
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/60 font-mono text-xs text-slate-700 dark:text-slate-300">
              Pos: ({boatX.toFixed(1)} m, {boatY.toFixed(1)} m)
            </span>
            {mode === 'straight-crossing' && (
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-500/40 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                Rumbo: β = 16,1° aguas arriba
              </span>
            )}
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      ) : (
        <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Trayectoria Espacial en el Río Y(X) para Ambos Métodos de Cruce',
              xLabel: 'Desplazamiento Horizontal X (m)',
              yLabel: 'Ancho del Río Y (m)',
              tMin: -5,
              tMax: 20,
              yMin: 0,
              yMax: 60,
              curves: [
                {
                  id: 'cruce-deriva',
                  name: 'Deriva hacia C: Y = (1,8 / 0,5) · X = 3,6 · X',
                  color: '#f59e0b',
                  fn: (x) => 3.6 * x,
                  katexFormula: 'Y(X) = 3{,}6 \\cdot X \\quad (0 \\le X \\le 15\\text{ m})',
                },
                {
                  id: 'cruce-recto',
                  name: 'Cruce compensado a B: X = 0 constante',
                  color: '#10b981',
                  fn: () => 54,
                  katexFormula: 'X = 0, \\quad 0 \\le Y \\le 54\\text{ m}',
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: 'Origen A (0m, 0m)', color: '#38bdf8' },
                { t: 0, val: 54, label: 'Destino B (0m, 54m)', color: '#10b981' },
                { t: 15, val: 54, label: 'Llegada C (15m, 54m)', color: '#f59e0b' },
              ],
            }}
          />
        </div>
      )}

      {/* Controles y Scrubber */}
      <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Zarpar Bote'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1 text-xs"
              title="Reiniciar cruce"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>

            <button
              onClick={handleJumpToEnd}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sky-700 dark:text-sky-400 border border-sky-500/30 font-medium text-xs transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Saltar a la Otra Orilla</span>
            </button>
          </div>

          <span className="text-xs text-slate-600 dark:text-slate-400 font-mono">
            {mode === 'drift-crossing' && '¡El tiempo de cruce (30 s) es idéntico al de agua quieta!'}
            {mode === 'still-water' && 'Cruce en línea recta sin corriente a 1,8 m/s.'}
            {mode === 'straight-crossing' && 'Compensar corriente toma un poco más de tiempo: 31,2 s.'}
          </span>
        </div>

        {/* Scrubber */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>Orilla A (t = 0 s)</span>
            <span className="text-sky-700 dark:text-sky-400 font-bold">t = {t.toFixed(1)} s</span>
            <span>Orilla Opuesta (t = {currentMaxTime.toFixed(1)} s)</span>
          </div>
          <input
            type="range"
            min={0}
            max={currentMaxTime}
            step={0.1}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Telemetría Canónica */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Tiempo t<sub>AB</sub> y t<sub>AC</sub>
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            30,0 s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            54 m / 1,8 m/s (independiente)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Corriente (vc)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            0,50 m/s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            15 m / 30 s aguas abajo
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Bote / Tierra
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            1,87 m/s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            α = 15,52° respecto a normal
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Rumbo Compensado (e)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-300">
            16,1° izquierda
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            t' = 31,2 s para tocar B
          </span>
        </div>
      </div>
    </div>
  );
};
