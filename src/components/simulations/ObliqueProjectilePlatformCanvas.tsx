import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { ObliqueProjectilePlatformSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, LineChart } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface ObliqueProjectilePlatformCanvasProps {
  config?: ObliqueProjectilePlatformSimulationConfig;
}

export const ObliqueProjectilePlatformCanvas: React.FC<ObliqueProjectilePlatformCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const y0 = config?.platformHeight ?? 15; // m
  const v0x = 16; // m/s (20 * cos 37°)
  const v0y = 22; // m/s (12 + 10*1)
  const g = config?.gravity ?? 10; // m/s²

  // Duración total de vuelo hasta impactar en el suelo y = 0
  // 15 + 22t - 5t² = 0 => 5t² - 22t - 15 = 0 => t = 5.0 s
  const tImpact = 5.0;
  const tApogee = v0y / g; // 2.2 s
  const xApogee = v0x * tApogee; // 35.2 m
  const yApogee = y0 + (v0y * v0y) / (2 * g); // 39.2 m
  const xImpact = v0x * tImpact; // 80.0 m

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'trajectory' | 'velocities'>('scenario');

  // Posición cinemática en función del tiempo
  const getX = (time: number): number => {
    const clampedT = Math.min(time, tImpact);
    return v0x * clampedT;
  };

  const getY = (time: number): number => {
    if (time >= tImpact) return 0;
    return Math.max(0, y0 + v0y * time - 0.5 * g * time * time);
  };

  const getVx = (): number => v0x;

  const getVy = (time: number): number => {
    if (time >= tImpact) return -28;
    return v0y - g * time;
  };

  const currentX = getX(t);
  const currentY = getY(t);
  const currentVx = getVx();
  const currentVy = getVy(t);
  const currentV = Math.sqrt(currentVx * currentVx + currentVy * currentVy);
  const currentAngleDeg = (Math.atan2(currentVy, currentVx) * 180) / Math.PI;

  // Bucle de animación continuo (en pausa dibuja una vez y detiene rAF)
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
        const next = prev + dt * 1.0;
        if (next >= tImpact) {
          setIsPlaying(false);
          return tImpact;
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

    // Fondo cielo crepuscular degradado
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, isDark ? '#090d16' : '#f8fafc');
    sky.addColorStop(0.65, isDark ? '#0f172a' : '#f8fafc');
    sky.addColorStop(1, isDark ? '#020617' : '#f8fafc');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // Mapeo físico:
    // x físico: de -8 m a 95 m (total 103 m)
    // y físico: de 0 m a 45 m (total 45 m)
    const physXMin = -10;
    const physXMax = 95;
    const physYMax = 46;

    const padLeft = 65;
    const padRight = 45;
    const padBottom = 55;
    const padTop = 45;

    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padBottom - padTop;

    const toScreenX = (xM: number) => padLeft + ((xM - physXMin) / (physXMax - physXMin)) * plotWidth;
    const toScreenY = (yM: number) => height - padBottom - (yM / physYMax) * plotHeight;

    const groundY = toScreenY(0);

    // Suelo horizontal de tierra/asfalto
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, groundY, width, height - groundY);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Textura de rayas en el suelo
    ctx.strokeStyle = isDark ? 'rgba(51, 65, 85, 0.4)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < width; gx += 20) {
      ctx.beginPath();
      ctx.moveTo(gx, groundY);
      ctx.lineTo(gx - 15, groundY + 15);
      ctx.stroke();
    }

    // Cuadrícula sutil
    ctx.strokeStyle = isDark ? 'rgba(51, 65, 85, 0.25)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';

    // Líneas verticales cada 10 metros
    for (let xM = 0; xM <= 90; xM += 10) {
      const sx = toScreenX(xM);
      ctx.beginPath();
      ctx.moveTo(sx, padTop);
      ctx.lineTo(sx, groundY);
      ctx.stroke();
      ctx.fillText(`${xM} m`, sx, groundY + 18);
    }

    // Líneas horizontales cada 10 metros
    ctx.textAlign = 'right';
    for (let yM = 0; yM <= 40; yM += 10) {
      const sy = toScreenY(yM);
      ctx.beginPath();
      ctx.moveTo(toScreenX(0), sy);
      ctx.lineTo(toScreenX(90), sy);
      ctx.stroke();
      ctx.fillText(`${yM} m`, toScreenX(0) - 8, sy + 3);
    }

    // Rótulos de ejes
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('y (m)', toScreenX(0) - 20, padTop - 12);
    ctx.textAlign = 'right';
    ctx.fillText('x (m)', toScreenX(90) + 30, groundY + 18);

    // PLATAFORMA ELEVADA (de x = -10 m a x = 0 m, altura 15 m)
    const platX0 = toScreenX(physXMin);
    const platX1 = toScreenX(0);
    const platYTop = toScreenY(y0);

    const platGrad = ctx.createLinearGradient(platX0, platYTop, platX1, groundY);
    platGrad.addColorStop(0, '#334155');
    platGrad.addColorStop(0.5, '#1e293b');
    platGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');

    ctx.fillStyle = platGrad;
    ctx.fillRect(platX0, platYTop, platX1 - platX0, groundY - platYTop);

    // Borde de hormigón de la plataforma
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(platX0, platYTop, platX1 - platX0, groundY - platYTop);

    // Línea de cota de altura de la plataforma (15 m)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(platX1 - 15, groundY);
    ctx.lineTo(platX1 - 15, platYTop);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('h₀ = 15 m', platX1 - 22, (groundY + platYTop) / 2 + 4);

    // Base del cañón / disparador sobre la plataforma en (0, 15)
    ctx.save();
    ctx.translate(platX1, platYTop);
    // Cañón inclinado a 54°
    ctx.rotate((-54 * Math.PI) / 180);
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, -6, 26, 12);
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0, -6, 26, 12);
    ctx.restore();

    // Rueda / soporte del cañón
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(platX1, platYTop, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2;
    ctx.stroke();

    // TRAYECTORIA PARABÓLICA COMPLETA (curva guía tenue)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let simT = 0; simT <= tImpact; simT += 0.05) {
      const px = toScreenX(getX(simT));
      const py = toScreenY(getY(simT));
      if (simT === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // TRAYECTORIA RECORRIDA HASTA EL INSTANTE t ACTUAL (arco brillante)
    if (t > 0.02) {
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      const nSteps = Math.min(100, Math.ceil(t * 20));
      for (let i = 0; i <= nSteps; i++) {
        const simT = (t * i) / nSteps;
        const px = toScreenX(getX(simT));
        const py = toScreenY(getY(simT));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // HITOS Y BANDERAS NOTABLES:
    // 1. Lanzamiento: (0, 15 m) en t = 0
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(toScreenX(0), toScreenY(15), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '10px sans-serif';
    ctx.fillText('Lanzamiento (v₀ = 27,2 m/s, 54°)', toScreenX(0) + 12, toScreenY(15) - 10);

    // 2. Checkpoint del Enunciado: t = 1 s, (16 m, 32 m), v = 20 m/s a 37°
    const s1X = toScreenX(16);
    const s1Y = toScreenY(32);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
    ctx.beginPath();
    ctx.arc(s1X, s1Y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('t = 1 s (Enunciado)', s1X, s1Y - 18);
    ctx.font = '9px sans-serif';
    ctx.fillText('v = 20 m/s (37°)', s1X, s1Y - 8);

    // 3. Cúspide / Altura Máxima: t = 2.2 s, (35.2 m, 39.2 m)
    const apX = toScreenX(xApogee);
    const apY = toScreenY(yApogee);
    ctx.fillStyle = 'rgba(248, 113, 113, 0.25)';
    ctx.beginPath();
    ctx.arc(apX, apY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Cúspide: h máx = 39,2 m', apX, apY - 18);
    ctx.font = '9px sans-serif';
    ctx.fillText('(x = 35,2 m en t = 2,2 s)', apX, apY - 8);

    // 4. Impacto en el suelo: t = 5 s, (80 m, 0 m)
    const impX = toScreenX(xImpact);
    const impY = toScreenY(0);
    ctx.fillStyle = 'rgba(192, 132, 252, 0.25)';
    ctx.beginPath();
    ctx.arc(impX, impY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Impacto: v = 32 m/s (-60°)', impX, impY - 20);
    ctx.font = '9px sans-serif';
    ctx.fillText('x = 80 m (t = 5 s)', impX, impY - 8);

    // DIBUJO DEL PROYECTIL EN LA POSICIÓN ACTUAL
    const projX = toScreenX(currentX);
    const projY = toScreenY(currentY);

    // Sombra proyectada en el suelo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(projX, groundY + 4, 10, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Resplandor neón
    const glow = ctx.createRadialGradient(projX, projY, 2, projX, projY, 18);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.8)');
    glow.addColorStop(0.6, 'rgba(56, 189, 248, 0.2)');
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(projX, projY, 18, 0, Math.PI * 2);
    ctx.fill();

    // Proyectil metálico esférico 3D
    const ballGrad = ctx.createRadialGradient(projX - 3, projY - 3, 1, projX, projY, 8);
    ballGrad.addColorStop(0, '#ffffff');
    ballGrad.addColorStop(0.3, '#7dd3fc');
    ballGrad.addColorStop(0.7, '#0284c7');
    ballGrad.addColorStop(1, '#082f49');
    ctx.fillStyle = ballGrad;
    ctx.beginPath();
    ctx.arc(projX, projY, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // VECTORES VELOCIDAD EN TIEMPO REAL
    if (t < tImpact) {
      const vScale = 1.3; // Escala visual del vector
      const vecVx = currentVx * vScale;
      const vecVy = -currentVy * vScale; // En canvas, hacia arriba es Y negativo

      // Vector resultante v(t) (cyan)
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(projX, projY);
      ctx.lineTo(projX + vecVx, projY + vecVy);
      ctx.stroke();

      // Flecha de velocidad resultante
      const angle = Math.atan2(vecVy, vecVx);
      ctx.beginPath();
      ctx.moveTo(projX + vecVx + 6 * Math.cos(angle), projY + vecVy + 6 * Math.sin(angle));
      ctx.lineTo(
        projX + vecVx - 5 * Math.cos(angle - Math.PI / 6),
        projY + vecVy - 5 * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        projX + vecVx - 5 * Math.cos(angle + Math.PI / 6),
        projY + vecVy - 5 * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();

      // Componente horizontal vx (verde esmeralda)
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(projX, projY);
      ctx.lineTo(projX + vecVx, projY);
      ctx.stroke();

      // Componente vertical vy (amarillo ámbar)
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
      ctx.beginPath();
      ctx.moveTo(projX + vecVx, projY);
      ctx.lineTo(projX + vecVx, projY + vecVy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.textAlign = 'left';
      ctx.fillText(
        `v = ${currentV.toFixed(1)} m/s (${currentAngleDeg.toFixed(0)}°)`,
        projX + vecVx + 10,
        projY + vecVy + 4
      );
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
          <span className="flex h-3 w-3 rounded-full bg-cyan-400 animate-pulse" />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
            Simulación 1:1 - Tiro Oblicuo desde Plataforma de 15 m (Problema 16)
          </h3>
        </div>

        <div className="flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/90 p-1 rounded-xl border border-slate-300 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            🎯 Escenario 1:1
          </button>
          <button
            onClick={() => setActiveTab('trajectory')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'trajectory'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            Trayectoria y(x)
          </button>
          <button
            onClick={() => setActiveTab('velocities')}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'velocities'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            Velocidades v(t)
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

        {activeTab === 'trajectory' && (
          <div className="w-full max-w-3xl py-2">
            <KinematicGraphPlot
              config={{
                title: 'Gráfica Trayectoria y(x) = 15 + 1,375·x - 0,0195·x² (m)',
                xLabel: 'x (m)',
                yLabel: 'y (m)',
                tMin: 0,
                tMax: 85,
                yMin: 0,
                yMax: 45,
                curves: [
                  {
                    id: 'traj_curve',
                    name: 'Trayectoria y(x)',
                    color: '#38bdf8',
                    fn: (xVal) => {
                      if (xVal > 80) return NaN;
                      const time = xVal / 16;
                      return 15 + 22 * time - 5 * time * time;
                    },
                    katexFormula: 'y(x) = 15 + 1{,}375 x - 0{,}0195 x^2'
                  }
                ],
                keyPoints: [
                  { t: 0, val: 15, label: 'Lanzamiento: (0, 15 m)', color: '#38bdf8', katexCoords: '(0\\text{ m}, 15\\text{ m})' },
                  { t: 16, val: 32, label: 't = 1 s: (16 m, 32 m)', color: '#fbbf24', katexCoords: '(16\\text{ m}, 32\\text{ m})' },
                  { t: 35.2, val: 39.2, label: 'Cúspide: (35,2 m, 39,2 m)', color: '#f87171', katexCoords: '(35{,}2\\text{ m}, 39{,}2\\text{ m})' },
                  { t: 80, val: 0, label: 'Impacto: (80 m, 0 m)', color: '#c084fc', katexCoords: '(80\\text{ m}, 0\\text{ m})' }
                ]
              }}
            />
          </div>
        )}

        {activeTab === 'velocities' && (
          <div className="w-full max-w-3xl py-2">
            <KinematicGraphPlot
              config={{
                title: 'Componentes de Velocidad: vₓ(t) constante y vᵧ(t) desacelerada',
                xLabel: 't (s)',
                yLabel: 'v (m/s)',
                tMin: 0,
                tMax: 5.5,
                yMin: -32,
                yMax: 26,
                curves: [
                  {
                    id: 'vx_curve',
                    name: 'vₓ(t) = 16 m/s',
                    color: '#34d399',
                    fn: (time) => (time <= 5.0 ? 16 : NaN),
                    katexFormula: 'v_x = 16\\text{ m/s}'
                  },
                  {
                    id: 'vy_curve',
                    name: 'vᵧ(t) = 22 - 10·t',
                    color: '#fbbf24',
                    fn: (time) => (time <= 5.0 ? 22 - 10 * time : NaN),
                    katexFormula: 'v_y(t) = 22 - 10t'
                  }
                ],
                keyPoints: [
                  { t: 0, val: 22, label: 'v₀ᵧ = 22 m/s', color: '#fbbf24', katexCoords: '(0\\text{ s}, 22\\text{ m/s})' },
                  { t: 1, val: 12, label: 'vᵧ(1s) = 12 m/s', color: '#fbbf24', katexCoords: '(1\\text{ s}, 12\\text{ m/s})' },
                  { t: 2.2, val: 0, label: 'vᵧ = 0 (Cúspide)', color: '#f87171', katexCoords: '(2{,}2\\text{ s}, 0\\text{ m/s})' },
                  { t: 5, val: -28, label: 'vᵧ(5s) = -28 m/s', color: '#c084fc', katexCoords: '(5\\text{ s}, -28\\text{ m/s})' }
                ]
              }}
            />
          </div>
        )}
      </div>

      {/* Telemetría en Tiempo Real */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 px-5 py-3.5 bg-slate-50/90 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">⏱️ Tiempo (t)</span>
          <span className="text-slate-900 dark:text-slate-100 font-mono text-base font-semibold">
            {t.toFixed(2)} s
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">📍 Posición (x, y)</span>
          <span className="text-sky-700 dark:text-cyan-400 font-mono text-xs font-semibold">
            ({currentX.toFixed(1)}, {currentY.toFixed(1)}) m
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🚀 Velocidad v(t)</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-mono text-base font-semibold">
            {currentV.toFixed(1)} m/s
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">📐 Ángulo v con eje x</span>
          <span
            className={`font-mono text-base font-semibold ${
              currentAngleDeg >= 0 ? 'text-amber-700 dark:text-amber-400' : 'text-purple-700 dark:text-purple-400'
            }`}
          >
            {currentAngleDeg.toFixed(1)}°
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">
            ↕️ Componente v<sub>y</sub>
          </span>
          <span
            className={`font-mono text-base font-semibold ${
              Math.abs(currentVy) < 0.2
                ? 'text-rose-700 dark:text-rose-400'
                : currentVy > 0
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-purple-700 dark:text-purple-400'
            }`}
          >
            {currentVy.toFixed(1)} m/s
          </span>
        </div>

        <div className="col-span-2 md:col-span-1 flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🚦 Estado Cinemático</span>
          <span className="text-slate-800 dark:text-slate-200 font-medium truncate">
            {t === 0
              ? 'Lanzamiento inicial'
              : t < 2.15
              ? 'Ascendiendo'
              : t <= 2.25
              ? (
                  <>
                    🛑 Cúspide (v<sub>y</sub> = 0)
                  </>
                )
              : t < 4.98
              ? 'Descendiendo'
              : '💥 Impacto en el suelo'}
          </span>
        </div>
      </div>

      {/* Controles de Reproducción y Saltos Rápidos */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-5 py-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold transition-all shadow-md active:scale-95"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" /> Pausar
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Lanzar / Reanudar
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

        {/* Slider de tiempo */}
        <div className="flex items-center gap-3 w-full md:w-64">
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium">0s</span>
          <input
            type="range"
            min={0}
            max={tImpact}
            step={0.02}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium">{tImpact.toFixed(0)}s</span>
        </div>

        {/* Saltos a eventos clave del enunciado */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => jumpTo(1.0)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-amber-700 dark:text-amber-300 border border-amber-500/30 rounded-lg text-xs font-medium transition-all"
          >
            🎯 t = 1 s (20 m/s, 37°)
          </button>
          <button
            onClick={() => jumpTo(tApogee)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-rose-700 dark:text-rose-300 border border-rose-500/30 rounded-lg text-xs font-medium transition-all"
          >
            🎯 Cúspide (39,2 m)
          </button>
          <button
            onClick={() => jumpTo(tImpact)}
            className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 border border-purple-500/30 rounded-lg text-xs font-medium transition-all"
          >
            🎯 Impacto (32 m/s, -60°)
          </button>
        </div>
      </div>
    </div>
  );
};
