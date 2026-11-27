import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CornerAtwoodMachineSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface CornerAtwoodMachineCanvasProps {
  config?: CornerAtwoodMachineSimulationConfig;
}

export const CornerAtwoodMachineCanvas: React.FC<CornerAtwoodMachineCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1Default = config?.m1Kg ?? 40; // 40 kg
  const m2Default = config?.m2Kg ?? 10; // 10 kg
  const g = config?.g ?? 10; // 10 m/s^2

  const [m1, setM1] = useState<number>(m1Default);
  const [m2, setM2] = useState<number>(m2Default);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica del sistema vinculado
  // a = (m2 * g) / (m1 + m2)
  // T = m1 * a = (m1 * m2 * g) / (m1 + m2)
  const totalMass = m1 + m2;
  const p1 = m1 * g; // 400 N
  const p2 = m2 * g; // 100 N
  const accel = totalMass > 0 ? (m2 * g) / totalMass : 0; // 2 m/s^2
  const tension = m1 * accel; // 80 N
  const normalM1 = p1; // 400 N

  // Cinemática
  const maxSimTime = 3.5;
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
      // MODO 1: MONTAJE FÍSICO 1:1 CON POLEA EN ESQUINA
      // =======================================================================
      const tableLeft = isCompact ? 16 : 40;
      const tableRight = isCompact ? width * 0.68 : width * 0.72;
      const tableTopY = height * 0.45;
      const pulleyRadius = isCompact ? 11 : 14;
      const pulleyCenterX = tableRight;
      const pulleyCenterY = tableTopY - pulleyRadius;

      // Superficie horizontal de la mesa
      drawSurfaceWithHatching(
        ctx,
        tableLeft,
        tableTopY,
        tableRight,
        isDark,
        isCompact ? 'Mesa Lisa (μ = 0)' : 'Mesa Horizontal Lisa (μ = 0)'
      );

      // Borde vertical de la mesa
      ctx.save();
      ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tableRight, tableTopY);
      ctx.lineTo(tableRight, height - 30);
      ctx.stroke();
      ctx.restore();

      // Polea ideal en esquina
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eje de la polea y soporte
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Soporte diagonal de la polea a la mesa
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, pulleyCenterY);
      ctx.lineTo(tableRight, tableTopY + 12);
      ctx.stroke();
      ctx.restore();

      // Posición del Bloque m1 sobre la mesa
      const m1W = isCompact ? 54 : 70;
      const m1H = isCompact ? 38 : 46;
      const scaleDisp = isCompact ? 10 : 18; // px / metro
      const m1InitX = isCompact ? 30 : 110;
      const m1CurrX = Math.min(tableRight - pulleyRadius - m1W - 16, m1InitX + currentDisp * scaleDisp);
      const m1CurrY = tableTopY - m1H;

      // Dibujar Bloque m1
      ctx.fillStyle = isDark ? '#0284c7' : '#0ea5e9';
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(m1CurrX, m1CurrY, m1W, m1H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`m₁=${m1}kg`, m1CurrX + m1W / 2, m1CurrY + m1H / 2);

      // Cuerda horizontal: desde frente de m1 hasta parte superior de la polea
      const ropeY = pulleyCenterY - pulleyRadius;
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(m1CurrX + m1W, m1CurrY + m1H / 2);
      ctx.lineTo(m1CurrX + m1W, ropeY);
      ctx.lineTo(pulleyCenterX, ropeY);
      ctx.stroke();

      // Cuerda alrededor de la polea
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, -Math.PI / 2, 0, false);
      ctx.stroke();

      // Posición del Bloque m2 colgante
      const m2W = isCompact ? 44 : 50;
      const m2H = isCompact ? 34 : 40;
      const ropeDownX = pulleyCenterX + pulleyRadius;
      const m2InitY = tableTopY + 40;
      const m2CurrY = Math.min(height - 70, m2InitY + currentDisp * scaleDisp);
      const m2CurrX = Math.min(width - m2W - 10, ropeDownX - m2W / 2);

      // Cuerda vertical: desde polea hasta m2
      ctx.beginPath();
      ctx.moveTo(ropeDownX, pulleyCenterY);
      ctx.lineTo(ropeDownX, m2CurrY);
      ctx.stroke();
      ctx.restore();

      // Dibujar Bloque m2 colgante
      ctx.fillStyle = isDark ? '#d97706' : '#f59e0b';
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(m2CurrX, m2CurrY, m2W, m2H, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`m₂=${m2}kg`, m2CurrX + m2W / 2, m2CurrY + m2H / 2);

      // =======================================================================
      // FUERZAS EN MONTAJE FÍSICO (Anclaje periférico limpio, cero colisión)
      // =======================================================================
      const m1CenterX = m1CurrX + m1W / 2;
      const m1CenterY = m1CurrY + m1H / 2;
      const m2CenterX = m2CurrX + m2W / 2;
      const m2CenterY = m2CurrY + m2H / 2;

      const fScale = isCompact ? 0.32 : 0.45; // px / N

      // Fuerzas sobre m1:
      // 1. Tensión T hacia la derecha
      drawVectorArrow(
        ctx,
        m1CurrX + m1W,
        m1CenterY,
        m1CurrX + m1W + Math.min(isCompact ? 55 : 90, Math.max(22, tension * fScale)),
        m1CenterY,
        '#6366f1',
        `T = ${tension.toFixed(0)} N`,
        { labelPosition: 'above', labelOffset: 14 }
      );

      // 2. Normal N1 vertical hacia arriba
      drawVectorArrow(
        ctx,
        m1CenterX,
        m1CurrY,
        m1CenterX,
        m1CurrY - Math.min(isCompact ? 68 : 90, normalM1 * 0.2),
        '#10b981',
        `N₁ = ${normalM1.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 3. Peso P1 vertical hacia abajo
      drawVectorArrow(
        ctx,
        m1CenterX,
        tableTopY,
        m1CenterX,
        tableTopY + Math.min(isCompact ? 68 : 90, p1 * 0.2),
        '#ef4444',
        `P₁ = ${p1.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Fuerzas sobre m2:
      // 1. Tensión T hacia arriba
      drawVectorArrow(
        ctx,
        m2CenterX,
        m2CurrY,
        m2CenterX,
        m2CurrY - Math.min(isCompact ? 45 : 70, Math.max(22, tension * fScale)),
        '#6366f1',
        `T = ${tension.toFixed(0)} N`,
        { labelPosition: isCompact ? 'left' : 'end', labelOffset: 12 }
      );

      // 2. Peso P2 hacia abajo
      drawVectorArrow(
        ctx,
        m2CenterX,
        m2CurrY + m2H,
        m2CenterX,
        m2CurrY + m2H + Math.min(isCompact ? 52 : 75, Math.max(24, p2 * fScale)),
        '#ef4444',
        `P₂ = ${p2.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // =======================================================================
      // REGLA DE ORO #5: CARRILES CINEMÁTICOS AISLADOS PARA a
      // =======================================================================
      // Carril cinemático de m1 (horizontal superior)
      const aLane1Y = m1CurrY - (isCompact ? 98 : 45);
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(Math.max(12, m1CurrX - 16), aLane1Y);
      ctx.lineTo(m1CurrX + m1W + 40, aLane1Y);
      ctx.stroke();
      ctx.restore();

      drawVectorArrow(
        ctx,
        m1CenterX - (isCompact ? 10 : 20),
        aLane1Y,
        m1CenterX - (isCompact ? 10 : 20) + Math.min(60, accel * 22),
        aLane1Y,
        '#eab308',
        `a = ${accel.toFixed(1)} m/s² →`,
        { labelPosition: 'above', labelOffset: 14 }
      );

      // Carril cinemático de m2 (vertical)
      const aLane2X = isCompact ? Math.max(26, m2CurrX - 24) : m2CurrX + m2W + 35;
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(aLane2X, m2CurrY - 20);
      ctx.lineTo(aLane2X, m2CurrY + m2H + 40);
      ctx.stroke();
      ctx.restore();

      drawVectorArrow(
        ctx,
        aLane2X,
        m2CenterY - 15,
        aLane2X,
        m2CenterY - 15 + Math.min(50, accel * 22),
        '#eab308',
        `a = ${accel.toFixed(1)} m/s² ↓`,
        { labelPosition: isCompact ? 'left' : 'right', labelOffset: 14 }
      );
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS DESACOPLADOS (m1 y m2)
      // =======================================================================
      const panelW = isCompact ? width - 20 : 240;
      const panelH = isCompact ? Math.floor((height - 32) / 2) : 360;
      const dcl1X = isCompact ? width / 2 : width * 0.28;
      const dcl2X = isCompact ? width / 2 : width * 0.72;
      const dcl1Y = isCompact ? 10 + panelH / 2 : height * 0.5;
      const dcl2Y = isCompact ? 22 + panelH + panelH / 2 : height * 0.5;

      // ---------------------------------------------------------
      // Panel 1: DCL de m1 (40 kg)
      // ---------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dcl1X - panelW / 2, dcl1Y - panelH / 2, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL CUERPO 1 (Mesa)', dcl1X, dcl1Y - panelH / 2 + (isCompact ? 18 : 30));
      ctx.fillText(`m₁ = ${m1} kg`, dcl1X, dcl1Y - panelH / 2 + (isCompact ? 34 : 48));

      // Ejes X1 - Y1
      const axSpanX = isCompact ? 62 : 80;
      const axSpanY = isCompact ? 54 : 100;
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dcl1X - axSpanX, dcl1Y);
      ctx.lineTo(dcl1X + axSpanX, dcl1Y);
      ctx.moveTo(dcl1X, dcl1Y - axSpanY);
      ctx.lineTo(dcl1X, dcl1Y + axSpanY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Partícula m1
      ctx.fillStyle = '#0ea5e9';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dcl1X, dcl1Y, isCompact ? 9 : 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Vectores de m1
      const scaleDcl = isCompact ? 0.55 : 0.65;
      const tArrow1 = Math.min(isCompact ? 62 : 95, Math.max(24, tension * scaleDcl));
      const vertLen1 = isCompact ? 50 : 80;
      drawVectorArrow(ctx, dcl1X, dcl1Y, dcl1X + tArrow1, dcl1Y, '#6366f1', `T = ${tension.toFixed(0)} N`, {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 12 : 16,
      });
      drawVectorArrow(ctx, dcl1X, dcl1Y, dcl1X, dcl1Y - vertLen1, '#10b981', `N₁ = ${normalM1.toFixed(0)} N`, {
        labelPosition: isCompact ? 'left' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });
      drawVectorArrow(ctx, dcl1X, dcl1Y, dcl1X, dcl1Y + vertLen1, '#ef4444', `P₁ = ${p1.toFixed(0)} N`, {
        labelPosition: isCompact ? 'left' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });

      // Ecuación de Newton para m1
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.fillText('Σ Fx = T = m₁ · a', dcl1X, dcl1Y + panelH / 2 - (isCompact ? 32 : 50));
      ctx.fillText('Σ Fy = N₁ - P₁ = 0', dcl1X, dcl1Y + panelH / 2 - (isCompact ? 16 : 32));
      ctx.restore();

      // ---------------------------------------------------------
      // Panel 2: DCL de m2 (10 kg suspendido)
      // ---------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dcl2X - panelW / 2, dcl2Y - panelH / 2, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL CUERPO 2 (Suspendido)', dcl2X, dcl2Y - panelH / 2 + (isCompact ? 18 : 30));
      ctx.fillText(`m₂ = ${m2} kg`, dcl2X, dcl2Y - panelH / 2 + (isCompact ? 34 : 48));

      // Eje Y2
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dcl2X - 40, dcl2Y);
      ctx.lineTo(dcl2X + 40, dcl2Y);
      ctx.moveTo(dcl2X, dcl2Y - axSpanY);
      ctx.lineTo(dcl2X, dcl2Y + axSpanY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Partícula m2
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dcl2X, dcl2Y, isCompact ? 9 : 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Vectores de m2
      const tArrow2 = Math.min(isCompact ? 50 : 90, Math.max(24, tension * scaleDcl));
      const pArrow2 = Math.min(isCompact ? 54 : 90, Math.max(26, p2 * scaleDcl));
      drawVectorArrow(ctx, dcl2X, dcl2Y, dcl2X, dcl2Y - tArrow2, '#6366f1', `T = ${tension.toFixed(0)} N`, {
        labelPosition: isCompact ? 'right' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });
      drawVectorArrow(ctx, dcl2X, dcl2Y, dcl2X, dcl2Y + pArrow2, '#ef4444', `P₂ = ${p2.toFixed(0)} N`, {
        labelPosition: isCompact ? 'right' : 'end',
        labelOffset: isCompact ? 10 : 16,
      });

      // Ecuación de Newton para m2
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.fillText('Σ Fy = P₂ - T = m₂ · a', dcl2X, dcl2Y + panelH / 2 - (isCompact ? 32 : 50));
      const eq2Text = isCompact
        ? `a = P₂/(m₁+m₂) = ${accel.toFixed(2)} m/s²`
        : `P₂ - m₁·a = m₂·a => a = ${accel.toFixed(2)} m/s²`;
      ctx.fillText(eq2Text, dcl2X, dcl2Y + panelH / 2 - (isCompact ? 16 : 32));
      ctx.restore();
    }
  }, [viewMode, m1, m2, accel, tension, p1, p2, normalM1, currentDisp, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector de Modo */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-slate-100 dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#23201d] p-1 rounded-xl border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode('real')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Montaje Físico 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            DCL Cuerpos Aislados (m₁ y m₂)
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

      {/* Canvas Container: ALTURA FIJA GARANTIZADA w-full h-[540px] sm:h-[600px] lg:h-[640px] */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Dinámica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Máquina de Atwood Angular</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                g = 10 m/s²
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa m₁ (mesa):</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{m1} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa m₂ (colgado):</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{m2} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-yellow-600 dark:text-yellow-400">{accel.toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T:</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{tension.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Peso P₂ = m₂·g:</span>
                <span className="font-bold text-red-600 dark:text-red-400">{p2} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Velocidad v(t):</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{currentVel.toFixed(2)} m/s</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] text-slate-500 font-mono">
              T &lt; P₂ porque m₂ está acelerando hacia abajo.
            </div>
          </div>
        )}

      {/* Controles de Simulación y Configuración de Parámetros */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Preset Canónico y Sliders */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => {
              setM1(40);
              setM2(10);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              m1 === 40 && m2 === 10
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Oficial: m₁=40kg, m₂=10kg (a=2 m/s², T=80 N)
          </button>

          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">m₂:</span>
            <input
              type="range"
              min="2"
              max="40"
              step="1"
              value={m2}
              onChange={(e) => {
                setM2(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-20 sm:w-24 accent-amber-600"
            />
            <span className="text-xs font-mono font-bold w-10 text-slate-700 dark:text-[#e7e1de]">
              {m2} kg
            </span>
          </div>
        </div>

        {/* Acciones */}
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
