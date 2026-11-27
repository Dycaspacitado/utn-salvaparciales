import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DoubleTableChasmSystemSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface DoubleTableChasmSystemCanvasProps {
  config?: DoubleTableChasmSystemSimulationConfig;
}

export const DoubleTableChasmSystemCanvas: React.FC<DoubleTableChasmSystemCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1Default = config?.m1Kg ?? 5; // 5 kg
  const m2Default = config?.m2Kg ?? 15; // 15 kg
  const m3Default = config?.m3Kg ?? 30; // 30 kg
  const g = config?.g ?? 10; // 10 m/s^2

  const [m1, setM1] = useState<number>(m1Default);
  const [m2, setM2] = useState<number>(m2Default);
  const [m3, setM3] = useState<number>(m3Default);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica del sistema de doble mesa:
  // Ecuaciones:
  // m1: T1 = m1 * a
  // m2: T2 = m2 * a
  // m3: P3 - T1 - T2 = m3 * a => m3*g - (m1 + m2)*a = m3*a => a = (m3 * g) / (m1 + m2 + m3)
  const totalMass = m1 + m2 + m3;
  const accel = totalMass > 0 ? (m3 * g) / totalMass : 0;
  const t1 = m1 * accel;
  const t2 = m2 * accel;
  const p1 = m1 * g;
  const p2 = m2 * g;
  const p3 = m3 * g;

  // Cinemática
  const maxSimTime = 2.0;
  const currentDisp = 0.5 * accel * simTime * simTime;
  const currentVel = accel * simTime;

  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= maxSimTime) {
            setIsPlaying(false);
            return maxSimTime;
          }
          return next;
        });
      }

      if (active) animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, maxSimTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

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

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 CON DOS MESAS Y ABISMO CENTRAL
      // =======================================================================
      const tableTopY = height * 0.42;
      const leftTableRight = width * 0.36;
      const rightTableLeft = width * 0.64;
      const chasmCenter = (leftTableRight + rightTableLeft) / 2;
      const pulleyRadius = 14;

      // 1. Mesa Izquierda (horizontal lisa)
      drawSurfaceWithHatching(ctx, 30, tableTopY, leftTableRight, isDark, 'Mesa Lisa 1 (μ = 0)');
      // Borde vertical del abismo izquierdo
      ctx.save();
      ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(leftTableRight, tableTopY);
      ctx.lineTo(leftTableRight, height - 25);
      ctx.stroke();

      // 2. Mesa Derecha (horizontal lisa)
      drawSurfaceWithHatching(ctx, rightTableLeft, tableTopY, width - 30, isDark, 'Mesa Lisa 2 (μ = 0)');
      // Borde vertical del abismo derecho
      ctx.beginPath();
      ctx.moveTo(rightTableLeft, tableTopY);
      ctx.lineTo(rightTableLeft, height - 25);
      ctx.stroke();
      ctx.restore();

      // 3. Poleas de esquina
      // Polea Izquierda
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(leftTableRight, tableTopY - pulleyRadius, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(leftTableRight, tableTopY - pulleyRadius, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Polea Derecha
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(rightTableLeft, tableTopY - pulleyRadius, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(rightTableLeft, tableTopY - pulleyRadius, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Desplazamiento visual en píxeles (escala: 1 m = 22 px)
      const pxScale = 20;
      const dispPx = Math.min(65, currentDisp * pxScale);

      // Bloques sobre mesas
      const block1W = 46;
      const block1H = 38;
      const block2W = 54;
      const block2H = 42;
      const block3W = 60;
      const block3H = 50;

      // Posiciones de los bloques:
      // m1 viaja de izquierda a derecha (hacia la polea izq)
      const initM1X = leftTableRight - 130;
      const currM1X = initM1X + dispPx;
      const currM1Y = tableTopY - block1H;

      // m2 viaja de derecha a izquierda (hacia la polea der)
      const initM2X = rightTableLeft + 130 - block2W;
      const currM2X = initM2X - dispPx;
      const currM2Y = tableTopY - block2H;

      // m3 desciende en el abismo
      const initM3Y = tableTopY + 40;
      const currM3Y = initM3Y + dispPx;
      const currM3X = chasmCenter - block3W / 2;

      // Cuerda 1 (m1 a polea izq y bajando hacia m3)
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(currM1X + block1W, currM1Y + block1H / 2);
      ctx.lineTo(leftTableRight, tableTopY - pulleyRadius);
      ctx.lineTo(leftTableRight, currM3Y + 5);
      ctx.lineTo(currM3X + 12, currM3Y);
      ctx.stroke();

      // Cuerda 2 (m2 a polea der y bajando hacia m3)
      ctx.strokeStyle = '#818cf8';
      ctx.beginPath();
      ctx.moveTo(currM2X, currM2Y + block2H / 2);
      ctx.lineTo(rightTableLeft, tableTopY - pulleyRadius);
      ctx.lineTo(rightTableLeft, currM3Y + 5);
      ctx.lineTo(currM3X + block3W - 12, currM3Y);
      ctx.stroke();
      ctx.restore();

      // Dibujar Bloque 1 (Mesa Izq)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a5f' : '#dbeafe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(currM1X, currM1Y, block1W, block1H, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁', currM1X + block1W / 2, currM1Y + block1H * 0.38);
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillText(`${m1}kg`, currM1X + block1W / 2, currM1Y + block1H * 0.72);
      ctx.restore();

      // Dibujar Bloque 2 (Mesa Der)
      ctx.save();
      ctx.fillStyle = isDark ? '#312e81' : '#e0e7ff';
      ctx.strokeStyle = '#4f46e5';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(currM2X, currM2Y, block2W, block2H, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e0e7ff' : '#3730a3';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂', currM2X + block2W / 2, currM2Y + block2H * 0.38);
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillText(`${m2}kg`, currM2X + block2W / 2, currM2Y + block2H * 0.72);
      ctx.restore();

      // Dibujar Bloque 3 (Abismo colgante)
      ctx.save();
      ctx.fillStyle = isDark ? '#4c1d24' : '#fee2e2';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(currM3X, currM3Y, block3W, block3H, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#ffe4e6' : '#be123c';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₃', chasmCenter, currM3Y + block3H * 0.38);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`${m3}kg`, chasmCenter, currM3Y + block3H * 0.72);
      ctx.restore();

      // =======================================================================
      // FUERZAS EN MONTAJE 1:1 CON ANCLAJE PERIFÉRICO (Regla de Oro #5)
      // =======================================================================
      // Sobre m1:
      // T1 hacia la derecha
      drawVectorArrow(
        ctx,
        currM1X + block1W,
        currM1Y + block1H / 2,
        currM1X + block1W + t1 * 1.0,
        currM1Y + block1H / 2,
        '#0284c7',
        `T₁ = ${t1.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );
      // N1 arriba y P1 abajo
      drawVectorArrow(
        ctx,
        currM1X + block1W / 2,
        currM1Y,
        currM1X + block1W / 2,
        currM1Y - 32,
        '#10b981',
        `N₁`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        currM1X + block1W / 2,
        tableTopY,
        currM1X + block1W / 2,
        tableTopY + 32,
        '#ef4444',
        `P₁`,
        { labelPosition: 'end', labelOffset: 10 }
      );

      // Sobre m2:
      // T2 hacia la izquierda
      drawVectorArrow(
        ctx,
        currM2X,
        currM2Y + block2H / 2,
        currM2X - t2 * 0.7,
        currM2Y + block2H / 2,
        '#6366f1',
        `T₂ = ${t2.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );
      // N2 arriba y P2 abajo
      drawVectorArrow(
        ctx,
        currM2X + block2W / 2,
        currM2Y,
        currM2X + block2W / 2,
        currM2Y - 36,
        '#10b981',
        `N₂`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        currM2X + block2W / 2,
        tableTopY,
        currM2X + block2W / 2,
        tableTopY + 36,
        '#ef4444',
        `P₂`,
        { labelPosition: 'end', labelOffset: 10 }
      );

      // Sobre m3:
      // T1 y T2 hacia arriba
      drawVectorArrow(
        ctx,
        currM3X + 14,
        currM3Y,
        currM3X + 14,
        currM3Y - t1 * 0.9,
        '#0284c7',
        `T₁`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        currM3X + block3W - 14,
        currM3Y,
        currM3X + block3W - 14,
        currM3Y - t2 * 0.9,
        '#6366f1',
        `T₂`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      // P3 hacia abajo
      drawVectorArrow(
        ctx,
        chasmCenter,
        currM3Y + block3H,
        chasmCenter,
        currM3Y + block3H + 46,
        '#ef4444',
        `P₃ = ${p3.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // =======================================================================
      // CARRILES CINEMÁTICOS EXTERIORES AISLADOS (Regla de Oro #5)
      // =======================================================================
      // Carril m1 (arriba de mesa izq)
      const aY1 = currM1Y - 45;
      drawVectorArrow(
        ctx,
        currM1X,
        aY1,
        currM1X + accel * 6,
        aY1,
        '#eab308',
        `a = ${accel.toFixed(1)} m/s² →`,
        { labelPosition: 'above', labelOffset: 12 }
      );

      // Carril m2 (arriba de mesa der)
      const aY2 = currM2Y - 45;
      drawVectorArrow(
        ctx,
        currM2X + block2W,
        aY2,
        currM2X + block2W - accel * 6,
        aY2,
        '#eab308',
        `← a = ${accel.toFixed(1)} m/s²`,
        { labelPosition: 'above', labelOffset: 12 }
      );

      // Carril m3 (abismo derecha)
      const aX3 = rightTableLeft - 18;
      drawVectorArrow(
        ctx,
        aX3,
        currM3Y,
        aX3,
        currM3Y + accel * 6,
        '#eab308',
        `a = ${accel.toFixed(1)} m/s² ↓`,
        { labelPosition: 'right', labelOffset: 10 }
      );
    } else {
      // =======================================================================
      // MODO 2: DCL TRIPLE DESACOPLADO (m1, m2 y m3)
      // =======================================================================
      const isCompact = width < 520;
      const panelW = isCompact ? Math.floor((width - 24) / 2) : Math.min(130, Math.floor((width - 40) / 3));
      const panelH = isCompact ? 245 : 360;
      const dcl1X = isCompact ? 8 + panelW / 2 : width * 0.20;
      const dcl1Y = isCompact ? 132 : height * 0.52;
      const dcl2X = isCompact ? width - 8 - panelW / 2 : width * 0.50;
      const dcl2Y = isCompact ? 132 : height * 0.52;
      const dcl3X = isCompact ? width * 0.50 : width * 0.80;
      const dcl3Y = isCompact ? 395 : height * 0.52;
      const boxHalfH = panelH / 2;
      const headerTopOff = isCompact ? boxHalfH - 22 : 150;
      const subTopOff = isCompact ? boxHalfH - 38 : 132;
      const vScale = isCompact ? 0.45 : 1.0;

      // -------------------------------------------------------------
      // PANEL 1: DCL CUERPO 1 (5 kg)
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dcl1X - panelW / 2, dcl1Y - boxHalfH, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 10 : 11}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('DCL CUERPO 1', dcl1X, dcl1Y - headerTopOff);
      ctx.font = `${isCompact ? 9 : 10}px ui-monospace, monospace`;
      ctx.fillText(isCompact ? `m₁ = ${m1} kg (Izq)` : `m₁ = ${m1} kg (Mesa Izq)`, dcl1X, dcl1Y - subTopOff);

      // Bloque 1
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(dcl1X - 14, dcl1Y - 14, 28, 28);

      // Fuerzas m1
      drawVectorArrow(
        ctx,
        dcl1X + 14,
        dcl1Y,
        dcl1X + 14 + Math.min(panelW * 0.3, t1 * 1.2 * vScale),
        dcl1Y,
        '#0284c7',
        isCompact ? `T₁=${t1.toFixed(0)}N` : `T₁ = ${t1.toFixed(0)} N`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 14 }
      );
      drawVectorArrow(
        ctx,
        dcl1X,
        dcl1Y - 14,
        dcl1X,
        dcl1Y - 14 - 28,
        '#10b981',
        `N₁`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl1X,
        dcl1Y + 14,
        dcl1X,
        dcl1Y + 14 + 28,
        '#ef4444',
        `P₁`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      if (isCompact) {
        ctx.fillStyle = '#eab308';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.fillText(`a = ${accel.toFixed(1)} m/s² →`, dcl1X, dcl1Y + boxHalfH - 16);
      } else {
        drawVectorArrow(
          ctx,
          dcl1X - 45,
          dcl1Y - 70,
          dcl1X + 15,
          dcl1Y - 70,
          '#eab308',
          `a = ${accel.toFixed(1)} m/s² →`,
          { labelPosition: 'above', labelOffset: 8 }
        );
      }

      // -------------------------------------------------------------
      // PANEL 2: DCL CUERPO 2 (15 kg)
      // -------------------------------------------------------------
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(dcl2X - panelW / 2, dcl2Y - boxHalfH, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 10 : 11}px ui-monospace, monospace`;
      ctx.fillText('DCL CUERPO 2', dcl2X, dcl2Y - headerTopOff);
      ctx.font = `${isCompact ? 9 : 10}px ui-monospace, monospace`;
      ctx.fillText(isCompact ? `m₂ = ${m2} kg (Der)` : `m₂ = ${m2} kg (Mesa Der)`, dcl2X, dcl2Y - subTopOff);

      // Bloque 2
      ctx.fillStyle = '#4f46e5';
      ctx.fillRect(dcl2X - 14, dcl2Y - 14, 28, 28);

      // Fuerzas m2
      drawVectorArrow(
        ctx,
        dcl2X - 14,
        dcl2Y,
        dcl2X - 14 - Math.min(panelW * 0.3, t2 * 0.6 * vScale),
        dcl2Y,
        '#6366f1',
        isCompact ? `T₂=${t2.toFixed(0)}N` : `T₂ = ${t2.toFixed(0)} N`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 14 }
      );
      drawVectorArrow(
        ctx,
        dcl2X,
        dcl2Y - 14,
        dcl2X,
        dcl2Y - 14 - 30,
        '#10b981',
        `N₂`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl2X,
        dcl2Y + 14,
        dcl2X,
        dcl2Y + 14 + 30,
        '#ef4444',
        `P₂`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      if (isCompact) {
        ctx.fillStyle = '#eab308';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.fillText(`← a = ${accel.toFixed(1)} m/s²`, dcl2X, dcl2Y + boxHalfH - 16);
      } else {
        drawVectorArrow(
          ctx,
          dcl2X + 25,
          dcl2Y - 70,
          dcl2X - 35,
          dcl2Y - 70,
          '#eab308',
          `← a = ${accel.toFixed(1)} m/s²`,
          { labelPosition: 'above', labelOffset: 8 }
        );
      }

      // -------------------------------------------------------------
      // PANEL 3: DCL CUERPO 3 (30 kg)
      // -------------------------------------------------------------
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(dcl3X - panelW / 2, dcl3Y - boxHalfH, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 10 : 11}px ui-monospace, monospace`;
      ctx.fillText('DCL CUERPO 3', dcl3X, dcl3Y - headerTopOff);
      ctx.font = `${isCompact ? 9 : 10}px ui-monospace, monospace`;
      ctx.fillText(`m₃ = ${m3} kg (Abismo)`, dcl3X, dcl3Y - subTopOff);

      // Bloque 3
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(dcl3X - 16, dcl3Y - 16, 32, 32);

      // Fuerzas m3
      drawVectorArrow(
        ctx,
        dcl3X - 10,
        dcl3Y - 16,
        dcl3X - 10,
        dcl3Y - 16 - t1 * 0.7 * vScale,
        '#0284c7',
        `T₁`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl3X + 10,
        dcl3Y - 16,
        dcl3X + 10,
        dcl3Y - 16 - t2 * 0.5 * vScale,
        '#6366f1',
        `T₂`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl3X,
        dcl3Y + 16,
        dcl3X,
        dcl3Y + 16 + (isCompact ? 36 : 55),
        '#ef4444',
        `P₃ = ${p3.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 12 }
      );
      if (isCompact) {
        ctx.fillStyle = '#eab308';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.fillText(`a = ${accel.toFixed(1)} m/s² ↓`, dcl3X, dcl3Y + boxHalfH - 16);
      } else {
        drawVectorArrow(
          ctx,
          dcl3X - 38,
          dcl3Y - 20,
          dcl3X - 38,
          dcl3Y + 30,
          '#eab308',
          `a=${accel.toFixed(1)}↓`,
          { labelPosition: 'right', labelOffset: 6 }
        );
      }
      ctx.restore();
    }
  }, [viewMode, m1, m2, m3, g, accel, t1, t2, p1, p2, p3, currentDisp, simTime, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Contenedor Canvas */}
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <div className="flex rounded-xl bg-white/90 dark:bg-[#181614]/90 p-0.5 border border-slate-200 dark:border-[#373432] shadow-sm backdrop-blur-xs">
            <button
              onClick={() => setViewMode('real')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'real'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Montaje 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'dcl'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              DCL Cuerpos Aislados
            </button>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className="p-1.5 rounded-xl bg-white/90 dark:bg-[#181614]/90 border border-slate-200 dark:border-[#373432] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27] transition-all shadow-sm backdrop-blur-xs cursor-pointer"
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Dinámica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Sistema Doble Mesa y Abismo</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                g = 10 m/s²
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa m₁:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{m1} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa m₂:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{m2} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa m₃:</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{m3} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-yellow-600 dark:text-yellow-400">{accel.toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T₁ = m₁·a:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{t1.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T₂ = m₂·a:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{t2.toFixed(1)} N</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] text-slate-500 font-mono">
              m₃ acelera hacia abajo tirando de m₁ y m₂ simultáneamente.
            </div>
          </div>
        )}

      {/* Controles de Simulación */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => {
              setM1(5);
              setM2(15);
              setM3(30);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              m1 === 5 && m2 === 15 && m3 === 30
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Oficial: m₁=5kg, m₂=15kg, m₃=30kg (a=6 m/s², T₁=30N, T₂=90N)
          </button>

          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">m₁:</span>
            <input
              type="range"
              min="2"
              max="20"
              step="1"
              value={m1}
              onChange={(e) => {
                setM1(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-14 accent-sky-600"
            />
            <span className="text-xs font-mono font-bold w-6 text-slate-700 dark:text-[#e7e1de]">{m1}kg</span>

            <span className="text-xs font-mono text-slate-500 ml-1">m₂:</span>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={m2}
              onChange={(e) => {
                setM2(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-14 accent-indigo-600"
            />
            <span className="text-xs font-mono font-bold w-7 text-slate-700 dark:text-[#e7e1de]">{m2}kg</span>

            <span className="text-xs font-mono text-slate-500 ml-1">m₃:</span>
            <input
              type="range"
              min="10"
              max="50"
              step="2"
              value={m3}
              onChange={(e) => {
                setM3(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-14 accent-rose-600"
            />
            <span className="text-xs font-mono font-bold w-7 text-slate-700 dark:text-[#e7e1de]">{m3}kg</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
