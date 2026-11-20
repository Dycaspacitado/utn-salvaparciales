import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BuildingDoormanDropSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Building2, Timer, Eye, Sparkles } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface BuildingDoormanDropCanvasProps {
  config: BuildingDoormanDropSimulationConfig;
}

export const BuildingDoormanDropCanvas: React.FC<BuildingDoormanDropCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del enunciado
  const doorH = config.doorHeight ?? 2.0; // 2 m de altura
  const floorH = config.floorHeight ?? 3.0; // 3 m cada piso
  const dtDoor = config.doorPassTime ?? 0.15; // 0.15 s en cruzar la puerta
  const g = config.gravity ?? 10.0; // 10 m/s² (según guía UTN)

  // Deducción analítica exacta:
  // Al pasar por el dintel (y = 2m): velocidad v1
  // Tramo de la puerta: 2 = v1 * dtDoor + 0.5 * g * dtDoor^2
  // v1 = (2 - 0.5 * g * dtDoor^2) / dtDoor
  // Con g=10, dtDoor=0.15: v1 = (2 - 0.5 * 10 * 0.0225) / 0.15 = (2 - 0.1125) / 0.15 = 1.8875 / 0.15 = 12.5833 m/s
  // Altura de caída previa: h1 = v1^2 / (2 * g) = (12.5833)^2 / 20 = 7.917 m
  // Altura total de lanzamiento: hTotal = 2 + 7.917 = 9.917 m (~ 9.9 m)
  // Tiempo hasta el dintel: t1 = v1 / g = 1.2583 s
  // Tiempo hasta el suelo: t2 = t1 + dtDoor = 1.4083 s

  const v1 = useMemo(() => (doorH - 0.5 * g * dtDoor * dtDoor) / dtDoor, [doorH, g, dtDoor]);
  const hDropPrev = useMemo(() => (v1 * v1) / (2 * g), [v1, g]);
  const hRelease = useMemo(() => doorH + hDropPrev, [doorH, hDropPrev]); // 9.917 m
  const tDoorTop = useMemo(() => v1 / g, [v1, g]); // ~1.258 s
  const tGround = useMemo(() => tDoorTop + dtDoor, [tDoorTop, dtDoor]); // ~1.408 s

  const tMax = tGround + 0.35; // ~1.75 s

  // Estado de interactividad
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(0.5); // Default 0.5x para apreciar el cruce de 0.15s
  const [activeTab, setActiveTab] = useState<'scenario' | 'graph_y'>('scenario');
  const [objectKind, setObjectKind] = useState<'ball' | 'apple' | 'keys'>('ball');

  // Loop de animación (solo corre cuando está en Play)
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
  }, [isPlaying, playbackSpeed, tMax]);

  // Cálculo cinemático instantáneo
  const currentY = useMemo(() => {
    if (t <= 0) return hRelease;
    if (t >= tGround) return 0;
    return Math.max(0, hRelease - 0.5 * g * t * t);
  }, [t, hRelease, g, tGround]);

  const currentV = useMemo(() => {
    if (t <= 0) return 0;
    if (t >= tGround) return g * tGround;
    return g * t;
  }, [t, g, tGround]);

  const isInsideDoor = t >= tDoorTop && t <= tGround;
  const hasHitGround = t >= tGround;

  // Dibujado del canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'scenario') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.resetTransform();
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    const isCompact = width < 440;
    const yMaxPhysics = 12.2;
    const groundScreenY = height * 0.88;
    const topScreenY = height * 0.12;
    const scaleY = (groundScreenY - topScreenY) / yMaxPhysics;

    const toScreenY = (yMeters: number) => groundScreenY - yMeters * scaleY;

    // 1. Cielo urbano con contraste Claro/Oscuro
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, isDark ? '#090d16' : '#f8fafc');
    skyGrad.addColorStop(0.5, isDark ? '#131b2e' : '#e2e8f0');
    skyGrad.addColorStop(1, isDark ? '#1e293b' : '#cbd5e1');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Acera y calle en el suelo
    ctx.fillStyle = isDark ? '#0f172a' : '#334155';
    ctx.fillRect(0, groundScreenY, width, height - groundScreenY);

    ctx.strokeStyle = isDark ? '#334155' : '#475569';
    ctx.lineWidth = 1;
    for (let bx = 0; bx < width; bx += 24) {
      ctx.strokeRect(bx, groundScreenY, 24, height - groundScreenY);
    }
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, groundScreenY - 3, width, 4);

    // 3. Fachada del edificio adaptativa (dejando regla izquierda y banda del portero libres)
    const rulerX = isCompact ? 48 : Math.min(126, Math.round(width * 0.24));
    const buildingLeft = isCompact ? Math.round(width * 0.45) : Math.round(width * 0.37);
    const buildingRight = width - (isCompact ? 10 : 24);
    const buildingWidth = Math.max(82, buildingRight - buildingLeft);
    const buildingTop = toScreenY(12.0);
    const buildingHeight = groundScreenY - buildingTop;

    const facadeGrad = ctx.createLinearGradient(buildingLeft, 0, buildingRight, 0);
    facadeGrad.addColorStop(0, '#2d3748');
    facadeGrad.addColorStop(0.5, '#374151');
    facadeGrad.addColorStop(1, '#1f2937');
    ctx.fillStyle = facadeGrad;
    ctx.fillRect(buildingLeft, buildingTop, buildingWidth, buildingHeight);

    ctx.fillStyle = '#4b5563';
    ctx.fillRect(buildingLeft - 6, buildingTop - 10, buildingWidth + 12, 10);
    ctx.fillStyle = '#6b7280';
    ctx.fillRect(buildingLeft - 3, buildingTop - 14, buildingWidth + 6, 4);

    for (let f = 1; f <= 3; f++) {
      const fy = toScreenY(f * floorH);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(buildingLeft - 3, fy - 3, buildingWidth + 6, 6);
      ctx.fillStyle = '#4b5563';
      ctx.fillRect(buildingLeft - 1, fy - 1, buildingWidth + 2, 2);
    }

    // 4. Puerta de entrada principal en Planta Baja (0 a 2 m de altura)
    const doorWidth = Math.min(54, Math.round(buildingWidth * 0.34));
    const doorX = buildingLeft + Math.round(buildingWidth * 0.16);
    const doorTopY = toScreenY(doorH);
    const doorHeightPx = groundScreenY - doorTopY;

    // Marco exterior de cantería
    ctx.fillStyle = '#64748b';
    ctx.fillRect(doorX - 6, doorTopY - 8, doorWidth + 12, doorHeightPx + 8);

    // Hojas de la puerta (madera barnizada clásica)
    const doorGrad = ctx.createLinearGradient(doorX, 0, doorX + doorWidth, 0);
    doorGrad.addColorStop(0, '#78350f');
    doorGrad.addColorStop(0.5, '#92400e');
    doorGrad.addColorStop(1, '#451a03');
    ctx.fillStyle = doorGrad;
    ctx.fillRect(doorX, doorTopY, doorWidth, doorHeightPx);

    // Paneles de vidrio y madera tallada de la puerta
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(doorX + 4, doorTopY + 6, doorWidth / 2 - 6, doorHeightPx * 0.4);
    ctx.strokeRect(doorX + doorWidth / 2 + 2, doorTopY + 6, doorWidth / 2 - 6, doorHeightPx * 0.4);
    ctx.strokeRect(doorX + 4, doorTopY + doorHeightPx * 0.48, doorWidth / 2 - 6, doorHeightPx * 0.45);
    ctx.strokeRect(doorX + doorWidth / 2 + 2, doorTopY + doorHeightPx * 0.48, doorWidth / 2 - 6, doorHeightPx * 0.45);

    // Vidrio superior (banderola)
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.fillRect(doorX + 4, doorTopY + 6, doorWidth - 8, doorHeightPx * 0.35);

    // Picaportes dorados de latón
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(doorX + doorWidth / 2 - 4, doorTopY + doorHeightPx * 0.55, 2.5, 0, Math.PI * 2);
    ctx.arc(doorX + doorWidth / 2 + 4, doorTopY + doorHeightPx * 0.55, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 5. Fotocélula / Sensores ópticos en la puerta (Dintel y Base)
    // Sensor Dintel (y = 2.0 m)
    const sensorX = doorX - 16;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(sensorX, doorTopY - 4, 10, 8);
    ctx.fillStyle = isInsideDoor || currentY <= doorH ? '#ef4444' : '#64748b';
    ctx.beginPath();
    ctx.arc(sensorX + 5, doorTopY, 3, 0, Math.PI * 2);
    ctx.fill();

    // Haz infrarrojo horizontal en dintel
    ctx.strokeStyle = isInsideDoor ? '#34d399' : 'rgba(239, 68, 68, 0.4)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sensorX + 10, doorTopY);
    ctx.lineTo(doorX + doorWidth + 25, doorTopY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sensor Suelo (y = 0.0 m)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(sensorX, groundScreenY - 6, 10, 8);
    ctx.fillStyle = hasHitGround ? '#34d399' : '#64748b';
    ctx.beginPath();
    ctx.arc(sensorX + 5, groundScreenY - 2, 3, 0, Math.PI * 2);
    ctx.fill();

    // Haz infrarrojo en el suelo
    ctx.strokeStyle = hasHitGround ? '#34d399' : 'rgba(239, 68, 68, 0.4)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sensorX + 10, groundScreenY - 2);
    ctx.lineTo(doorX + doorWidth + 25, groundScreenY - 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Cota de altura de la puerta: 2.0 m (estrictamente dentro de la fachada)
    const bracketX = Math.min(buildingRight - 14, doorX + doorWidth + 8);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(bracketX, doorTopY);
    ctx.lineTo(bracketX + 5, doorTopY);
    ctx.moveTo(bracketX + 2.5, doorTopY);
    ctx.lineTo(bracketX + 2.5, groundScreenY);
    ctx.moveTo(bracketX, groundScreenY);
    ctx.lineTo(bracketX + 5, groundScreenY);
    ctx.stroke();

    const availDoorLblW = buildingRight - (bracketX + 8) - 4;
    ctx.fillStyle = '#7dd3fc';
    ctx.font = isCompact ? 'bold 8.5px monospace' : 'bold 10.5px monospace';
    ctx.textAlign = 'left';
    const doorLbl =
      !isCompact && ctx.measureText('Puerta: h = 2,0 m').width <= availDoorLblW
        ? 'Puerta: h = 2,0 m'
        : ctx.measureText('h=2m').width <= availDoorLblW
        ? 'h=2m'
        : '';
    if (doorLbl) {
      ctx.fillText(doorLbl, bracketX + 8, (doorTopY + groundScreenY) / 2 - 2);
      ctx.font = '8.5px monospace';
      ctx.fillStyle = '#cbd5e1';
      const dtLbl = ctx.measureText('Δt = 0,15 s').width <= availDoorLblW ? 'Δt = 0,15 s' : '0,15s';
      if (ctx.measureText(dtLbl).width <= availDoorLblW) {
        ctx.fillText(dtLbl, bracketX + 8, (doorTopY + groundScreenY) / 2 + 10);
      }
    }

    // 6. Portero de pie en la acera a la izquierda del edificio
    const doormanX = Math.max(rulerX + 14, buildingLeft - (isCompact ? 16 : 34));
    const doormanFootY = groundScreenY;
    const doormanH = scaleY * 1.75;

    // Silueta detallada del portero con uniforme
    // Zapatos
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(doormanX - 7, doormanFootY - 4, 7, 4);
    ctx.fillRect(doormanX + 1, doormanFootY - 4, 7, 4);

    // Pantalones azul marino
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(doormanX - 6, doormanFootY - doormanH * 0.45, 5, doormanH * 0.45 - 4);
    ctx.fillRect(doormanX + 1, doormanFootY - doormanH * 0.45, 5, doormanH * 0.45 - 4);

    // Chaqueta de uniforme con botones dorados
    const torsoTop = doormanFootY - doormanH * 0.82;
    const torsoH = doormanH * 0.38;
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(doormanX - 8, torsoTop, 16, torsoH, 3);
    ctx.fill();

    // Botonadura dorada
    ctx.fillStyle = '#fbbf24';
    for (let bi = 1; bi <= 3; bi++) {
      ctx.beginPath();
      ctx.arc(doormanX, torsoTop + bi * (torsoH / 4), 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brazo extendido sosteniendo el cronómetro
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(doormanX + 6, torsoTop + 6);
    ctx.lineTo(doormanX + 14, torsoTop + 14);
    ctx.stroke();

    // Cronómetro en la mano
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(doormanX + 15, torsoTop + 15, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isInsideDoor ? '#34d399' : '#38bdf8';
    ctx.beginPath();
    ctx.arc(doormanX + 15, torsoTop + 15, 2, 0, Math.PI * 2);
    ctx.fill();

    // Cabeza y gorra del portero
    const headY = torsoTop - 7;
    ctx.fillStyle = '#fed7aa'; // Piel
    ctx.beginPath();
    ctx.arc(doormanX, headY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Gorra con visera de portero
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(doormanX - 6, headY - 6, 12, 4);
    ctx.fillRect(doormanX - 4, headY - 8, 8, 3);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(doormanX + 1, headY - 4, 7, 2); // Visera
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(doormanX - 2, headY - 5, 1.2, 0, Math.PI * 2); // Escarpela dorada
    ctx.fill();

    // Etiqueta del portero
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Portero', doormanX, headY - 12);

    // 7. Ventanas de los pisos superiores y balcón
    const windowColX = doorX + doorWidth * 0.4;
    const winW = 28;
    const winH = 42;

    // Piso 1 (y = 3 a 6 m) - Ventana clásica con marco
    const p1WinY = toScreenY(4.5) - winH / 2;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(windowColX - winW / 2 - 3, p1WinY - 4, winW + 6, winH + 8);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(windowColX - winW / 2, p1WinY, winW, winH);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.fillRect(windowColX - winW / 2 + 2, p1WinY + 2, winW / 2 - 3, winH - 4);
    ctx.fillRect(windowColX + 1, p1WinY + 2, winW / 2 - 3, winH - 4);

    // Piso 2 (y = 6 a 9 m) - Ventana con pequeño balcón
    const p2WinY = toScreenY(7.5) - winH / 2;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(windowColX - winW / 2 - 3, p2WinY - 4, winW + 6, winH + 8);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(windowColX - winW / 2, p2WinY, winW, winH);
    // Barandilla del balcón en piso 2
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(windowColX - winW / 2 - 4, p2WinY + winH - 12, winW + 8, 14);
    for (let bx = windowColX - winW / 2; bx <= windowColX + winW / 2; bx += 5) {
      ctx.beginPath();
      ctx.moveTo(bx, p2WinY + winH - 12);
      ctx.lineTo(bx, p2WinY + winH + 2);
      ctx.stroke();
    }

    // Piso 3 (y = 9 a 12 m) - ¡VENTANA DEL NIÑO! (h = 9.9 m)
    const childWindowCenterY = toScreenY(9.9);
    const p3WinY = childWindowCenterY - winH / 2;
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(windowColX - winW / 2 - 4, p3WinY - 5, winW + 8, winH + 10);
    ctx.fillStyle = '#1e1b4b'; // Interior cuarto niño
    ctx.fillRect(windowColX - winW / 2, p3WinY, winW, winH);

    // Ventana abierta (postigos abiertos)
    ctx.fillStyle = '#334155';
    ctx.fillRect(windowColX - winW / 2 - 10, p3WinY + 2, 8, winH - 4);
    ctx.fillRect(windowColX + winW / 2 + 2, p3WinY + 2, 8, winH - 4);

    // Figura del niño asomado por la ventana
    const childX = windowColX - 2;
    const childY = p3WinY + winH * 0.45;

    // Cuerpo del niño (remera roja / naranja)
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.roundRect(childX - 6, childY, 12, 14, 2);
    ctx.fill();

    // Cabeza del niño
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(childX, childY - 5, 5, 0, Math.PI * 2);
    ctx.fill();

    // Cabello castaño
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.arc(childX, childY - 7, 5, Math.PI, Math.PI * 2);
    ctx.fill();

    // Brazo extendido hacia afuera alineado sobre la línea de caída
    const dropAxisX = Math.max(rulerX + 20, buildingLeft - (isCompact ? 4 : 8));
    ctx.strokeStyle = '#fed7aa';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(childX - 5, childY + 3);
    ctx.lineTo(dropAxisX, childY + 6);
    ctx.stroke();

    // Mano del niño
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(dropAxisX, childY + 6, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Etiqueta destacada del Niño (colocada estrictamente dentro o encima de la fachada sin cruzar bordes)
    const childRightStart = windowColX + winW / 2 + 10;
    const childRightAvail = buildingRight - childRightStart - 6;
    ctx.font = isCompact ? 'bold 9.5px sans-serif' : 'bold 10px sans-serif';
    const desktopChildLbl = '👶 Niño en Piso 3 (h = 9,9 m)';
    const compactChildLbl = '👶 Niño (h = 9,9 m)';

    if (!isCompact && ctx.measureText(desktopChildLbl).width <= childRightAvail) {
      ctx.fillStyle = '#7dd3fc';
      ctx.textAlign = 'left';
      ctx.fillText(desktopChildLbl, childRightStart, childWindowCenterY - 4);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '9px monospace';
      ctx.fillText('v₀ = 0 m/s (caída libre)', childRightStart, childWindowCenterY + 8);
    } else {
      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.textAlign = 'center';
      const lblTw = ctx.measureText(compactChildLbl).width;
      const lblCx = Math.max(
        lblTw / 2 + 8,
        Math.min(width - lblTw / 2 - 8, buildingLeft + buildingWidth / 2)
      );
      ctx.fillText(compactChildLbl, lblCx, Math.max(18, buildingTop - 22));
    }

    // 8. Línea de cotas de pisos a la izquierda (sin cruzar el edificio ni salir del borde)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rulerX, toScreenY(12));
    ctx.lineTo(rulerX, groundScreenY);
    ctx.stroke();

    const marks = isCompact
      ? [
          { y: 0, label: '0m' },
          { y: 2, label: '2m' },
          { y: 6, label: '6m' },
          { y: 9.9, label: '9,9m' },
          { y: 12, label: '12m' },
        ]
      : [
          { y: 0, label: '0 m (PB)' },
          { y: 2, label: '2 m (Dintel)' },
          { y: 3, label: '3 m (Piso 1)' },
          { y: 6, label: '6 m (Piso 2)' },
          { y: 9.9, label: '9,9 m (Niño)' },
          { y: 12, label: '12 m (Techo)' },
        ];

    const maxRulerTextW = Math.max(24, rulerX - 10);
    marks.forEach((m) => {
      const sy = toScreenY(m.y);
      const isHighlight = m.y === 9.9 || m.y === 2;
      ctx.strokeStyle = m.y === 9.9 ? '#f59e0b' : m.y === 2 ? '#0284c7' : '#64748b';
      ctx.lineWidth = isHighlight ? 1.5 : 1;
      ctx.beginPath();
      ctx.moveTo(rulerX - 4, sy);
      ctx.lineTo(rulerX + 4, sy);
      ctx.stroke();

      ctx.fillStyle =
        m.y === 9.9
          ? isDark
            ? '#fbbf24'
            : '#b45309'
          : m.y === 2
          ? isDark
            ? '#38bdf8'
            : '#0369a1'
          : isDark
          ? '#94a3b8'
          : '#475569';
      ctx.font = isHighlight ? 'bold 9.5px monospace' : '9px monospace';
      ctx.textAlign = 'right';
      const txt = ctx.measureText(m.label).width <= maxRulerTextW ? m.label : `${m.y}m`;
      ctx.fillText(txt, rulerX - 7, sy + 3);
    });

    // 9. Eje vertical de caída punteado
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(dropAxisX, toScreenY(hRelease));
    ctx.lineTo(dropAxisX, groundScreenY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 10. Objeto en caída
    const objectScreenY = toScreenY(currentY);

    // Estela de movimiento previa
    if (t > 0.05) {
      const trailGrad = ctx.createLinearGradient(dropAxisX, objectScreenY - 35, dropAxisX, objectScreenY);
      trailGrad.addColorStop(0, 'rgba(251, 191, 36, 0)');
      trailGrad.addColorStop(1, 'rgba(251, 191, 36, 0.4)');
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(dropAxisX, Math.max(toScreenY(hRelease), objectScreenY - 40));
      ctx.lineTo(dropAxisX, objectScreenY);
      ctx.stroke();
    }

    // Dibujo del objeto según tipo
    ctx.save();
    ctx.translate(dropAxisX, objectScreenY);

    if (objectKind === 'ball') {
      // Pelota de tenis (amarillo verdoso neón con costura)
      ctx.fillStyle = '#a3e635';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(-2, 0, 4, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    } else if (objectKind === 'apple') {
      // Manzana roja brillante con cabito verde
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#15803d';
      ctx.fillRect(-1, -8, 2, 3);
    } else {
      // Llaves metálicas doradas
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, -3, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-1.5, 0, 3, 7);
      ctx.fillRect(0, 2, 3, 2);
      ctx.fillRect(0, 5, 2.5, 2);
    }
    ctx.restore();

    // 11. Vector velocidad v(t) en el objeto
    if (currentV > 0.5 && !hasHitGround) {
      const vVectorLen = Math.min(55, currentV * 3.5);
      const vColor = isInsideDoor ? '#34d399' : '#fbbf24';

      ctx.strokeStyle = vColor;
      ctx.fillStyle = vColor;
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(dropAxisX, objectScreenY + 6);
      ctx.lineTo(dropAxisX, objectScreenY + 6 + vVectorLen);
      ctx.stroke();

      // Punta de flecha
      ctx.beginPath();
      ctx.moveTo(dropAxisX, objectScreenY + 6 + vVectorLen);
      ctx.lineTo(dropAxisX - 4, objectScreenY + 6 + vVectorLen - 7);
      ctx.lineTo(dropAxisX + 4, objectScreenY + 6 + vVectorLen - 7);
      ctx.closePath();
      ctx.fill();

      // Texto de velocidad (a izquierda del eje de caída para no invadir ni cortar el edificio)
      ctx.fillStyle = isDark ? vColor : isInsideDoor ? '#047857' : '#b45309';
      ctx.font = 'bold 9.5px monospace';
      const velTxt = isCompact ? `${currentV.toFixed(1)}m/s` : `v = ${currentV.toFixed(1)} m/s`;
      const velY = Math.min(groundScreenY - 12, objectScreenY + 6 + vVectorLen / 2);
      ctx.textAlign = 'right';
      const velX = Math.max(rulerX + ctx.measureText(velTxt).width + 10, dropAxisX - 8);
      ctx.fillText(velTxt, velX, velY);
    }

    // Efecto de impacto en el suelo
    if (hasHitGround) {
      ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
      ctx.lineWidth = 2;
      for (let angle = 0; angle < Math.PI; angle += Math.PI / 4) {
        ctx.beginPath();
        ctx.moveTo(dropAxisX, groundScreenY);
        ctx.lineTo(dropAxisX + Math.cos(angle) * 16, groundScreenY - Math.sin(angle) * 8);
        ctx.stroke();
      }
    }
  }, [t, currentY, currentV, isInsideDoor, hasHitGround, activeTab, objectKind, hRelease, g, doorH, floorH, tDoorTop, tGround, v1, isDark, resizeTick]);

  // Manejadores de salto
  const jumpToStart = () => {
    setIsPlaying(false);
    setT(0);
  };

  const jumpToDoorTop = () => {
    setIsPlaying(false);
    setT(tDoorTop);
  };

  const jumpToGround = () => {
    setIsPlaying(false);
    setT(tGround);
  };
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xl text-slate-900 dark:text-slate-100">
      {/* Header con tabs y badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm sm:text-base flex flex-wrap items-center gap-2">
              Edificio y Puerta de Entrada (Tramo 2 m en 0,15 s)
              <span className="text-xs font-normal whitespace-nowrap shrink-0 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                Piso 3 (h = 9,9 m)
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Observación cinemática del portero: caída libre desde reposo atravesando la puerta.
            </p>
          </div>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            🏢 Escenario Edificio
          </button>
          <button
            onClick={() => setActiveTab('graph_y')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'graph_y'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            📈 Gráfica y(t)
          </button>
        </div>
      </div>

      {/* Contenido principal */}
      {activeTab === 'scenario' ? (
        <div className="flex flex-col gap-3">
          {/* Barra superior de selección de objeto y cronómetro del portero (fuera del canvas) */}
          <div
            data-audit-card="sim-controls"
            className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 dark:bg-slate-950/70 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-600 dark:text-slate-400 font-medium">Objeto:</span>
              <button
                onClick={() => setObjectKind('ball')}
                className={`px-2 py-0.5 rounded-lg transition-colors ${objectKind === 'ball' ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 font-bold border border-sky-400/30' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                title="Pelota de tenis"
              >
                🎾 Pelota
              </button>
              <button
                onClick={() => setObjectKind('apple')}
                className={`px-2 py-0.5 rounded-lg transition-colors ${objectKind === 'apple' ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 font-bold border border-sky-400/30' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                title="Manzana"
              >
                🍎 Manzana
              </button>
              <button
                onClick={() => setObjectKind('keys')}
                className={`px-2 py-0.5 rounded-lg transition-colors ${objectKind === 'keys' ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 font-bold border border-sky-400/30' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                title="Llaves"
              >
                🔑 Llaves
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1">
                <Timer className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" />
                Cronómetro: <strong className={isInsideDoor ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}>t = {t.toFixed(3)} s</strong>
              </span>
              <span className="text-slate-400">|</span>
              {t < tDoorTop ? (
                <span className="text-sky-700 dark:text-sky-400">Dintel a {Math.max(0, currentY - doorH).toFixed(1)} m</span>
              ) : isInsideDoor ? (
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">v₁ = {v1.toFixed(1)} m/s</span>
              ) : (
                <span className="text-rose-700 dark:text-rose-400 font-semibold">
                  v<sub>suelo</sub> = {(g * tGround).toFixed(1)} m/s
                </span>
              )}
            </div>
          </div>

          <div className="relative w-full h-[420px] sm:h-[480px] bg-slate-50 dark:bg-slate-950 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      ) : (
        <div className="p-3 bg-slate-50/95 dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Oficial y(t): Caída Libre desde el Piso 3 cruzando la Puerta de 2 m',
              xLabel: 't (s)',
              yLabel: 'y (m)',
              tMin: 0,
              tMax: 1.6,
              yMin: 0,
              yMax: 11,
              curves: [
                {
                  id: 'fall',
                  name: 'Altura del objeto y(t) = 9,92 - 5t²',
                  color: '#fbbf24',
                  katexFormula: 'y(t) = 9,92 - 5t^2',
                  fn: (time: number) => Math.max(0, 9.917 - 5 * time * time),
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 9.92,
                  label: 'Ventana Piso 3 (0s, 9.9m)',
                  color: '#fbbf24',
                },
                {
                  t: Number(tDoorTop.toFixed(2)),
                  val: 2.0,
                  label: `Dintel Puerta (${tDoorTop.toFixed(2)}s, 2.0m)`,
                  color: '#38bdf8',
                },
                {
                  t: Number(tGround.toFixed(2)),
                  val: 0,
                  label: `Suelo (${tGround.toFixed(2)}s, 0m)`,
                  color: '#f87171',
                },
              ],
            }}
          />
        </div>
      )}

      {/* Barra de Control interactiva */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-xl flex items-center gap-1.5 text-xs font-semibold px-3 transition-colors ${
              isPlaying ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-sky-600 hover:bg-sky-500 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pausar' : 'Soltar Objeto'}
          </button>

          <button
            onClick={jumpToStart}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
            title="Reiniciar a t = 0 s"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Velocidad de reproducción */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
            <span className="text-slate-600 dark:text-slate-400">Vel:</span>
            {[0.25, 0.5, 1.0].map((s) => (
              <button
                key={s}
                onClick={() => setPlaybackSpeed(s)}
                className={`px-1.5 py-0.5 rounded text-xs font-mono ${
                  playbackSpeed === s ? 'bg-sky-500 text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>

        {/* Botones de salto a eventos clave */}
        <div className="flex flex-wrap items-center gap-1.5 justify-center">
          <button
            onClick={jumpToStart}
            className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700/50 cursor-pointer"
          >
            ⏮️ t = 0s
          </button>
          <button
            onClick={jumpToDoorTop}
            className="px-2.5 py-1 rounded-lg text-xs bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/80 dark:hover:bg-sky-900 text-sky-800 dark:text-sky-300 border border-sky-300 dark:border-sky-800/50 cursor-pointer"
          >
            🚪 Dintel (2m, {tDoorTop.toFixed(2)}s)
          </button>
          <button
            onClick={jumpToGround}
            className="px-2.5 py-1 rounded-lg text-xs bg-rose-50 hover:bg-rose-100 dark:bg-red-950/80 dark:hover:bg-red-900 text-rose-800 dark:text-red-300 border border-rose-300 dark:border-red-800/50 cursor-pointer"
          >
            💥 Suelo (0m, {tGround.toFixed(2)}s)
          </button>
        </div>

        {/* Slider temporal */}
        <div className="flex items-center gap-2 w-full sm:w-48">
          <input
            type="range"
            min={0}
            max={tMax}
            step={0.005}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 w-12 text-right">
            {t.toFixed(2)}s
          </span>
        </div>
      </div>

      {/* Telemetría numérica en tiempo real */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase tracking-wider">Altura y(t)</span>
          <span className="font-mono text-base font-bold text-sky-700 dark:text-sky-400">
            {currentY.toFixed(2)} m
          </span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase tracking-wider">Rapidez |v(t)|</span>
          <span className="font-mono text-base font-bold text-amber-700 dark:text-amber-400">
            {currentV.toFixed(2)} m/s
          </span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase tracking-wider">Tiempo en la Puerta</span>
          <span className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">
            {isInsideDoor ? `${(t - tDoorTop).toFixed(3)} s` : hasHitGround ? '0,150 s' : '0,000 s'}
          </span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase tracking-wider">Piso Deductivo</span>
          <span className="font-mono text-base font-bold text-purple-700 dark:text-purple-400">
            Piso 3 (3° piso)
          </span>
        </div>
      </div>
    </div>
  );
};
