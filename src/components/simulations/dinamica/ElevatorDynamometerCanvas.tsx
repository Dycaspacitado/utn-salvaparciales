import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ElevatorDynamometerSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface ElevatorDynamometerCanvasProps {
  config?: ElevatorDynamometerSimulationConfig;
}

type ElevatorStateKey = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';

interface StateData {
  id: ElevatorStateKey;
  label: string;
  badge: string;
  velMs: number; // positivo arriba, negativo abajo
  accelY: number; // m/s^2 con signo respecto a +Y (arriba)
  desc: string;
}

const STATES_INFO: Record<ElevatorStateKey, StateData> = {
  a: {
    id: 'a',
    label: 'a) Quieto',
    badge: 'a = 0 | 20 N',
    velMs: 0,
    accelY: 0,
    desc: 'Ascensor en reposo estático (a = 0). T = P = 20 N.',
  },
  b: {
    id: 'b',
    label: 'b) Asciende v=2 cte',
    badge: 'MRU | 20 N',
    velMs: 2,
    accelY: 0,
    desc: 'Ascenso a velocidad constante (MRU, a = 0). T = P = 20 N.',
  },
  c: {
    id: 'c',
    label: 'c) Asciende acelerado',
    badge: 'a = +2 | 24 N',
    velMs: 2,
    accelY: 2,
    desc: 'Sube acelerando: v > 0, ay = +2 m/s². T = m(g + a) = 24 N.',
  },
  d: {
    id: 'd',
    label: 'd) Asciende desacelerado',
    badge: 'a = -2 | 16 N',
    velMs: 2,
    accelY: -2,
    desc: 'Sube frenando: v > 0, ay = -2 m/s² (frena). T = m(g - a) = 16 N.',
  },
  e: {
    id: 'e',
    label: 'e) Desciende desacelerado',
    badge: 'a = +2 | 24 N',
    velMs: -2,
    accelY: 2,
    desc: 'Baja frenando: v < 0, ay = +2 m/s² (frena). T = m(g + a) = 24 N.',
  },
  f: {
    id: 'f',
    label: 'f) Desciende acelerado',
    badge: 'a = -2 | 16 N',
    velMs: -2,
    accelY: -2,
    desc: 'Baja acelerando: v < 0, ay = -2 m/s². T = m(g - a) = 16 N.',
  },
  g: {
    id: 'g',
    label: 'g) Caída libre',
    badge: 'ay = -g | 0 N',
    velMs: -4,
    accelY: -10,
    desc: 'Caída libre: ay = -10 m/s². T = 0 N (Ingravidez aparente).',
  },
};

export const ElevatorDynamometerCanvas: React.FC<ElevatorDynamometerCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [activeState, setActiveState] = useState<ElevatorStateKey>(config?.activeState ?? 'c');
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [animTime, setAnimTime] = useState<number>(0);

  const stateData = STATES_INFO[activeState];
  const massKg = 2.0; // P = 20 N => m = 2 kg
  const g = 10; // m/s^2
  const weightP = massKg * g; // 20 N

  // Tensión medida por el dinamómetro:
  // Ty - P = m * ay => Ty = m * (g + ay)
  const tensionT = Math.max(0, massKg * (g + stateData.accelY));

  // Animación del ascensor (desplazamiento vertical sutil y cíclico para dar sensación de movimiento)
  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setAnimTime((prev) => prev + dt);
      }

      if (active) animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [isPlaying]);

  const handleReset = () => {
    setAnimTime(0);
  };

  // Renderizado en Canvas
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

    // Fondo
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const isCompact = width < 620;

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: CABINA DE ASCENSOR 1:1 CON DINAMÓMETRO MECÁNICO
      // =======================================================================
      const cabinW = isCompact ? Math.min(235, width - 32) : 280;
      const cabinH = isCompact ? 310 : 340;
      const cabinCenterX = isCompact ? width / 2 : width * 0.44;
      // Pequeña oscilación vertical o desplazamiento según velocidad
      const cabinY = (isCompact ? 22 : height * 0.16) + (stateData.velMs !== 0 ? Math.sin(animTime * 3) * 6 : 0);

      // Guías de los rieles del hueco del ascensor a los costados
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(cabinCenterX - cabinW / 2 - (isCompact ? 10 : 20), 10);
      ctx.lineTo(cabinCenterX - cabinW / 2 - (isCompact ? 10 : 20), isCompact ? cabinY + cabinH + 16 : height - 10);
      ctx.moveTo(cabinCenterX + cabinW / 2 + (isCompact ? 10 : 20), 10);
      ctx.lineTo(cabinCenterX + cabinW / 2 + (isCompact ? 10 : 20), isCompact ? cabinY + cabinH + 16 : height - 10);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Cables superiores del ascensor
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cabinCenterX - 40, 0);
      ctx.lineTo(cabinCenterX - 40, cabinY);
      ctx.moveTo(cabinCenterX + 40, 0);
      ctx.lineTo(cabinCenterX + 40, cabinY);
      ctx.stroke();

      // Cabina metálica con ventanal
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.85)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = isDark ? '#475569' : '#64748b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.roundRect(cabinCenterX - cabinW / 2, cabinY, cabinW, cabinH, 12);
      ctx.fill();
      ctx.stroke();

      // Techo reforzado del ascensor
      ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(cabinCenterX - cabinW / 2, cabinY, cabinW, 14, [12, 12, 0, 0]);
      ctx.fill();

      // Suelo reforzado del ascensor
      ctx.beginPath();
      ctx.roundRect(cabinCenterX - cabinW / 2, cabinY + cabinH - 14, cabinW, 14, [0, 0, 12, 12]);
      ctx.fill();

      // Rótulo de la cabina
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CABINA DE ASCENSOR', cabinCenterX, cabinY + 28);
      ctx.restore();

      // DINAMÓMETRO COLGADO DEL TECHO
      const dynaTopX = isCompact ? cabinCenterX - 36 : cabinCenterX;
      const dynaTopY = cabinY + 38;
      const dynaCylW = isCompact ? 38 : 44;
      const dynaCylH = isCompact ? 105 : 120;
      const dynaCylX = dynaTopX - dynaCylW / 2;
      const dynaCylY = dynaTopY + 12;

      // Gancho superior
      ctx.save();
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(dynaTopX, dynaTopY - 14);
      ctx.lineTo(dynaTopX, dynaCylY);
      ctx.stroke();
      ctx.restore();

      // Carcasa cilíndrica del dinamómetro (graduada)
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(dynaCylX, dynaCylY, dynaCylW, dynaCylH, 6);
      ctx.fill();
      ctx.stroke();

      // Marcas graduadas en el cilindro (0 N, 5 N, 10 N, 15 N, 20 N, 24 N, 30 N)
      ctx.font = '8px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.textAlign = 'left';
      const maxScaleN = 30;
      for (let n = 0; n <= maxScaleN; n += 5) {
        const markY = dynaCylY + 10 + (n / maxScaleN) * (dynaCylH - 20);
        ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(dynaCylX + 3, markY);
        ctx.lineTo(dynaCylX + (n % 10 === 0 ? 12 : 7), markY);
        ctx.stroke();
        if (n % 10 === 0) {
          ctx.fillText(`${n}N`, dynaCylX + 14, markY + 3);
        }
      }

      // Resorte helicoidal interior
      const springRestLen = isCompact ? 24 : 30;
      const springMaxExtra = isCompact ? 46 : 55;
      const springLen = springRestLen + (tensionT / maxScaleN) * springMaxExtra;
      const springStartY = dynaCylY + 8;
      const springEndY = springStartY + springLen;

      // Dibujar espiras del resorte
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const coils = 9;
      ctx.moveTo(dynaTopX, springStartY);
      for (let i = 1; i <= coils; i++) {
        const cy = springStartY + (i / coils) * springLen;
        const cx = dynaTopX + (i % 2 === 1 ? 9 : -9);
        ctx.lineTo(cx, cy);
      }
      ctx.lineTo(dynaTopX, springEndY);
      ctx.stroke();

      // Aguja indicadora roja en la escala
      const pointerY = dynaCylY + 10 + (tensionT / maxScaleN) * (dynaCylH - 20);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(dynaCylX + 2, pointerY);
      ctx.lineTo(dynaCylX + 10, pointerY - 4);
      ctx.lineTo(dynaCylX + 10, pointerY + 4);
      ctx.closePath();
      ctx.fill();

      // Varilla/gancho que sale del dinamómetro
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(dynaTopX, springEndY);
      ctx.lineTo(dynaTopX, dynaCylY + dynaCylH + 14);
      ctx.stroke();
      ctx.restore();

      // CUERPO SUSPENDIDO (m = 2 kg, P = 20 N)
      const blockW = isCompact ? 56 : 60;
      const blockH = isCompact ? 44 : 50;
      const blockX = dynaTopX - blockW / 2;
      const blockY = dynaCylY + dynaCylH + 14;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(blockX, blockY, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = isCompact ? 'bold 10px "JetBrains Mono", monospace' : 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m = 2 kg', dynaTopX, blockY + (isCompact ? 19 : 22));
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText('P = 20 N', dynaTopX, blockY + (isCompact ? 34 : 38));
      ctx.restore();

      // Rótulo destacado de lectura del dinamómetro
      ctx.save();
      const readBoxW = isCompact ? 86 : 100;
      const readBoxH = 28;
      const readBoxX = dynaCylX + dynaCylW + (isCompact ? 8 : 12);
      const readBoxY = pointerY - 14;

      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = tensionT === 0 ? '#10b981' : '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(readBoxX, readBoxY, readBoxW, readBoxH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = tensionT === 0 ? '#10b981' : isDark ? '#fbbf24' : '#d97706';
      ctx.font = isCompact ? 'bold 10.5px "JetBrains Mono", monospace' : 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`T = ${tensionT.toFixed(1)} N`, readBoxX + readBoxW / 2, readBoxY + 18);
      ctx.restore();

      // =======================================================================
      // CARRIL CINEMÁTICO DEDICADO EXTERIOR (REGLA DE ORO #5)
      // =======================================================================
      if (isCompact) {
        const laneW = width - 24;
        const laneH = 118;
        const laneLeft = 12;
        const laneTop = height - laneH - 12;
        const laneMidY = laneTop + 72;

        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(laneLeft, laneTop, laneW, laneH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CINEMÁTICA DEL ASCENSOR', width / 2, laneTop + 18);
        ctx.restore();

        const axX = laneLeft + laneW * 0.3;
        const vxX = laneLeft + laneW * 0.7;

        if (Math.abs(stateData.accelY) > 0.05) {
          const aLen = stateData.accelY > 0 ? -34 : 34;
          const aColor = stateData.accelY > 0 ? '#10b981' : '#ef4444';
          const aLabel = `a = ${stateData.accelY > 0 ? '+' : ''}${stateData.accelY} m/s²`;
          drawVectorArrow(ctx, axX, laneMidY, axX, laneMidY + aLen, aColor, aLabel, {
            lineWidth: 2.4,
            labelPosition: 'left',
            labelOffset: 10,
          });
        } else {
          ctx.fillStyle = '#64748b';
          ctx.font = '10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('a = 0 (inercial)', axX, laneMidY + 4);
        }

        if (Math.abs(stateData.velMs) > 0.05) {
          const vLen = stateData.velMs > 0 ? -32 : 32;
          const vLabel = `v = ${stateData.velMs > 0 ? '+' : ''}${stateData.velMs} m/s`;
          drawVectorArrow(ctx, vxX, laneMidY, vxX, laneMidY + vLen, '#3b82f6', vLabel, {
            lineWidth: 2.2,
            labelPosition: 'right',
            labelOffset: 10,
          });
        } else {
          ctx.fillStyle = '#64748b';
          ctx.font = '10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('v = 0 m/s', vxX, laneMidY + 4);
        }
      } else {
        const laneX = width * 0.84;
        const laneY = height * 0.45;
        const laneW = 86;
        const laneH = 260;

        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(laneX - laneW / 2, laneY - laneH / 2, laneW, laneH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CINEMÁTICA', laneX, laneY - laneH / 2 + 18);
        ctx.fillText('DEL ASCENSOR', laneX, laneY - laneH / 2 + 30);

        // Eje vertical +Y hacia arriba
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(laneX, laneY - laneH / 2 + 42);
        ctx.lineTo(laneX, laneY + laneH / 2 - 15);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Flecha de aceleración vertical ay en carril
        if (Math.abs(stateData.accelY) > 0.05) {
          const aLen = stateData.accelY > 0 ? -45 : 45;
          const aColor = stateData.accelY > 0 ? '#10b981' : '#ef4444';
          const aLabel = `a = ${Math.abs(stateData.accelY)} m/s²`;
          drawVectorArrow(ctx, laneX - 16, laneY, laneX - 16, laneY + aLen, aColor, aLabel, {
            lineWidth: 2.4,
            labelPosition: 'left',
            labelOffset: 10,
          });
        } else {
          ctx.fillStyle = '#64748b';
          ctx.font = '10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('a = 0 (inercial)', laneX, laneY + 5);
        }

        // Flecha de velocidad vertical v en carril
        if (Math.abs(stateData.velMs) > 0.05) {
          const vLen = stateData.velMs > 0 ? -40 : 40;
          const vLabel = `v = ${Math.abs(stateData.velMs)} m/s`;
          drawVectorArrow(ctx, laneX + 16, laneY, laneX + 16, laneY + vLen, '#3b82f6', vLabel, {
            lineWidth: 2.2,
            labelPosition: 'right',
            labelOffset: 10,
          });
        }
      }
    } else {
      // =======================================================================
      // MODO 2: DCL DESACOPLADO Y EJES CANÓNICOS (REGLA DE ORO #5)
      // =======================================================================
      const dclCenterX = isCompact ? width / 2 : width * 0.45;
      const dclCenterY = isCompact ? 168 : height * 0.50;
      const bW = isCompact ? 76 : 86;
      const bH = isCompact ? 54 : 65;
      const axisSpan = isCompact ? 115 : 140;

      // Eje vertical canónico Y
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - axisSpan);
      ctx.lineTo(dclCenterX, dclCenterY + axisSpan);
      ctx.stroke();
      ctx.setLineDash([]);

      // Flecha de sentido positivo +Y
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - axisSpan);
      ctx.lineTo(dclCenterX - 5, dclCenterY - axisSpan + 10);
      ctx.lineTo(dclCenterX + 5, dclCenterY - axisSpan + 10);
      ctx.closePath();
      ctx.fill();
      ctx.font = 'bold 11px monospace';
      ctx.fillText('+Y (hacia arriba)', dclCenterX + 12, dclCenterY - axisSpan + 8);
      ctx.restore();

      // Bloque aislado
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(dclCenterX - bW / 2, dclCenterY - bH / 2, bW, bH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = isCompact ? 'bold 12px "JetBrains Mono", monospace' : 'bold 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m = 2 kg', dclCenterX, dclCenterY + 4);
      ctx.restore();

      // Fuerzas sobre el cuerpo:
      // Tensión T ejercida por el dinamómetro hacia arriba
      const scaleArrow = isCompact ? 52 : 75;
      if (tensionT > 0) {
        const tLen = (tensionT / 20) * scaleArrow;
        drawVectorArrow(
          ctx,
          dclCenterX,
          dclCenterY - bH / 2,
          dclCenterX,
          dclCenterY - bH / 2 - tLen,
          '#10b981',
          `T = ${tensionT.toFixed(1)} N`,
          { lineWidth: 2.8, labelPosition: isCompact ? 'right' : 'end', labelOffset: isCompact ? 12 : 16 }
        );
      } else {
        // En caída libre T = 0
        ctx.save();
        ctx.fillStyle = '#10b981';
        ctx.font = isCompact ? 'bold 10.5px monospace' : 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          isCompact ? 'T = 0 N (Ingravidez)' : 'T = 0 N (Cuerda floja / Ingravidez)',
          dclCenterX,
          dclCenterY - bH / 2 - 20
        );
        ctx.restore();
      }

      // Peso P = 20 N hacia abajo
      const pLen = (weightP / 20) * scaleArrow;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY + bH / 2,
        dclCenterX,
        dclCenterY + bH / 2 + pLen,
        '#ef4444',
        'P = 20,0 N',
        { lineWidth: 2.8, labelPosition: isCompact ? 'right' : 'end', labelOffset: isCompact ? 12 : 16 }
      );

      // Carril cinemático exterior
      const kinW = isCompact ? width - 24 : 110;
      const kinH = isCompact ? 132 : 220;
      const dclKinLaneX = isCompact ? width / 2 : width * 0.78;
      const dclKinLaneY = isCompact ? 320 + kinH / 2 : dclCenterY;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclKinLaneX - kinW / 2, dclKinLaneY - kinH / 2, kinW, kinH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'ACELERACIÓN DEL SISTEMA' : 'ACELERACIÓN',
        dclKinLaneX,
        dclKinLaneY - kinH / 2 + (isCompact ? 20 : 25)
      );
      if (!isCompact) {
        ctx.fillText('DEL SISTEMA', dclKinLaneX, dclKinLaneY - kinH / 2 + 37);
      }

      if (Math.abs(stateData.accelY) > 0.05) {
        const aLen = stateData.accelY > 0 ? (isCompact ? -36 : -55) : (isCompact ? 36 : 55);
        const aColor = stateData.accelY > 0 ? '#10b981' : '#ef4444';
        const aLabel = `ay = ${stateData.accelY > 0 ? '+' : ''}${stateData.accelY} m/s²`;
        drawVectorArrow(ctx, dclKinLaneX, dclKinLaneY + (isCompact ? 10 : 0), dclKinLaneX, dclKinLaneY + (isCompact ? 10 : 0) + aLen, aColor, aLabel, {
          lineWidth: 2.4,
          labelPosition: 'right',
          labelOffset: 12,
        });
      } else {
        ctx.fillStyle = '#64748b';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('ay = 0 m/s²', dclKinLaneX, dclKinLaneY + (isCompact ? 8 : 0));
      }
      ctx.restore();

      // Ecuación dinámica de Newton explicativa
      ctx.save();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = isCompact ? 'bold 11px "JetBrains Mono", monospace' : 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Σ Fy = T - P = m · ay', dclCenterX, height - 42);
      ctx.font = isCompact ? '10px "JetBrains Mono", monospace' : '11px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText(
        `T = P + m·ay = 20 + 2·(${stateData.accelY}) = ${tensionT.toFixed(1)} N`,
        dclCenterX,
        height - 22
      );
      ctx.restore();
    }
  }, [viewMode, activeState, tensionT, stateData, animTime, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector de los 7 estados de cátedra en pastillas */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        {(['a', 'b', 'c', 'd', 'e', 'f', 'g'] as ElevatorStateKey[]).map((key) => {
          const item = STATES_INFO[key];
          const isSelected = activeState === key;
          return (
            <button
              key={key}
              onClick={() => setActiveState(key)}
              className={`flex-1 min-w-[105px] px-2 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer text-center ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#383532]'
              }`}
            >
              <div className="truncate">{item.label}</div>
              <div
                className={`text-[10px] font-normal ${
                  isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Barra de modos y telemetría */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#2c2a27] p-1 rounded-xl">
          <button
            onClick={() => setViewMode('real')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            Cabina de Ascensor 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            DCL Desacoplado & Ejes Canónicos
          </button>
        </div>

        <button
          onClick={() => setShowHud(!showHud)}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
            showHud
              ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
              : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500'
          }`}
        >
          {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Canvas Container: ALTURA FIJA GARANTIZADA */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Técnica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                Lectura Dinamómetro Ascensor
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                Caso {activeState.toUpperCase()}
              </span>
            </div>

            <div className="p-2 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                  Marcación Dinamómetro:
                </span>
                <span className="text-xl font-mono font-bold text-slate-800 dark:text-slate-100">
                  {tensionT.toFixed(1)} N
                </span>
              </div>
              <span className="text-xs font-mono font-semibold px-2 py-1 rounded bg-white dark:bg-[#1a1816] text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                P_aparente = {tensionT.toFixed(0)} N
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#201d1a]">
                <span className="text-[9.5px] text-slate-500 block">Aceleración ay:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {stateData.accelY > 0 ? '+' : ''}
                  {stateData.accelY} m/s²
                </span>
              </div>
              <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#201d1a]">
                <span className="text-[9.5px] text-slate-500 block">Velocidad v:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {stateData.velMs > 0 ? '+' : ''}
                  {stateData.velMs} m/s
                </span>
              </div>
            </div>

            <div className="text-[9.5px] text-slate-600 dark:text-slate-300 font-mono pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
              {stateData.desc}
            </div>
          </div>
        )}
    </div>
  );
};
