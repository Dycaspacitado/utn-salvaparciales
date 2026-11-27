import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclinePulleyLinkedSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface InclinePulleyLinkedCanvasProps {
  config?: InclinePulleyLinkedSimulationConfig;
}

export const InclinePulleyLinkedCanvas: React.FC<InclinePulleyLinkedCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 40; // 40 kg
  const m2 = config?.m2Kg ?? 10; // 10 kg
  const angleDeg = config?.angleDeg ?? 37; // 37°
  const g = config?.g ?? 10; // 10 m/s^2

  const angleRad = (angleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(angleRad); // ~0.6018 (0.60 canónico UTN)
  const cosTheta = Math.cos(angleRad); // ~0.7986 (0.80 canónico UTN)

  // Cálculos dinámicos canónicos (con aproximación oficial 37°: sin=0.6, cos=0.8)
  const p1 = m1 * g; // 400 N
  const p2 = m2 * g; // 100 N
  const p1Parallel = 240; // 400 * 0.6 = 240 N
  const p1Perp = 320; // 400 * 0.8 = 320 N
  const normalRN = p1Perp; // 320 N

  const totalMass = m1 + m2; // 50 kg
  const netForce = p1Parallel - p2; // 240 - 100 = 140 N
  const accel = netForce / totalMass; // 140 / 50 = 2.80 m/s^2
  const tension = p2 + m2 * accel; // 100 + 28 = 128 N

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  const maxSimTime = 2.2;
  // Desplazamiento por el plano: s(t) = 0.5 * a * t^2
  const currentDispM = 0.5 * accel * simTime * simTime;
  const currentVelMs = accel * simTime;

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

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 CON RAMPA A 37° Y POLEA EN CÚSPIDE
      // =======================================================================
      const groundY = height * 0.78;
      const rampBaseX = 50;
      const rampTopX = width * 0.70;
      const rampH = (rampTopX - rampBaseX) * Math.tan(angleRad);
      const rampTopY = groundY - rampH;

      // Suelo general
      drawSurfaceWithHatching(ctx, 30, groundY, width - 30, isDark, 'Base Horizontal');

      // Cuña del plano inclinado
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(rampBaseX, groundY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rayado interior sutil de la cuña
      ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
      ctx.lineWidth = 1;
      for (let x = rampBaseX + 25; x < rampTopX; x += 30) {
        const topYAtX = groundY - (x - rampBaseX) * Math.tan(angleRad);
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x, topYAtX);
        ctx.stroke();
      }

      // Arco del ángulo de 37° en la base
      ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rampBaseX, groundY, 40, -angleRad, 0, false);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = 'bold 11px monospace';
      ctx.fillText('37°', rampBaseX + 46, groundY - 10);
      ctx.restore();

      // Polea en la cúspide
      const pulleyRadius = 15;
      const pulleyCenterX = rampTopX;
      const pulleyCenterY = rampTopY - pulleyRadius;

      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eje de la polea
      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Soporte inclinado de la polea
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, pulleyCenterY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.stroke();
      ctx.restore();

      // Bloque 1 sobre la rampa:
      // Inicia cerca de la cumbre y BAJA por el plano
      const rampLength = Math.sqrt(Math.pow(rampTopX - rampBaseX, 2) + Math.pow(rampH, 2));
      const pxPerMeter = 30;
      const b1W = 65;
      const b1H = 42;

      // Distancia desde la cumbre a lo largo de la rampa
      const initialDistFromTop = 60; // px
      const currentDistFromTop = initialDistFromTop + currentDispM * pxPerMeter;

      // Coordenadas del centro del bloque en la rampa
      const unitDirX = Math.cos(angleRad);
      const unitDirY = Math.sin(angleRad);

      const b1CenterRampX = rampTopX - currentDistFromTop * unitDirX;
      const b1CenterRampY = rampTopY + currentDistFromTop * unitDirY;

      // Cuerda tramo inclinado: desde la cara superior de m1 hasta la polea
      const b1TopFaceX = b1CenterRampX + (b1W / 2) * unitDirX;
      const b1TopFaceY = b1CenterRampY - (b1W / 2) * unitDirY;

      ctx.save();
      ctx.strokeStyle = isDark ? '#f59e0b' : '#d97706';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(b1TopFaceX - b1H * 0.5 * unitDirY, b1TopFaceY - b1H * 0.5 * unitDirX);
      ctx.lineTo(pulleyCenterX, pulleyCenterY - pulleyRadius * Math.cos(angleRad));
      ctx.stroke();

      // Tramo vertical de la cuerda: desde la polea hasta m2
      const block2X = pulleyCenterX + pulleyRadius;
      const b2W = 46;
      const b2H = 46;
      // m2 asciende cuando m1 desciende
      const b2OriginY = groundY - 50;
      const b2CurrentY = b2OriginY - currentDispM * pxPerMeter;

      ctx.beginPath();
      ctx.moveTo(block2X, pulleyCenterY);
      ctx.lineTo(block2X, b2CurrentY);
      ctx.stroke();
      ctx.restore();

      // Dibujar bloque 1 rotado sobre la rampa
      ctx.save();
      ctx.translate(b1CenterRampX, b1CenterRampY);
      ctx.rotate(-angleRad);

      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-b1W / 2, -b1H, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 40kg', 0, -b1H / 2 + 4);
      ctx.restore();

      // Dibujar bloque 2 colgando
      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(block2X - b2W / 2, b2CurrentY, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 10.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₂=10kg', block2X, b2CurrentY + b2H / 2 + 4);
      ctx.restore();

      // =======================================================================
      // CARRILES CINEMÁTICOS EXTERIORES SEPARADOS (REGLA DE ORO #5)
      // Carril paralelo a la rampa para m1
      // =======================================================================
      const kinaseOffset = 70; // px por encima de la rampa
      const kinStartX = rampBaseX + 60;
      const kinStartY = groundY - (kinStartX - rampBaseX) * Math.tan(angleRad) - kinaseOffset;

      ctx.save();
      // Flecha de aceleración paralela hacia abajo de la rampa
      const aArrowLen = 50;
      const aToX = kinStartX - aArrowLen * unitDirX;
      const aToY = kinStartY + aArrowLen * unitDirY;
      drawVectorArrow(
        ctx,
        kinStartX,
        kinStartY,
        aToX,
        aToY,
        '#10b981',
        'a = 2,80 m/s² (↓ rampa)',
        { lineWidth: 2.4, labelPosition: 'above', labelOffset: 12 }
      );
      ctx.restore();

      // Carril vertical exterior para m2 (asciende)
      const kin2X = block2X + 46;
      drawVectorArrow(
        ctx,
        kin2X,
        b2CurrentY + b2H / 2 + 25,
        kin2X,
        b2CurrentY + b2H / 2 - 25,
        '#10b981',
        'a = 2,80 m/s² (↑)',
        { lineWidth: 2.2, labelPosition: 'right', labelOffset: 10 }
      );
    } else {
      // =======================================================================
      // MODO 2: DCL EJES CANÓNICOS ROTADOS & VERTICAL (REGLA DE ORO #5)
      // =======================================================================
      const isCompact = width < 520;
      const center1X = isCompact ? width * 0.50 : width * 0.32;
      const center1Y = isCompact ? height * 0.27 : height * 0.50;
      const center2X = isCompact ? width * 0.50 : width * 0.74;
      const center2Y = isCompact ? height * 0.75 : height * 0.50;

      // --- DCL BLOQUE 1: Ejes X'-Y' rotados a 37° ---
      ctx.save();
      ctx.translate(center1X, center1Y);

      // Ejes coordenados rotados (X' paralelo a rampa, Y' perpendicular)
      ctx.save();
      ctx.rotate(-angleRad);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      // Eje X'
      ctx.beginPath();
      ctx.moveTo(-110, 0);
      ctx.lineTo(110, 0);
      ctx.stroke();
      // Eje Y'
      ctx.beginPath();
      ctx.moveTo(0, -100);
      ctx.lineTo(0, 100);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText("+X' (cumbre)", 70, -8);
      ctx.fillText("-X' (base)", -110, -8);
      ctx.fillText("+Y' (normal)", 8, -85);

      // Bloque 1 centrado
      const bW = 76;
      const bH = 50;
      ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-bW / 2, -bH / 2, bW, bH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#1e3a8a';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 40 kg', 0, 4);

      // Fuerzas sobre los ejes rotados:
      // Normal RN = 320 N en +Y' (hacia afuera)
      drawVectorArrow(ctx, 0, -bH / 2, 0, -bH / 2 - 58, '#06b6d4', 'RN = 320 N', {
        lineWidth: 2.6,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Tensión T = 128 N en +X' (hacia la cumbre)
      drawVectorArrow(ctx, bW / 2, 0, bW / 2 + 45, 0, '#f59e0b', 'T = 128 N', {
        lineWidth: 2.6,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Componente paralela del peso P1_paralelo = 240 N en -X' (hacia la base)
      drawVectorArrow(ctx, -bW / 2, 0, -bW / 2 - 62, 0, '#ef4444', 'P₁_paralelo = 240 N', {
        lineWidth: 2.6,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Componente perpendicular del peso P1_perp = 320 N en -Y'
      drawVectorArrow(ctx, 0, bH / 2, 0, bH / 2 + 58, '#ef4444', 'P₁_perp = 320 N', {
        lineWidth: 2.4,
        labelPosition: 'end',
        labelOffset: 16,
        dashed: true,
      });

      ctx.restore();
      ctx.restore();

      // Título DCL 1
      ctx.save();
      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.font = isCompact ? 'bold 11px monospace' : 'bold 12.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText("DCL Bloque 1 (Ejes X'-Y' a 37°)", center1X, isCompact ? 18 : 36);
      ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText(
        isCompact ? "Σ Fx' = P₁∥ - T = m₁·a = 112 N" : "Σ Fx' = P₁(paralelo) - T = m₁·a ⇒ 240 - 128 = 40·2,80",
        center1X,
        isCompact ? height * 0.48 : height - 32
      );
      ctx.restore();

      // --- DCL BLOQUE 2: Eje vertical Y ---
      const b2W = 75;
      const b2H = 55;

      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(center2X, center2Y - 100);
      ctx.lineTo(center2X, center2Y + 100);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Bloque 2 centrado
      ctx.save();
      ctx.fillStyle = isDark ? '#065f46' : '#a7f3d0';
      ctx.strokeStyle = isDark ? '#34d399' : '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(center2X - b2W / 2, center2Y - b2H / 2, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#065f46';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₂ = 10 kg', center2X, center2Y + 4);
      ctx.restore();

      // Fuerzas sobre m2:
      // Tensión T = 128 N hacia arriba (+Y)
      drawVectorArrow(
        ctx,
        center2X,
        center2Y - b2H / 2,
        center2X,
        center2Y - b2H / 2 - 55,
        '#f59e0b',
        'T = 128 N',
        { lineWidth: 2.6, labelPosition: 'end', labelOffset: 16 }
      );

      // Peso P2 = 100 N hacia abajo (-Y)
      drawVectorArrow(
        ctx,
        center2X,
        center2Y + b2H / 2,
        center2X,
        center2Y + b2H / 2 + 45,
        '#ef4444',
        'P₂ = 100 N',
        { lineWidth: 2.6, labelPosition: 'end', labelOffset: 16 }
      );

      // Carril de aceleración para m2
      drawVectorArrow(
        ctx,
        center2X + 60,
        center2Y + 25,
        center2X + 60,
        center2Y - 25,
        '#10b981',
        'a = 2,80 m/s² (↑)',
        { lineWidth: 2.2, labelPosition: 'right', labelOffset: 10 }
      );

      // Título DCL 2
      ctx.save();
      ctx.fillStyle = isDark ? '#6ee7b7' : '#047857';
      ctx.font = isCompact ? 'bold 11px monospace' : 'bold 12.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Bloque 2 (Eje Vertical Y)', center2X, isCompact ? height * 0.54 : 36);
      ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText(
        isCompact ? 'Σ Fy = T - P₂ = m₂·a = 28 N' : 'Σ Fy = T - P₂ = m₂·a ⇒ 128 - 100 = 10·2,80',
        center2X,
        isCompact ? height - 16 : height - 32
      );
      ctx.restore();
    }
  }, [viewMode, angleRad, currentDispM, currentVelMs, accel, tension, normalRN, p1Parallel, p2, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Barra superior de conmutadores */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#2c2a27] p-1 rounded-xl">
          <button
            onClick={() => setViewMode('real')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            Montaje Físico 1:1
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60'
            }`}
          >
            DCL Ejes Canónicos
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
                Dinámica Plano Inclinado Con Polea
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                θ = 37° | m₁=40kg | m₂=10kg
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
              <div className="p-1.5 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40">
                <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold block">Aceleración</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">2,80 m/s²</span>
                <span className="text-[8.5px] text-slate-500 block">baja plano</span>
              </div>
              <div className="p-1.5 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40">
                <span className="text-[9px] text-amber-600 dark:text-amber-400 font-bold block">Tensión Soga</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">128 N</span>
                <span className="text-[8.5px] text-slate-500 block">T = P₂ + m₂·a</span>
              </div>
              <div className="p-1.5 rounded-lg bg-cyan-50/50 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/40">
                <span className="text-[9px] text-cyan-600 dark:text-cyan-400 font-bold block">Normal Rampa</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">320 N</span>
                <span className="text-[8.5px] text-slate-500 block">RN = P₁·cos(37°)</span>
              </div>
            </div>

            <div className="p-1.5 rounded-lg bg-slate-50 dark:bg-[#201d1a] border border-slate-200 dark:border-[#373432] text-xs font-mono space-y-0.5">
              <div className="flex justify-between">
                <span className="text-slate-500">P₁_paralelo vs P₂:</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  240 N &gt; 100 N ⇒ desciende
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Velocidad v(t):</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {currentVelMs.toFixed(2)} m/s
                </span>
              </div>
            </div>

            <div className="text-[9px] text-slate-600 dark:text-slate-400 font-mono">
              P₁_paralelo = 400·sin(37°) = 240 N. La fuerza neta impulsora es 240 - 100 = 140 N.
            </div>
          </div>
        )}

      {/* Controles de Simulación */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">Tiempo:</span>
          <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
            {simTime.toFixed(2)} s / {maxSimTime.toFixed(1)} s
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
