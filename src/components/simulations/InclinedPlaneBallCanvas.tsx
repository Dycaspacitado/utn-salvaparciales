import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { InclinedPlaneBallSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, LineChart } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface InclinedPlaneBallCanvasProps {
  config?: InclinedPlaneBallSimulationConfig;
}

export const InclinedPlaneBallCanvas: React.FC<InclinedPlaneBallCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const x0 = config?.x0 ?? 7; // cm
  const v0 = config?.v0 ?? 6; // cm/s
  const a = config?.a ?? -2; // cm/s^2 (aceleración = -2 cm/s², término cuadrático = 0.5*a = -1 cm/s²)

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graphX' | 'graphV'>('scenario');

  // Funciones cinemáticas (en cm y cm/s)
  const getX = (time: number): number => {
    // Si pasa de t = 7 s (llega a la base x = 0), se detiene o continúa horizontalmente
    if (time >= 7) return 0;
    return Math.max(0, x0 + v0 * time + 0.5 * a * time * time);
  };

  const getV = (time: number): number => {
    if (time >= 7) return 0;
    return v0 + a * time;
  };

  const currentX = getX(t);
  const currentV = getV(t);

  // Animación continua (en pausa dibuja una sola vez y libera rAF)
  useEffect(() => {
    if (!isPlaying) {
      draw();
      return;
    }
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * 1.2;
        if (next >= 7.2) {
          setIsPlaying(false);
          return 7.2;
        }
        return next;
      });

      draw();
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, t, isDark, resizeTick]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 900;
    const height = 400;
    fitLogicalViewport(ctx, canvas, width, height, isDark ? '#090d16' : '#f8fafc');

    // Fondo oscuro con gradiente
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, isDark ? '#090d16' : '#f8fafc');
    bg.addColorStop(1, isDark ? '#020617' : '#f8fafc');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Geometría del plano inclinado:
    // Base horizontal y rampa
    const groundY = height - 70;
    const baseX = 120; // Origen x = 0 en la base del plano
    const rampLengthCm = 20; // Longitud máxima representable en cm
    const angleRad = (28 * Math.PI) / 180; // Inclinación ~28°
    const pxPerCm = 32; // Escala: 32 px por cm

    const rampLengthPx = rampLengthCm * pxPerCm;
    const topX = baseX + rampLengthPx * Math.cos(angleRad);
    const topY = groundY - rampLengthPx * Math.sin(angleRad);

    // Suelo horizontal
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(30, groundY);
    ctx.lineTo(width - 30, groundY);
    ctx.stroke();

    // Textura de rayas en el suelo
    ctx.strokeStyle = isDark ? 'rgba(51, 65, 85, 0.4)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.5;
    for (let gx = 30; gx < width - 30; gx += 20) {
      ctx.beginPath();
      ctx.moveTo(gx, groundY);
      ctx.lineTo(gx - 15, groundY + 15);
      ctx.stroke();
    }

    // Cuña / Plano inclinado (polígono de base triangular)
    const wedgeGrad = ctx.createLinearGradient(baseX, groundY, topX, topY);
    wedgeGrad.addColorStop(0, '#1e293b');
    wedgeGrad.addColorStop(0.5, '#334155');
    wedgeGrad.addColorStop(1, '#1e293b');

    ctx.fillStyle = wedgeGrad;
    ctx.beginPath();
    ctx.moveTo(baseX, groundY);
    ctx.lineTo(topX, topY);
    ctx.lineTo(topX, groundY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Riel metálico / superficie deslizante pulida sobre la rampa
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(baseX, groundY);
    ctx.lineTo(topX, topY);
    ctx.stroke();

    // Arco de ángulo del plano inclinado θ
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(baseX, groundY, 45, -angleRad, 0);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('θ', baseX + 52, groundY - 10);

    // Graduación métrica sobre el plano (en cm)
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    for (let cm = 0; cm <= rampLengthCm; cm += 2) {
      const distPx = cm * pxPerCm;
      const tickX = baseX + distPx * Math.cos(angleRad);
      const tickY = groundY - distPx * Math.sin(angleRad);

      // Vector normal perpendicular a la rampa (hacia arriba a la izquierda)
      const nx = -Math.sin(angleRad);
      const ny = -Math.cos(angleRad);

      const isMajor = cm % 4 === 0 || cm === 7 || cm === 16;
      const tickLen = isMajor ? 10 : 5;

      ctx.strokeStyle = cm === 0 ? '#38bdf8' : cm === 7 ? '#fbbf24' : cm === 16 ? '#f87171' : '#94a3b8';
      ctx.lineWidth = isMajor ? 2 : 1;

      ctx.beginPath();
      ctx.moveTo(tickX, tickY);
      ctx.lineTo(tickX + nx * tickLen, tickY + ny * tickLen);
      ctx.stroke();

      if (isMajor) {
        ctx.fillStyle = cm === 0 ? '#38bdf8' : cm === 7 ? '#fbbf24' : cm === 16 ? '#f87171' : '#94a3b8';
        const labelDist = tickLen + 12;
        ctx.fillText(`${cm}`, tickX + nx * labelDist, tickY + ny * labelDist);
      }
    }

    // Rótulo del eje +x a lo largo del plano
    const arrowX = topX + 25 * Math.cos(angleRad);
    const arrowY = topY - 25 * Math.sin(angleRad);
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.fillStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(topX + 5 * Math.cos(angleRad), topY - 5 * Math.sin(angleRad));
    ctx.lineTo(arrowX, arrowY);
    ctx.stroke();

    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('+x (cm)', arrowX + 10, arrowY - 10);

    // Banderas / puntos notables sobre la rampa:
    // 1. Origen x = 0 (Base del plano)
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('x = 0 (Base)', baseX - 10, groundY + 22);

    // 2. Disparo en x₀ = 7 cm (t = 0 s)
    const p0Px = 7 * pxPerCm;
    const p0X = baseX + p0Px * Math.cos(angleRad);
    const p0Y = groundY - p0Px * Math.sin(angleRad);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(p0X, p0Y);
    ctx.lineTo(p0X, groundY + 15);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = '10px sans-serif';
    ctx.fillText('x₀ = 7 cm', p0X, groundY + 28);

    // 3. Vértice / Alcance máximo x_max = 16 cm (t = 3 s)
    const pMaxPx = 16 * pxPerCm;
    const pMaxX = baseX + pMaxPx * Math.cos(angleRad);
    const pMaxY = groundY - pMaxPx * Math.sin(angleRad);
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.7)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(pMaxX, pMaxY);
    ctx.lineTo(pMaxX, groundY + 15);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('x máx = 16 cm', pMaxX, groundY + 28);
    ctx.font = '9px sans-serif';
    ctx.fillText('(v = 0 en t = 3s)', pMaxX, groundY + 40);

    // POSICIÓN ACTUAL DE LA BOLITA
    const currentDistPx = currentX * pxPerCm;
    const ballRadius = 14;

    // Normal a la rampa para apoyar la bolita sobre la superficie
    const normX = -Math.sin(angleRad);
    const normY = -Math.cos(angleRad);

    const ballCenterX = baseX + currentDistPx * Math.cos(angleRad) + normX * ballRadius;
    const ballCenterY = groundY - currentDistPx * Math.sin(angleRad) + normY * ballRadius;

    // Sombra de contacto
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.beginPath();
    ctx.ellipse(
      baseX + currentDistPx * Math.cos(angleRad),
      groundY - currentDistPx * Math.sin(angleRad),
      12,
      4,
      -angleRad,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Esfera metálica cromada 3D
    const ballGrad = ctx.createRadialGradient(
      ballCenterX - 4,
      ballCenterY - 4,
      2,
      ballCenterX,
      ballCenterY,
      ballRadius
    );
    ballGrad.addColorStop(0, '#ffffff');
    ballGrad.addColorStop(0.3, '#cbd5e1');
    ballGrad.addColorStop(0.7, '#475569');
    ballGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');

    ctx.fillStyle = ballGrad;
    ctx.beginPath();
    ctx.arc(ballCenterX, ballCenterY, ballRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Rayas de rotación de la esfera (para ver que gira al rodar)
    const rotationAngle = (currentDistPx / ballRadius) * (currentV >= 0 ? 1 : -1);
    ctx.save();
    ctx.translate(ballCenterX, ballCenterY);
    ctx.rotate(rotationAngle);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-ballRadius + 2, 0);
    ctx.lineTo(ballRadius - 2, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -ballRadius + 2);
    ctx.lineTo(0, ballRadius - 2);
    ctx.stroke();
    ctx.restore();

    // VECTORES FÍSICOS EN LA BOLITA
    // 1. Vector Aceleración a = -2 cm/s² (Rampa abajo constante, verde esmeralda)
    const aLen = 45;
    const aDirX = -Math.cos(angleRad);
    const aDirY = Math.sin(angleRad);
    const aStartDist = ballRadius + 18;
    const aStartX = ballCenterX + normX * aStartDist;
    const aStartY = ballCenterY + normY * aStartDist;
    const aEndX = aStartX + aDirX * aLen;
    const aEndY = aStartY + aDirY * aLen;

    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.fillStyle = '#34d399';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(aStartX, aStartY);
    ctx.lineTo(aEndX, aEndY);
    ctx.stroke();

    // Punta de flecha de aceleración
    ctx.beginPath();
    ctx.arc(aEndX, aEndY, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('a = -2 cm/s²', aEndX - 6, aEndY + 4);

    // 2. Vector Velocidad v(t) (Tangente a la rampa)
    if (Math.abs(currentV) > 0.1) {
      const vScale = 7; // px por cm/s
      const vMag = currentV * vScale;
      const vDirX = Math.cos(angleRad);
      const vDirY = -Math.sin(angleRad);

      const vStartX = ballCenterX;
      const vStartY = ballCenterY;
      const vEndX = vStartX + vDirX * vMag;
      const vEndY = vStartY + vDirY * vMag;

      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(vStartX, vStartY);
      ctx.lineTo(vEndX, vEndY);
      ctx.stroke();

      // Flecha de velocidad
      const arrowSign = currentV > 0 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(vEndX + vDirX * 6 * arrowSign, vEndY + vDirY * 6 * arrowSign);
      ctx.lineTo(vEndX - vDirX * 4 * arrowSign + normX * 4, vEndY - vDirY * 4 * arrowSign + normY * 4);
      ctx.lineTo(vEndX - vDirX * 4 * arrowSign - normX * 4, vEndY - vDirY * 4 * arrowSign - normY * 4);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = currentV > 0 ? 'left' : 'right';
      ctx.fillText(`v = ${currentV.toFixed(1)} cm/s`, vEndX + 10 * arrowSign, vEndY - 8);
    } else {
      ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('v = 0 (Reposo en cúspide)', ballCenterX, ballCenterY - ballRadius - 12);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setT(0);
  };

  const jumpTo = (timeVal: number) => {
    setIsPlaying(false);
    setT(timeVal);
  };
  return (
    <div className="flex flex-col w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between px-5 py-3.5 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-700/70 gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
            Simulación 1:1 - Disparo de Bolita en Plano Inclinado (Problema 6)
          </h3>
        </div>

        <div className="flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/90 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            📐 Plano Inclinado 1:1
          </button>
          <button
            onClick={() => setActiveTab('graphX')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'graphX'
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            Gráfica x(t) Parabólica
          </button>
          <button
            onClick={() => setActiveTab('graphV')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'graphV'
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            Gráfica v(t)
          </button>
        </div>
      </div>

      {/* Área del Canvas */}
      <div className="relative w-full bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
        {activeTab === 'scenario' && (
          <div className="relative w-full max-w-4xl h-[440px] sm:h-[500px] flex items-center justify-center transition-colors duration-300">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner"
            />
          </div>
        )}

        {activeTab === 'graphX' && (
          <div className="w-full max-w-3xl py-2">
            <KinematicGraphPlot
              config={{
                title: 'Gráfica Posición vs Tiempo x(t) = 7 + 6t - t² (cm)',
                xLabel: 't (s)',
                yLabel: 'x (cm)',
                tMin: 0,
                tMax: 8,
                yMin: 0,
                yMax: 18,
                curves: [
                  {
                    id: 'x_parabola',
                    name: 'x(t) = 7 + 6t - 1t²',
                    color: '#34d399',
                    fn: (time) => Math.max(0, 7 + 6 * time - 1 * time * time),
                    katexFormula: 'x(t) = 7 + 6t - 1t^2\\text{ (cm)}'
                  }
                ],
                keyPoints: [
                  { t: 0, val: 7, label: 'x(0) = 7 cm (Disparo)', color: '#fbbf24', katexCoords: '(0\\text{ s}, 7\\text{ cm})' },
                  { t: 3, val: 16, label: 'Vértice x máx = 16 cm', color: '#f87171', katexCoords: '(3\\text{ s}, 16\\text{ cm})' },
                  { t: 7, val: 0, label: 'Retorno a la Base x = 0', color: '#38bdf8', katexCoords: '(7\\text{ s}, 0\\text{ cm})' }
                ]
              }}
            />
          </div>
        )}

        {activeTab === 'graphV' && (
          <div className="w-full max-w-3xl py-2">
            <KinematicGraphPlot
              config={{
                title: 'Gráfica Velocidad vs Tiempo v(t) = 6 - 2t (cm/s)',
                xLabel: 't (s)',
                yLabel: 'v (cm/s)',
                tMin: 0,
                tMax: 8,
                yMin: -10,
                yMax: 8,
                curves: [
                  {
                    id: 'v_line',
                    name: 'v(t) = 6 - 2t',
                    color: '#38bdf8',
                    fn: (time) => 6 - 2 * time,
                    katexFormula: 'v(t) = 6 - 2t\\text{ (cm/s)}'
                  }
                ],
                keyPoints: [
                  { t: 0, val: 6, label: 'v₀ = 6 cm/s', color: '#fbbf24', katexCoords: '(0\\text{ s}, 6\\text{ cm/s})' },
                  { t: 3, val: 0, label: 'v = 0 (Cúspide)', color: '#f87171', katexCoords: '(3\\text{ s}, 0\\text{ cm/s})' },
                  { t: 7, val: -8, label: 'v(7s) = -8 cm/s', color: '#c084fc', katexCoords: '(7\\text{ s}, -8\\text{ cm/s})' }
                ]
              }}
            />
          </div>
        )}
      </div>

      {/* Telemetría */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 px-5 py-3.5 bg-slate-50/90 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">⏱️ Tiempo (t)</span>
          <span className="text-slate-900 dark:text-slate-100 font-mono text-base font-semibold">
            {t.toFixed(2)} s
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">📍 Posición en Rampa x(t)</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-mono text-base font-semibold">
            {currentX.toFixed(2)} cm
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🚀 Velocidad Tangente v(t)</span>
          <span
            className={`font-mono text-base font-semibold ${
              Math.abs(currentV) < 0.1
                ? 'text-rose-700 dark:text-rose-400'
                : currentV > 0
                ? 'text-sky-700 dark:text-cyan-400'
                : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {currentV.toFixed(2)} cm/s
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">⚡ Aceleración a</span>
          <span className="text-rose-700 dark:text-rose-400 font-mono text-base font-semibold">
            -2,00 cm/s²
          </span>
        </div>

        <div className="col-span-2 md:col-span-1 flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🚦 Fase del Movimiento</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium truncate">
            {t < 2.9
              ? 'Ascendiendo (desacelerando)'
              : t <= 3.1
              ? (
                  <>
                    🛑 Cúspide (x<sub>máx</sub> = 16 cm)
                  </>
                )
              : t < 7
              ? 'Descendiendo (acelerando)'
              : 'Base alcanzada (x = 0)'}
          </span>
        </div>
      </div>

      {/* Controles de reproducción */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-5 py-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold transition-all shadow-md active:scale-95"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" /> Pausar
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Reproducir
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-all active:scale-95 border border-slate-300 dark:border-slate-700"
          >
            <RotateCcw className="w-4 h-4" /> Reiniciar
          </button>
        </div>

        {/* Slider */}
        <div className="flex items-center gap-3 w-full md:w-72">
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium">0s</span>
          <input
            type="range"
            min={0}
            max={7.5}
            step={0.02}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
          />
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium">7.5s</span>
        </div>

        {/* Saltos */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => jumpTo(3)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-rose-700 dark:text-rose-300 border border-rose-500/30 rounded-lg text-xs font-medium transition-all"
          >
            🎯 x<sub>máx</sub> (t = 3 s)
          </button>
          <button
            onClick={() => jumpTo(7)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 rounded-lg text-xs font-medium transition-all"
          >
            🎯 Base x = 0 (t = 7 s)
          </button>
        </div>
      </div>
    </div>
  );
};
