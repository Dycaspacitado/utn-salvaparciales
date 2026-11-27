import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TripleHangingBodiesSystemSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers, FastForward } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface TripleHangingBodiesSystemCanvasProps {
  config?: TripleHangingBodiesSystemSimulationConfig;
}

export const TripleHangingBodiesSystemCanvas: React.FC<TripleHangingBodiesSystemCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1Default = config?.m1Kg ?? 3; // 3 kg (inferior izquierdo)
  const m2Default = config?.m2Kg ?? 1; // 1 kg (superior izquierdo)
  const m3Default = config?.m3Kg ?? 6; // 6 kg (derecho)
  const g = config?.g ?? 10; // 10 m/s^2

  const [m1, setM1] = useState<number>(m1Default);
  const [m2, setM2] = useState<number>(m2Default);
  const [m3, setM3] = useState<number>(m3Default);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica física:
  // Rama izquierda: m1 + m2
  // Rama derecha: m3
  // a = (m3 - (m1 + m2)) * g / (m1 + m2 + m3)
  const leftMass = m1 + m2;
  const totalMass = leftMass + m3;
  const accel = totalMass > 0 ? ((m3 - leftMass) * g) / totalMass : 0;
  // Tensión T2 (cuerda principal que pasa por la polea):
  // m3 baja: m3*g - T2 = m3*a => T2 = m3*(g - a)
  const t2 = m3 * (g - accel);
  // Tensión T1 (cuerda intermedia m1-m2):
  // m1 sube: T1 - m1*g = m1*a => T1 = m1*(g + a)
  const t1 = m1 * (g + accel);

  const p1 = m1 * g;
  const p2 = m2 * g;
  const p3 = m3 * g;

  // Cinemática
  const maxSimTime = 2.0;
  const currentDisp = 0.5 * Math.abs(accel) * simTime * simTime;
  const currentVel = Math.abs(accel) * simTime;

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

  // Saltar al instante donde asciende 1 m (d = 1 m => 1 = 0.5 * 2 * t^2 => t = 1 s, v = 2 m/s)
  const handleJumpToOneMeter = () => {
    setIsPlaying(false);
    if (accel > 0) {
      const tTarget = Math.sqrt((2 * 1.0) / accel);
      setSimTime(tTarget);
    }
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
      // MODO 1: MONTAJE FÍSICO 1:1 CON TRES CUERPOS SUSPENDIDOS
      // =======================================================================
      const ceilingY = 32;
      const ceilingLeft = width * 0.25;
      const ceilingRight = width * 0.75;
      drawSurfaceWithHatching(ctx, ceilingLeft, ceilingY, ceilingRight, isDark, 'Techo Rígido');

      const pulleyCenterX = width * 0.5;
      const pulleyRadius = 28;
      const ceilingRopeLength = 48;
      const pulleyCenterY = ceilingY + ceilingRopeLength + pulleyRadius;

      // Soporte central
      ctx.save();
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, ceilingY);
      ctx.lineTo(pulleyCenterX, pulleyCenterY);
      ctx.stroke();

      // Polea
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eje
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const ropeLeftX = pulleyCenterX - pulleyRadius;
      const ropeRightX = pulleyCenterX + pulleyRadius;

      // Escala cinemática: 1 m = 50 px
      const pxPerM = 50;
      const dispPx = currentDisp * pxPerM;

      // Alturas base
      const baseM2Y = pulleyCenterY + 70 - dispPx; // m2 sube
      const rope1Len = 45;
      const baseM1Y = baseM2Y + 36 + rope1Len; // m1 sube en serie
      const baseM3Y = pulleyCenterY + 115 + dispPx; // m3 baja

      // Cuerda principal T2 (en arco sobre polea)
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, Math.PI, 0, false);
      ctx.moveTo(ropeLeftX, pulleyCenterY);
      ctx.lineTo(ropeLeftX, baseM2Y);
      ctx.moveTo(ropeRightX, pulleyCenterY);
      ctx.lineTo(ropeRightX, baseM3Y);
      ctx.stroke();

      // Cuerda secundaria T1 (entre m2 y m1)
      ctx.strokeStyle = '#a855f7';
      ctx.beginPath();
      ctx.moveTo(ropeLeftX, baseM2Y + 36);
      ctx.lineTo(ropeLeftX, baseM1Y);
      ctx.stroke();
      ctx.restore();

      // Bloques
      // m2 (1 kg, superior izq): chico
      const b2W = 44;
      const b2H = 36;
      // m1 (3 kg, inferior izq): mediano
      const b1W = 54;
      const b1H = 46;
      // m3 (6 kg, derecho): grande
      const b3W = 60;
      const b3H = 54;

      // Dibujar m2 (1 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a5f' : '#dbeafe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ropeLeftX - b2W / 2, baseM2Y, b2W, b2H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂', ropeLeftX, baseM2Y + b2H * 0.38);
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillText(`${m2} kg`, ropeLeftX, baseM2Y + b2H * 0.72);
      ctx.restore();

      // Dibujar m1 (3 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#3b0764' : '#f3e8ff';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ropeLeftX - b1W / 2, baseM1Y, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f3e8ff' : '#6b21a8';
      ctx.font = 'bold 11.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁', ropeLeftX, baseM1Y + b1H * 0.38);
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillText(`${m1} kg`, ropeLeftX, baseM1Y + b1H * 0.72);
      ctx.restore();

      // Dibujar m3 (6 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#4c1d24' : '#fee2e2';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ropeRightX - b3W / 2, baseM3Y, b3W, b3H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#ffe4e6' : '#be123c';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₃', ropeRightX, baseM3Y + b3H * 0.38);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`${m3} kg`, ropeRightX, baseM3Y + b3H * 0.72);
      ctx.restore();

      // =======================================================================
      // FUERZAS EN MONTAJE 1:1 CON ANCLAJE PERIFÉRICO (Regla de Oro #5)
      // =======================================================================
      const fScale = 0.65;

      // Sobre m1:
      // T1 hacia arriba
      drawVectorArrow(
        ctx,
        ropeLeftX,
        baseM1Y,
        ropeLeftX,
        baseM1Y - t1 * fScale,
        '#9333ea',
        `T₁ = ${t1.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );
      // P1 hacia abajo
      drawVectorArrow(
        ctx,
        ropeLeftX,
        baseM1Y + b1H,
        ropeLeftX,
        baseM1Y + b1H + p1 * fScale,
        '#ef4444',
        `P₁ = ${p1.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );

      // Sobre m2:
      // T2 hacia arriba
      drawVectorArrow(
        ctx,
        ropeLeftX,
        baseM2Y,
        ropeLeftX,
        baseM2Y - t2 * fScale,
        '#0284c7',
        `T₂ = ${t2.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );
      // P2 hacia abajo
      drawVectorArrow(
        ctx,
        ropeLeftX + 14,
        baseM2Y + b2H,
        ropeLeftX + 14,
        baseM2Y + b2H + p2 * fScale,
        '#ef4444',
        `P₂ = ${p2.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 12 }
      );
      // T1 hacia abajo
      drawVectorArrow(
        ctx,
        ropeLeftX - 14,
        baseM2Y + b2H,
        ropeLeftX - 14,
        baseM2Y + b2H + t1 * fScale,
        '#9333ea',
        `T₁`,
        { labelPosition: 'left', labelOffset: 12 }
      );

      // Sobre m3:
      // T2 hacia arriba
      drawVectorArrow(
        ctx,
        ropeRightX,
        baseM3Y,
        ropeRightX,
        baseM3Y - t2 * fScale,
        '#0284c7',
        `T₂ = ${t2.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );
      // P3 hacia abajo
      drawVectorArrow(
        ctx,
        ropeRightX,
        baseM3Y + b3H,
        ropeRightX,
        baseM3Y + b3H + p3 * fScale,
        '#ef4444',
        `P₃ = ${p3.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );

      // =======================================================================
      // CARRILES CINEMÁTICOS EXTERIORES AISLADOS (Regla de Oro #5)
      // =======================================================================
      // Carril Izquierdo (m1 y m2 ascienden)
      const trLeftX = ropeLeftX - b1W / 2 - 45;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(trLeftX, baseM2Y - 20);
      ctx.lineTo(trLeftX, baseM1Y + b1H + 20);
      ctx.stroke();
      ctx.restore();

      if (accel > 0.05) {
        drawVectorArrow(
          ctx,
          trLeftX,
          baseM1Y,
          trLeftX,
          baseM1Y - accel * 18,
          '#eab308',
          `a = ${accel.toFixed(1)} m/s² ↑`,
          { labelPosition: 'left', labelOffset: 14 }
        );
      }

      // Carril Derecho (m3 desciende)
      const trRightX = ropeRightX + b3W / 2 + 45;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(trRightX, baseM3Y - 20);
      ctx.lineTo(trRightX, baseM3Y + b3H + 40);
      ctx.stroke();
      ctx.restore();

      if (accel > 0.05) {
        drawVectorArrow(
          ctx,
          trRightX,
          baseM3Y + b3H / 2,
          trRightX,
          baseM3Y + b3H / 2 + accel * 18,
          '#eab308',
          `a = ${accel.toFixed(1)} m/s² ↓`,
          { labelPosition: 'right', labelOffset: 14 }
        );
      }
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS DESACOPLADOS (m1, m2 y m3)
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
      const vScale = isCompact ? 0.52 : 0.9;

      // -------------------------------------------------------------
      // PANEL 1: DCL CUERPO 1 (3 kg)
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
      ctx.fillText(isCompact ? `m₁=${m1}kg (inf izq)` : `m₁ = ${m1} kg (inferior izq)`, dcl1X, dcl1Y - subTopOff);

      // Bloque 1
      ctx.fillStyle = '#9333ea';
      ctx.fillRect(dcl1X - 14, dcl1Y - 14, 28, 28);

      drawVectorArrow(
        ctx,
        dcl1X,
        dcl1Y - 14,
        dcl1X,
        dcl1Y - 14 - t1 * vScale,
        '#9333ea',
        isCompact ? `T₁=${t1.toFixed(0)}N` : `T₁ = ${t1.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl1X,
        dcl1Y + 14,
        dcl1X,
        dcl1Y + 14 + p1 * vScale,
        '#ef4444',
        isCompact ? `P₁=${p1.toFixed(0)}N` : `P₁ = ${p1.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      ctx.fillStyle = '#eab308';
      ctx.font = `bold ${isCompact ? 9 : 9.5}px ui-monospace, monospace`;
      ctx.fillText(`a = ${accel.toFixed(1)} m/s² ↑`, dcl1X, dcl1Y + boxHalfH - 16);

      // -------------------------------------------------------------
      // PANEL 2: DCL CUERPO 2 (1 kg)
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
      ctx.fillText(isCompact ? `m₂=${m2}kg (sup izq)` : `m₂ = ${m2} kg (superior izq)`, dcl2X, dcl2Y - subTopOff);

      // Bloque 2
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(dcl2X - 13, dcl2Y - 13, 26, 26);

      // T2 arriba
      drawVectorArrow(
        ctx,
        dcl2X,
        dcl2Y - 13,
        dcl2X,
        dcl2Y - 13 - t2 * vScale,
        '#0284c7',
        isCompact ? `T₂=${t2.toFixed(0)}N` : `T₂ = ${t2.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      // T1 y P2 abajo
      drawVectorArrow(
        ctx,
        dcl2X - 10,
        dcl2Y + 13,
        dcl2X - 10,
        dcl2Y + 13 + t1 * vScale,
        '#9333ea',
        `T₁`,
        { labelPosition: 'left', labelOffset: 8 }
      );
      drawVectorArrow(
        ctx,
        dcl2X + 10,
        dcl2Y + 13,
        dcl2X + 10,
        dcl2Y + 13 + p2 * vScale,
        '#ef4444',
        `P₂`,
        { labelPosition: 'right', labelOffset: 8 }
      );
      ctx.fillStyle = '#eab308';
      ctx.font = `bold ${isCompact ? 9 : 9.5}px ui-monospace, monospace`;
      ctx.fillText(`a = ${accel.toFixed(1)} m/s² ↑`, dcl2X, dcl2Y + boxHalfH - 16);

      // -------------------------------------------------------------
      // PANEL 3: DCL CUERPO 3 (6 kg)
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
      ctx.fillText(`m₃ = ${m3} kg (rama der)`, dcl3X, dcl3Y - subTopOff);

      // Bloque 3
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(dcl3X - 16, dcl3Y - 16, 32, 32);

      // T2 arriba y P3 abajo
      drawVectorArrow(
        ctx,
        dcl3X,
        dcl3Y - 16,
        dcl3X,
        dcl3Y - 16 - t2 * vScale,
        '#0284c7',
        isCompact ? `T₂=${t2.toFixed(0)}N` : `T₂ = ${t2.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl3X,
        dcl3Y + 16,
        dcl3X,
        dcl3Y + 16 + p3 * vScale,
        '#ef4444',
        isCompact ? `P₃=${p3.toFixed(0)}N` : `P₃ = ${p3.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      ctx.fillStyle = '#eab308';
      ctx.font = `bold ${isCompact ? 9 : 9.5}px ui-monospace, monospace`;
      ctx.fillText(`a = ${accel.toFixed(1)} m/s² ↓`, dcl3X, dcl3Y + boxHalfH - 16);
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
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Tres Cuerpos Suspendidos</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                g = 10 m/s²
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">m₁ (inferior izq):</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">{m1} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">m₂ (superior izq):</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{m2} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">m₃ (rama der):</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{m3} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-yellow-600 dark:text-yellow-400">{accel.toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T₂ (polea):</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{t2.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T₁ (m₁-m₂):</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">{t1.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Velocidad v(t):</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{currentVel.toFixed(2)} m/s</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Desplazamiento:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{currentDisp.toFixed(2)} m</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] text-slate-500 font-mono">
              Al ascender 1 m: v = √(2·a·d) = 2,00 m/s.
            </div>
          </div>
        )}

      {/* Controles de Simulación */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => {
              setM1(3);
              setM2(1);
              setM3(6);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              m1 === 3 && m2 === 1 && m3 === 6
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Oficial: m₁=3kg, m₂=1kg, m₃=6kg (a=2 m/s², T₂=48N, T₁=36N)
          </button>

          <button
            onClick={handleJumpToOneMeter}
            className="flex items-center gap-1 px-3 py-1 text-xs font-mono rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            Saltar a 1 m (v = 2 m/s)
          </button>

          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">m₁:</span>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={m1}
              onChange={(e) => {
                setM1(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-14 accent-purple-600"
            />
            <span className="text-xs font-mono font-bold w-6 text-slate-700 dark:text-[#e7e1de]">{m1}kg</span>

            <span className="text-xs font-mono text-slate-500 ml-1">m₂:</span>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={m2}
              onChange={(e) => {
                setM2(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-14 accent-sky-600"
            />
            <span className="text-xs font-mono font-bold w-6 text-slate-700 dark:text-[#e7e1de]">{m2}kg</span>

            <span className="text-xs font-mono text-slate-500 ml-1">m₃:</span>
            <input
              type="range"
              min="2"
              max="16"
              step="1"
              value={m3}
              onChange={(e) => {
                setM3(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-14 accent-rose-600"
            />
            <span className="text-xs font-mono font-bold w-6 text-slate-700 dark:text-[#e7e1de]">{m3}kg</span>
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
