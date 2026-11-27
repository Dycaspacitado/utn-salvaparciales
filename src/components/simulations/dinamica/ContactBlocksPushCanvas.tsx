import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ContactBlocksPushSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface ContactBlocksPushCanvasProps {
  config?: ContactBlocksPushSimulationConfig;
}

export const ContactBlocksPushCanvas: React.FC<ContactBlocksPushCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 2.0; // 2 kg
  const m2 = config?.m2Kg ?? 3.0; // 3 kg
  const g = 10; // m/s^2

  const [activeCase, setActiveCase] = useState<'a' | 'b'>(config?.activeCase ?? 'a');
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [forceMag, setForceMag] = useState<number>(config?.forceN ?? 20); // 20 N
  const [showHud, setShowHud] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);

  // Dinámica analítica:
  // Caso a: F horizontal pura (theta = 0)
  //   Fx = F, Fy = 0
  // Caso b: F inclinada a 37° hacia abajo
  //   Fx = F * cos(37°) = F * 0.8
  //   Fy = F * sin(37°) = F * 0.6
  const isCaseA = activeCase === 'a';
  const angleDeg = isCaseA ? 0 : 37;
  const angleRad = (angleDeg * Math.PI) / 180;
  const F_x = isCaseA ? forceMag : forceMag * 0.8;
  const F_y = isCaseA ? 0 : forceMag * 0.6;

  const totalMass = m1 + m2; // 5 kg
  const accel = F_x / totalMass; // Caso a: 20/5 = 4 m/s²; Caso b: 16/5 = 3.2 m/s²
  const contactForce = m2 * accel; // Caso a: 3 * 4 = 12 N; Caso b: 3 * 3.2 = 9.6 N

  const p1 = m1 * g; // 20 N
  const p2 = m2 * g; // 30 N

  const normal1 = p1 + F_y; // Caso a: 20 N; Caso b: 20 + 12 = 32 N
  const normal2 = p2; // 30 N

  const maxSimTime = 2.5;
  const currentDisp = 0.5 * accel * simTime * simTime;

  // Animación loop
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
    const isCompact = width < 500;

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 EN CONTACTO
      // =======================================================================
      const groundY = height * 0.65;
      const surfaceLeft = isCompact ? 16 : 40;
      const surfaceRight = isCompact ? width - 16 : width - 40;

      drawSurfaceWithHatching(ctx, surfaceLeft, groundY, surfaceRight, isDark, isCompact ? 'Superficie Lisa (μ = 0)' : 'Superficie Horizontal Lisa (μ = 0)');

      // Escala de movimiento (px por metro)
      const pxScale = isCompact ? 18 : 35;
      const maxVisualDisp = Math.min(currentDisp * pxScale, isCompact ? width * 0.22 : width * 0.4);

      // Bloques juntos
      const b1W = isCompact ? 54 : 80;
      const b1H = isCompact ? 54 : 70;
      const b2W = isCompact ? 68 : 100;
      const b2H = isCompact ? 54 : 70;

      const originX = isCompact ? 56 : surfaceLeft + 80;
      const currentBlock1X = originX + maxVisualDisp;
      const currentBlock2X = currentBlock1X + b1W;
      const blocksY = groundY - b1H;

      // Bloque 1 (m1 = 2 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(currentBlock1X, blocksY, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('1', currentBlock1X + b1W / 2, blocksY + b1H / 2 - 4);
      ctx.font = '10px monospace';
      ctx.fillText('(2 kg)', currentBlock1X + b1W / 2, blocksY + b1H / 2 + 12);
      ctx.restore();

      // Bloque 2 (m2 = 3 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(currentBlock2X, blocksY, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('2', currentBlock2X + b2W / 2, blocksY + b2H / 2 - 4);
      ctx.font = '10px monospace';
      ctx.fillText('(3 kg)', currentBlock2X + b2W / 2, blocksY + b2H / 2 + 12);
      ctx.restore();

      // Línea de contacto entre ambos
      ctx.save();
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(currentBlock2X, blocksY);
      ctx.lineTo(currentBlock2X, groundY);
      ctx.stroke();
      ctx.restore();

      // Flecha de Fuerza Externa F aplicada sobre bloque 1
      if (isCaseA) {
        // Horizontal pura empujando al bloque 1 por la izquierda
        const fArrowLen = 65;
        drawVectorArrow(
          ctx,
          currentBlock1X - fArrowLen,
          blocksY + b1H / 2,
          currentBlock1X,
          blocksY + b1H / 2,
          '#f59e0b',
          `F = ${forceMag} N (→)`,
          { lineWidth: 2.8, labelPosition: 'above', labelOffset: 14 }
        );
      } else {
        // Caso b: Inclinada a 37° empujando en el vértice superior izquierdo de 1
        const fLen = 75;
        const fromX = currentBlock1X - fLen * Math.cos(angleRad);
        const fromY = blocksY - fLen * Math.sin(angleRad);
        drawVectorArrow(
          ctx,
          fromX,
          fromY,
          currentBlock1X,
          blocksY,
          '#f59e0b',
          `F = ${forceMag} N (37°)`,
          { lineWidth: 2.8, labelPosition: 'above', labelOffset: 16 }
        );

        // Guía del ángulo 37° con la horizontal
        ctx.save();
        ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(fromX - 20, fromY);
        ctx.lineTo(fromX + 45, fromY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
        ctx.font = '10px monospace';
        ctx.fillText('37°', fromX + 22, fromY + 12);
        ctx.restore();
      }

      // =======================================================================
      // CARRIL CINEMÁTICO DEDICADO EXTERIOR SUPERIOR (REGLA DE ORO #5)
      // =======================================================================
      const kinaseY = 48;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(surfaceLeft, kinaseY - 20, surfaceRight - surfaceLeft, 40, 8);
      ctx.fill();
      ctx.stroke();

      const midSystemX = currentBlock1X + (b1W + b2W) / 2;
      drawVectorArrow(
        ctx,
        midSystemX - 40,
        kinaseY,
        midSystemX + 40,
        kinaseY,
        '#10b981',
        `a = ${accel.toFixed(2)} m/s² (→)`,
        { lineWidth: 2.2, labelPosition: 'above', labelOffset: 12 }
      );
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DESACOPLADO 3RA LEY DE NEWTON (REGLA DE ORO #5)
      // Bloques separados 90 px para ver con nitidez el par acción-reacción
      // =======================================================================
      const dclGroundY = height * 0.65;
      const b1W = isCompact ? 56 : 85;
      const b1H = isCompact ? 54 : 70;
      const b2W = isCompact ? 68 : 105;
      const b2H = isCompact ? 54 : 70;

      const gap = isCompact ? 62 : 110; // separación técnica para vectores de contacto
      const center1X = isCompact ? 14 + b1W / 2 + 24 : width * 0.30;
      const center2X = center1X + b1W / 2 + gap + b2W / 2;

      // Guía de suelo punteada
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(30, dclGroundY);
      ctx.lineTo(width - 30, dclGroundY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // --- BLOQUE 1 AISLADO ---
      const b1X = center1X - b1W / 2;
      const b1Y = dclGroundY - b1H;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(b1X, b1Y, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 2 kg', center1X, b1Y + b1H / 2 + 4);
      ctx.restore();

      // Fuerzas sobre Bloque 1:
      // Fuerza externa F
      if (isCaseA) {
        drawVectorArrow(
          ctx,
          b1X - 60,
          b1Y + b1H / 2,
          b1X,
          b1Y + b1H / 2,
          '#f59e0b',
          `F = ${forceMag} N`,
          { lineWidth: 2.5, labelPosition: 'above', labelOffset: 12 }
        );
      } else {
        // En Caso b: dibujar componentes en DCL canónico
        drawVectorArrow(
          ctx,
          b1X - 55,
          b1Y + b1H / 2,
          b1X,
          b1Y + b1H / 2,
          '#f59e0b',
          `Fx = ${F_x.toFixed(1)} N`,
          { lineWidth: 2.2, labelPosition: 'above', labelOffset: 12 }
        );
        drawVectorArrow(
          ctx,
          center1X - 15,
          b1Y - 45,
          center1X - 15,
          b1Y,
          '#f59e0b',
          `Fy = ${F_y.toFixed(1)} N`,
          { lineWidth: 2.2, labelPosition: 'left', labelOffset: 12 }
        );
      }

      // Normal N1 (hacia arriba)
      const n1Len = (normal1 / 32) * 65;
      drawVectorArrow(
        ctx,
        center1X,
        b1Y,
        center1X,
        b1Y - n1Len,
        '#06b6d4',
        `N₁ = ${normal1.toFixed(1)} N`,
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );

      // Peso P1 (hacia abajo)
      drawVectorArrow(
        ctx,
        center1X,
        dclGroundY,
        center1X,
        dclGroundY + 50,
        '#ef4444',
        `P₁ = ${p1.toFixed(0)} N`,
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );

      // Reacción de contacto ejercida por 2 sobre 1: F_{2->1} (hacia la izquierda)
      drawVectorArrow(
        ctx,
        b1X + b1W,
        b1Y + b1H / 2,
        b1X + b1W - 55,
        b1Y + b1H / 2,
        '#8b5cf6',
        `F₂₋>₁ = ${contactForce.toFixed(1)} N (←)`,
        { lineWidth: 2.5, labelPosition: 'below', labelOffset: 14 }
      );

      // --- BLOQUE 2 AISLADO ---
      const b2X = center2X - b2W / 2;
      const b2Y = dclGroundY - b2H;

      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(b2X, b2Y, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₂ = 3 kg', center2X, b2Y + b2H / 2 + 4);
      ctx.restore();

      // Acción de contacto ejercida por 1 sobre 2: F_{1->2} (hacia la derecha)
      drawVectorArrow(
        ctx,
        b2X,
        b2Y + b2H / 2,
        b2X + 55,
        b2Y + b2H / 2,
        '#8b5cf6',
        `F₁₋>₂ = ${contactForce.toFixed(1)} N (→)`,
        { lineWidth: 2.5, labelPosition: 'above', labelOffset: 14 }
      );

      // Normal N2 (hacia arriba)
      drawVectorArrow(
        ctx,
        center2X,
        b2Y,
        center2X,
        b2Y - 60,
        '#06b6d4',
        `N₂ = ${normal2.toFixed(0)} N`,
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );

      // Peso P2 (hacia abajo)
      drawVectorArrow(
        ctx,
        center2X,
        dclGroundY,
        center2X,
        dclGroundY + 60,
        '#ef4444',
        `P₂ = ${p2.toFixed(0)} N`,
        { lineWidth: 2.5, labelPosition: 'end', labelOffset: 16 }
      );

      // Rótulo del par de 3ra Ley en el hueco intermedio
      ctx.save();
      const midGapX = (b1X + b1W + b2X) / 2;
      ctx.fillStyle = '#8b5cf6';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PAR ACCIÓN-REACCIÓN', midGapX, b1Y - 14);
      ctx.fillText('|F₁₋>₂| = |F₂₋>₁| = Fc', midGapX, b1Y - 2);
      ctx.restore();

      // Carril cinemático exterior arriba
      const kinY = 48;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(center1X - 70, kinY - 18, (center2X - center1X) + 140, 36, 8);
      ctx.fill();
      ctx.stroke();

      drawVectorArrow(
        ctx,
        midGapX - 45,
        kinY,
        midGapX + 45,
        kinY,
        '#10b981',
        `a = ${accel.toFixed(2)} m/s² (→)`,
        { lineWidth: 2.2, labelPosition: 'above', labelOffset: 10 }
      );
      ctx.restore();
    }
  }, [viewMode, activeCase, isCaseA, forceMag, accel, contactForce, normal1, normal2, p1, p2, F_x, F_y, angleRad, currentDisp, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector Caso a vs Caso b y Conmutador de Vistas */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#2c2a27] p-1 rounded-xl">
          <button
            onClick={() => setActiveCase('a')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeCase === 'a'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            Caso a: F Horizontal
          </button>
          <button
            onClick={() => setActiveCase('b')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeCase === 'b'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            Caso b: F a 37°
          </button>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#2c2a27] p-1 rounded-xl">
          <button
            onClick={() => setViewMode('real')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            Montaje Físico 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            DCL Desacoplado 3ra Ley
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
                Fuerza de Contacto Bloques
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200">
                m₁=2kg | m₂=3kg
              </span>
            </div>

            <div className="p-2 rounded-lg bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/40 flex items-center justify-between">
              <div>
                <span className="text-[9.5px] text-purple-600 dark:text-purple-400 font-bold block">
                  Fuerza que 1 ejerce sobre 2:
                </span>
                <span className="text-xl font-mono font-bold text-slate-800 dark:text-slate-100">
                  Fc = {contactForce.toFixed(1)} N
                </span>
              </div>
              {forceMag === 20 && (
                <span className="text-xs font-mono font-semibold px-2 py-1 rounded bg-white dark:bg-[#1a1816] text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-800">
                  {activeCase === 'a' ? '12 N Oficial' : '9,6 N Oficial'}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#201d1a]">
                <span className="text-[9px] text-slate-500 block">Aceleración a:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {accel.toFixed(2)} m/s²
                </span>
              </div>
              <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#201d1a]">
                <span className="text-[9px] text-slate-500 block">Normal N₁:</span>
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {normal1.toFixed(1)} N
                </span>
              </div>
            </div>

            <div className="text-[9.5px] text-slate-600 dark:text-slate-300 font-mono pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
              {(activeCase === 'a'
                ? `F = ${forceMag} N horizontal ⇒ a = ${forceMag}/5 = ${accel.toFixed(1)} m/s² ⇒ Fc = m₂·a = ${contactForce.toFixed(1)} N.`
                : `F = ${forceMag} N a 37° ⇒ Fx = ${F_x.toFixed(1)} N ⇒ a = ${F_x.toFixed(1)}/5 = ${accel.toFixed(2)} m/s² ⇒ Fc = m₂·a = ${contactForce.toFixed(1)} N; N₁ = 20 + ${F_y.toFixed(1)} = ${normal1.toFixed(1)} N.`
              ).replace(/\./g, ',')}
            </div>
          </div>
        )}

      {/* Controles de Simulación y Slider de Fuerza */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-2 flex-1 min-w-[200px] max-w-sm">
          <span className="text-xs font-mono text-slate-500 shrink-0">Fuerza F:</span>
          <input
            type="range"
            min={5}
            max={40}
            step={1}
            value={forceMag}
            onChange={(e) => setForceMag(parseFloat(e.target.value))}
            className="w-full accent-blue-600 dark:accent-amber-500 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100 shrink-0 w-12">
            {forceMag} N
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all cursor-pointer shadow-xs"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
