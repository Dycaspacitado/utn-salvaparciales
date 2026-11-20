import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle2, TrendingUp, Sparkles, Navigation } from 'lucide-react';
import { CarBicycleBrakingSimulationConfig } from '@/types/exercise';

interface CarBicycleBrakingCanvasProps {
  config?: CarBicycleBrakingSimulationConfig;
}

export const CarBicycleBrakingCanvas: React.FC<CarBicycleBrakingCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Initial Parameters
  const v0Car = (config?.carInitialSpeedKmh ?? 108) / 3.6; // 30 m/s
  const vBike = (config?.bikeInitialSpeedKmh ?? 18) / 3.6; // 5 m/s
  const x0Bike = config?.initialSeparationMeters ?? 200; // 200 m
  const aCar = config?.carDecel ?? -1.0; // -1 m/s^2

  const tStop = -v0Car / aCar; // 30 s
  const xStop = v0Car * tStop + 0.5 * aCar * tStop * tStop; // 450 m
  const maxSimTime = 60; // 60 s

  // View tabs
  const [activeTab, setActiveTab] = useState<'road' | 'graph'>('road');

  // Interactive controls
  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);

  // Analytical positions at time t
  const getCarState = (t: number) => {
    if (t < 0) return { x: 0, v: v0Car, isStopped: false };
    if (t >= tStop) return { x: xStop, v: 0, isStopped: true };
    const x = v0Car * t + 0.5 * aCar * t * t;
    const v = v0Car + aCar * t;
    return { x, v, isStopped: false };
  };

  const getBikeState = (t: number) => {
    const x = x0Bike + vBike * t;
    return { x, v: vBike };
  };

  // Animation loop
  useEffect(() => {
    let animId: number;
    let lastStamp: number | null = null;

    const animate = (timestamp: number) => {
      if (lastStamp !== null && isPlaying) {
        const dt = (timestamp - lastStamp) / 1000;
        setTime((prev) => {
          const next = prev + dt * playbackSpeed * 2.0; // Smooth accelerated preview
          if (next >= maxSimTime) {
            setIsPlaying(false);
            return maxSimTime;
          }
          return next;
        });
      }
      lastStamp = timestamp;
      if (isPlaying) {
        animId = requestAnimationFrame(animate);
      }
    };

    if (isPlaying) {
      animId = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, maxSimTime]);

  // Main Canvas Rendering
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

    ctx.fillStyle = isDark ? '#090d16' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    if (activeTab === 'road') {
      drawRoadView(ctx, width, height);
    } else {
      drawGraphView(ctx, width, height);
    }
  }, [time, activeTab, isDark, resizeTick]);

  // Tab 1: Highway view
  const drawRoadView = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const isCompact = width < 480;
    const minX = -30;
    const maxX = 530;
    const paddingX = isCompact ? 18 : 40;
    const scale = (width - paddingX * 2) / (maxX - minX);

    const toPx = (m: number) => paddingX + (m - minX) * scale;
    const clampCenterX = (x: number, label: string) => {
      const tw = ctx.measureText(label).width;
      return Math.max(tw / 2 + 8, Math.min(width - tw / 2 - 8, x));
    };

    const roadY = Math.round(height * 0.44);
    const roadH = isCompact ? 88 : 108;

    // Grass / Ground
    const grassGrad = ctx.createLinearGradient(0, roadY + roadH / 2, 0, height);
    grassGrad.addColorStop(0, isDark ? '#0b1d16' : '#ecfdf5');
    grassGrad.addColorStop(1, isDark ? '#06100d' : '#d1fae5');
    ctx.fillStyle = grassGrad;
    ctx.fillRect(0, roadY + roadH / 2, width, height - (roadY + roadH / 2));

    const skyGrad = ctx.createLinearGradient(0, 0, 0, roadY - roadH / 2);
    skyGrad.addColorStop(0, isDark ? '#050b14' : '#f8fafc');
    skyGrad.addColorStop(1, isDark ? '#0b1424' : '#f1f5f9');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, roadY - roadH / 2);

    // Highway Asphalt
    ctx.fillStyle = isDark ? '#1e293b' : '#334155';
    ctx.fillRect(0, roadY - roadH / 2, width, roadH);

    // Road Shoulder lines
    ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, roadY - roadH / 2 + 4);
    ctx.lineTo(width, roadY - roadH / 2 + 4);
    ctx.moveTo(0, roadY + roadH / 2 - 4);
    ctx.lineTo(width, roadY + roadH / 2 - 4);
    ctx.stroke();

    // Center Dashed Line (Yellow)
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 2;
    ctx.setLineDash([16, 12]);
    ctx.beginPath();
    ctx.moveTo(0, roadY);
    ctx.lineTo(width, roadY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 1. Ticks numéricos superiores sin colisión
    const tickValues = isCompact ? [0, 200, 300, 450] : [0, 100, 200, 300, 400, 500];
    const keySet = new Set([0, 200, 250, 450]);
    const colorMap: Record<number, string> = {
      0: isDark ? '#38bdf8' : '#0284c7',
      200: isDark ? '#34d399' : '#047857',
      250: isDark ? '#facc15' : '#b45309',
      450: isDark ? '#f87171' : '#b91c1c',
    };

    const guideXs = new Set([...tickValues, 250, 450]);
    for (const gx of guideXs) {
      const px = toPx(gx);
      const isKey = keySet.has(gx);
      ctx.strokeStyle = isKey ? colorMap[gx] : 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = isKey ? 1.8 : 1;
      if (isKey) ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px, roadY - roadH / 2 - 8);
      ctx.lineTo(px, roadY + roadH / 2 + 8);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    let lastTickRight = -100;
    ctx.font = isCompact ? '9px monospace' : '10px monospace';
    ctx.textAlign = 'center';
    for (const tx of tickValues) {
      const px = toPx(tx);
      const lbl = `${tx}m`;
      const tw = ctx.measureText(lbl).width;
      const cx = clampCenterX(px, lbl);
      if (cx - tw / 2 < lastTickRight + 8) continue;
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(lbl, cx, roadY + roadH / 2 + 22);
      lastTickRight = cx + tw / 2;
    }

    // 2. Callouts escalonados por hitos (sin solapamiento)
    const callouts = [
      {
        x: 0,
        label: isCompact ? 'Auto' : '0 m: Inicio Auto',
        color: colorMap[0],
        row: 1,
      },
      {
        x: 200,
        label: isCompact ? 'Ciclista' : '200 m: Inicio Ciclista',
        color: colorMap[200],
        row: 2,
      },
      {
        x: 250,
        label: isCompact ? '1° Enc. (10s)' : '250 m: 1° Encuentro (10 s)',
        color: colorMap[250],
        row: 1,
      },
      {
        x: 450,
        label: isCompact ? 'Stop / 2° Enc.' : '450 m: Parada y 2° Enc. (50 s)',
        color: colorMap[450],
        row: 2,
      },
    ];

    callouts.forEach((c) => {
      const px = toPx(c.x);
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.arc(px, roadY + roadH / 2 + 10, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = isCompact ? 'bold 9px monospace' : 'bold 10px monospace';
      ctx.textAlign = 'center';
      const ly = c.row === 1 ? roadY + roadH / 2 + 40 : roadY + roadH / 2 + 56;
      const lx = clampCenterX(px, c.label);
      ctx.fillText(c.label, lx, ly);
    });

    // Positions of actors
    const car = getCarState(time);
    const bike = getBikeState(time);

    const carLaneY = roadY + roadH * 0.22; // lower lane
    const bikeLaneY = roadY - roadH * 0.22; // upper lane

    // Draw Cyclist
    drawRealisticCyclist(ctx, toPx(bike.x), bikeLaneY, bike.v, time, width);

    // Draw Car
    drawRealisticCar(ctx, toPx(car.x), carLaneY, car.v, car.isStopped, time, width);

    // Encounter Detection Alerts
    const distDiff = Math.abs(car.x - bike.x);
    if (distDiff < 4.0) {
      const encounterPx = (toPx(car.x) + toPx(bike.x)) / 2;
      ctx.save();
      const grad = ctx.createRadialGradient(encounterPx, roadY, 5, encounterPx, roadY, 50);
      grad.addColorStop(0, 'rgba(250, 204, 21, 0.5)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(encounterPx, roadY, 50, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isDark ? '#facc15' : '#b45309';
      ctx.font = isCompact ? 'bold 10.5px system-ui' : 'bold 12px system-ui';
      ctx.textAlign = 'center';
      const label = isCompact
        ? time < 30
          ? '¡1° Enc. (10s, 250m)!'
          : '¡2° Enc. (50s, 450m)!'
        : time < 30
        ? '¡1° ENCUENTRO (t = 10 s, x = 250 m)!'
        : '¡2° ENCUENTRO (t = 50 s, x = 450 m)!';
      ctx.fillText(label, clampCenterX(encounterPx, label), Math.max(20, roadY - roadH / 2 - 38));
      ctx.restore();
    }
  };

  // Artistic Helper: Realistic Car
  const drawRealisticCar = (
    ctx: CanvasRenderingContext2D,
    px: number,
    py: number,
    speedMs: number,
    isStopped: boolean,
    tSec: number,
    canvasWidth: number
  ) => {
    ctx.save();
    ctx.translate(px, py);

    const carL = 46;
    const carH = 18;

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.beginPath();
    ctx.ellipse(0, 7, carL / 2 + 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body Gradient (Metallic Red Sedan)
    const bodyGrad = ctx.createLinearGradient(-carL / 2, -carH, carL / 2, carH / 2);
    bodyGrad.addColorStop(0, '#b91c1c');
    bodyGrad.addColorStop(0.5, '#ef4444');
    bodyGrad.addColorStop(1, '#991b1b');
    ctx.fillStyle = bodyGrad;

    // Aerodynamic Chassis
    ctx.beginPath();
    ctx.moveTo(-carL / 2, 2);
    ctx.lineTo(-carL / 2 + 3, -7);
    ctx.lineTo(-carL / 2 + 12, -7); // trunk
    ctx.lineTo(-carL / 2 + 20, -carH); // rear windshield
    ctx.lineTo(carL / 2 - 14, -carH); // roof
    ctx.lineTo(carL / 2 - 4, -6); // front windshield
    ctx.lineTo(carL / 2, -3); // hood
    ctx.lineTo(carL / 2, 2); // bumper
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Windows (Tinted glass with reflection)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(-carL / 2 + 21, -carH + 2);
    ctx.lineTo(carL / 2 - 15, -carH + 2);
    ctx.lineTo(carL / 2 - 6, -7);
    ctx.lineTo(-carL / 2 + 14, -7);
    ctx.closePath();
    ctx.fill();

    // Window Pillar divider
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -carH + 2);
    ctx.lineTo(0, -7);
    ctx.stroke();

    // Brake Lights (Intense Glowing Red when decelerating, normal when stopped)
    const brakeBloom = !isStopped && speedMs > 0;
    if (brakeBloom) {
      const bloomGrad = ctx.createRadialGradient(-carL / 2 - 2, -2, 1, -carL / 2 - 2, -2, 16);
      bloomGrad.addColorStop(0, 'rgba(239, 68, 68, 0.9)');
      bloomGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bloomGrad;
      ctx.beginPath();
      ctx.arc(-carL / 2 - 2, -2, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = brakeBloom ? '#fee2e2' : '#dc2626';
    ctx.fillRect(-carL / 2 - 1, -5, 3, 5);

    // Front Headlight (Warm Beam cone)
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(carL / 2 - 1, -3, 3, 0, Math.PI * 2);
    ctx.fill();

    const beamGrad = ctx.createRadialGradient(carL / 2, -3, 2, carL / 2 + 45, -3, 40);
    beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
    beamGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(carL / 2, -3);
    ctx.lineTo(carL / 2 + 45, -12);
    ctx.lineTo(carL / 2 + 45, 6);
    ctx.closePath();
    ctx.fill();

    // Rotating Wheels
    const wheelRot = (speedMs * tSec * 4) % (Math.PI * 2);
    const drawCarWheel = (wx: number) => {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(wx, 3, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Rim
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(wx, 3, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Spokes
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let s = 0; s < 4; s++) {
        const ang = wheelRot + (s * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(wx, 3);
        ctx.lineTo(wx + Math.cos(ang) * 3, 3 + Math.sin(ang) * 3);
        ctx.stroke();
      }
    };

    drawCarWheel(-carL / 2 + 10);
    drawCarWheel(carL / 2 - 10);

    // Car Status Badge (ancho medido y clampeado para que nunca corte ni salga del canvas)
    const carBadgeText = isStopped ? 'DETENIDO' : `v = ${speedMs.toFixed(1)} m/s`;
    ctx.font = 'bold 9px monospace';
    const carBadgeW = Math.ceil(ctx.measureText(carBadgeText).width + 14);
    const carLocalX = Math.max(carBadgeW / 2 + 6 - px, Math.min(canvasWidth - carBadgeW / 2 - 6 - px, 0));
    const badgeColor = isStopped ? (isDark ? '#f87171' : '#b91c1c') : isDark ? '#38bdf8' : '#0284c7';

    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.96)';
    ctx.fillRect(carLocalX - carBadgeW / 2, -carH - 25, carBadgeW, 18);
    ctx.strokeStyle = badgeColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(carLocalX - carBadgeW / 2, -carH - 25, carBadgeW, 18);

    ctx.textAlign = 'center';
    ctx.fillStyle = badgeColor;
    ctx.fillText(carBadgeText, carLocalX, -carH - 13);

    ctx.restore();
  };

  // Artistic Helper: Realistic Cyclist
  const drawRealisticCyclist = (
    ctx: CanvasRenderingContext2D,
    px: number,
    py: number,
    speedMs: number,
    tSec: number,
    canvasWidth: number
  ) => {
    ctx.save();
    ctx.translate(px, py);

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 6, 20, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    const wheelRot = (speedMs * tSec * 5) % (Math.PI * 2);
    const drawBikeWheel = (wx: number) => {
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(wx, 1, 7, 0, Math.PI * 2);
      ctx.stroke();

      // Spokes
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.6)';
      ctx.lineWidth = 0.8;
      for (let s = 0; s < 6; s++) {
        const ang = wheelRot + (s * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(wx, 1);
        ctx.lineTo(wx + Math.cos(ang) * 7, 1 + Math.sin(ang) * 7);
        ctx.stroke();
      }
    };

    const rearWheelX = -13;
    const frontWheelX = 13;
    drawBikeWheel(rearWheelX);
    drawBikeWheel(frontWheelX);

    // Frame (Cyan Athletic Road Bike)
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(rearWheelX, 1); // rear hub
    ctx.lineTo(-4, -6); // seat tube bottom
    ctx.lineTo(frontWheelX, 1); // front hub
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(rearWheelX, 1);
    ctx.lineTo(-6, -14); // seat junction
    ctx.lineTo(7, -15); // head tube
    ctx.lineTo(-4, -6); // bottom bracket
    ctx.lineTo(-6, -14);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(7, -15);
    ctx.lineTo(frontWheelX, 1); // front fork
    ctx.stroke();

    // Handlebars
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(7, -15);
    ctx.lineTo(8, -18);
    ctx.lineTo(11, -16); // drop bars
    ctx.stroke();

    // Pedaling Legs animation
    const pedalAng = (speedMs * tSec * 4) % (Math.PI * 2);
    const kneeX = -4 + Math.cos(pedalAng) * 6;
    const kneeY = -12 + Math.sin(pedalAng) * 4;
    const footX = -4 + Math.cos(pedalAng) * 7;
    const footY = -6 + Math.sin(pedalAng) * 7;

    // Cyclist Body (Torso in aero position)
    ctx.strokeStyle = isDark ? '#34d399' : '#047857'; // Athletic emerald jersey
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-6, -15); // hips
    ctx.lineTo(4, -20); // shoulders
    ctx.stroke();

    // Arm to handlebars
    ctx.strokeStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(4, -20);
    ctx.lineTo(10, -17);
    ctx.stroke();

    // Leg
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6, -15);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(footX, footY);
    ctx.stroke();

    // Cyclist Helmet & Head
    ctx.fillStyle = '#facc15'; // Yellow safety helmet
    ctx.beginPath();
    ctx.arc(7, -24, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Cyclist Badge (ancho dinámico para contener v = 5 m/s sin desborde ni recorte lateral)
    const bikeBadgeText = canvasWidth < 460 ? 'v = 5 m/s' : 'v = 5 m/s (18 km/h)';
    ctx.font = 'bold 9px monospace';
    const bikeBadgeW = Math.ceil(ctx.measureText(bikeBadgeText).width + 14);
    const bikeLocalX = Math.max(bikeBadgeW / 2 + 6 - px, Math.min(canvasWidth - bikeBadgeW / 2 - 6 - px, 0));
    const bikeBadgeColor = isDark ? '#34d399' : '#047857';

    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.96)';
    ctx.fillRect(bikeLocalX - bikeBadgeW / 2, -46, bikeBadgeW, 17);
    ctx.strokeStyle = bikeBadgeColor;
    ctx.lineWidth = 1;
    ctx.strokeRect(bikeLocalX - bikeBadgeW / 2, -46, bikeBadgeW, 17);

    ctx.textAlign = 'center';
    ctx.fillStyle = bikeBadgeColor;
    ctx.fillText(bikeBadgeText, bikeLocalX, -34);

    ctx.restore();
  };

  // Tab 2: Cartesian x(t) Graph View
  const drawGraphView = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const isCompact = width < 440;
    const padL = isCompact ? 46 : 65;
    const padR = isCompact ? 16 : 40;
    const padT = 34;
    const padB = 46;

    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const tMax = 60; // 60 s
    const xMax = 550; // 550 m

    const toPlotX = (t: number) => padL + (t / tMax) * plotW;
    const toPlotY = (x: number) => padT + plotH - (x / xMax) * plotH;

    // Grid lines
    ctx.strokeStyle = isDark ? 'rgba(51, 65, 85, 0.3)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;

    for (let t = 0; t <= tMax; t += 10) {
      const px = toPlotX(t);
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, padT + plotH);
      ctx.stroke();

      if (!isCompact || t % 20 === 0) {
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${t}s`, px, padT + plotH + 16);
      }
    }

    for (let x = 0; x <= xMax; x += 100) {
      const py = toPlotY(x);
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(padL + plotW, py);
      ctx.stroke();

      if (!isCompact || x % 200 === 0 || x === 500) {
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '10px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${x}m`, padL - 6, py + 3);
      }
    }

    // Axes
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Tiempo t (s)', padL + plotW / 2, padT + plotH + 34);
    ctx.save();
    ctx.translate(isCompact ? 13 : padL - 44, padT + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Posición x (m)', 0, 0);
    ctx.restore();

    // 1. Spurious parabolic continuation
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let t = 30; t <= 50; t += 0.5) {
      const xMath = v0Car * t + 0.5 * aCar * t * t;
      const px = toPlotX(t);
      const py = toPlotY(xMath);
      if (t === 30) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Callout for false root t = 40 s (debajo de 400 m)
    const pxSpurious = toPlotX(40);
    const pySpurious = toPlotY(400);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
    ctx.beginPath();
    ctx.arc(pxSpurious, pySpurious, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
    ctx.font = '9px monospace';
    const spurLabel = isCompact ? 'Raíz espuria (40s)' : 'Raíz espuria (40 s, marcha atrás)';
    const spurTw = ctx.measureText(spurLabel).width;
    ctx.textAlign = 'center';
    ctx.fillText(
      spurLabel,
      Math.max(padL + spurTw / 2 + 4, Math.min(width - spurTw / 2 - 8, pxSpurious)),
      pySpurious + 18
    );

    // 2. Curve 1: Real Car Position
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let t = 0; t <= tMax; t += 0.5) {
      const carSt = getCarState(t);
      const px = toPlotX(t);
      const py = toPlotY(carSt.x);
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // 3. Curve 2: Cyclist Position
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let t = 0; t <= tMax; t += 1) {
      const bikeSt = getBikeState(t);
      const px = toPlotX(t);
      const py = toPlotY(bikeSt.x);
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Intersection 1: (10 s, 250 m)
    const p1X = toPlotX(10);
    const p1Y = toPlotY(250);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(p1X, p1Y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fef08a' : '#b45309';
    ctx.font = isCompact ? 'bold 9.5px system-ui' : 'bold 11px system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(isCompact ? '1° Enc. (10s, 250m)' : '1° Encuentro (10 s, 250 m)', p1X + 10, p1Y + 14);

    // Intersection 2: (50 s, 450 m)
    const p2X = toPlotX(50);
    const p2Y = toPlotY(450);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(p2X, p2Y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#bae6fd' : '#0369a1';
    ctx.font = isCompact ? 'bold 9.5px system-ui' : 'bold 11px system-ui';
    ctx.textAlign = 'right';
    ctx.fillText(isCompact ? '2° Enc. (50s)' : '2° Encuentro (50 s, 450 m)', width - padR - 4, p2Y - 12);

    // Car Stop Point: (30 s, 450 m)
    const pStopX = toPlotX(30);
    const pStopY = toPlotY(450);
    ctx.fillStyle = '#f87171';
    ctx.beginPath();
    ctx.arc(pStopX, pStopY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
    ctx.font = isCompact ? 'bold 9px monospace' : 'bold 10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(isCompact ? 'Stop (30s)' : 'Detención (30 s, 450 m)', Math.max(padL + 75, pStopX - 6), pStopY - 12);

    // Current Time Cursor
    const curPx = toPlotX(time);
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(curPx, padT);
    ctx.lineTo(curPx, padT + plotH);
    ctx.stroke();
    ctx.setLineDash([]);

    // Current points on curves
    const curCar = getCarState(time);
    const curBike = getBikeState(time);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(curPx, toPlotY(curCar.x), 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(curPx, toPlotY(curBike.x), 5, 0, Math.PI * 2);
    ctx.fill();
  };

  const car = getCarState(time);
  const bike = getBikeState(time);
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl space-y-4">
      {/* Simulation Header with View Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-sky-700 dark:text-cyan-400">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex flex-wrap items-center gap-2">
              Automóvil en Frenado vs Ciclista en MRU
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                Doble Encuentro Físico
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Auto desacelera a 1 m/s² hasta detenerse en 450 m (30 s). Ciclista avanza a 5 m/s constante.
            </p>
          </div>
        </div>

        {/* View Toggle Tabs */}
        <div className="flex items-center bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('road')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'road'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            🛣️ Carretera (1:1)
          </button>
          <button
            onClick={() => setActiveTab('graph')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'graph'
                ? 'bg-cyan-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            📈 Gráfica x(t)
          </button>
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div className="relative w-full h-[420px] sm:h-[480px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría y Trampa de Parcial (debajo del lienzo, sin tapar la pista) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          data-audit-card="sim-telemetry"
          className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl text-xs space-y-1.5 overflow-hidden"
        >
          <div className="font-mono text-[11px] text-sky-700 dark:text-cyan-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" /> Telemetría Cinemática
          </div>
          <div className="font-mono text-slate-700 dark:text-slate-300 space-y-0.5 break-words">
            <div>Tiempo: <span className="text-sky-700 dark:text-cyan-300 font-semibold">{time.toFixed(1)} s</span> / {maxSimTime} s</div>
            <div>
              Auto: <span className="text-rose-700 dark:text-rose-400 font-semibold">{car.x.toFixed(1)} m</span> | v ={' '}
              <span className="text-rose-700 dark:text-rose-300 font-semibold">{car.v.toFixed(1)} m/s</span>
              {car.isStopped && <span className="text-rose-600 dark:text-rose-500 font-bold ml-1">(DETENIDO)</span>}
            </div>
            <div>
              Ciclista: <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{bike.x.toFixed(1)} m</span> | v ={' '}
              <span className="text-emerald-700 dark:text-emerald-300 font-semibold">{bike.v.toFixed(1)} m/s</span>
            </div>
            <div>
              Separación: <span className="text-amber-700 dark:text-amber-300 font-semibold">{Math.abs(car.x - bike.x).toFixed(1)} m</span>
            </div>
          </div>
        </div>

        <div
          data-audit-card="sim-telemetry"
          className="bg-amber-50/70 dark:bg-slate-950/70 border border-amber-200 dark:border-slate-800 p-3.5 rounded-2xl text-xs space-y-1 overflow-hidden flex flex-col justify-center"
        >
          <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-400 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> Trampa de Parcial Evitada
          </div>
          <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug break-words">
            A los 30 s el auto frena a cero en 450 m y se queda quieto. Por eso el 2° encuentro es a los{' '}
            <strong className="text-sky-700 dark:text-cyan-300">50 s</strong> (cuando el ciclista llega a 450 m), ¡y <strong className="text-rose-700 dark:text-rose-400">NO a 40 s</strong>!
          </p>
        </div>
      </div>

      {/* Interactive Controls & Playback */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50/90 dark:bg-slate-950/70 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2.5 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all shadow-md ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold'
                : 'bg-cyan-600 hover:bg-cyan-500 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* Time Slider */}
        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 min-w-[45px]">
            {time.toFixed(1)} s
          </span>
          <input
            type="range"
            min="0"
            max={maxSimTime}
            step="0.1"
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-cyan-500 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
          />
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
            {maxSimTime} s
          </span>
        </div>

        {/* Direct Jumps to Key Events */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(10);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/70 dark:hover:bg-amber-900 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 transition-colors cursor-pointer"
          >
            ⚡ 1° Encuentro (10s, 250m)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(30);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/70 dark:hover:bg-rose-900 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 transition-colors cursor-pointer"
          >
            🛑 Parada Auto (30s, 450m)
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(50);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 dark:bg-cyan-950/70 dark:hover:bg-cyan-900 border border-sky-300 dark:border-cyan-800 text-sky-800 dark:text-cyan-300 transition-colors cursor-pointer"
          >
            ⚡ 2° Encuentro (50s, 450m)
          </button>
        </div>
      </div>
    </div>
  );
};
