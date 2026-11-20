import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TwoCarsVelocityGraphSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, TrendingUp, Compass, Activity, Flag } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface TwoCarsVelocityGraphCanvasProps {
  config: TwoCarsVelocityGraphSimulationConfig;
}

export const TwoCarsVelocityGraphCanvas: React.FC<TwoCarsVelocityGraphCanvasProps> = ({ config }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del problema
  const x01 = 0; // Móvil 1 arranca en el origen
  const v01 = 0; // Parte del reposo
  const a1 = config.a1 ?? 2; // a1 = 2 m/s²

  const x02 = config.initialSeparation ?? 30; // Móvil 2 arranca a 30 m delante
  const v02 = config.v02 ?? 15; // v02 = 15 m/s
  const a2 = config.a2 ?? -1; // a2 = -1 m/s² (desacelera)

  // Tiempos clave
  const tVEqual = 5.0; // Instante donde v1 = v2 = 10 m/s
  const tEncounter = 5 + 3 * Math.sqrt(5); // Instante del cruce: t² - 10t - 20 = 0 => 11,708 s
  const xEncounter = x01 + v01 * tEncounter + 0.5 * a1 * tEncounter * tEncounter; // 137,08 m (la guía redondea a 136,9)
  const tMax2 = 15.0; // Instante de detención momentánea de Móvil 2 (v2 = 0)
  const xMax2 = 142.5; // Máximo alejamiento de Móvil 2

  // Rango de tiempo para la simulación
  const tMin = 0;
  const tMax = 18;

  // Estado interactivo
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graph_x' | 'graph_v'>('scenario');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // Ecuaciones horarias
  const getCar1State = (time: number) => {
    const pos = x01 + v01 * time + 0.5 * a1 * time * time;
    const vel = v01 + a1 * time;
    return { x: pos, v: vel, a: a1 };
  };

  const getCar2State = (time: number) => {
    const pos = x02 + v02 * time + 0.5 * a2 * time * time;
    const vel = v02 + a2 * time;
    return { x: pos, v: vel, a: a2 };
  };

  const car1 = useMemo(() => getCar1State(t), [t, a1]);
  const car2 = useMemo(() => getCar2State(t), [t, x02, v02, a2]);
  const rawDist = car2.x - car1.x;
  const distBetween = Math.abs(rawDist) < 0.05 ? 0 : rawDist; // evita mostrar -0.0

  // Bucle de animación (solo corre cuando está en Play)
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

  // Dibujado del canvas de escenario
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'scenario') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dimensionado con DPR
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    const w = rect.width;
    const h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isCompact = w < 460;
    const clampCenterX = (x: number, label: string) => {
      const tw = ctx.measureText(label).width;
      return Math.max(tw / 2 + 8, Math.min(w - tw / 2 - 8, x));
    };

    // Fondo
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    // Rango espacial visible en X: de -15m a 230m
    const xMinPhys = -15;
    const xMaxPhys = 230;
    const padL = isCompact ? 16 : 36;
    const padR = isCompact ? 16 : 36;
    const roadW = w - padL - padR;

    const toPx = (physX: number) => padL + ((physX - xMinPhys) / (xMaxPhys - xMinPhys)) * roadW;

    // Asfalto y banquina (dejando aire inferior para cotas escalonadas)
    const roadY = Math.round(h * 0.44);
    const roadH = isCompact ? 88 : 108;

    const grassGradTop = ctx.createLinearGradient(0, 0, 0, roadY - roadH / 2);
    grassGradTop.addColorStop(0, isDark ? '#0a1622' : '#f8fafc');
    grassGradTop.addColorStop(1, isDark ? '#0e2233' : '#e2e8f0');
    ctx.fillStyle = grassGradTop;
    ctx.fillRect(0, 0, w, roadY - roadH / 2);

    const grassGradBottom = ctx.createLinearGradient(0, roadY + roadH / 2, 0, h);
    grassGradBottom.addColorStop(0, isDark ? '#0e2233' : '#e2e8f0');
    grassGradBottom.addColorStop(1, isDark ? '#071018' : '#f1f5f9');
    ctx.fillStyle = grassGradBottom;
    ctx.fillRect(0, roadY + roadH / 2, w, h - (roadY + roadH / 2));

    // Bordes de la ruta
    ctx.fillStyle = isDark ? '#334155' : '#64748b';
    ctx.fillRect(0, roadY - roadH / 2 - 3, w, 3);
    ctx.fillRect(0, roadY + roadH / 2, w, 3);

    // Asfalto
    const asphaltGrad = ctx.createLinearGradient(0, roadY - roadH / 2, 0, roadY + roadH / 2);
    asphaltGrad.addColorStop(0, isDark ? '#131b26' : '#334155');
    asphaltGrad.addColorStop(0.5, isDark ? '#1e293b' : '#475569');
    asphaltGrad.addColorStop(1, isDark ? '#131b26' : '#334155');
    ctx.fillStyle = asphaltGrad;
    ctx.fillRect(0, roadY - roadH / 2, w, roadH);

    // Líneas divisorias de carril
    ctx.strokeStyle = isDark ? '#94a3b8' : '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.setLineDash([16, 14]);
    ctx.beginPath();
    ctx.moveTo(0, roadY);
    ctx.lineTo(w, roadY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Líneas laterales de banquina
    ctx.strokeStyle = 'rgba(234, 179, 8, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, roadY - roadH / 2 + 8);
    ctx.lineTo(w, roadY - roadH / 2 + 8);
    ctx.moveTo(0, roadY + roadH / 2 - 8);
    ctx.lineTo(w, roadY + roadH / 2 - 8);
    ctx.stroke();

    // Ticks numéricos superiores (sin solapamiento horizontal)
    const numericTicks = isCompact ? [0, 100, 200] : [0, 50, 100, 150, 200];
    let lastTickRight = -100;
    ctx.font = isCompact ? '9px monospace' : '10px monospace';
    ctx.textAlign = 'center';
    for (const tx of numericTicks) {
      const px = toPx(tx);
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, roadY - roadH / 2 - 8);
      ctx.lineTo(px, roadY + roadH / 2 + 8);
      ctx.stroke();

      const lbl = `${tx}m`;
      const tw = ctx.measureText(lbl).width;
      const cx = clampCenterX(px, lbl);
      if (cx - tw / 2 >= lastTickRight + 8) {
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.fillText(lbl, cx, roadY + roadH / 2 + 22);
        lastTickRight = cx + tw / 2;
      }
    }

    // Hitos clave escalonados en bandas inferiores (137,1 y 142,5 separados)
    const keyMilestones = [
      {
        x: 0,
        label: isCompact ? 'x₁=0' : 'x₁ = 0 m (Móvil 1)',
        color: isDark ? '#38bdf8' : '#0284c7',
        row: 1,
      },
      {
        x: 30,
        label: isCompact ? 'x₂=30m' : 'x₂ = 30 m (Móvil 2)',
        color: isDark ? '#f59e0b' : '#b45309',
        row: 2,
      },
      {
        x: 92.5,
        label: isCompact ? '92,5m' : 'x₂ = 92,5 m (t=5s)',
        color: isDark ? '#a78bfa' : '#6d28d9',
        row: 1,
      },
      {
        x: xEncounter,
        label: isCompact ? '137,1m Enc.' : 'xₑ = 137,1 m (Encuentro)',
        color: isDark ? '#34d399' : '#047857',
        row: 2,
      },
      {
        x: 142.5,
        label: isCompact ? '142,5m Stop' : 'x₂máx = 142,5 m (Detención 2)',
        color: isDark ? '#f87171' : '#b91c1c',
        row: 3,
      },
    ];

    keyMilestones.forEach((m) => {
      const px = toPx(m.x);
      if (px < 0 || px > w) return;
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px, roadY - roadH / 2 - 8);
      ctx.lineTo(px, roadY + roadH / 2 + 10);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(px, roadY + roadH / 2 + 12, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = isCompact ? 'bold 8.5px monospace' : 'bold 10px monospace';
      ctx.textAlign = 'center';
      const yPos = roadY + roadH / 2 + (m.row === 1 ? 38 : m.row === 2 ? 54 : 70);
      ctx.fillText(m.label, clampCenterX(px, m.label), yPos);
    });

    // Carriles: Móvil 1 en carril inferior, Móvil 2 en carril superior
    const lane1Y = roadY + roadH * 0.25;
    const lane2Y = roadY - roadH * 0.25;

    // Dibujar Móvil 1 y Móvil 2 (etiquetas en bordes opuestos para no cruzarse en el encuentro)
    drawCar1(ctx, toPx(car1.x), lane1Y, car1.v, t, w);
    drawCar2(ctx, toPx(car2.x), lane2Y, car2.v, t, w);

    // Resaltado de Encuentro si están a corta distancia
    if (Math.abs(car1.x - car2.x) < 3.5) {
      const pxEncounter = (toPx(car1.x) + toPx(car2.x)) / 2;
      ctx.save();
      const glow = ctx.createRadialGradient(pxEncounter, roadY, 5, pxEncounter, roadY, 55);
      glow.addColorStop(0, 'rgba(52, 211, 153, 0.45)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pxEncounter, roadY, 55, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = isCompact ? 'bold 10.5px system-ui' : 'bold 12px system-ui';
      ctx.textAlign = 'center';
      const encTxt = isCompact
        ? '¡ENCUENTRO! 137,1m (11,7s)'
        : '🚩 ¡ENCUENTRO! x = 137,1 m (t = 11,7 s)';
      ctx.fillText(encTxt, clampCenterX(pxEncounter, encTxt), Math.max(18, roadY - roadH / 2 - 42));
      ctx.restore();
    }

    // Flecha de distancia entre móviles
    if (t < tEncounter && distBetween > 2) {
      const p1 = toPx(car1.x);
      const p2 = toPx(car2.x);
      ctx.save();
      ctx.strokeStyle = isDark ? '#a78bfa' : '#7c3aed';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(p1, roadY);
      ctx.lineTo(p2, roadY);
      ctx.stroke();

      const dxTxt = `Δx = ${distBetween.toFixed(1)} m`;
      ctx.fillStyle = isDark ? '#c4b5fd' : '#e2e8f0';
      ctx.font = 'bold 9.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(dxTxt, clampCenterX((p1 + p2) / 2, dxTxt), roadY - 5);
      ctx.restore();
    }
  }, [t, car1, car2, distBetween, activeTab, isDark, resizeTick]);

  // Dibujado realista de Móvil 1 (Cyan / Celeste)
  const drawCar1 = (
    ctx: CanvasRenderingContext2D,
    px: number,
    py: number,
    v: number,
    time: number,
    canvasW: number
  ) => {
    ctx.save();
    ctx.translate(px, py);

    const carL = 48;
    const carH = 19;

    // Sombra del vehículo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 8, carL / 2 + 5, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cono de luz volumétrica delantera (faros)
    const beamGrad = ctx.createLinearGradient(carL / 2, 0, carL / 2 + 70, 0);
    beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
    beamGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(carL / 2 - 2, -2);
    ctx.lineTo(carL / 2 + 65, -16);
    ctx.lineTo(carL / 2 + 65, 16);
    ctx.lineTo(carL / 2 - 2, 5);
    ctx.closePath();
    ctx.fill();

    // Carrocería deportiva (gradiente azul cielo metálico)
    const bodyGrad = ctx.createLinearGradient(-carL / 2, -carH, carL / 2, carH);
    bodyGrad.addColorStop(0, '#0284c7');
    bodyGrad.addColorStop(0.4, '#38bdf8');
    bodyGrad.addColorStop(1, '#0369a1');
    ctx.fillStyle = bodyGrad;

    // Contorno aerodinámico
    ctx.beginPath();
    ctx.moveTo(-carL / 2 + 4, 5);
    ctx.lineTo(-carL / 2, 0);
    ctx.lineTo(-carL / 2 + 6, -6);
    ctx.lineTo(-carL * 0.15, -7);
    ctx.lineTo(0, -carH * 0.7);
    ctx.lineTo(carL * 0.25, -carH * 0.7);
    ctx.lineTo(carL * 0.42, -5);
    ctx.lineTo(carL / 2, 0);
    ctx.lineTo(carL / 2, 5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Cabina / Parabrisas oscurecido
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(-carL * 0.1, -6);
    ctx.lineTo(carL * 0.02, -carH * 0.65);
    ctx.lineTo(carL * 0.23, -carH * 0.65);
    ctx.lineTo(carL * 0.36, -5);
    ctx.closePath();
    ctx.fill();

    // Ruedas con rotación angular real ω = v / r
    const wheelR = 5.5;
    const wheelY = 5.5;
    const wheel1X = -carL * 0.28;
    const wheel2X = carL * 0.28;
    const angleRot = (v * time * 3.5) / wheelR;

    drawWheel(ctx, wheel1X, wheelY, wheelR, angleRot);
    drawWheel(ctx, wheel2X, wheelY, wheelR, angleRot);

    // Faros frontales LED
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(carL / 2 - 2, 0, 2.5, 3.5);

    // Escape con llamarada / estela de aceleración
    if (v > 1) {
      const flameW = Math.min(14, 2 + v * 0.45);
      const flameGrad = ctx.createLinearGradient(-carL / 2, 3, -carL / 2 - flameW, 3);
      flameGrad.addColorStop(0, 'rgba(56, 189, 248, 0.8)');
      flameGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(-carL / 2, 1);
      ctx.lineTo(-carL / 2 - flameW, 3);
      ctx.lineTo(-carL / 2, 5);
      ctx.closePath();
      ctx.fill();
    }

    // Etiqueta distintiva debajo de las ruedas de Móvil 1 (despejada del eje divisor y ticks inferiores)
    ctx.restore();
    ctx.save();
    const m1Full = `Móvil (1) · v₁ = ${v.toFixed(1)} m/s`;
    ctx.font = canvasW < 420 ? 'bold 8.5px monospace' : 'bold 9.5px monospace';
    const m1Tw = ctx.measureText(m1Full).width;
    const m1X = Math.max(m1Tw / 2 + 8, Math.min(canvasW - m1Tw / 2 - 8, px));
    ctx.fillStyle = isDark ? '#7dd3fc' : '#e0f2fe';
    ctx.textAlign = 'center';
    ctx.fillText(m1Full, m1X, py + 19);

    ctx.restore();
  };

  // Dibujado realista de Móvil 2 (Ámbar / Naranja - MRUV con Desaceleración)
  const drawCar2 = (
    ctx: CanvasRenderingContext2D,
    px: number,
    py: number,
    v: number,
    time: number,
    canvasW: number
  ) => {
    ctx.save();
    ctx.translate(px, py);

    // Si la velocidad se vuelve negativa (después de t = 15 s), el auto retrocede
    const isReversing = v < 0;
    if (isReversing) {
      ctx.scale(-1, 1); // Mirando hacia la izquierda
    }

    const carL = 46;
    const carH = 18;

    // Sombra del vehículo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 8, carL / 2 + 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Luces de freno activadas (rojas brillantes) ya que está desacelerando continuamente
    const brakeGlow = ctx.createRadialGradient(-carL / 2, 2, 2, -carL / 2 - 12, 2, 18);
    brakeGlow.addColorStop(0, 'rgba(239, 68, 68, 0.85)');
    brakeGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = brakeGlow;
    ctx.beginPath();
    ctx.arc(-carL / 2, 2, 15, 0, Math.PI * 2);
    ctx.fill();

    // Faro trasero rojo
    ctx.fillStyle = '#ff2222';
    ctx.fillRect(-carL / 2 - 1, 0, 3, 4);

    // Faro delantero si va hacia adelante
    if (!isReversing) {
      const beamGrad = ctx.createLinearGradient(carL / 2, 0, carL / 2 + 55, 0);
      beamGrad.addColorStop(0, 'rgba(251, 191, 36, 0.3)');
      beamGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(carL / 2 - 2, -2);
      ctx.lineTo(carL / 2 + 50, -14);
      ctx.lineTo(carL / 2 + 50, 14);
      ctx.lineTo(carL / 2 - 2, 4);
      ctx.closePath();
      ctx.fill();
    }

    // Carrocería ámbar / naranja metálico
    const bodyGrad = ctx.createLinearGradient(-carL / 2, -carH, carL / 2, carH);
    bodyGrad.addColorStop(0, '#c2410c');
    bodyGrad.addColorStop(0.4, '#f97316');
    bodyGrad.addColorStop(1, '#ea580c');
    ctx.fillStyle = bodyGrad;

    // Silueta aerodinámica de coupé
    ctx.beginPath();
    ctx.moveTo(-carL / 2 + 4, 5);
    ctx.lineTo(-carL / 2, 1);
    ctx.lineTo(-carL / 2 + 8, -5);
    ctx.lineTo(-carL * 0.12, -6);
    ctx.lineTo(0, -carH * 0.68);
    ctx.lineTo(carL * 0.22, -carH * 0.68);
    ctx.lineTo(carL * 0.4, -4);
    ctx.lineTo(carL / 2, 0);
    ctx.lineTo(carL / 2, 5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fdba74';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Ventanillas
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(-carL * 0.08, -5.5);
    ctx.lineTo(carL * 0.02, -carH * 0.62);
    ctx.lineTo(carL * 0.2, -carH * 0.62);
    ctx.lineTo(carL * 0.34, -4.5);
    ctx.closePath();
    ctx.fill();

    // Ruedas con rotación angular real
    const wheelR = 5.5;
    const wheelY = 5.5;
    const wheel1X = -carL * 0.28;
    const wheel2X = carL * 0.28;
    const angleRot = (v * time * 3.5) / wheelR;

    drawWheel(ctx, wheel1X, wheelY, wheelR, angleRot);
    drawWheel(ctx, wheel2X, wheelY, wheelR, angleRot);

    // Faros frontales
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(carL / 2 - 2, 0, 2.5, 3.5);

    // Etiqueta identificatoria encima de la ruta superior
    ctx.restore();
    ctx.save();
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = 'bold 10px system-ui';
    ctx.textAlign = 'center';
    const m2Lbl = 'Móvil (2)';
    const m2Tw = ctx.measureText(m2Lbl).width;
    ctx.fillText(m2Lbl, Math.max(m2Tw / 2 + 8, Math.min(canvasW - m2Tw / 2 - 8, px)), py - carH - 22);
    ctx.font = '9px monospace';
    const v2Lbl = `v₂ = ${v.toFixed(1)} m/s`;
    const v2Tw = ctx.measureText(v2Lbl).width;
    ctx.fillText(v2Lbl, Math.max(v2Tw / 2 + 8, Math.min(canvasW - v2Tw / 2 - 8, px)), py - carH - 11);
    ctx.restore();
  };

  // Rueda con rayos de aleación giratorios
  const drawWheel = (
    ctx: CanvasRenderingContext2D,
    wx: number,
    wy: number,
    r: number,
    rot: number
  ) => {
    ctx.save();
    ctx.translate(wx, wy);

    // Neumático de goma
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Llanta metálica
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.6, 0, Math.PI * 2);
    ctx.fill();

    // Rayos giratorios
    ctx.rotate(rot);
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos((i * Math.PI) / 2) * (r - 1), Math.sin((i * Math.PI) / 2) * (r - 1));
      ctx.stroke();
    }
    ctx.restore();
  };
  return (
    <div
      ref={containerRef}
      className="w-full bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4"
    >
      {/* Cabecera con selector de Pestañas */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Encuentro de Dos Móviles a Partir del Gráfico v(t)
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Móvil 1: a₁ = +2 m/s² (MRUV acelerado) | Móvil 2: v₀₂ = 15 m/s, a₂ = -1 m/s² (MRUV desacelerado)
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
              🛣️ Escenario
            </button>
            <button
              onClick={() => setActiveTab('graph_x')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graph_x'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              📈 Gráfica x(t)
            </button>
            <button
              onClick={() => setActiveTab('graph_v')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graph_v'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              📊 Gráfica v(t) Enunciado
            </button>
          </div>
        </div>
      </div>

      {/* Contenido según la pestaña activa */}
      {activeTab === 'scenario' ? (
        <div className="flex flex-col gap-3">
          {/* Insignia de estado encima del lienzo (cero superposición) */}
          <div
            data-audit-card="sim-status"
            className="flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-mono"
          >
            {t < tEncounter ? (
              <span className="text-amber-700 dark:text-amber-300 font-semibold">
                Móvil 2 al frente (Δx = +{distBetween.toFixed(1)} m)
              </span>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                🚩 Móvil 1 sobrepasó (Δx = {distBetween.toFixed(1)} m)
              </span>
            )}
          </div>

          {/* Canvas Escenario */}
          <div className="relative w-full h-[320px] sm:h-[360px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#060a14] transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Panel de Telemetría Numérica */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {/* Móvil 1 */}
            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-cyan-500/30">
              <span className="text-[11px] font-semibold text-sky-700 dark:text-cyan-400 block mb-1">
                🚗 Móvil 1 (MRUV a₁ = +2)
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div>x₁: <span className="font-bold text-sky-700 dark:text-cyan-300">{car1.x.toFixed(1)} m</span></div>
                <div>v₁: <span className="font-bold text-sky-700 dark:text-cyan-300">{car1.v.toFixed(1)} m/s</span></div>
              </div>
            </div>

            {/* Móvil 2 */}
            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-amber-500/30">
              <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 block mb-1">
                🏎️ Móvil 2 (MRUV a₂ = -1)
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div>x₂: <span className="font-bold text-amber-700 dark:text-amber-300">{car2.x.toFixed(1)} m</span></div>
                <div>v₂: <span className="font-bold text-amber-700 dark:text-amber-300">{car2.v.toFixed(1)} m/s</span></div>
              </div>
            </div>

            {/* Separación Relativa */}
            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-purple-500/30">
              <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-400 block mb-1">
                📏 Separación (x₂ - x₁)
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div>Δx: <span className="font-bold text-purple-700 dark:text-purple-300">{distBetween.toFixed(1)} m</span></div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">
                  {distBetween > 0 ? 'Móvil 2 adelanta' : 'Móvil 1 adelanta'}
                </div>
              </div>
            </div>

            {/* Cronómetro */}
            <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-emerald-500/30">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 block mb-1">
                ⏱️ Tiempo Transcurrido
              </span>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-0.5">
                <div className="text-base font-bold text-emerald-700 dark:text-emerald-300">{t.toFixed(2)} s</div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400">
                  t<sub>máx</sub> = 18 s
                </div>
              </div>
            </div>
          </div>

          {/* Controles de Reproducción y Slider */}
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
                  onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 2 : playbackSpeed === 2 ? 0.5 : 1)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold"
                  title="Velocidad de reproducción"
                >
                  {playbackSpeed}x
                </button>
              </div>

              {/* Botones de Salto Directo a Eventos Clave */}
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
                    setT(tVEqual);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/60 dark:hover:bg-purple-900 border border-purple-300 dark:border-purple-500/40 text-purple-800 dark:text-purple-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  ⚖️ t = 5 s (v₁=v₂)
                </button>
                <button
                  onClick={() => {
                    setT(tEncounter);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  🚩 t = 11,7 s (Encuentro)
                </button>
                <button
                  onClick={() => {
                    setT(tMax2);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900 border border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  🛑 t = 15 s (x₂máx)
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
                step={0.05}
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
      ) : activeTab === 'graph_x' ? (
        /* Gráfico Oficial x(t) */
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Cartesiano Oficial de Posición x(t) - Encuentro de Móviles',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 18,
              yMin: 0,
              yMax: 260,
              curves: [
                {
                  id: 'car1',
                  name: 'Móvil 1: x₁(t) = t²',
                  color: '#38bdf8',
                  katexFormula: 'x_1(t) = t^2',
                  fn: (time: number) => time * time,
                },
                {
                  id: 'car2',
                  name: 'Móvil 2: x₂(t) = 30 + 15t - 0,5t²',
                  color: '#f59e0b',
                  katexFormula: 'x_2(t) = 30 + 15t - 0,5t^2',
                  fn: (time: number) => 30 + 15 * time - 0.5 * time * time,
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Origen Móvil 1 (0s, 0m)',
                  color: '#38bdf8',
                },
                {
                  t: 0,
                  val: 30,
                  label: 'Posición Inicial Móvil 2 (0s, 30m)',
                  color: '#f59e0b',
                },
                {
                  t: 5,
                  val: 25,
                  label: 'x₁(5) = 25m (Misma pendiente v=10)',
                  color: '#38bdf8',
                },
                {
                  t: 5,
                  val: 92.5,
                  label: 'x₂(5) = 92,5m (Máx separación Δx=67,5m)',
                  color: '#a78bfa',
                },
                {
                  t: tEncounter,
                  val: xEncounter,
                  label: '🚩 Cruce e Intersección (11,7s, 137,1m)',
                  color: '#34d399',
                },
                {
                  t: 15,
                  val: 142.5,
                  label: '🛑 Vértice Móvil 2 (15s, 142,5m)',
                  color: '#f87171',
                },
              ],
            }}
          />
        </div>
      ) : (
        /* Gráfico v(t) del Enunciado */
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico v(t) Oficial del Enunciado: Velocidad vs Tiempo',
              xLabel: 't (s)',
              yLabel: 'v (m/s)',
              tMin: 0,
              tMax: 18,
              yMin: -5,
              yMax: 25,
              curves: [
                {
                  id: 'v1',
                  name: 'Móvil (1): v₁(t) = 2t (a₁ = +2 m/s²)',
                  color: '#38bdf8',
                  katexFormula: 'v_1(t) = 2t',
                  fn: (time: number) => 2 * time,
                },
                {
                  id: 'v2',
                  name: 'Móvil (2): v₂(t) = 15 - t (a₂ = -1 m/s²)',
                  color: '#f59e0b',
                  katexFormula: 'v_2(t) = 15 - t',
                  fn: (time: number) => 15 - time,
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'v₁(0) = 0 m/s',
                  color: '#38bdf8',
                },
                {
                  t: 0,
                  val: 15,
                  label: 'v₂(0) = 15 m/s',
                  color: '#f59e0b',
                },
                {
                  t: 5,
                  val: 10,
                  label: '⚖️ Intersección del Gráfico (5s, 10 m/s)',
                  color: '#a78bfa',
                },
                {
                  t: 11.71,
                  val: 23.4,
                  label: 'v₁(11,7s) = 23,4 m/s en el encuentro',
                  color: '#34d399',
                },
                {
                  t: 15,
                  val: 0,
                  label: '🛑 v₂(15s) = 0 m/s (Detención e inversión)',
                  color: '#f87171',
                },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
