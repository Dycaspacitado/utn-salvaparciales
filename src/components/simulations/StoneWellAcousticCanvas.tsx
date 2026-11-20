import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { StoneWellAcousticSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Volume2, Waves, Eye } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface StoneWellAcousticCanvasProps {
  config: StoneWellAcousticSimulationConfig;
}

export const StoneWellAcousticCanvas: React.FC<StoneWellAcousticCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos
  const totalTime = config.totalTime ?? 6.0; // 6 s totales
  const vSound = config.soundSpeed ?? 340; // 340 m/s
  const g = config.gravity ?? 10; // 10 m/s²

  // Cálculo exacto del tiempo de caída t1 y profundidad h:
  // h = 0.5 * g * t1^2 = 5 * t1^2
  // t2 = h / vSound = (5 * t1^2) / 340 = t1^2 / 68
  // t1 + t1^2 / 68 = 6 => t1^2 + 68*t1 - 408 = 0
  // t1 = (-68 + sqrt(68^2 - 4*1*(-408))) / 2 = (-68 + sqrt(4624 + 1632)) / 2 = (-68 + sqrt(6256)) / 2
  const tFall = useMemo(() => {
    const disc = 68 * 68 + 4 * 408;
    return (-68 + Math.sqrt(disc)) / 2; // ~5.5474 s
  }, []);

  const wellDepth = useMemo(() => 0.5 * g * tFall * tFall, [g, tFall]); // ~153.87 m
  const tSoundArrival = totalTime; // 6.0 s

  // Estado
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graph_y'>('scenario');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  const tMax = 6.5;

  // Animación continua solo mientras está en Play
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
  }, [isPlaying, playbackSpeed]);

  // Posición actual de la piedra y de la onda acústica
  const stoneState = useMemo(() => {
    if (t <= tFall) {
      const y = 0.5 * g * t * t;
      const v = g * t;
      return { y, v, state: 'falling' as const };
    } else {
      return { y: wellDepth, v: g * tFall, state: 'underwater' as const };
    }
  }, [t, tFall, g, wellDepth]);

  const soundWaveState = useMemo(() => {
    if (t < tFall) {
      return { y: wellDepth, active: false, reachedTop: false };
    } else {
      const timeSinceSplash = t - tFall;
      const distTraveled = vSound * timeSinceSplash;
      const y = Math.max(0, wellDepth - distTraveled);
      const reachedTop = y <= 0.05;
      return { y, active: true, reachedTop };
    }
  }, [t, tFall, vSound, wellDepth]);

  // Dibujado del canvas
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

    // Fondo general
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const isCompact = w < 460;
    const topY = 78;
    const bottomY = h - 42;
    const wellShaftH = bottomY - topY;

    // Función para convertir metros de profundidad (0 a 153.9) a píxeles Y
    const toPxY = (yMeters: number) => topY + (Math.min(yMeters, wellDepth) / wellDepth) * wellShaftH;

    // 1. Dibujar Terreno Superior (Cielo)
    const surfaceGrad = ctx.createLinearGradient(0, 0, 0, topY);
    surfaceGrad.addColorStop(0, isDark ? '#0a192f' : '#eff6ff');
    surfaceGrad.addColorStop(1, isDark ? '#0f172a' : '#dbeafe');
    ctx.fillStyle = surfaceGrad;
    ctx.fillRect(0, 0, w, topY);

    // Línea de suelo verde / pasto
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, topY - 5, w, 5);

    // 2. Geometría del Pozo Vertical (con espacio suficiente para cotas izquierda/derecha)
    const wellW = isCompact ? Math.min(76, Math.round(w * 0.28)) : Math.min(150, Math.round(w * 0.24));
    const wellLeft = isCompact ? Math.round(w * 0.41) : Math.round(w * 0.39);
    const wellRight = wellLeft + wellW;
    const wellCenterX = (wellLeft + wellRight) / 2;

    // Subsuelo rocoso a los lados del pozo
    const rockGradL = ctx.createLinearGradient(0, topY, wellLeft, topY);
    rockGradL.addColorStop(0, isDark ? '#090e17' : '#e2e8f0');
    rockGradL.addColorStop(1, isDark ? '#131e2c' : '#cbd5e1');
    ctx.fillStyle = rockGradL;
    ctx.fillRect(0, topY, wellLeft, h - topY);

    const rockGradR = ctx.createLinearGradient(wellRight, topY, w, topY);
    rockGradR.addColorStop(0, isDark ? '#131e2c' : '#cbd5e1');
    rockGradR.addColorStop(1, isDark ? '#090e17' : '#e2e8f0');
    ctx.fillStyle = rockGradR;
    ctx.fillRect(wellRight, topY, w - wellRight, h - topY);

    // Textura de estratos rocosos laterales
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(100, 116, 139, 0.22)';
    ctx.lineWidth = 1;
    for (let py = topY + 25; py < h; py += 30) {
      ctx.beginPath();
      ctx.moveTo(0, py + Math.sin(py) * 4);
      ctx.lineTo(wellLeft, py + Math.sin(py) * 4);
      ctx.moveTo(wellRight, py + Math.cos(py) * 4);
      ctx.lineTo(w, py + Math.cos(py) * 4);
      ctx.stroke();
    }

    // Interior del Pozo
    const shaftGrad = ctx.createLinearGradient(wellLeft, topY, wellRight, topY);
    shaftGrad.addColorStop(0, isDark ? '#0b111a' : '#f1f5f9');
    shaftGrad.addColorStop(0.2, isDark ? '#04070d' : '#f8fafc');
    shaftGrad.addColorStop(0.8, isDark ? '#04070d' : '#f8fafc');
    shaftGrad.addColorStop(1, isDark ? '#0b111a' : '#f1f5f9');
    ctx.fillStyle = shaftGrad;
    ctx.fillRect(wellLeft, topY, wellW, wellShaftH);

    // Paredes de mampostería del pozo
    ctx.strokeStyle = isDark ? '#334155' : '#64748b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(wellLeft, topY);
    ctx.lineTo(wellLeft, bottomY);
    ctx.moveTo(wellRight, topY);
    ctx.lineTo(wellRight, bottomY);
    ctx.stroke();

    // Ladrillos en las paredes
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.3)';
    ctx.lineWidth = 1;
    for (let yBrick = topY; yBrick < bottomY; yBrick += 18) {
      ctx.beginPath();
      ctx.moveTo(wellLeft - 8, yBrick);
      ctx.lineTo(wellLeft, yBrick);
      ctx.moveTo(wellRight, yBrick);
      ctx.lineTo(wellRight + 8, yBrick);
      ctx.stroke();
    }

    // 3. Agua en el fondo del pozo
    const waterGrad = ctx.createLinearGradient(0, bottomY, 0, h);
    waterGrad.addColorStop(0, 'rgba(6, 182, 212, 0.85)');
    waterGrad.addColorStop(0.3, '#0891b2');
    waterGrad.addColorStop(1, '#0e7490');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(wellLeft, bottomY, wellW, h - bottomY);

    // Superficie brillante del agua
    ctx.fillStyle = '#67e8f9';
    ctx.fillRect(wellLeft, bottomY - 1.5, wellW, 3);

    // 4. Marcadores de Profundidad (contenidos íntegramente dentro del margen izquierdo para no cortar el borde)
    const depthMarks = isCompact
      ? [
          { yM: 0, label: '0 m (Boca)', key: true },
          { yM: 50, label: '50 m', key: false },
          { yM: 100, label: '100 m', key: false },
          { yM: 153.9, label: 'h=153,9m', key: true },
        ]
      : [
          { yM: 0, label: '0 m (Boca pozo)', key: true },
          { yM: 25, label: '25 m', key: false },
          { yM: 50, label: '50 m', key: false },
          { yM: 75, label: '75 m', key: false },
          { yM: 100, label: '100 m', key: false },
          { yM: 125, label: '125 m', key: false },
          { yM: 153.9, label: 'h = 153,9 m (Agua)', key: true },
        ];

    const maxLeftTextW = Math.max(36, wellLeft - 26);
    depthMarks.forEach((m) => {
      const py = toPxY(m.yM);
      ctx.strokeStyle = m.key ? (isDark ? '#38bdf8' : '#0284c7') : 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = m.key ? 1.5 : 1;
      if (m.key) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(wellLeft - 14, py);
      ctx.lineTo(wellRight + 14, py);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = m.key
        ? m.yM === 0
          ? isDark
            ? '#38bdf8'
            : '#0369a1'
          : isDark
          ? '#34d399'
          : '#047857'
        : isDark
        ? '#94a3b8'
        : '#475569';
      ctx.font = m.key ? (isCompact ? 'bold 8.5px monospace' : 'bold 10px monospace') : '9px monospace';
      let txt = m.label;
      if (ctx.measureText(txt).width > maxLeftTextW) {
        txt = m.yM === 0 ? '0 m' : m.yM > 150 ? '153,9m' : `${m.yM}m`;
      }
      const labelY = m.yM === 0 ? py + 13 : m.yM > 150 ? py - 6 : py + 3;
      ctx.textAlign = 'right';
      ctx.fillText(txt, wellLeft - 18, labelY);
    });

    // 5. Brocal del Pozo y Estructura en la Superficie
    ctx.fillStyle = '#475569';
    ctx.fillRect(wellLeft - 12, topY - 16, 12, 16);
    ctx.fillRect(wellRight, topY - 16, 12, 16);

    ctx.fillStyle = '#78350f';
    ctx.fillRect(wellLeft - 8, topY - 46, wellW + 16, 6);
    ctx.fillRect(wellLeft - 6, topY - 46, 5, 30);
    ctx.fillRect(wellRight + 1, topY - 46, 5, 30);

    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(wellCenterX, topY - 40, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // 6. Observador con Oreja Atenta al Pozo
    const observerX = Math.min(w - (isCompact ? 26 : 36), wellRight + (isCompact ? 20 : 28));
    drawObserver(ctx, observerX, topY - 5, soundWaveState.reachedTop, w);

    // 7. Fenómeno Físico: Caída de la Piedra
    if (t < tFall) {
      const stonePy = toPxY(stoneState.y);
      drawRealisticStone(ctx, wellCenterX, stonePy, stoneState.v);

      // Estela de aire / velocidad
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wellCenterX, Math.max(topY, stonePy - 22));
      ctx.lineTo(wellCenterX, stonePy - 6);
      ctx.stroke();
    }

    // 8. Fenómeno Físico: Impacto en el Agua y Splash (t >= tFall)
    if (t >= tFall) {
      // Salpicadura de agua
      const splashAge = t - tFall;
      if (splashAge < 1.0) {
        const splashOpacity = Math.max(0, 1 - splashAge);
        ctx.save();
        ctx.fillStyle = `rgba(103, 232, 249, ${splashOpacity})`;
        // Gotas
        for (let i = -4; i <= 4; i++) {
          const dropX = wellCenterX + i * 14 + Math.sin(splashAge * 10 + i) * 8;
          const dropY = bottomY - Math.sin(splashAge * Math.PI) * (20 - Math.abs(i) * 3);
          ctx.beginPath();
          ctx.arc(dropX, dropY, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Piedra hundiéndose en el agua
      const sinkY = bottomY + Math.min(25, (t - tFall) * 30);
      ctx.save();
      ctx.globalAlpha = 0.5;
      drawRealisticStone(ctx, wellCenterX, sinkY, 0);
      ctx.restore();
    }

    // 9. Propagación de la Onda Sonora (Sonido subiendo a 340 m/s)
    if (soundWaveState.active) {
      const waveFrontPy = toPxY(soundWaveState.y);

      // Dibujar múltiples frentes de ondas sonoras esféricas/planas subiendo
      const numWaves = 5;
      const waveSpacing = 28;

      ctx.save();
      for (let i = 0; i < numWaves; i++) {
        const currentWavePy = waveFrontPy + i * waveSpacing;
        if (currentWavePy <= bottomY && currentWavePy >= topY - 15) {
          const alpha = Math.max(0.1, 0.85 - i * 0.16);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 2.5;

          ctx.beginPath();
          // Onda arqueada convexa hacia arriba (alejándose del agua hacia la boca)
          ctx.ellipse(
            wellCenterX,
            currentWavePy,
            wellW * 0.45,
            12,
            0,
            Math.PI,
            Math.PI * 2
          );
          ctx.stroke();
        }
      }

      // Etiqueta del frente de onda sonora (contenida estrictamente dentro de subsuelo derecho)
      if (waveFrontPy > topY + 14) {
        ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
        ctx.font = isCompact ? 'bold 8.5px system-ui' : 'bold 10px system-ui';
        ctx.textAlign = 'left';
        const availRight = w - wellRight - 14;
        const yWave = Math.max(0, wellDepth - (t - tFall) * vSound).toFixed(1);
        const fullWaveTxt = `Frente acústico: vₛ = 340 m/s (y = ${yWave} m)`;
        const midWaveTxt = `vₛ = 340 m/s (${yWave} m)`;
        const safeWavePy = Math.max(topY + 18, Math.min(h - 24, waveFrontPy));

        if (!isCompact && ctx.measureText(fullWaveTxt).width <= availRight) {
          ctx.fillText(fullWaveTxt, wellRight + 8, safeWavePy);
        } else if (ctx.measureText(midWaveTxt).width <= availRight) {
          ctx.fillText(midWaveTxt, wellRight + 8, safeWavePy);
        } else {
          const line1 = ctx.measureText('vₛ = 340 m/s').width <= availRight ? 'vₛ = 340 m/s' : '340 m/s';
          ctx.fillText(line1, wellRight + 8, safeWavePy - 4);
          ctx.fillText(`y = ${yWave} m`, wellRight + 8, safeWavePy + 8);
        }
      }
      ctx.restore();
    }

    // 10. Detección en la Boca del Pozo (t >= 6.0 s)
    if (soundWaveState.reachedTop) {
      ctx.save();
      const glow = ctx.createRadialGradient(wellCenterX, topY, 5, wellCenterX, topY, 60);
      glow.addColorStop(0, 'rgba(52, 211, 153, 0.45)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(wellCenterX, topY, 60, 0, Math.PI * 2);
      ctx.fill();

      // Cartel luminoso (en banda superior izquierda libre del poste y observador)
      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = isCompact ? 'bold 10.5px system-ui' : 'bold 12px system-ui';
      ctx.textAlign = 'center';
      const heardTxt = isCompact ? '👂 ¡SONIDO! (t = 6,0 s)' : '👂 ¡SONIDO ESCUCHADO! (t = 6,000 s)';
      const heardTw = ctx.measureText(heardTxt).width;
      ctx.fillText(
        heardTxt,
        Math.max(heardTw / 2 + 8, Math.min(w - heardTw / 2 - 8, wellCenterX)),
        Math.max(16, topY - 54)
      );
      ctx.restore();
    }
  }, [t, tFall, wellDepth, stoneState, soundWaveState, activeTab, vSound, isDark, resizeTick]);

  // Dibujado de la piedra
  const drawRealisticStone = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    v: number
  ) => {
    ctx.save();
    ctx.translate(x, y);

    // Sombra interna
    const stoneGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, 9);
    stoneGrad.addColorStop(0, '#cbd5e1');
    stoneGrad.addColorStop(0.5, '#64748b');
    stoneGrad.addColorStop(1, '#334155');
    ctx.fillStyle = stoneGrad;

    ctx.beginPath();
    ctx.moveTo(-5, -6);
    ctx.lineTo(4, -7);
    ctx.lineTo(8, -2);
    ctx.lineTo(6, 6);
    ctx.lineTo(-2, 8);
    ctx.lineTo(-7, 3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Etiqueta
    if (v > 0) {
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = '9px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`v = ${v.toFixed(1)} m/s`, 12, 3);
    }

    ctx.restore();
  };

  // Dibujado del observador con postura atenta
  const drawObserver = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    hearingSound: boolean,
    canvasW: number
  ) => {
    ctx.save();
    ctx.translate(x, y);

    // Color según si escucha el sonido
    const bodyColor = hearingSound ? (isDark ? '#34d399' : '#047857') : isDark ? '#94a3b8' : '#334155';

    // Cabeza
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.arc(0, -32, 6, 0, Math.PI * 2);
    ctx.fill();

    // Oreja resaltada
    ctx.fillStyle = hearingSound ? '#facc15' : '#cbd5e1';
    ctx.beginPath();
    ctx.arc(-5, -32, 3, 0, Math.PI * 2);
    ctx.fill();

    // Torso inclinado hacia el pozo
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(-4, -12); // torso
    ctx.lineTo(-8, 0); // pierna delantera
    ctx.moveTo(-4, -12);
    ctx.lineTo(4, 0); // pierna trasera
    ctx.stroke();

    // Brazo llevando la mano a la oreja
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-2, -22);
    ctx.lineTo(-7, -27);
    ctx.lineTo(-5, -31);
    ctx.stroke();

    // Onditas de audición en la oreja si escucha
    if (hearingSound) {
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 1.5;
      for (let r = 7; r <= 15; r += 4) {
        ctx.beginPath();
        ctx.arc(-5, -32, r, Math.PI * 0.8, Math.PI * 1.5);
        ctx.stroke();
      }
    }

    // Etiqueta (en banda derecha sin pisar al hombre ni desbordar)
    ctx.fillStyle = hearingSound ? (isDark ? '#34d399' : '#047857') : isDark ? '#94a3b8' : '#334155';
    ctx.font = 'bold 9px system-ui';
    const obsTw = ctx.measureText('Observador').width;
    const obsLocalX = Math.max(-x + obsTw / 2 + 8, Math.min(canvasW - x - obsTw / 2 - 8, 0));
    ctx.textAlign = 'center';
    ctx.fillText('Observador', obsLocalX, -42);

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
              Caída de Piedra en Pozo Profundo y Retorno Acústico
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Tiempo total: T = 6,00 s | v<sub>sonido</sub> = 340 m/s | g = 10 m/s²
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
              🕳️ Escenario del Pozo
            </button>
            <button
              onClick={() => setActiveTab('graph_y')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graph_y'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              📈 Gráfica y(t)
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'scenario' ? (
        <div className="flex flex-col gap-3">
          {/* Insignia de fase del fenómeno encima del lienzo (cero superposición) */}
          <div
            data-audit-card="sim-status"
            className="bg-slate-50 dark:bg-slate-900/85 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300"
          >
            {t === 0 ? (
              <span className="text-slate-700 dark:text-slate-300 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                Piedra en la boca del pozo (lista para soltar)
              </span>
            ) : t < tFall ? (
              <span className="text-amber-700 dark:text-amber-300 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
                Fase 1: Caída libre gravitatoria (MRUV)
              </span>
            ) : t < totalTime ? (
              <span className="text-sky-700 dark:text-cyan-300 font-semibold flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400 animate-pulse shrink-0" />
                Fase 2: Ascenso de la onda sonora a 340 m/s (MRU)
              </span>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-300 font-bold flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                Fase 3: ¡Sonido recibido a los 6,00 s!
              </span>
            )}
          </div>

          {/* Canvas */}
          <div className="relative w-full h-[420px] sm:h-[480px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#060a14] transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Telemetría */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-amber-500/30">
              <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 block mb-1">
                🪨 Piedra (MRUV)
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div>y: <span className="font-bold text-amber-700 dark:text-amber-300">{stoneState.y.toFixed(1)} m</span></div>
                <div>v: <span className="font-bold text-amber-700 dark:text-amber-300">{stoneState.v.toFixed(1)} m/s</span></div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-cyan-500/30">
              <span className="text-[11px] font-semibold text-sky-700 dark:text-cyan-400 block mb-1">
                🔊 Onda Sonora (MRU)
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div>y: <span className="font-bold text-sky-700 dark:text-cyan-300">{soundWaveState.y.toFixed(1)} m</span></div>
                <div>v<sub>s</sub>: <span className="font-bold text-sky-700 dark:text-cyan-300">{vSound} m/s</span></div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-purple-500/30">
              <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-400 block mb-1">
                📏 Profundidad del Pozo
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div className="text-base font-bold text-purple-700 dark:text-purple-300">153,9 m</div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">h = 5 · (5,548)²</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-emerald-500/30">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 block mb-1">
                ⏱️ Tiempo Transcurrido
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div className="text-base font-bold text-emerald-700 dark:text-emerald-300">{t.toFixed(3)} s</div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">T<sub>total</sub> = 6,000 s</div>
              </div>
            </div>
          </div>

          {/* Controles de Reproducción y Botones Clave */}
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
                  onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 0.5 : playbackSpeed === 0.5 ? 2 : 1)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold"
                  title="Velocidad de reproducción"
                >
                  {playbackSpeed}x
                </button>
              </div>

              {/* Botones de Salto Directo */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => {
                    setT(0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors"
                >
                  t = 0 s (Soltar)
                </button>
                <button
                  onClick={() => {
                    setT(2.5);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 dark:hover:bg-amber-900 border border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  t = 2,5 s (Caída)
                </button>
                <button
                  onClick={() => {
                    setT(tFall);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900 border border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  💥 t = 5,548 s (Impacto agua)
                </button>
                <button
                  onClick={() => {
                    setT(totalTime);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  👂 t = 6,000 s (Llegada sonido)
                </button>
              </div>
            </div>

            {/* Slider de tiempo */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">0s</span>
              <input
                type="range"
                min={0}
                max={tMax}
                step={0.02}
                value={t}
                onChange={(e) => {
                  setT(parseFloat(e.target.value));
                  setIsPlaying(false);
                }}
                className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{tMax}s</span>
            </div>
          </div>
        </div>
      ) : (
        /* Gráfico interactivo y(t) */
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Cinemático de Profundidad y(t): Caída de Piedra vs Retorno Acústico',
              xLabel: 't (s)',
              yLabel: 'Profundidad y (m)',
              tMin: 0,
              tMax: 6.5,
              yMin: 0,
              yMax: 180,
              curves: [
                {
                  id: 'stone',
                  name: 'Piedra: y₁(t) = 5·t² (MRUV de caída libre)',
                  color: '#fbbf24',
                  katexFormula: 'y_1(t) = 5t^2 \\quad (t \\le 5,548\\text{ s})',
                  fn: (time: number) => (time <= tFall ? 5 * time * time : 153.87),
                },
                {
                  id: 'sound',
                  name: 'Onda Sonora: y₂(t) = 153,9 - 340·(t - 5,548) (MRU ascendente)',
                  color: '#38bdf8',
                  katexFormula: 'y_2(t) = 153,9 - 340(t - 5,548) \\quad (5,548\\text{ s} \\le t \\le 6\\text{ s})',
                  fn: (time: number) => {
                    if (time < tFall || time > totalTime) return NaN;
                    const y = wellDepth - vSound * (time - tFall);
                    return Math.max(0, y);
                  },
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Boca del pozo: Se suelta la piedra (0s, 0m)',
                  color: '#fbbf24',
                },
                {
                  t: 5.548,
                  val: 153.9,
                  label: '💥 Choque con el agua (5,548s, 153,9m)',
                  color: '#f87171',
                },
                {
                  t: 6.0,
                  val: 0,
                  label: '👂 Sonido llega al observador (6,000s, 0m)',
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
