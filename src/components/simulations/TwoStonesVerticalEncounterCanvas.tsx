import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TwoStonesVerticalEncounterSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Compass, ArrowUpDown, Sparkles } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface TwoStonesVerticalEncounterCanvasProps {
  config: TwoStonesVerticalEncounterSimulationConfig;
}

export const TwoStonesVerticalEncounterCanvas: React.FC<TwoStonesVerticalEncounterCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos
  const v0A = config.v0A ?? 30.0; // 30 m/s hacia arriba
  const hB = config.heightB ?? 60.0; // 60 m altura inicial de B
  const delayB = config.delayB ?? 2.0; // B se suelta en t = 2 s
  const g = config.gravity ?? 10.0; // 10 m/s²

  // Instantes y eventos clave:
  // Piedra A:
  // yA(t) = 30t - 5t^2
  // vA(t) = 30 - 10t
  // Cénit A: t = 3 s, yA = 45 m
  // Suelo A: yA = 0 => t = 6 s, vA = -30 m/s
  //
  // Piedra B:
  // Para t in [0, 2]: yB(t) = 60 m, vB(t) = 0
  // Para t >= 2: yB(t) = 60 - 5(t - 2)^2
  // vB(t) = -10(t - 2)
  //
  // Encuentro:
  // 30t - 5t^2 = 60 - 5(t-2)^2 = 40 - 5t^2 + 20t => 10t = 40 => te = 4 s
  // ye = 40 m (en SR1 piso)
  // vA(4) = 30 - 40 = -10 m/s
  // vB(4) = -10(4 - 2) = -20 m/s
  //
  // Suelo B:
  // 60 - 5(t-2)^2 = 0 => (t-2)^2 = 12 => t - 2 = sqrt(12) = 3.4641 s
  // tGroundB = 2 + 3.4641 = 5.4641 s
  // vB(tGroundB) = -10 * sqrt(12) = -34.641 m/s

  const tZenithA = 3.0;
  const tEncounter = 4.0;
  const yEncounter = 40.0;
  const tGroundB = useMemo(() => delayB + Math.sqrt((2 * hB) / g), [delayB, hB, g]); // ~5.464 s
  const tGroundA = 6.0;
  const tMax = 6.5;

  // Estados interactivos
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [coordSystem, setCoordSystem] = useState<'ground_up' | 'tower_down'>('ground_up'); // SR1 vs SR2 (inciso e)
  const [activeTab, setActiveTab] = useState<'scenario' | 'graph_y' | 'graph_v'>('scenario');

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

  // Cálculos físicos instantáneos en SR 1 (Piso, +y hacia arriba)
  const stateSR1 = useMemo(() => {
    // Piedra A
    let yA = 0;
    let vA = 0;
    if (t <= 0) {
      yA = 0;
      vA = v0A;
    } else if (t < tGroundA) {
      yA = Math.max(0, v0A * t - 0.5 * g * t * t);
      vA = v0A - g * t;
    } else {
      yA = 0;
      vA = -v0A;
    }

    // Piedra B
    let yB = hB;
    let vB = 0;
    if (t < delayB) {
      yB = hB;
      vB = 0;
    } else if (t < tGroundB) {
      const dtB = t - delayB;
      yB = Math.max(0, hB - 0.5 * g * dtB * dtB);
      vB = -g * dtB;
    } else {
      yB = 0;
      vB = -g * (tGroundB - delayB);
    }

    return { yA, vA, yB, vB };
  }, [t, v0A, hB, delayB, g, tGroundA, tGroundB]);

  // Cálculos convertidos según el SR activo:
  // SR 1: y desde el piso hacia arriba [0 a 60m]
  // SR 2: y' desde la torre (B inicial) hacia abajo [0 a 60m] => y' = 60 - y; v' = -v
  const displayCoords = useMemo(() => {
    if (coordSystem === 'ground_up') {
      return {
        yA: stateSR1.yA,
        vA: stateSR1.vA,
        yB: stateSR1.yB,
        vB: stateSR1.vB,
        originLabel: 'Piso (y = 0 m)',
        axisDirection: '+y hacia arriba ↑',
        unitLabel: 'm',
      };
    } else {
      return {
        yA: hB - stateSR1.yA,
        vA: -stateSR1.vA,
        yB: hB - stateSR1.yB,
        vB: -stateSR1.vB,
        originLabel: 'Posición B Inicial (y\' = 0 m a 60 m)',
        axisDirection: '+y\' hacia abajo ↓',
        unitLabel: 'm',
      };
    }
  }, [coordSystem, stateSR1, hB]);

  const isEncounter = Math.abs(t - tEncounter) < 0.12;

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
    const clampCenterX = (x: number, label: string) => {
      const tw = ctx.measureText(label).width;
      return Math.max(tw / 2 + 8, Math.min(width - tw / 2 - 8, x));
    };

    // Escala vertical: de 0 a 68 m
    const yPhysicsMax = 68.0;
    const groundScreenY = height * 0.88;
    const topScreenY = height * 0.12;
    const scaleY = (groundScreenY - topScreenY) / yPhysicsMax;

    const toScreenYReal = (yMetersFromGround: number) => groundScreenY - yMetersFromGround * scaleY;

    // 1. Cielo con contraste Claro/Oscuro
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, isDark ? '#030712' : '#f8fafc');
    skyGrad.addColorStop(0.55, isDark ? '#0f172a' : '#e0f2fe');
    skyGrad.addColorStop(1, isDark ? '#1e293b' : '#bae6fd');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    if (isDark) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      const stars = [
        [30, 20], [85, 45], [140, 25], [210, 60], [300, 30], [380, 50], [450, 20], [530, 40], [600, 15],
      ];
      stars.forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.arc((sx / 650) * width, sy, 1, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 3. Suelo / Terreno
    const groundGrad = ctx.createLinearGradient(0, groundScreenY, 0, height);
    groundGrad.addColorStop(0, isDark ? '#1c1917' : '#d6d3d1');
    groundGrad.addColorStop(1, isDark ? '#0c0a09' : '#a8a29e');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, groundScreenY, width, height - groundScreenY);

    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, groundScreenY - 3, width, 4);

    // 4. Geometría adaptativa: Torre a izquierda, carriles en centro, eje vertical a derecha
    const axisRightPad = isCompact ? 76 : 138;
    const axisX = width - axisRightPad;
    const towerLeft = isCompact ? 8 : Math.max(16, Math.round(width * 0.04));
    const towerWidth = isCompact ? Math.min(44, Math.round(width * 0.20)) : Math.min(88, Math.round(width * 0.16));
    const towerTopY = toScreenYReal(hB);
    const towerHeightPx = groundScreenY - towerTopY;

    const towerGrad = ctx.createLinearGradient(towerLeft, 0, towerLeft + towerWidth, 0);
    towerGrad.addColorStop(0, '#334155');
    towerGrad.addColorStop(0.5, '#475569');
    towerGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = towerGrad;
    ctx.fillRect(towerLeft, towerTopY, towerWidth, towerHeightPx);

    // Celosía estructural mediante trazos (sin emitir strokeRect encimados que pisen la torre)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let ty = towerTopY; ty < groundScreenY; ty += 28) {
      const nextTy = Math.min(ty + 28, groundScreenY);
      ctx.moveTo(towerLeft, ty);
      ctx.lineTo(towerLeft + towerWidth, ty);
      ctx.moveTo(towerLeft, ty);
      ctx.lineTo(towerLeft + towerWidth, nextTy);
    }
    ctx.stroke();

    // Plataforma de lanzamiento en lo alto de la torre (h = 60 m)
    ctx.fillStyle = '#64748b';
    ctx.fillRect(towerLeft - 6, towerTopY - 6, towerWidth + 14, 7);
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(towerLeft - 4, towerTopY - 18, towerWidth + 10, 12);

    const towerLbl = isCompact ? 'Torre B' : 'TORRE B (60 m)';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.font = isCompact ? 'bold 9.5px monospace' : 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(towerLbl, clampCenterX(towerLeft + towerWidth / 2, towerLbl), Math.max(16, towerTopY - 24));

    // 5. Carriles verticales para Piedra B y Piedra A
    const laneBX = towerLeft + towerWidth + (isCompact ? 16 : 28);
    const laneAX = Math.min(
      axisX - (isCompact ? 30 : 72),
      laneBX + (isCompact ? 38 : Math.min(115, width * 0.22))
    );

    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(2, 132, 199, 0.28)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(laneBX, towerTopY);
    ctx.lineTo(laneBX, groundScreenY);
    ctx.moveTo(laneAX, toScreenYReal(45));
    ctx.lineTo(laneAX, groundScreenY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Plataforma de lanzamiento de Piedra A en el piso
    ctx.fillStyle = '#475569';
    ctx.fillRect(laneAX - 14, groundScreenY - 6, 28, 6);
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillRect(laneAX - 10, groundScreenY - 3, 20, 3);
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    const launchLbl = isCompact ? 'Lanz. A' : 'LANZADOR A';
    ctx.fillText(launchLbl, clampCenterX(laneAX, launchLbl), groundScreenY + 14);

    // 6. Eje de Coordenadas interactivo a la derecha
    ctx.strokeStyle = coordSystem === 'ground_up' ? (isDark ? '#38bdf8' : '#0284c7') : isDark ? '#c084fc' : '#7e22ce';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(axisX, toScreenYReal(65));
    ctx.lineTo(axisX, groundScreenY + 5);
    ctx.stroke();

    ctx.fillStyle = coordSystem === 'ground_up' ? (isDark ? '#38bdf8' : '#0284c7') : isDark ? '#c084fc' : '#7e22ce';
    if (coordSystem === 'ground_up') {
      ctx.beginPath();
      ctx.moveTo(axisX, toScreenYReal(65));
      ctx.lineTo(axisX - 5, toScreenYReal(65) + 10);
      ctx.lineTo(axisX + 5, toScreenYReal(65) + 10);
      ctx.closePath();
      ctx.fill();
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+y', axisX, toScreenYReal(65) - 6);
    } else {
      ctx.beginPath();
      ctx.moveTo(axisX, groundScreenY + 8);
      ctx.lineTo(axisX - 5, groundScreenY - 2);
      ctx.lineTo(axisX + 5, groundScreenY - 2);
      ctx.closePath();
      ctx.fill();
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText("+y'", axisX, groundScreenY + 22);
    }

    // Marcas de graduación del SR activo (contenidas estrictamente dentro de axisRightPad)
    const rulerMarks = isCompact ? [0, 20, 40, 60] : [0, 20, 40, 45, 60];
    const maxAxisLblW = axisRightPad - 12;
    rulerMarks.forEach((mValGround) => {
      const sy = toScreenYReal(mValGround);
      const isMeetingLevel = mValGround === 40;
      const isZenithLevel = mValGround === 45;

      ctx.strokeStyle = isMeetingLevel ? '#10b981' : isZenithLevel ? '#f59e0b' : '#64748b';
      ctx.lineWidth = isMeetingLevel ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(axisX - 5, sy);
      ctx.lineTo(axisX + 5, sy);
      ctx.stroke();

      let label = '';
      if (coordSystem === 'ground_up') {
        if (isCompact) {
          label = mValGround === 40 ? '40m Enc.' : `${mValGround}m`;
        } else {
          label = `${mValGround} m`;
          if (mValGround === 0) label += ' (Origen O)';
          if (mValGround === 40) label += ' (Encuentro)';
          if (mValGround === 60) label += ' (B inicial)';
        }
      } else {
        const valSR2 = hB - mValGround;
        if (isCompact) {
          label = valSR2 === 20 ? '20m Enc.' : `${valSR2}m`;
        } else {
          label = `${valSR2} m`;
          if (valSR2 === 0) label += " (Origen O')";
          if (valSR2 === 20) label += ' (Encuentro)';
          if (valSR2 === 60) label += ' (Piso)';
        }
      }

      ctx.fillStyle = isMeetingLevel
        ? isDark
          ? '#34d399'
          : '#047857'
        : isZenithLevel
        ? isDark
          ? '#f59e0b'
          : '#b45309'
        : isDark
        ? '#94a3b8'
        : '#334155';
      ctx.font = isMeetingLevel ? (isCompact ? 'bold 9px monospace' : 'bold 10px monospace') : '9px monospace';
      if (ctx.measureText(label).width > maxAxisLblW) {
        const v = coordSystem === 'ground_up' ? mValGround : hB - mValGround;
        label = `${v}m`;
      }
      ctx.textAlign = 'left';
      const tickLabelY = mValGround === 0 ? sy - 5 : sy + 3;
      ctx.fillText(label, axisX + 8, tickLabelY);

      if (isMeetingLevel) {
        ctx.strokeStyle = isDark ? 'rgba(52, 211, 153, 0.4)' : 'rgba(4, 120, 87, 0.4)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(laneBX - 12, sy);
        ctx.lineTo(axisX - 5, sy);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    });

    // 7. Piedra B (Esfera de arenisca ámbar/naranja)
    const stoneBY = toScreenYReal(stateSR1.yB);
    const stoneBActive = t >= delayB;

    // Rastro de Piedra B
    if (stoneBActive && t < tGroundB) {
      const trailGrad = ctx.createLinearGradient(laneBX, toScreenYReal(hB), laneBX, stoneBY);
      trailGrad.addColorStop(0, 'rgba(251, 146, 60, 0)');
      trailGrad.addColorStop(1, 'rgba(251, 146, 60, 0.4)');
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(laneBX, toScreenYReal(hB));
      ctx.lineTo(laneBX, stoneBY);
      ctx.stroke();
    }

    // Dibujo físico de Piedra B
    ctx.save();
    ctx.translate(laneBX, stoneBY);
    // Sombra/resplandor
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(-2, -2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vector velocidad de B
    if (stoneBActive && Math.abs(stateSR1.vB) > 0.5 && t <= tGroundB) {
      const vLen = Math.min(50, Math.abs(stateSR1.vB) * 1.3);
      ctx.strokeStyle = '#fb923c';
      ctx.fillStyle = '#fb923c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(laneBX, stoneBY + 9);
      ctx.lineTo(laneBX, stoneBY + 9 + vLen);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(laneBX, stoneBY + 9 + vLen);
      ctx.lineTo(laneBX - 4, stoneBY + 9 + vLen - 6);
      ctx.lineTo(laneBX + 4, stoneBY + 9 + vLen - 6);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'right';
      const vText = coordSystem === 'ground_up' ? `${stateSR1.vB.toFixed(1)} m/s` : `+${(-stateSR1.vB).toFixed(1)} m/s`;
      ctx.fillText(`vB = ${vText}`, laneBX - 12, stoneBY + 16);
    }

    // Etiqueta Piedra B (oculta en compacto si coincide con Encuentro para no chocar)
    if (!isEncounter || !isCompact) {
      ctx.fillStyle = isDark ? '#fdba74' : '#c2410c';
      ctx.font = isCompact ? 'bold 9px monospace' : 'bold 10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'B' : 'Piedra B', laneBX + 12, stoneBY - 4);
      if (!stoneBActive && !isCompact) {
        ctx.font = '9px monospace';
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.fillText('(espera t = 2s)', laneBX + 12, stoneBY + 8);
      }
    }

    // 8. Piedra A (Esfera de granito azul/cian)
    const stoneAY = toScreenYReal(stateSR1.yA);
    const stoneAActive = t <= tGroundA;

    // Rastro de Piedra A
    if (t > 0 && stoneAActive) {
      const trailGrad = ctx.createLinearGradient(laneAX, toScreenYReal(0), laneAX, stoneAY);
      trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      trailGrad.addColorStop(1, 'rgba(56, 189, 248, 0.4)');
      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(laneAX, toScreenYReal(0));
      ctx.lineTo(laneAX, stoneAY);
      ctx.stroke();
    }

    // Dibujo físico de Piedra A
    ctx.save();
    ctx.translate(laneAX, stoneAY);
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.arc(-2, -2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vector velocidad de A
    if (Math.abs(stateSR1.vA) > 0.5 && t < tGroundA) {
      const isUp = stateSR1.vA > 0;
      const vLen = Math.min(50, Math.abs(stateSR1.vA) * 1.3);
      const arrowTipY = isUp ? stoneAY - 9 - vLen : stoneAY + 9 + vLen;

      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(laneAX, isUp ? stoneAY - 9 : stoneAY + 9);
      ctx.lineTo(laneAX, arrowTipY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(laneAX, arrowTipY);
      if (isUp) {
        ctx.lineTo(laneAX - 4, arrowTipY + 6);
        ctx.lineTo(laneAX + 4, arrowTipY + 6);
      } else {
        ctx.lineTo(laneAX - 4, arrowTipY - 6);
        ctx.lineTo(laneAX + 4, arrowTipY - 6);
      }
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 9px monospace';
      ctx.textAlign = isCompact ? 'right' : 'left';
      const vText = coordSystem === 'ground_up' ? `${stateSR1.vA.toFixed(1)} m/s` : `${(-stateSR1.vA).toFixed(1)} m/s`;
      const vAX = isCompact ? laneAX - 10 : Math.min(axisX - 58, laneAX + 12);
      ctx.fillText(`vA=${vText}`, vAX, stoneAY + (isUp ? -12 : 16));
    }

    // Etiqueta Piedra A
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.font = isCompact ? 'bold 9px monospace' : 'bold 10px monospace';
    ctx.textAlign = isCompact ? 'right' : 'left';
    if (!isCompact || !isEncounter) {
      ctx.fillText(isCompact ? 'A' : 'Piedra A', isCompact ? laneAX - 10 : laneAX + 12, stoneAY - 4);
    }

    // 9. EVENTO DE ENCUENTRO RESALTADO (t = 4 s)
    if (isEncounter) {
      const encounterScreenY = toScreenYReal(yEncounter);
      const encounterMidX = (laneBX + laneAX) / 2;

      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(laneBX, encounterScreenY, 16, 0, Math.PI * 2);
      ctx.arc(laneAX, encounterScreenY, 16, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(laneBX + 10, encounterScreenY);
      ctx.lineTo(laneAX - 10, encounterScreenY);
      ctx.stroke();

      // Cartel luminoso flotante clampeado dentro del lienzo
      const posLabel = coordSystem === 'ground_up' ? 'h = 40 m' : "y' = 20 m";
      const encBannerTxt = isCompact ? `🚩 ${posLabel}` : `🚩 ¡ENCUENTRO! (${posLabel})`;
      ctx.font = 'bold 10px monospace';
      const bW = Math.ceil(ctx.measureText(encBannerTxt).width + 18);
      const bX = Math.max(8, Math.min(width - bW - 8, encounterMidX - bW / 2));
      const bY = Math.max(12, encounterScreenY - 36);

      ctx.fillStyle = isDark ? 'rgba(6, 78, 59, 0.92)' : 'rgba(236, 253, 245, 0.96)';
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bX, bY, bW, 24, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.textAlign = 'center';
      ctx.fillText(encBannerTxt, bX + bW / 2, bY + 15.5);
    }

  }, [t, stateSR1, coordSystem, activeTab, hB, delayB, tGroundA, tGroundB, isEncounter, isDark, resizeTick]);

  // Manejadores de saltos temporales
  const jumpTo = (timeVal: number) => {
    setIsPlaying(false);
    setT(timeVal);
  };
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xl text-slate-900 dark:text-slate-100">
      {/* Header con tabs, selector de SR y badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400">
            <ArrowUpDown className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm sm:text-base flex flex-wrap items-center gap-2">
              Encuentro Vertical de Dos Piedras (A y B)
              <span className="text-xs font-normal whitespace-nowrap shrink-0 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                t<sub>e</sub> = 4 s | h = 40 m
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Piedra A lanzada hacia arriba desde el piso (30 m/s); Piedra B soltada 2 s más tarde desde 60 m.
            </p>
          </div>
        </div>

        {/* Toggle de Sistema de Coordenadas (SC 1 vs SC 2) */}
        <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <span className="text-slate-600 dark:text-slate-400 px-1 font-semibold flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
            Coordenadas:
          </span>
          <button
            onClick={() => setCoordSystem('ground_up')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              coordSystem === 'ground_up'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Origen en el piso, +y hacia arriba (Incisos a, b, c, d)"
          >
            Piso (+y ↑)
          </button>
          <button
            onClick={() => setCoordSystem('tower_down')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              coordSystem === 'tower_down'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Origen en Torre B, +y' hacia abajo (Inciso e)"
          >
            Torre B (+y' ↓)
          </button>
        </div>

        {/* Tabs de visualización */}
        <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            🏞️ Escenario
          </button>
          <button
            onClick={() => setActiveTab('graph_y')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'graph_y'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            📈 Gráfica y(t)
          </button>
          <button
            onClick={() => setActiveTab('graph_v')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'graph_v'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            📉 Gráfica v(t)
          </button>
        </div>
      </div>

      {/* Contenido principal según pestaña */}
      {activeTab === 'scenario' && (
        <div className="relative w-full h-[440px] sm:h-[500px] bg-slate-50 dark:bg-slate-950 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
      )}

      {activeTab === 'graph_y' && (
        <div className="p-3 bg-slate-50/95 dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title:
                coordSystem === 'ground_up'
                  ? 'Gráfico y(t) - Origen en el Piso (+y hacia arriba)'
                  : "Gráfico y'(t) - Origen en la Torre B (+y' hacia abajo)",
              xLabel: 't (s)',
              yLabel: coordSystem === 'ground_up' ? 'y (m)' : "y' (m)",
              tMin: 0,
              tMax: 6.2,
              yMin: 0,
              yMax: 65,
              curves:
                coordSystem === 'ground_up'
                  ? [
                      {
                        id: 'stoneA',
                        name: 'Piedra A: yA(t) = 30t - 5t²',
                        color: '#38bdf8',
                        katexFormula: 'y_A(t) = 30t - 5t^2',
                        fn: (time: number) => (time <= 6 ? Math.max(0, 30 * time - 5 * time * time) : 0),
                      },
                      {
                        id: 'stoneB',
                        name: 'Piedra B: yB(t) = 60 - 5(t-2)²',
                        color: '#fb923c',
                        katexFormula: 'y_B(t) = 60 - 5(t-2)^2',
                        fn: (time: number) => {
                          if (time < 2) return 60;
                          return Math.max(0, 60 - 5 * (time - 2) * (time - 2));
                        },
                      },
                    ]
                  : [
                      {
                        id: 'stoneA_sr2',
                        name: "Piedra A: y'A(t) = 60 - 30t + 5t²",
                        color: '#38bdf8',
                        katexFormula: "y'_A(t) = 60 - 30t + 5t^2",
                        fn: (time: number) =>
                          time <= 6 ? Math.min(60, 60 - (30 * time - 5 * time * time)) : 60,
                      },
                      {
                        id: 'stoneB_sr2',
                        name: "Piedra B: y'B(t) = 5(t-2)²",
                        color: '#fb923c',
                        katexFormula: "y'_B(t) = 5(t-2)^2",
                        fn: (time: number) => {
                          if (time < 2) return 0;
                          return Math.min(60, 5 * (time - 2) * (time - 2));
                        },
                      },
                    ],
              keyPoints:
                coordSystem === 'ground_up'
                  ? [
                      { t: 0, val: 0, label: 'Lanzamiento A (0s, 0m)', color: '#38bdf8' },
                      { t: 2, val: 60, label: 'Suelta B (2s, 60m)', color: '#fb923c' },
                      { t: 3, val: 45, label: 'Cénit A (3s, 45m)', color: '#38bdf8' },
                      { t: 4, val: 40, label: '🚩 Encuentro (4s, 40m)', color: '#34d399' },
                      { t: 5.46, val: 0, label: 'B al piso (5.46s, 0m)', color: '#fb923c' },
                      { t: 6, val: 0, label: 'A al piso (6s, 0m)', color: '#38bdf8' },
                    ]
                  : [
                      { t: 0, val: 60, label: "Lanzamiento A (0s, 60m)", color: '#38bdf8' },
                      { t: 2, val: 0, label: "Suelta B (2s, 0m)", color: '#fb923c' },
                      { t: 3, val: 15, label: "Cénit A (3s, 15m)", color: '#38bdf8' },
                      { t: 4, val: 20, label: "🚩 Encuentro (4s, 20m)", color: '#34d399' },
                      { t: 5.46, val: 60, label: "B al piso (5.46s, 60m)", color: '#fb923c' },
                      { t: 6, val: 60, label: "A al piso (6s, 60m)", color: '#38bdf8' },
                    ],
            }}
          />
        </div>
      )}

      {activeTab === 'graph_v' && (
        <div className="p-3 bg-slate-50/95 dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title:
                coordSystem === 'ground_up'
                  ? 'Gráfico v(t) - Origen en el Piso (+y hacia arriba)'
                  : "Gráfico v'(t) - Origen en la Torre B (+y' hacia abajo)",
              xLabel: 't (s)',
              yLabel: coordSystem === 'ground_up' ? 'v (m/s)' : "v' (m/s)",
              tMin: 0,
              tMax: 6.2,
              yMin: coordSystem === 'ground_up' ? -40 : -35,
              yMax: coordSystem === 'ground_up' ? 35 : 40,
              curves:
                coordSystem === 'ground_up'
                  ? [
                      {
                        id: 'vA',
                        name: 'Velocidad A: vA(t) = 30 - 10t',
                        color: '#38bdf8',
                        katexFormula: 'v_A(t) = 30 - 10t',
                        fn: (time: number) => (time <= 6 ? 30 - 10 * time : NaN),
                      },
                      {
                        id: 'vB',
                        name: 'Velocidad B: vB(t) = -10(t-2)',
                        color: '#fb923c',
                        katexFormula: 'v_B(t) = -10(t-2)',
                        fn: (time: number) => {
                          if (time < 2) return 0;
                          if (time > 5.464) return NaN;
                          return -10 * (time - 2);
                        },
                      },
                    ]
                  : [
                      {
                        id: 'vA_sr2',
                        name: "Velocidad A: v'A(t) = -30 + 10t",
                        color: '#38bdf8',
                        katexFormula: "v'_A(t) = -30 + 10t",
                        fn: (time: number) => (time <= 6 ? -30 + 10 * time : NaN),
                      },
                      {
                        id: 'vB_sr2',
                        name: "Velocidad B: v'B(t) = 10(t-2)",
                        color: '#fb923c',
                        katexFormula: "v'_B(t) = 10(t-2)",
                        fn: (time: number) => {
                          if (time < 2) return 0;
                          if (time > 5.464) return NaN;
                          return 10 * (time - 2);
                        },
                      },
                    ],
              keyPoints:
                coordSystem === 'ground_up'
                  ? [
                      { t: 0, val: 30, label: 'vA inicial = +30 m/s', color: '#38bdf8' },
                      { t: 3, val: 0, label: 'Cénit vA = 0', color: '#38bdf8' },
                      { t: 4, val: -10, label: 'vA(4) = -10 m/s', color: '#38bdf8' },
                      { t: 4, val: -20, label: 'vB(4) = -20 m/s', color: '#fb923c' },
                      { t: 5.46, val: -34.6, label: 'vB(suelo) = -34.6 m/s', color: '#fb923c' },
                      { t: 6, val: -30, label: 'vA(suelo) = -30 m/s', color: '#38bdf8' },
                    ]
                  : [
                      { t: 0, val: -30, label: "v'A inicial = -30 m/s", color: '#38bdf8' },
                      { t: 3, val: 0, label: "Cénit v'A = 0", color: '#38bdf8' },
                      { t: 4, val: 10, label: "v'A(4) = +10 m/s", color: '#38bdf8' },
                      { t: 4, val: 20, label: "v'B(4) = +20 m/s", color: '#fb923c' },
                      { t: 5.46, val: 34.6, label: "v'B(suelo) = +34.6 m/s", color: '#fb923c' },
                      { t: 6, val: 30, label: "v'A(suelo) = +30 m/s", color: '#38bdf8' },
                    ],
            }}
          />
        </div>
      )}

      {/* Barra de Control interactiva */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-xl flex items-center gap-1.5 text-xs font-semibold px-3 transition-colors ${
              isPlaying ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-sky-600 hover:bg-sky-500 text-white'
            }`}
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
            title="Reiniciar a t = 0 s"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Selector de velocidad */}
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-800 text-xs">
            <span className="text-slate-600 dark:text-slate-400">Vel:</span>
            {[0.5, 1.0, 1.5].map((s) => (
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
            onClick={() => jumpTo(0)}
            className="px-2 py-1 rounded-lg text-xs bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700/50 cursor-pointer"
          >
            🚀 t = 0s
          </button>
          <button
            onClick={() => jumpTo(delayB)}
            className="px-2 py-1 rounded-lg text-xs bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/80 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800/50 cursor-pointer"
          >
            ⏱️ t = 2s (Suelta B)
          </button>
          <button
            onClick={() => jumpTo(tZenithA)}
            className="px-2 py-1 rounded-lg text-xs bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/80 dark:hover:bg-sky-900 text-sky-800 dark:text-sky-300 border border-sky-300 dark:border-sky-800/50 cursor-pointer"
          >
            🏔️ t = 3s (Cénit A)
          </button>
          <button
            onClick={() => jumpTo(tEncounter)}
            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/90 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/60 shadow-sm cursor-pointer"
          >
            🚩 t = 4s (Encuentro)
          </button>
          <button
            onClick={() => jumpTo(Number(tGroundB.toFixed(2)))}
            className="px-2 py-1 rounded-lg text-xs bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/80 dark:hover:bg-orange-900 text-orange-800 dark:text-orange-300 border border-orange-300 dark:border-orange-800/50 cursor-pointer"
          >
            💥 t = 5,46s (Suelo B)
          </button>
          <button
            onClick={() => jumpTo(tGroundA)}
            className="px-2 py-1 rounded-lg text-xs bg-rose-50 hover:bg-rose-100 dark:bg-red-950/80 dark:hover:bg-red-900 text-rose-800 dark:text-red-300 border border-rose-300 dark:border-red-800/50 cursor-pointer"
          >
            💥 t = 6s (Suelo A)
          </button>
        </div>

        {/* Slider temporal */}
        <div className="flex items-center gap-2 w-full sm:w-44">
          <input
            type="range"
            min={0}
            max={tMax}
            step={0.01}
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

      {/* Telemetría dual comparativa en tiempo real */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-sky-700 dark:text-sky-400 font-semibold block text-[10px] uppercase tracking-wider">
            Piedra A ({coordSystem === 'ground_up' ? 'yA' : "y'A"})
          </span>
          <div className="font-mono text-base font-bold text-sky-700 dark:text-sky-300">
            {displayCoords.yA.toFixed(2)} m
          </div>
          <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
            v = {displayCoords.vA.toFixed(1)} m/s
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-amber-700 dark:text-amber-400 font-semibold block text-[10px] uppercase tracking-wider">
            Piedra B ({coordSystem === 'ground_up' ? 'yB' : "y'B"})
          </span>
          <div className="font-mono text-base font-bold text-amber-700 dark:text-amber-300">
            {displayCoords.yB.toFixed(2)} m
          </div>
          <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
            v = {displayCoords.vB.toFixed(1)} m/s
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase tracking-wider">Separación Δy</span>
          <div
            className={`font-mono text-base font-bold ${
              isEncounter ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'
            }`}
          >
            {Math.abs(displayCoords.yA - displayCoords.yB).toFixed(2)} m
          </div>
          <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
            {isEncounter ? '¡Misma posición!' : 'En trayecto'}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-2.5 rounded-xl">
          <span className="text-purple-700 dark:text-purple-400 block text-[10px] uppercase tracking-wider">Sistema Activo</span>
          <div className="font-mono text-xs font-bold text-purple-700 dark:text-purple-300 truncate">
            {displayCoords.originLabel}
          </div>
          <div className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
            Sentido: {displayCoords.axisDirection}
          </div>
        </div>
      </div>
    </div>
  );
};
