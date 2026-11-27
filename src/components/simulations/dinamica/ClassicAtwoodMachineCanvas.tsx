import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ClassicAtwoodMachineSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers, CheckCircle2 } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface ClassicAtwoodMachineCanvasProps {
  config?: ClassicAtwoodMachineSimulationConfig;
}

export const ClassicAtwoodMachineCanvas: React.FC<ClassicAtwoodMachineCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const maDefault = config?.maKg ?? 4; // 4 kg
  const mbDefault = config?.mbKg ?? 12; // 12 kg
  const g = config?.g ?? 10; // 10 m/s^2

  const [ma, setMa] = useState<number>(maDefault);
  const [mb, setMb] = useState<number>(mbDefault);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica analítica de la Máquina de Atwood
  // B baja si mb > ma, A sube si mb > ma
  const totalMass = ma + mb;
  const pa = ma * g;
  const pb = mb * g;
  // a = (mb - ma) * g / (ma + mb)
  const accel = totalMass > 0 ? ((mb - ma) * g) / totalMass : 0;
  // Tensión en la cuerda de los bloques: T = 2 * ma * mb * g / (ma + mb)
  const tension = totalMass > 0 ? (2 * ma * mb * g) / totalMass : 0;
  // Tensión soporte al techo: T' = 2 * T (polea de masa nula)
  const tensionCeiling = 2 * tension;
  // Condición estática para T' = PA + PB:
  const isSymmetric = Math.abs(ma - mb) < 0.001;

  // Cinemática
  const maxSimTime = 2.5;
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
      // MODO 1: MONTAJE FÍSICO 1:1 CON POLEA Y CUERDA SUSPENDIDA DEL TECHO
      // =======================================================================
      const ceilingY = 32;
      const ceilingLeft = width * 0.25;
      const ceilingRight = width * 0.75;
      drawSurfaceWithHatching(ctx, ceilingLeft, ceilingY, ceilingRight, isDark, 'Techo Rígido (Fijo)');

      const pulleyCenterX = width * 0.5;
      const pulleyRadius = 28;
      const ceilingRopeLength = 50;
      const pulleyCenterY = ceilingY + ceilingRopeLength + pulleyRadius;

      // Cuerda central de sujeción (techo a soporte de polea)
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, ceilingY);
      ctx.lineTo(pulleyCenterX, pulleyCenterY - pulleyRadius);
      ctx.stroke();

      // Soporte metálico horquilla de la polea
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, pulleyCenterY - pulleyRadius);
      ctx.lineTo(pulleyCenterX, pulleyCenterY);
      ctx.stroke();
      ctx.restore();

      // Flecha T' sobre el soporte de la polea hacia el techo
      drawVectorArrow(
        ctx,
        pulleyCenterX - 18,
        pulleyCenterY - pulleyRadius + 15,
        pulleyCenterX - 18,
        ceilingY + 10,
        '#f59e0b',
        `T' = ${tensionCeiling.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );

      // Polea
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Garganta de la polea
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius - 5, 0, Math.PI * 2);
      ctx.stroke();

      // Perno central
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Ramas de la cuerda
      const ropeLeftX = pulleyCenterX - pulleyRadius;
      const ropeRightX = pulleyCenterX + pulleyRadius;

      // Dimensiones de bloques
      // A (4 kg): menor tamaño; B (12 kg): mayor tamaño
      const blockAW = 50;
      const blockAH = 44;
      const blockBW = 64;
      const blockBH = 56;

      // Escala cinemática de desplazamiento en píxeles
      const pxScale = 14;
      const dispPx = currentDisp * pxScale;

      // Posiciones verticales base y dinámicas
      // A está a la izquierda o derecha: pongamos A a la izquierda, B a la derecha
      // Si mb > ma, B baja (+dispPx) y A sube (-dispPx)
      const baseRopeLen = 130;
      const dirSign = accel >= 0 ? 1 : -1;
      const yRopeA = pulleyCenterY + baseRopeLen - dirSign * dispPx;
      const yRopeB = pulleyCenterY + baseRopeLen + dirSign * dispPx;

      // Cuerda sobre la polea (arco)
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, Math.PI, 0, false);
      ctx.stroke();

      // Cuerdas verticales
      ctx.beginPath();
      ctx.moveTo(ropeLeftX, pulleyCenterY);
      ctx.lineTo(ropeLeftX, yRopeA);
      ctx.moveTo(ropeRightX, pulleyCenterY);
      ctx.lineTo(ropeRightX, yRopeB);
      ctx.stroke();
      ctx.restore();

      // =======================================================================
      // CUERPO A (Izquierda, mA)
      // =======================================================================
      const blockAX = ropeLeftX - blockAW / 2;
      const blockAY = yRopeA;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a5f' : '#dbeafe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(blockAX, blockAY, blockAW, blockAH, 6);
      ctx.fill();
      ctx.stroke();

      // Rótulo interior
      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A', ropeLeftX, blockAY + blockAH * 0.38);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`${ma} kg`, ropeLeftX, blockAY + blockAH * 0.72);
      ctx.restore();

      // =======================================================================
      // CUERPO B (Derecha, mB)
      // =======================================================================
      const blockBX = ropeRightX - blockBW / 2;
      const blockBY = yRopeB;

      ctx.save();
      ctx.fillStyle = isDark ? '#4c1d24' : '#fee2e2';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(blockBX, blockBY, blockBW, blockBH, 6);
      ctx.fill();
      ctx.stroke();

      // Rótulo interior
      ctx.fillStyle = isDark ? '#ffe4e6' : '#be123c';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('B', ropeRightX, blockBY + blockBH * 0.38);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`${mb} kg`, ropeRightX, blockBY + blockBH * 0.72);
      ctx.restore();

      // =======================================================================
      // REGLA DE ORO #5: FUERZAS CON ANCLAJE PERIFÉRICO
      // =======================================================================
      const forceScale = 0.55;

      // Sobre A:
      // Tensión T hacia arriba
      drawVectorArrow(
        ctx,
        ropeLeftX,
        blockAY,
        ropeLeftX,
        blockAY - tension * forceScale,
        '#0284c7',
        `T = ${tension.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );
      // Peso PA hacia abajo
      drawVectorArrow(
        ctx,
        ropeLeftX,
        blockAY + blockAH,
        ropeLeftX,
        blockAY + blockAH + pa * forceScale,
        '#ef4444',
        `P_A = ${pa.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );

      // Sobre B:
      // Tensión T hacia arriba
      drawVectorArrow(
        ctx,
        ropeRightX,
        blockBY,
        ropeRightX,
        blockBY - tension * forceScale,
        '#0284c7',
        `T = ${tension.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );
      // Peso PB hacia abajo
      drawVectorArrow(
        ctx,
        ropeRightX,
        blockBY + blockBH,
        ropeRightX,
        blockBY + blockBH + pb * forceScale,
        '#ef4444',
        `P_B = ${pb.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );

      // =======================================================================
      // CARRILES CINEMÁTICOS AISLADOS EXTERIORES (Regla de Oro #5)
      // =======================================================================
      // Carril de A (extremo izquierdo)
      const trackAX = ropeLeftX - blockAW / 2 - 40;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(trackAX, blockAY - 30);
      ctx.lineTo(trackAX, blockAY + blockAH + 30);
      ctx.stroke();
      ctx.restore();

      if (Math.abs(accel) > 0.01) {
        const aLen = Math.abs(accel) * 6;
        const aDir = accel > 0 ? -1 : 1; // si accel > 0 (B baja), A sube (-Y)
        drawVectorArrow(
          ctx,
          trackAX,
          blockAY + blockAH / 2,
          trackAX,
          blockAY + blockAH / 2 + aDir * aLen,
          '#eab308',
          `a = ${Math.abs(accel).toFixed(1)} m/s² ${aDir < 0 ? '↑' : '↓'}`,
          { labelPosition: 'left', labelOffset: 16 }
        );
      }

      // Carril de B (extremo derecho)
      const trackBX = ropeRightX + blockBW / 2 + 40;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(trackBX, blockBY - 30);
      ctx.lineTo(trackBX, blockBY + blockBH + 30);
      ctx.stroke();
      ctx.restore();

      if (Math.abs(accel) > 0.01) {
        const aLen = Math.abs(accel) * 6;
        const aDir = accel > 0 ? 1 : -1; // si accel > 0, B baja (+Y)
        drawVectorArrow(
          ctx,
          trackBX,
          blockBY + blockBH / 2,
          trackBX,
          blockBY + blockBH / 2 + aDir * aLen,
          '#eab308',
          `a = ${Math.abs(accel).toFixed(1)} m/s² ${aDir > 0 ? '↓' : '↑'}`,
          { labelPosition: 'right', labelOffset: 16 }
        );
      }
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS / EJES CANÓNICOS (A, B y Polea)
      // =======================================================================
      const isCompact = width < 620;
      const panelW = isCompact ? Math.floor((width - 30) / 2) : Math.min(155, Math.floor((width - 48) / 3));
      const dclAY = isCompact ? 148 : height * 0.52;
      const dclAX = isCompact ? 10 + panelW / 2 : width * 0.22;
      const dclBY = isCompact ? 148 : height * 0.52;
      const dclBX = isCompact ? width - 10 - panelW / 2 : width * 0.54;
      const dclPY = isCompact ? 395 : height * 0.52;
      const dclPX = isCompact ? width * 0.5 : width * 0.83;
      const panelH = isCompact ? 260 : 360;
      const panelTopAB = isCompact ? 12 : dclAY - 180;
      const panelTopP = isCompact ? 284 : dclPY - 180;
      const panelHP = isCompact ? height - panelTopP - 12 : 360;
      const vecScale = isCompact ? 0.38 : 0.8;
      const vecScaleP = isCompact ? 0.3 : 0.6;

      // -------------------------------------------------------------
      // PANEL 1: DCL CUERPO A (Sube)
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclAX - panelW / 2, panelTopAB, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL CUERPO A', dclAX, panelTopAB + 22);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`mA = ${ma} kg`, dclAX, panelTopAB + 38);

      // Eje Y canónico
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dclAX, dclAY - (isCompact ? 76 : 110));
      ctx.lineTo(dclAX, dclAY + (isCompact ? 76 : 110));
      ctx.stroke();
      ctx.restore();

      // Bloque puntual A
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.rect(dclAX - 14, dclAY - 14, 28, 28);
      ctx.fill();

      // Fuerzas de A
      drawVectorArrow(
        ctx,
        dclAX,
        dclAY - 14,
        dclAX,
        dclAY - 14 - Math.min(60, tension * vecScale),
        '#0284c7',
        `T=${tension.toFixed(0)}N`,
        { labelPosition: 'right', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dclAX,
        dclAY + 14,
        dclAX,
        dclAY + 14 + Math.min(60, pa * vecScale),
        '#ef4444',
        `PA=${pa.toFixed(0)}N`,
        { labelPosition: 'right', labelOffset: 10 }
      );

      // Carril exterior a
      drawVectorArrow(
        ctx,
        dclAX - (isCompact ? 28 : 45),
        dclAY + 10,
        dclAX - (isCompact ? 28 : 45),
        dclAY - 28,
        '#eab308',
        `a=${Math.abs(accel).toFixed(1)}↑`,
        { labelPosition: 'left', labelOffset: 6 }
      );

      // -------------------------------------------------------------
      // PANEL 2: DCL CUERPO B (Baja)
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclBX - panelW / 2, panelTopAB, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL CUERPO B', dclBX, panelTopAB + 22);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`mB = ${mb} kg`, dclBX, panelTopAB + 38);

      // Eje Y canónico
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dclBX, dclBY - (isCompact ? 76 : 110));
      ctx.lineTo(dclBX, dclBY + (isCompact ? 76 : 110));
      ctx.stroke();
      ctx.restore();

      // Bloque puntual B
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.rect(dclBX - 16, dclBY - 16, 32, 32);
      ctx.fill();

      // Fuerzas de B
      drawVectorArrow(
        ctx,
        dclBX,
        dclBY - 16,
        dclBX,
        dclBY - 16 - Math.min(60, tension * vecScale),
        '#0284c7',
        `T=${tension.toFixed(0)}N`,
        { labelPosition: 'right', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dclBX,
        dclBY + 16,
        dclBX,
        dclBY + 16 + Math.min(60, pb * vecScale),
        '#ef4444',
        `PB=${pb.toFixed(0)}N`,
        { labelPosition: 'right', labelOffset: 10 }
      );

      // Carril exterior a
      drawVectorArrow(
        ctx,
        dclBX - (isCompact ? 28 : 45),
        dclBY - 28,
        dclBX - (isCompact ? 28 : 45),
        dclBY + 10,
        '#eab308',
        `a=${Math.abs(accel).toFixed(1)}↓`,
        { labelPosition: 'left', labelOffset: 6 }
      );

      // -------------------------------------------------------------
      // PANEL 3: DCL POLEA IDEAL (Sin Masa)
      // -------------------------------------------------------------
      const pBoxW = isCompact ? width - 20 : Math.min(140, panelW);
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclPX - pBoxW / 2, panelTopP, pBoxW, panelHP, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL POLEA IDEAL', dclPX, panelTopP + 22);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText('mp = 0 ⇒ ΣF = 0', dclPX, panelTopP + 38);
      ctx.restore();

      // Círculo de la polea en DCL
      ctx.save();
      ctx.fillStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(dclPX, dclPY, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Fuerza soporte T' hacia arriba
      drawVectorArrow(
        ctx,
        dclPX,
        dclPY - 16,
        dclPX,
        dclPY - 16 - Math.min(54, tensionCeiling * vecScaleP),
        '#f59e0b',
        `T' = ${tensionCeiling.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 12 }
      );

      // Dos fuerzas T hacia abajo (cuerdas de los bloques)
      drawVectorArrow(
        ctx,
        dclPX - 12,
        dclPY + 14,
        dclPX - 12,
        dclPY + 14 + Math.min(48, tension * vecScaleP),
        '#0284c7',
        `T`,
        { labelPosition: 'left', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dclPX + 12,
        dclPY + 14,
        dclPX + 12,
        dclPY + 14 + Math.min(48, tension * vecScaleP),
        '#0284c7',
        `T`,
        { labelPosition: 'right', labelOffset: 10 }
      );
    }
  }, [viewMode, ma, mb, g, accel, tension, tensionCeiling, pa, pb, currentDisp, simTime, isDark, resizeTick]);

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
      </div>

      {showHud && (
        <div data-audit-card="sim-telemetry" className="p-3 rounded-xl bg-slate-50 dark:bg-[#181614] border border-slate-200 dark:border-[#373432] shadow-xs space-y-1.5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Máquina de Atwood Canónica</span>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
              g = 10 m/s²
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs font-mono">
            <div>
              <span className="text-[10px] text-slate-400 block">Masa mₐ:</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">{ma} kg</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Masa mᵦ:</span>
              <span className="font-bold text-rose-600 dark:text-rose-400">{mb} kg</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Aceleración a:</span>
              <span className="font-bold text-yellow-600 dark:text-yellow-400">{accel.toFixed(2)} m/s²</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Tensión Bloques T:</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">{tension.toFixed(1)} N</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Tensión Techo T':</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{tensionCeiling.toFixed(1)} N</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Suma Pesos PA + PB:</span>
              <span className="font-bold text-slate-600 dark:text-slate-300">{(pa + pb).toFixed(0)} N</span>
            </div>
          </div>

          <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono">
            {isSymmetric ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Condición estática: T' = PA + PB = {(pa + pb).toFixed(0)} N
              </span>
            ) : (
              <span className="text-amber-600 dark:text-amber-400">
                T' = {tensionCeiling.toFixed(0)} N &lt; PA+PB = {(pa + pb).toFixed(0)} N (el centro de masa acelera).
              </span>
            )}
          </div>
        </div>
      )}

      {/* Controles de Simulación y Configuración de Parámetros */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Preset Canónico y Sliders */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => {
              setMa(4);
              setMb(12);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              ma === 4 && mb === 12
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Oficial: mA=4kg, mB=12kg (a=5 m/s², T=60N, T'=120N)
          </button>

          <button
            onClick={() => {
              setMa(8);
              setMb(8);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              ma === 8 && mb === 8
                ? 'bg-emerald-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Estática: mA=mB=8kg (T'=PA+PB=160N)
          </button>

          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">mA:</span>
            <input
              type="range"
              min="1"
              max="16"
              step="1"
              value={ma}
              onChange={(e) => {
                setMa(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-16 accent-sky-600"
            />
            <span className="text-xs font-mono font-bold w-7 text-slate-700 dark:text-[#e7e1de]">
              {ma}kg
            </span>

            <span className="text-xs font-mono text-slate-500 ml-1">mB:</span>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={mb}
              onChange={(e) => {
                setMb(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-16 accent-rose-600"
            />
            <span className="text-xs font-mono font-bold w-7 text-slate-700 dark:text-[#e7e1de]">
              {mb}kg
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
