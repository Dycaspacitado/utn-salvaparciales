import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Play, Pause, RotateCcw, Shield, Zap, Flag, TrendingUp, Navigation } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

export interface PoliceChaseSimulationConfig {
  type: 'police-chase';
  carSpeedKmh?: number; // 100 km/h = 27.78 m/s
  policeAccel?: number; // 3 m/s^2
  policeAccelTime?: number; // 12 s
}

interface PoliceChaseCanvasProps {
  config?: PoliceChaseSimulationConfig;
}

export const PoliceChaseCanvas: React.FC<PoliceChaseCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Modo de visualización: Carretera física vs Gráfico Cartesiano x(t)
  const [viewMode, setViewMode] = useState<'highway' | 'graph'>('highway');

  // Parámetros físicos
  const vCar = (100 * 1000) / 3600; // 27.778 m/s
  const aPolice = 3.0; // 3 m/s^2
  const tAccel = 12.0; // 12 s
  const vPoliceCruise = aPolice * tAccel; // 36 m/s
  const dPoliceAccel = 0.5 * aPolice * tAccel * tAccel; // 216 m

  // Encuentro (t > 12 s): 216 + 36 (t - 12) = vCar t  =>  t = (36·12 - 216) / (36 - vCar) = 26,27 s
  const tEncounter = (vPoliceCruise * tAccel - dPoliceAccel) / (vPoliceCruise - vCar);
  const xEncounter = vCar * tEncounter; // 729,7 m
  const fmt = (n: number, d: number) => n.toFixed(d).replace('.', ',');
  const tMax = 32.0;

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Configuración del gráfico cartesiano interactivo x(t)
  const graphConfig = {
    title: 'Gráfico Oficial x(t): Encuentro de Auto Infractor y Motocicleta Policial',
    xLabel: 't (s)',
    yLabel: 'x (m)',
    tMin: 0,
    tMax: 30,
    yMin: 0,
    yMax: 850,
    curves: [
      {
        id: 'car',
        name: 'Auto Infractor (MRU)',
        color: '#f59e0b',
        katexFormula: 'x_{\\text{auto}} = 27,78 \\cdot t',
        fn: (t: number) => vCar * t,
      },
      {
        id: 'police',
        name: 'Patrullero Moto (MRUV + MRU)',
        color: '#38bdf8',
        katexFormula: 'x_{\\text{pol}}(t)',
        fn: (t: number) => (t <= tAccel ? 0.5 * aPolice * t * t : dPoliceAccel + vPoliceCruise * (t - tAccel)),
      },
    ],
    keyPoints: [
      {
        t: 12,
        val: 216,
        label: 'Tangencia: Fin aceleración (12s, 216m)',
        color: '#38bdf8',
      },
      {
        t: 12,
        val: 333.33,
        label: 'Auto a los 12s (333m)',
        color: '#f59e0b',
      },
      {
        t: tEncounter,
        val: xEncounter,
        label: `🚩 Alcance (${fmt(tEncounter, 2)}s, ${fmt(xEncounter, 1)}m)`,
        color: '#34d399',
      },
    ],
  };

  // Loop de animación (solo corre cuando está en Play)
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastTime: number | null = null;

    const loop = (timestamp: number) => {
      if (lastTime === null) lastTime = timestamp;
      const dt = (timestamp - lastTime) / 1000;
      lastTime = timestamp;

      setCurrentTime((prev) => {
        const next = prev + dt * playbackSpeed * 1.5;
        if (next >= tMax) {
          setIsPlaying(false);
          return tMax;
        }
        return next;
      });
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, tMax]);

  // Cálculos instantáneos
  const xCar = vCar * currentTime;
  let xPolice = 0;
  let vPoliceCurrent = 0;
  if (currentTime <= tAccel) {
    xPolice = 0.5 * aPolice * currentTime * currentTime;
    vPoliceCurrent = aPolice * currentTime;
  } else {
    xPolice = dPoliceAccel + vPoliceCruise * (currentTime - tAccel);
    vPoliceCurrent = vPoliceCruise;
  }

  const separation = xCar - xPolice;
  const isEncountered = Math.abs(currentTime - tEncounter) < 0.4;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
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

    // Fondo paisaje nocturno / ruta
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#030712' : '#f8fafc');
    bgGrad.addColorStop(0.5, isDark ? '#0b1329' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#070c18' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Sistema de ruta: 0 a 850 metros
    const roadY = height * 0.54;
    const roadH = 80;
    const paddingX = 50;
    const roadW = width - paddingX * 2;
    const maxMeters = 860;

    const toPx = (m: number) => paddingX + (m / maxMeters) * roadW;

    // Banquina y pasto
    ctx.fillStyle = '#06170f';
    ctx.fillRect(0, roadY - 30, width, 30);
    ctx.fillRect(0, roadY + roadH, width, height - (roadY + roadH));

    // Asfalto
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(paddingX - 25, roadY, roadW + 50, roadH);

    // Línea discontinua
    ctx.strokeStyle = isDark ? '#facc15' : '#b45309';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 12]);
    ctx.beginPath();
    ctx.moveTo(paddingX - 25, roadY + roadH / 2);
    ctx.lineTo(paddingX + roadW + 25, roadY + roadH / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Mojones kilométricos cada 100 metros
    for (let m = 0; m <= 800; m += 100) {
      const px = toPx(m);
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, roadY - 20);
      ctx.lineTo(px, roadY + roadH);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${m}m`, px, roadY - 8);
    }

    // Marca de encuentro (729,7 m)
    const encPx = toPx(xEncounter);
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(encPx, roadY - 35);
    ctx.lineTo(encPx, roadY + roadH + 15);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`🚩 Alcance xe = ${fmt(xEncounter, 1)} m`, encPx, roadY + roadH + 15);

    // 1. Dibujar Auto Infractor Deportivo (Carril Superior)
    const carPxX = toPx(xCar);
    const carPxY = roadY + 20;

    ctx.save();
    ctx.translate(carPxX, carPxY);

    // Sombra proyectada suave en el asfalto
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 11, 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Silueta aerodinámica de coupé deportivo
    const carGrad = ctx.createLinearGradient(-26, -12, 26, 8);
    carGrad.addColorStop(0, '#f97316');
    carGrad.addColorStop(0.4, '#ea580c');
    carGrad.addColorStop(0.8, '#c2410c');
    carGrad.addColorStop(1, '#7c2d12');

    // Carrocería
    ctx.fillStyle = carGrad;
    ctx.beginPath();
    ctx.moveTo(-25, 6);
    ctx.lineTo(24, 6); // Base inferior
    ctx.quadraticCurveTo(27, 4, 26, 0); // Paragolpes delantero
    ctx.lineTo(22, -3); // Trompa baja
    ctx.lineTo(12, -6); // Capó inclinado
    ctx.lineTo(2, -13); // Parabrisas aerodinámico
    ctx.lineTo(-12, -13); // Techo
    ctx.lineTo(-20, -5); // Luneta trasera
    ctx.lineTo(-26, -2); // Cola y alerón
    ctx.closePath();
    ctx.fill();

    // Alerón trasero deportivo
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-27, -7, 6, 2.5);
    ctx.fillRect(-24, -4.5, 2, 3);

    // Cabina y ventanillas tintadas
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.moveTo(1, -12);
    ctx.lineTo(10, -6);
    ctx.lineTo(-10, -6);
    ctx.lineTo(-11, -12);
    ctx.closePath();
    ctx.fill();

    // Reflejo en parabrisas
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(2, -11);
    ctx.lineTo(8, -7);
    ctx.stroke();

    // Faros delanteros Xenón
    ctx.fillStyle = '#fef08a';
    ctx.shadowColor = '#fef08a';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(24, -1, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Haz de luz de faros delanteros sobre el asfalto
    const carLight = ctx.createLinearGradient(25, 0, 85, 0);
    carLight.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
    carLight.addColorStop(0.7, 'rgba(254, 240, 138, 0.15)');
    carLight.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = carLight;
    ctx.beginPath();
    ctx.moveTo(25, -2);
    ctx.lineTo(85, -12);
    ctx.lineTo(85, 12);
    ctx.lineTo(25, 4);
    ctx.closePath();
    ctx.fill();

    // Luces traseras rojas LED
    ctx.fillStyle = '#ef4444';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 6;
    ctx.fillRect(-26, -2, 2.5, 4);
    ctx.shadowBlur = 0;

    // Ruedas de aleación con rotación según velocidad
    const drawCarWheel = (wx: number, wy: number) => {
      ctx.save();
      ctx.translate(wx, wy);
      const wheelRot = (xCar / 0.35) % (Math.PI * 2);

      // Neumático
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Llanta de aleación plateada
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Rayos de llanta girando
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      for (let s = 0; s < 4; s++) {
        const ang = wheelRot + (s * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * 3.5, Math.sin(ang) * 3.5);
        ctx.stroke();
      }
      ctx.restore();
    };

    drawCarWheel(-15, 6);
    drawCarWheel(16, 6);

    // Vector velocidad auto
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(30, -22);
    ctx.stroke();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(34, -22);
    ctx.lineTo(27, -25);
    ctx.lineTo(27, -19);
    ctx.fill();

    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('v = 100 km/h (cte)', 8, -28);
    ctx.restore();

    // 2. Dibujar Patrullero en Motocicleta de Alta Fidelidad (Carril Inferior)
    const polPxX = toPx(xPolice);
    const polPxY = roadY + 58;

    ctx.save();
    ctx.translate(polPxX, polPxY);

    // Sombra de moto y oficial
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 9, 22, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ruedas de motocicleta con rayos
    const drawBikeWheel = (wx: number, wy: number) => {
      ctx.save();
      ctx.translate(wx, wy);
      const wheelRot = (xPolice / 0.32) % (Math.PI * 2);

      // Neumático
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();

      // Disco de freno cromado
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();

      // Eje central
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Rayos de aleación
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      for (let s = 0; s < 5; s++) {
        const ang = wheelRot + (s * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * 4, Math.sin(ang) * 4);
        ctx.stroke();
      }
      ctx.restore();
    };

    drawBikeWheel(-14, 5); // Rueda trasera
    drawBikeWheel(14, 5);  // Rueda delantera

    // Horquilla delantera telescópica y suspensión
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, 5);
    ctx.lineTo(8, -8);
    ctx.stroke();

    // Tubo de escape cromado hacia atrás
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-4, 4);
    ctx.lineTo(-17, 3);
    ctx.stroke();

    // Chasis de la patrulla policial (Blanco y Azul Policial de Carretera)
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(-14, 2);
    ctx.lineTo(8, -5);
    ctx.lineTo(12, -7);
    ctx.lineTo(10, 0);
    ctx.lineTo(-4, 4);
    ctx.closePath();
    ctx.fill();

    // Carenado blanco superior y tanque
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-6, -6);
    ctx.lineTo(8, -7);
    ctx.lineTo(11, -12);
    ctx.lineTo(4, -13);
    ctx.lineTo(-4, -10);
    ctx.closePath();
    ctx.fill();

    // Baúl / Maleta lateral policial trasera
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.roundRect(-17, -5, 8, 7, 2);
    ctx.fill();
    ctx.stroke();

    // Parabrisas aerodinámico transparente con reflejo cian
    ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.beginPath();
    ctx.moveTo(8, -12);
    ctx.lineTo(14, -17);
    ctx.lineTo(11, -7);
    ctx.closePath();
    ctx.fill();

    // Faro delantero LED de la moto
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(13, -8, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Haz de luz de la moto sobre el asfalto
    const bikeLight = ctx.createLinearGradient(14, 0, 75, 0);
    bikeLight.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
    bikeLight.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = bikeLight;
    ctx.beginPath();
    ctx.moveTo(14, -8);
    ctx.lineTo(75, -16);
    ctx.lineTo(75, 8);
    ctx.lineTo(14, -3);
    ctx.closePath();
    ctx.fill();

    // Oficial de Policía Conduciendo (Postura de persecución inclinada hacia adelante)
    // Pierna y bota
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(-6, -4);
    ctx.lineTo(2, 4);
    ctx.lineTo(6, 4);
    ctx.lineTo(1, -2);
    ctx.closePath();
    ctx.fill();

    // Torso con chaqueta policial azul marino
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(3, -10);
    ctx.lineTo(1, -19);
    ctx.lineTo(-6, -18);
    ctx.closePath();
    ctx.fill();

    // Chaleco / Banda reflectiva de alta visibilidad (amarillo-verde neón)
    ctx.fillStyle = '#84cc16';
    ctx.fillRect(-4, -17, 5, 3);

    // Brazo extendido hacia el manubrio
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-2, -16);
    ctx.lineTo(8, -10);
    ctx.stroke();

    // Guante de motociclista
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(8, -10, 2, 0, Math.PI * 2);
    ctx.fill();

    // Cabeza y Casco policial aerodinámico (Blanco con visera negra polarizada)
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(-2, -23, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Visera oscura aerodinámica mirando al frente (+X)
    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(0, -23, 3, -Math.PI * 0.35, Math.PI * 0.35);
    ctx.lineTo(0, -23);
    ctx.closePath();
    ctx.fill();

    // Mástil de baliza policial trasera estroboscópica
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-13, -5);
    ctx.lineTo(-13, -19);
    ctx.stroke();

    // Sirena policial doble titilante de alta intensidad (Azul / Roja alternante)
    const sirenFlashPhase = Math.sin(currentTime * 24);
    const isRedFlash = sirenFlashPhase > 0;

    // Sirena trasera en mástil
    ctx.save();
    ctx.shadowColor = isRedFlash ? '#ef4444' : '#3b82f6';
    ctx.shadowBlur = 14;
    ctx.fillStyle = isRedFlash ? '#ef4444' : '#3b82f6';
    ctx.beginPath();
    ctx.roundRect(-15, -23, 4.5, 5, 1.5);
    ctx.fill();

    // Sirena delantera en carenado (color opuesto)
    ctx.shadowColor = isRedFlash ? '#3b82f6' : '#ef4444';
    ctx.fillStyle = isRedFlash ? '#3b82f6' : '#ef4444';
    ctx.beginPath();
    ctx.roundRect(6, -11, 4, 3, 1);
    ctx.fill();
    ctx.restore();

    // Destello de halo policial
    ctx.fillStyle = isRedFlash ? 'rgba(239, 68, 68, 0.28)' : 'rgba(59, 130, 246, 0.28)';
    ctx.beginPath();
    ctx.arc(-13, -20, 18, 0, Math.PI * 2);
    ctx.fill();

    // Vector velocidad policía con glow neón
    ctx.save();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(0, 18);
    const vArrowLen = Math.min(50, Math.max(10, (vPoliceCurrent / 36) * 50));
    ctx.lineTo(vArrowLen, 18);
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(vArrowLen + 4, 18);
    ctx.lineTo(vArrowLen - 3, 15);
    ctx.lineTo(vArrowLen - 3, 21);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      currentTime <= tAccel
        ? `Acelerando: ${(vPoliceCurrent * 3.6).toFixed(0)} km/h (a = 3 m/s²)`
        : `Crucero: 130 km/h (36 m/s)`,
      12,
      29
    );
    ctx.restore();

    // 3. Efecto de alcance cuando coinciden
    if (isEncountered) {
      ctx.save();
      ctx.fillStyle = 'rgba(52, 211, 153, 0.25)';
      ctx.beginPath();
      ctx.arc(encPx, roadY + roadH / 2, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }
  }, [currentTime, xCar, xPolice, vPoliceCurrent, isEncountered, isDark, resizeTick]);
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Persecución Policial: Moto Patrullera y Automóvil Infractor
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                MRUV (12s a 3 m/s²) + MRU
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Auto a 100 km/h (27,8 m/s). Moto acelera durante 12s hasta 36 m/s y lo alcanza a los {fmt(tEncounter, 2)} s a {fmt(xEncounter, 1)} metros.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Selector de modo de vista */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setViewMode('highway')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'highway'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>🛣️ Carretera</span>
            </button>
            <button
              onClick={() => setViewMode('graph')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'graph'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>📈 Gráfica x(t)</span>
            </button>
          </div>

          {isEncountered && (
            <div className="hidden sm:flex px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-400 dark:border-emerald-500 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold items-center gap-1.5">
              <Flag className="w-3.5 h-3.5" /> ¡Alcanzado en x = {fmt(xEncounter, 1)} m!
            </div>
          )}
        </div>
      </div>

      {viewMode === 'highway' ? (
        <>
          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#030712] transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Controles de Carretera */}
          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-lg shadow-cyan-900/30 transition-all"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pausar' : 'Reanudar'}</span>
              </button>

              <button
                onClick={() => {
                  setCurrentTime(0);
                  setIsPlaying(false);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold transition-colors"
                title="Reiniciar a t = 0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>

              <button
                onClick={() => {
                  setCurrentTime(tEncounter);
                  setIsPlaying(false);
                }}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-mono font-semibold transition-all"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Saltar al Alcance (te = {fmt(tEncounter, 2)}s)</span>
              </button>
            </div>

            <div className="flex-1 min-w-[200px] flex items-center gap-3">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">t = 0s</span>
              <input
                type="range"
                min="0"
                max={tMax}
                step="0.1"
                value={currentTime}
                onChange={(e) => {
                  setCurrentTime(parseFloat(e.target.value));
                  setIsPlaying(false);
                }}
                className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <span className="text-xs font-mono text-sky-700 dark:text-cyan-300 font-bold w-14 text-right">
                {currentTime.toFixed(1)}s
              </span>
            </div>
          </div>

          {/* Telemetría */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
              <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Tiempo</span>
              <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{currentTime.toFixed(2)} s</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
              <span className="block text-[10px] text-amber-700 dark:text-amber-400 uppercase tracking-wider">Auto Infractor</span>
              <span className="text-sm font-bold text-amber-700 dark:text-amber-400">{xCar.toFixed(1)} m</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
              <span className="block text-[10px] text-sky-700 dark:text-sky-400 uppercase tracking-wider">Moto Policía</span>
              <span className="text-sm font-bold text-sky-700 dark:text-sky-400">{xPolice.toFixed(1)} m</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
              <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Ventaja Auto</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{Math.max(0, separation).toFixed(1)} m</span>
            </div>
            <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
              <span className="block text-[10px] text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Velocidad Moto</span>
              <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{(vPoliceCurrent * 3.6).toFixed(1)} km/h</span>
            </div>
          </div>
        </>
      ) : (
        <KinematicGraphPlot config={graphConfig} />
      )}
    </div>
  );
};
