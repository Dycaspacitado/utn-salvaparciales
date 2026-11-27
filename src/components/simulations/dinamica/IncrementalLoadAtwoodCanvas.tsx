import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { IncrementalLoadAtwoodSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers, FastForward } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface IncrementalLoadAtwoodCanvasProps {
  config?: IncrementalLoadAtwoodSimulationConfig;
}

export const IncrementalLoadAtwoodCanvas: React.FC<IncrementalLoadAtwoodCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const baseM = config?.baseMKg ?? 1; // 1 kg
  const defaultAddedM = config?.addedMKg ?? 0.222; // 2/9 kg ≈ 0.22 kg
  const g = 10; // 10 m/s^2

  const [addedM, setAddedM] = useState<number>(defaultAddedM);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica analítica:
  // Rama izquierda: M
  // Rama derecha: M + m
  // a = (m * g) / (2M + m)
  const totalMass = 2 * baseM + addedM;
  const accel = totalMass > 0 ? (addedM * g) / totalMass : 0;
  // Tensión: T = 2 * M * (M + m) * g / (2M + m) = M * (g + a)
  const tension = baseM * (g + accel);
  const pLeft = baseM * g; // 10 N
  const pRight = (baseM + addedM) * g;
  const pAdded = addedM * g;

  // Cinemática en tiempo actual
  const maxSimTime = 2.5;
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

  const handleJumpTo2s = () => {
    setIsPlaying(false);
    setSimTime(2.0);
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
      // MODO 1: MONTAJE FÍSICO 1:1 CON POLEA Y SOBRECARGA m
      // =======================================================================
      const ceilingY = 32;
      const ceilingLeft = width * 0.25;
      const ceilingRight = width * 0.75;
      drawSurfaceWithHatching(ctx, ceilingLeft, ceilingY, ceilingRight, isDark, 'Techo Rígido');

      const pulleyCenterX = width * 0.5;
      const pulleyRadius = 28;
      const ceilingRopeLength = 48;
      const pulleyCenterY = ceilingY + ceilingRopeLength + pulleyRadius;

      // Soporte de la polea
      ctx.save();
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, ceilingY);
      ctx.lineTo(pulleyCenterX, pulleyCenterY);
      ctx.stroke();

      // Polea
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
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

      // Desplazamiento visual en píxeles (escala: 1 m = 50 px)
      const pxPerMeter = 50;
      const dispPx = currentDisp * pxPerMeter;

      const baseRopeLen = 140;
      const yRopeLeft = pulleyCenterY + baseRopeLen - dispPx; // M sube
      const yRopeRight = pulleyCenterY + baseRopeLen + dispPx; // M + m baja

      // Cuerda en arco y verticales
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, Math.PI, 0, false);
      ctx.moveTo(ropeLeftX, pulleyCenterY);
      ctx.lineTo(ropeLeftX, yRopeLeft);
      ctx.moveTo(ropeRightX, pulleyCenterY);
      ctx.lineTo(ropeRightX, yRopeRight);
      ctx.stroke();
      ctx.restore();

      // Dimensiones de bloques
      const blockW = 54;
      const blockH = 50;
      const addedH = 20;

      // -------------------------------------------------------------
      // Bloque Izquierdo: Masa Base M (1 kg)
      // -------------------------------------------------------------
      const bLeftX = ropeLeftX - blockW / 2;
      const bLeftY = yRopeLeft;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a5f' : '#dbeafe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bLeftX, bLeftY, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', ropeLeftX, bLeftY + blockH * 0.4);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`${baseM} kg`, ropeLeftX, bLeftY + blockH * 0.72);
      ctx.restore();

      // -------------------------------------------------------------
      // Bloque Derecho: Masa Base M + Sobrecarga m encima
      // -------------------------------------------------------------
      const bRightX = ropeRightX - blockW / 2;
      // Colocamos sobrecarga m arriba del bloque M
      const addedY = yRopeRight;
      const bRightY = yRopeRight + addedH;

      // Sobrecarga m
      ctx.save();
      ctx.fillStyle = isDark ? '#831843' : '#fce7f3';
      ctx.strokeStyle = '#db2777';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bRightX + 4, addedY, blockW - 8, addedH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fbcfe8' : '#9d174d';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`+ m (${addedM.toFixed(2)} kg)`, ropeRightX, addedY + addedH / 2);

      // Bloque Base M derecho
      ctx.fillStyle = isDark ? '#4c1d24' : '#fee2e2';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bRightX, bRightY, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#ffe4e6' : '#be123c';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.fillText('M', ropeRightX, bRightY + blockH * 0.4);
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`${baseM} kg`, ropeRightX, bRightY + blockH * 0.72);
      ctx.restore();

      // Regla métrica de descenso (guía de 2 metros)
      const rulerX = ropeRightX + blockW / 2 + 18;
      const rulerTopY = pulleyCenterY + baseRopeLen;
      const rulerBottomY = rulerTopY + 2 * pxPerMeter; // 2 metros
      ctx.save();
      ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(rulerX, rulerTopY);
      ctx.lineTo(rulerX, rulerBottomY);
      // Marcas
      ctx.moveTo(rulerX - 5, rulerTopY);
      ctx.lineTo(rulerX + 5, rulerTopY);
      ctx.moveTo(rulerX - 5, rulerBottomY);
      ctx.lineTo(rulerX + 5, rulerBottomY);
      ctx.moveTo(rulerX - 3, rulerTopY + pxPerMeter);
      ctx.lineTo(rulerX + 3, rulerTopY + pxPerMeter);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#a1a1aa' : '#64748b';
      ctx.font = '9px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('0 m (t=0)', rulerX + 8, rulerTopY + 3);
      ctx.fillText('1 m', rulerX + 8, rulerTopY + pxPerMeter + 3);
      ctx.fillText('2 m (t=2 s)', rulerX + 8, rulerBottomY + 3);
      ctx.restore();

      // =======================================================================
      // FUERZAS CON ANCLAJE PERIFÉRICO (Regla de Oro #5)
      // =======================================================================
      const fScale = 3.2;

      // Izquierda (M):
      drawVectorArrow(
        ctx,
        ropeLeftX,
        bLeftY,
        ropeLeftX,
        bLeftY - tension * fScale,
        '#0284c7',
        `T = ${tension.toFixed(2)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );
      drawVectorArrow(
        ctx,
        ropeLeftX,
        bLeftY + blockH,
        ropeLeftX,
        bLeftY + blockH + pLeft * fScale,
        '#ef4444',
        `P_M = ${pLeft.toFixed(1)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );

      // Derecha (M + m):
      drawVectorArrow(
        ctx,
        ropeRightX,
        addedY,
        ropeRightX,
        addedY - tension * fScale,
        '#0284c7',
        `T = ${tension.toFixed(2)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );
      drawVectorArrow(
        ctx,
        ropeRightX,
        bRightY + blockH,
        ropeRightX,
        bRightY + blockH + pRight * fScale,
        '#ef4444',
        `P_total = ${pRight.toFixed(2)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );

      // =======================================================================
      // CARRILES CINEMÁTICOS EXTERIORES AISLADOS (Regla de Oro #5)
      // =======================================================================
      // Carril izquierdo (M asciende)
      const trLeftX = ropeLeftX - blockW / 2 - 40;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(trLeftX, bLeftY - 20);
      ctx.lineTo(trLeftX, bLeftY + blockH + 20);
      ctx.stroke();
      ctx.restore();

      if (accel > 0.05) {
        drawVectorArrow(
          ctx,
          trLeftX,
          bLeftY + blockH / 2,
          trLeftX,
          bLeftY + blockH / 2 - accel * 25,
          '#eab308',
          `a = ${accel.toFixed(2)} m/s² ↑`,
          { labelPosition: 'left', labelOffset: 16 }
        );
      }

      // Carril derecho (M+m desciende)
      const trRightX = rulerX + 58;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(trRightX, addedY - 10);
      ctx.lineTo(trRightX, bRightY + blockH + 20);
      ctx.stroke();
      ctx.restore();

      if (accel > 0.05) {
        drawVectorArrow(
          ctx,
          trRightX,
          addedY + (blockH + addedH) / 2,
          trRightX,
          addedY + (blockH + addedH) / 2 + accel * 25,
          '#eab308',
          `a = ${accel.toFixed(2)} m/s² ↓`,
          { labelPosition: 'right', labelOffset: 16 }
        );
      }
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS DESACOPLADOS
      // =======================================================================
      const isCompact = width < 520;
      const dclY = height * 0.50;
      const panelW = isCompact ? Math.floor((width - 20) / 2) : 180;
      const panelH = isCompact ? 340 : 360;
      const dcl1X = isCompact ? 6 + panelW / 2 : width * 0.26;
      const dcl2X = isCompact ? width - 6 - panelW / 2 : width * 0.74;
      const boxHalfH = panelH / 2;
      const vecScale = isCompact ? 2.6 : 5;

      // Panel 1: DCL Masa Izquierda M (1 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dcl1X - panelW / 2, dclY - boxHalfH, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 10 : 11}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'DCL M (Izq)' : 'DCL M (Izquierda)', dcl1X, dclY - boxHalfH + 24);
      ctx.font = `${isCompact ? 9 : 10}px ui-monospace, monospace`;
      ctx.fillText(`M = ${baseM} kg (asciende)`, dcl1X, dclY - boxHalfH + 42);

      // Eje Y
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dcl1X, dclY - 105);
      ctx.lineTo(dcl1X, dclY + 105);
      ctx.stroke();
      ctx.restore();

      // Bloque puntual M
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(dcl1X - 15, dclY - 15, 30, 30);

      // Fuerzas sobre M
      drawVectorArrow(
        ctx,
        dcl1X,
        dclY - 15,
        dcl1X,
        dclY - 15 - tension * vecScale,
        '#0284c7',
        `T = ${tension.toFixed(2)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl1X,
        dclY + 15,
        dcl1X,
        dclY + 15 + pLeft * vecScale,
        '#ef4444',
        `P_M = ${pLeft.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      if (isCompact) {
        ctx.fillStyle = '#eab308';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`a = ${accel.toFixed(2)} m/s² ↑`, dcl1X, dclY + boxHalfH - 18);
      } else {
        drawVectorArrow(
          ctx,
          dcl1X - 50,
          dclY + 15,
          dcl1X - 50,
          dclY - 35,
          '#eab308',
          `a = ${accel.toFixed(2)} m/s² ↑`,
          { labelPosition: 'left', labelOffset: 10 }
        );
      }

      // Panel 2: DCL Rama Derecha (M + m)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dcl2X - panelW / 2, dclY - boxHalfH, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 10 : 11}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'DCL (M+m)' : 'DCL (M + m) (Derecha)', dcl2X, dclY - boxHalfH + 24);
      ctx.font = `${isCompact ? 9 : 10}px ui-monospace, monospace`;
      ctx.fillText(`M + m = ${(baseM + addedM).toFixed(3)} kg`, dcl2X, dclY - boxHalfH + 42);

      // Eje Y
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dcl2X, dclY - 105);
      ctx.lineTo(dcl2X, dclY + 105);
      ctx.stroke();
      ctx.restore();

      // Bloque puntual combinado
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(dcl2X - 16, dclY - 16, 32, 32);

      // Fuerzas sobre M + m
      drawVectorArrow(
        ctx,
        dcl2X,
        dclY - 16,
        dcl2X,
        dclY - 16 - tension * vecScale,
        '#0284c7',
        `T = ${tension.toFixed(2)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl2X,
        dclY + 16,
        dcl2X,
        dclY + 16 + pRight * vecScale,
        '#ef4444',
        isCompact ? `P = ${pRight.toFixed(1)} N` : `P_tot = ${pRight.toFixed(2)} N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      if (isCompact) {
        ctx.fillStyle = '#eab308';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`a = ${accel.toFixed(2)} m/s² ↓`, dcl2X, dclY + boxHalfH - 18);
      } else {
        drawVectorArrow(
          ctx,
          dcl2X - 50,
          dclY - 35,
          dcl2X - 50,
          dclY + 15,
          '#eab308',
          `a = ${accel.toFixed(2)} m/s² ↓`,
          { labelPosition: 'left', labelOffset: 10 }
        );
      }
    }
  }, [viewMode, baseM, addedM, g, accel, tension, pLeft, pRight, currentDisp, simTime, isDark, resizeTick]);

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
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Atwood con Sobrecarga</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                Δy = 2 m en 2 s
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa Base M:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{baseM} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Sobrecarga m:</span>
                <span className="font-bold text-pink-600 dark:text-pink-400">{addedM.toFixed(3)} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-yellow-600 dark:text-yellow-400">{accel.toFixed(2)} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Velocidad v(t):</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{currentVel.toFixed(2)} m/s</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Distancia y(t):</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{currentDisp.toFixed(2)} m</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">{tension.toFixed(2)} N</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] text-slate-500 font-mono">
              En t = 2 s: a = 1 m/s², v = 2 m/s, m = 2/9 kg ≈ 0.22 kg.
            </div>
          </div>
        )}

      {/* Controles de Simulación */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => {
              setAddedM(2 / 9);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              Math.abs(addedM - 2 / 9) < 0.005
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Oficial: m = 0,22 kg (a=1 m/s², v=2 m/s)
          </button>

          <button
            onClick={handleJumpTo2s}
            className="flex items-center gap-1 px-3 py-1 text-xs font-mono rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            Saltar a t = 2 s (2 m)
          </button>

          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">m:</span>
            <input
              type="range"
              min="0.05"
              max="1.0"
              step="0.01"
              value={addedM}
              onChange={(e) => {
                setAddedM(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-20 accent-pink-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {addedM.toFixed(2)} kg
            </span>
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
