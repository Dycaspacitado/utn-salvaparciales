import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RelativeMotionTrainCarSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, Sparkles } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface RelativeMotionTrainCarCanvasProps {
  config?: RelativeMotionTrainCarSimulationConfig;
}

type ReferenceFrame = 'earth' | 'train' | 'car' | 'person';

export const RelativeMotionTrainCarCanvas: React.FC<RelativeMotionTrainCarCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Velocidades canónicas en km/h
  const vTrainKmh = config?.vTrainKmh ?? 50; // +50 km/h (hacia derecha)
  const vPersonRelTrainKmh = config?.vPersonRelTrainKmh ?? -5; // -5 km/h (relativo al tren)
  const vCarKmh = config?.vCarKmh ?? -90; // -90 km/h (hacia izquierda)

  // Deducción canónica respecto de Tierra
  const vPersonEarthKmh = vTrainKmh + vPersonRelTrainKmh; // +45 km/h
  const vTrainRelCarKmh = vTrainKmh - vCarKmh; // 50 - (-90) = +140 km/h
  const vCarRelPersonKmh = vCarKmh - vPersonEarthKmh; // -90 - 45 = -135 km/h

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [frame, setFrame] = useState<ReferenceFrame>('earth');
  const [activeTab, setActiveTab] = useState<'scenario' | 'position-graph'>('scenario');

  // Factores de velocidad según el SR seleccionado (en km/h)
  const getVelocityInFrame = (item: 'earth' | 'train' | 'car' | 'person'): number => {
    switch (frame) {
      case 'earth':
        if (item === 'earth') return 0;
        if (item === 'train') return vTrainKmh; // +50
        if (item === 'person') return vPersonEarthKmh; // +45
        if (item === 'car') return vCarKmh; // -90
        return 0;
      case 'train':
        if (item === 'earth') return -vTrainKmh; // -50
        if (item === 'train') return 0;
        if (item === 'person') return vPersonRelTrainKmh; // -5
        if (item === 'car') return vCarKmh - vTrainKmh; // -140
        return 0;
      case 'car':
        if (item === 'earth') return -vCarKmh; // +90
        if (item === 'train') return vTrainRelCarKmh; // +140
        if (item === 'person') return vPersonEarthKmh - vCarKmh; // +135
        if (item === 'car') return 0;
        return 0;
      case 'person':
        if (item === 'earth') return -vPersonEarthKmh; // -45
        if (item === 'train') return -vPersonRelTrainKmh; // +5
        if (item === 'person') return 0;
        if (item === 'car') return vCarRelPersonKmh; // -135
        return 0;
    }
  };

  // Loop de animación
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => prev + dt);

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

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

    // Fondo técnico espacial
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#09111e' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Escala de velocidad visual (px por segundo de simulación por cada km/h)
    const pxPerKmh = 1.6;

    // Desplazamiento acumulado según el SR activo
    const shiftEarth = (getVelocityInFrame('earth') * pxPerKmh * t) % width;
    const shiftTrain = (getVelocityInFrame('train') * pxPerKmh * t);
    const shiftPerson = (getVelocityInFrame('person') * pxPerKmh * t);
    const shiftCar = (getVelocityInFrame('car') * pxPerKmh * t);

    // 1. ZONA SUPERIOR: Vías de tren
    const trackY = height * 0.28;
    // Balasto y rieles
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, trackY - 10, width, 20);
    // Durmientes repetidos que se desplazan con la Tierra
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    const tieSpacing = 24;
    const earthOffset = ((shiftEarth % tieSpacing) + tieSpacing) % tieSpacing;
    for (let x = -tieSpacing + earthOffset; x < width + tieSpacing; x += tieSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, trackY - 10);
      ctx.lineTo(x, trackY + 10);
      ctx.stroke();
    }
    // Rieles de acero
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, trackY - 5);
    ctx.lineTo(width, trackY - 5);
    ctx.moveTo(0, trackY + 5);
    ctx.lineTo(width, trackY + 5);
    ctx.stroke();

    // 2. VAGÓN DE TREN (adaptado a compact para evitar cortes laterales en t = 0)
    const isCompact = width < 440;
    const trainW = isCompact ? Math.min(116, Math.round(width * 0.44)) : 160;
    const trainH = isCompact ? 38 : 44;
    // Posición X del tren en pantalla
    const trainBaseX = Math.max(12, Math.min(width - trainW - 12, width * (isCompact ? 0.24 : 0.35)));
    const trainScreenX =
      t === 0
        ? trainBaseX
        : ((trainBaseX + shiftTrain) % (width + trainW * 2) + width + trainW * 2) % (width + trainW * 2) - trainW;
    const trainScreenY = trackY - 5 - trainH;

    // Cuerpo del vagón (path explícito para que el desplazamiento en bordes no sea movido por el guard de HUD)
    ctx.fillStyle = '#1e3a8a'; // Azul institucional
    ctx.beginPath();
    ctx.rect(trainScreenX, trainScreenY, trainW, trainH);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Ventanas del tren proporcionales
    ctx.fillStyle = '#93c5fd';
    const winStep = (trainW - 24) / 4;
    const winW = Math.max(12, winStep * 0.65);
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.rect(trainScreenX + 12 + i * winStep, trainScreenY + 10, winW, 14);
      ctx.fill();
    }
    // Ruedas del tren
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.arc(trainScreenX + Math.round(trainW * 0.18), trackY - 5, 7, 0, 2 * Math.PI);
    ctx.arc(trainScreenX + Math.round(trainW * 0.34), trackY - 5, 7, 0, 2 * Math.PI);
    ctx.arc(trainScreenX + trainW - Math.round(trainW * 0.34), trackY - 5, 7, 0, 2 * Math.PI);
    ctx.arc(trainScreenX + trainW - Math.round(trainW * 0.18), trackY - 5, 7, 0, 2 * Math.PI);
    ctx.fill();

    // Rótulo del tren debajo de las vías (separado de la persona arriba)
    const vTrainFrame = getVelocityInFrame('train');
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.textAlign = 'center';
    const trainLbl = `Tren (${vTrainFrame >= 0 ? '+' : ''}${vTrainFrame.toFixed(0)} km/h)`;
    const trainLblTw = ctx.measureText(trainLbl).width;
    const trainLblX = Math.max(trainLblTw / 2 + 8, Math.min(width - trainLblTw / 2 - 8, trainScreenX + trainW / 2));
    ctx.fillText(trainLbl, trainLblX, trackY + 24);

    // 3. PERSONA SOBRE EL VAGÓN
    // Camina sobre el techo del vagón a -5 km/h relativo al tren
    const walkSpan = Math.max(24, trainW - 40);
    const personRelTrainVisual = ((vPersonRelTrainKmh * pxPerKmh * t) % walkSpan + walkSpan) % walkSpan;
    const personX = trainScreenX + 20 + (trainW - 40) - personRelTrainVisual;
    const personY = trainScreenY - 14;

    // Cabeza y cuerpo de la persona
    ctx.fillStyle = isDark ? '#f59e0b' : '#d97706';
    ctx.beginPath();
    ctx.arc(personX, personY - 4, 4, 0, 2 * Math.PI); // Cabeza
    ctx.fill();
    ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(personX, personY);
    ctx.lineTo(personX, personY + 10); // Tronco
    // Piernas caminando hacia la izquierda
    ctx.lineTo(personX - 4, personY + 14);
    ctx.moveTo(personX, personY + 10);
    ctx.lineTo(personX + 3, personY + 14);
    ctx.stroke();

    // Rótulo de la persona (clampeado en X/Y arriba del techo)
    const vPersonFrame = getVelocityInFrame('person');
    ctx.fillStyle = isDark ? '#f59e0b' : '#b45309';
    ctx.font = isCompact ? 'bold 9.5px monospace' : 'bold 10px monospace';
    const persLbl = `Persona (${vPersonFrame >= 0 ? '+' : ''}${vPersonFrame.toFixed(0)} km/h)`;
    const persTw = ctx.measureText(persLbl).width;
    const persLblX = Math.max(persTw / 2 + 8, Math.min(width - persTw / 2 - 8, personX));
    ctx.fillText(persLbl, persLblX, Math.max(16, personY - 16));

    // 4. ZONA CENTRAL: HITOS FIJOS DE LA TIERRA
    const earthY = height * 0.54;
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(100, 116, 139, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, earthY);
    ctx.lineTo(width, earthY);
    ctx.stroke();

    // Árboles y postes fijos que se mueven con la Tierra
    const treeSpacing = 90;
    const treeOffset = ((shiftEarth % treeSpacing) + treeSpacing) % treeSpacing;
    for (let x = -treeSpacing + treeOffset; x < width + treeSpacing; x += treeSpacing) {
      // Poste kilométrico
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.rect(x - 2, earthY - 18, 4, 18);
      ctx.fill();
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(x, earthY - 20, 6, 0, 2 * Math.PI);
      ctx.fill();
    }
    const vEarthFrame = getVelocityInFrame('earth');
    ctx.fillStyle = isDark ? 'rgba(203, 213, 225, 0.8)' : '#334155';
    ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`🌍 Tierra / Suelo (${vEarthFrame >= 0 ? '+' : ''}${vEarthFrame.toFixed(0)} km/h)`, 14, earthY - 8);

    // 5. ZONA INFERIOR: CARRETERA Y AUTOMÓVIL
    const roadY = height * 0.78;
    ctx.fillStyle = isDark ? '#0f172a' : '#334155';
    ctx.fillRect(0, roadY - 18, width, 36);
    ctx.strokeStyle = isDark ? '#334155' : '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, roadY - 18, width, 36);

    // Línea divisoria de asfalto
    ctx.strokeStyle = isDark ? '#fbbf24' : '#f59e0b';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 16]);
    ctx.lineDashOffset = -shiftEarth;
    ctx.beginPath();
    ctx.moveTo(0, roadY);
    ctx.lineTo(width, roadY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Automóvil (avanza hacia la izquierda en SR Tierra a -90 km/h)
    const carW = isCompact ? 56 : 75;
    const carH = 24;
    const carBaseX = Math.max(12, Math.min(width - carW - 12, width * (isCompact ? 0.62 : 0.70)));
    const carScreenX =
      t === 0
        ? carBaseX
        : ((carBaseX + shiftCar) % (width + carW * 2) + width + carW * 2) % (width + carW * 2) - carW;
    const carScreenY = roadY - carH / 2;

    // Carrocería del auto (rojo deportivo)
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.roundRect(carScreenX, carScreenY, carW, carH, 6);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#f87171' : '#991b1b';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Techo / cabina del auto
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.rect(carScreenX + Math.round(carW * 0.2), carScreenY - 8, carW - Math.round(carW * 0.4), 9);
    ctx.fill();
    // Faros delanteros apuntando a la izquierda
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.rect(carScreenX, carScreenY + 4, 3, 6);
    ctx.fill();
    // Ruedas
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(carScreenX + 12, carScreenY + carH, 5, 0, 2 * Math.PI);
    ctx.arc(carScreenX + carW - 12, carScreenY + carH, 5, 0, 2 * Math.PI);
    ctx.fill();

    // Rótulo del automóvil (clampeado en X para evitar cortes laterales)
    const vCarFrame = getVelocityInFrame('car');
    ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.textAlign = 'center';
    const carLbl = `Automóvil (${vCarFrame >= 0 ? '+' : ''}${vCarFrame.toFixed(0)} km/h)`;
    const carTw = ctx.measureText(carLbl).width;
    const carLblX = Math.max(carTw / 2 + 8, Math.min(width - carTw / 2 - 8, carScreenX + carW / 2));
    ctx.fillText(carLbl, carLblX, Math.min(height - 10, carScreenY + carH + 20));
  }, [t, frame, activeTab, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setT(0);
  };
  return (
    <div className="w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 text-slate-900 dark:text-slate-100 shadow-xl space-y-5">
      {/* Cabecera y Selector de Sistema de Referencia */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
              <Eye className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Movimiento Relativo Unidimensional
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Transformación de Galileo en 1D: v(A/C) = v(A/B) + v(B/C) • Selector de observador inercial
          </p>
        </div>

        {/* Pestañas de Vista */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Escenario 1:1
          </button>
          <button
            onClick={() => setActiveTab('position-graph')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'position-graph'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Gráfico x(t) en Tierra
          </button>
        </div>
      </div>

      {/* Selector de Sistema de Referencia (SR) Activo */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5 mr-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
          Observador (SR Fijo):
        </span>
        <button
          onClick={() => setFrame('earth')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            frame === 'earth'
              ? 'bg-sky-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <span>🌍 SR Tierra (v<sub>tierra</sub> = 0)</span>
        </button>
        <button
          onClick={() => setFrame('train')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            frame === 'train'
              ? 'bg-sky-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          🚆 SR Tren (Tren inmóvil)
        </button>
        <button
          onClick={() => setFrame('car')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            frame === 'car'
              ? 'bg-rose-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          🚗 SR Automóvil (Auto inmóvil)
        </button>
        <button
          onClick={() => setFrame('person')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
            frame === 'person'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          🚶 SR Persona (Persona inmóvil)
        </button>
      </div>

      {/* Visualización */}
      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Velocidades en el SR actual fuera del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-sky-500/40 font-mono text-xs text-sky-700 dark:text-sky-400">
              Tren: {getVelocityInFrame('train') >= 0 ? '+' : ''}{getVelocityInFrame('train')} km/h
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-500/40 font-mono text-xs text-amber-700 dark:text-amber-400">
              Persona: {getVelocityInFrame('person') >= 0 ? '+' : ''}{getVelocityInFrame('person')} km/h
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-rose-500/40 font-mono text-xs text-rose-700 dark:text-rose-400">
              Auto: {getVelocityInFrame('car') >= 0 ? '+' : ''}{getVelocityInFrame('car')} km/h
            </span>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      ) : (
        <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Ecuaciones Horarias de Posición x(t) respecto de la Tierra (km vs horas)',
              xLabel: 'Tiempo t (horas)',
              yLabel: 'Posición x (km)',
              tMin: 0,
              tMax: 0.1,
              yMin: -10,
              yMax: 10,
              curves: [
                {
                  id: 'tren-earth',
                  name: 'Tren: x(t) = +50 · t',
                  color: '#38bdf8',
                  fn: (timeH) => vTrainKmh * timeH,
                  katexFormula: 'x_T(t) = +50\\text{ km/h} \\cdot t',
                },
                {
                  id: 'persona-earth',
                  name: 'Persona: x(t) = +45 · t',
                  color: '#f59e0b',
                  fn: (timeH) => vPersonEarthKmh * timeH,
                  katexFormula: 'x_P(t) = +45\\text{ km/h} \\cdot t',
                },
                {
                  id: 'auto-earth',
                  name: 'Automóvil: x(t) = -90 · t',
                  color: '#ef4444',
                  fn: (timeH) => vCarKmh * timeH,
                  katexFormula: 'x_A(t) = -90\\text{ km/h} \\cdot t',
                },
              ],
              keyPoints: [
                { t: 0.05, val: vTrainKmh * 0.05, label: 'Tren (+2.5 km)', color: '#38bdf8' },
                { t: 0.05, val: vPersonEarthKmh * 0.05, label: 'Persona (+2.25 km)', color: '#f59e0b' },
                { t: 0.05, val: vCarKmh * 0.05, label: 'Auto (-4.5 km)', color: '#ef4444' },
              ],
            }}
          />
        </div>
      )}

      {/* Controles de Reproducción */}
      <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1 text-xs"
              title="Reiniciar animación"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setT(2.5);
              }}
              className="p-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 transition-all flex items-center gap-1.5 text-xs font-semibold"
              title="Saltar al Cruce Relativo entre Tren y Automóvil"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Saltar al Cruce (t = 2,5 s)</span>
            </button>
          </div>

          <span className="text-xs text-slate-600 dark:text-slate-400 font-mono">
            {frame === 'earth' && 'Observador en la Tierra viendo pasar los tres móviles.'}
            {frame === 'train' && 'Observador sentado en el tren viendo caminar a la persona y volar al auto a 140 km/h.'}
            {frame === 'car' && 'Observador en el auto viendo acercarse al tren a 140 km/h y a la persona a 135 km/h.'}
            {frame === 'person' && 'Observador es la persona que camina sobre el techo.'}
          </span>
        </div>

        {/* Scrubber temporal continuo */}
        <div className="space-y-1 pt-1 border-t border-slate-200 dark:border-slate-800/60">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>t = 0,00 s</span>
            <span className="text-sky-700 dark:text-sky-400 font-bold">t = {t.toFixed(2)} s</span>
            <span>t = 10,00 s</span>
          </div>
          <input
            type="range"
            min={0}
            max={10}
            step={0.05}
            value={t % 10}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Telemetría Canónica — Respuestas a los 3 Incisos Oficiales */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Inciso a) Persona respecto de Tierra
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            v = 45 km/h
          </span>
          <span className="text-[10px] text-slate-700 dark:text-slate-300 block mt-0.5">
            Mismo sentido que el tren (+45 km/h)
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Inciso b) Tren respecto del Auto
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            v = 140 km/h
          </span>
          <span className="text-[10px] text-slate-700 dark:text-slate-300 block mt-0.5">
            Mismo sentido que el tren (+140 km/h)
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Inciso c) Auto respecto de la Persona
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-rose-700 dark:text-rose-400">
            v = 135 km/h
          </span>
          <span className="text-[10px] text-slate-700 dark:text-slate-300 block mt-0.5">
            Sentido contrario al tren (-135 km/h)
          </span>
        </div>
      </div>
    </div>
  );
};
