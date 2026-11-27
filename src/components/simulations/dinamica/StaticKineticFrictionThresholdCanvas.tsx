import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { StaticKineticFrictionThresholdSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Play, Pause, Activity } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface StaticKineticFrictionThresholdCanvasProps {
  config?: StaticKineticFrictionThresholdSimulationConfig;
}

export const StaticKineticFrictionThresholdCanvas: React.FC<StaticKineticFrictionThresholdCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del problema 40
  const weightN = 40; // P = 40 N
  const massKg = 4; // m = 4 kg
  const normalN = weightN; // N = 40 N
  const fBreakN = config?.fBreakN ?? 10; // 10 N límite de arranque => muE = 10/40 = 0.25
  const fMruN = config?.fMruN ?? 8; // 8 N para MRU => muC = 8/40 = 0.20
  const muE = fBreakN / normalN; // 0.25
  const muC = config?.muC ?? fMruN / normalN; // 0.20

  // Estado interactivo
  const [appliedForceN, setAppliedForceN] = useState<number>(10); // Inicial en umbral de desprendimiento
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [posX, setPosX] = useState<number>(0);
  const [velocity, setVelocity] = useState<number>(0);

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica de rozamiento estático vs cinético
  // Si F < fBreakN y el cuerpo no viene en movimiento: régimen estático fe = F, a = 0.
  // Si F >= fBreakN o si ya está en movimiento (v > 0): régimen cinético fc = 8 N constante.
  // En el punto exacto F = 10 N (límite de desprendimiento), está en movimiento inminente.
  const isMovingOrBroken = appliedForceN >= fBreakN || velocity > 0.01;

  let actualFrictionN = 0;
  let regime: 'static' | 'impending' | 'kinetic-mru' | 'kinetic-accel' = 'static';

  if (!isMovingOrBroken) {
    actualFrictionN = appliedForceN;
    regime = 'static';
  } else if (appliedForceN === fBreakN && velocity === 0) {
    actualFrictionN = fBreakN;
    regime = 'impending';
  } else {
    actualFrictionN = fMruN;
    if (Math.abs(appliedForceN - fMruN) < 0.05) {
      regime = 'kinetic-mru';
    } else {
      regime = 'kinetic-accel';
    }
  }

  // Fuerza neta y aceleración
  const netForceN = isMovingOrBroken ? appliedForceN - fMruN : 0;
  const accelMs2 = isMovingOrBroken ? Math.max(-velocity / 0.1, netForceN / massKg) : 0;

  // Animación continua
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTimestamp = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
        lastTimestamp = now;

        setVelocity((prevV) => {
          let newV = prevV + accelMs2 * dt;
          if (newV < 0) newV = 0;
          return newV;
        });

        setPosX((prevX) => {
          let nextX = prevX + velocity * dt * 40;
          if (nextX > 320) nextX = 0;
          return nextX;
        });

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, accelMs2, velocity]);

  const handleReset = () => {
    setIsPlaying(false);
    setPosX(0);
    setVelocity(0);
    setAppliedForceN(10);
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
    const isCompact = width < 620;

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    // =========================================================================
    // GRÁFICO TÉCNICO INCORPORADO: f_r vs F (Curva canónica de rozamiento)
    // Ubicado en la esquina superior derecha del canvas (o barra superior en móvil)
    // =========================================================================
    const graphW = isCompact ? width - 20 : Math.min(230, width * 0.36);
    const graphH = isCompact ? 116 : 140;
    const graphX = isCompact ? 10 : width - graphW - 20;
    const graphY = isCompact ? 12 : 35;

    // Caja de fondo del gráfico
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(241, 245, 249, 0.9)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(graphX, graphY, graphW, graphH, 8);
    ctx.fill();
    ctx.stroke();

    // Título gráfico
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('CURVA CANÓNICA: fᵣ vs F', graphX + 12, graphY + 16);

    // Ejes internos del gráfico
    const gOriginX = graphX + 30;
    const gOriginY = graphY + graphH - 25;
    const gMaxF = 16;
    const gMaxFr = 12;
    const scaleX = (graphW - 45) / gMaxF;
    const scaleY = (graphH - 45) / gMaxFr;

    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gOriginX, gOriginY);
    ctx.lineTo(graphX + graphW - 12, gOriginY); // Eje F
    ctx.moveTo(gOriginX, gOriginY);
    ctx.lineTo(gOriginX, graphY + 22); // Eje fr
    ctx.stroke();

    // Rótulos de ejes
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '8.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('F', graphX + graphW - 12, gOriginY + 12);
    ctx.textAlign = 'center';
    ctx.fillText('fᵣ', gOriginX - 14, graphY + 25);

    // Curva de rozamiento:
    // 1. Rampa estática: (0,0) a (10, 10)
    const pBreakX = gOriginX + fBreakN * scaleX;
    const pBreakY = gOriginY - fBreakN * scaleY;
    // 2. Caída discontinua a (10, 8)
    const pKinX = gOriginX + fBreakN * scaleX;
    const pKinY = gOriginY - fMruN * scaleY;
    // 3. Meseta cinética: de (10, 8) a (16, 8)
    const pEndX = gOriginX + gMaxF * scaleX;
    const pEndY = pKinY;

    // Rampa estática (azul)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(gOriginX, gOriginY);
    ctx.lineTo(pBreakX, pBreakY);
    ctx.stroke();

    // Caída vertical punteada al límite cinético
    ctx.setLineDash([2, 2]);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pBreakX, pBreakY);
    ctx.lineTo(pKinX, pKinY);
    ctx.stroke();

    // Meseta cinética (naranja / ámbar)
    ctx.setLineDash([]);
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pKinX, pKinY);
    ctx.lineTo(pEndX, pEndY);
    ctx.stroke();

    // Marcas de referencia de 10 N y 8 N
    ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
    ctx.font = '8px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('10N', gOriginX - 4, pBreakY + 3);
    ctx.fillText('8N', gOriginX - 4, pKinY + 3);
    ctx.textAlign = 'center';
    ctx.fillText('10N', pBreakX, gOriginY + 11);

    // Punto actual marcado en la curva
    let currentDotX = gOriginX + appliedForceN * scaleX;
    let currentDotY = gOriginY - actualFrictionN * scaleY;

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(currentDotX, currentDotY, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 - MESA, BLOQUE Y FUERZAS
      // =======================================================================
      const groundY = isCompact ? height * 0.76 : height * 0.72;
      const blockW = isCompact ? 72 : 84;
      const blockH = 58;
      const startX = isCompact ? 32 : width * 0.15;
      const maxTravel = Math.max(0, width - startX - blockW - (isCompact ? 45 : 80));
      const currentBlockX = startX + (isCompact ? Math.min(posX, maxTravel) : posX);

      // 1. Superficie con rayado
      drawSurfaceWithHatching(
        ctx,
        20,
        groundY,
        isCompact ? width - 20 : width * 0.65,
        isDark,
        isCompact ? 'Mesa Rugosa (μₑ=0,25 ; μc=0,20)' : 'Mesa Horizontal Rugosa (μₑ = 0,25 ; μc = 0,20)'
      );

      // 2. Bloque
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(currentBlockX, groundY - blockH, blockW, blockH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`P = ${weightN} N`, currentBlockX + blockW / 2, groundY - blockH / 2 - 2);
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`m = ${massKg} kg`, currentBlockX + blockW / 2, groundY - blockH / 2 + 13);
      ctx.restore();

      const blockCenterY = groundY - blockH / 2;

      // 3. Fuerza Aplicada F
      if (appliedForceN > 0) {
        const forceArrowLen = Math.min(100, Math.max(22, appliedForceN * 6.5));
        drawVectorArrow(
          ctx,
          currentBlockX + blockW,
          blockCenterY,
          currentBlockX + blockW + forceArrowLen,
          blockCenterY,
          '#0066cc',
          `F = ${appliedForceN} N`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }

      // 4. Fuerza de Rozamiento f_r en el plano
      if (actualFrictionN > 0) {
        const frLen = Math.min(80, Math.max(22, actualFrictionN * 6));
        const frColor = regime === 'static' || regime === 'impending' ? '#38bdf8' : '#f97316';
        drawVectorArrow(
          ctx,
          currentBlockX,
          groundY - 2,
          currentBlockX - frLen,
          groundY - 2,
          frColor,
          `f_r = ${actualFrictionN.toFixed(1)} N`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }

      // =======================================================================
      // CARRIL CINEMÁTICO DEDICADO SUPERIOR (REGLA DE ORO #5: DESACOPLADO)
      // =======================================================================
      const trackY = isCompact ? 176 : height * 0.32;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(isCompact ? 20 : 30, trackY);
      ctx.lineTo(isCompact ? width - 20 : width * 0.65, trackY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact ? 'CARRIL DE ACELERACIÓN' : 'CARRIL CINEMÁTICO DE ACELERACIÓN',
        isCompact ? 20 : 35,
        trackY - 18
      );

      const trackBlockCenterX = currentBlockX + blockW / 2;
      if (accelMs2 > 0.05) {
        const aLen = Math.min(95, Math.max(20, accelMs2 * 35));
        drawVectorArrow(
          ctx,
          trackBlockCenterX,
          trackY,
          trackBlockCenterX + aLen,
          trackY,
          '#10b981',
          `a = ${accelMs2.toFixed(2)} m/s²`,
          { labelPosition: 'below', labelOffset: 12 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(velocity > 0 ? 'a = 0 (MRU)' : 'a = 0 (Reposo)', trackBlockCenterX, trackY - 6);
        ctx.beginPath();
        ctx.arc(trackBlockCenterX, trackY, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL CANÓNICO AISLADO
      // =======================================================================
      const dclCenterX = isCompact ? width * 0.50 : width * 0.34;
      const dclCenterY = isCompact ? height * 0.68 : height * 0.62;
      const blockW = isCompact ? 68 : 76;
      const blockH = isCompact ? 50 : 56;

      // Ejes canónicos
      ctx.save();
      ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      // Eje X
      ctx.beginPath();
      ctx.moveTo(Math.max(12, dclCenterX - (isCompact ? 115 : 110)), dclCenterY);
      ctx.lineTo(Math.min(width - 12, dclCenterX + (isCompact ? 115 : 130)), dclCenterY);
      ctx.stroke();
      // Eje Y
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - (isCompact ? 80 : 95));
      ctx.lineTo(dclCenterX, dclCenterY + (isCompact ? 80 : 95));
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('+Y (Normal)', dclCenterX + 8, dclCenterY - (isCompact ? 74 : 85));
      ctx.fillText('+X', dclCenterX + (isCompact ? 94 : 105), dclCenterY - 6);
      ctx.restore();

      // Título DCL
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = `bold ${isCompact ? 11 : 12}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'DCL: Bloque Aislado (40 N)' : 'DCL Canónico: Bloque Aislado (40 N)',
        dclCenterX,
        isCompact ? 148 : dclCenterY - 155
      );

      // Bloque aislado
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dclCenterX - blockW / 2, dclCenterY - blockH / 2, blockW, blockH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Cuerpo', dclCenterX, dclCenterY - 2);
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText('m = 4 kg', dclCenterX, dclCenterY + 12);
      ctx.restore();

      // Fuerzas DCL:
      // 1. Normal N = 40 N
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY - blockH / 2,
        dclCenterX,
        dclCenterY - blockH / 2 - 55,
        '#10b981',
        `N = ${normalN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 2. Peso P = 40 N
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY + blockH / 2,
        dclCenterX,
        dclCenterY + blockH / 2 + 55,
        '#ef4444',
        `P = ${weightN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 3. Fuerza aplicada F
      if (appliedForceN > 0) {
        const forceLen = Math.min(isCompact ? 56 : 100, Math.max(22, appliedForceN * 6.5));
        drawVectorArrow(
          ctx,
          dclCenterX + blockW / 2,
          dclCenterY,
          dclCenterX + blockW / 2 + forceLen,
          dclCenterY,
          '#0066cc',
          `F = ${appliedForceN} N`,
          { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
        );
      }

      // 4. Rozamiento f_r
      if (actualFrictionN > 0) {
        const frLen = Math.min(isCompact ? 52 : 85, Math.max(22, actualFrictionN * 6.5));
        const frColor = regime === 'static' || regime === 'impending' ? '#38bdf8' : '#f97316';
        drawVectorArrow(
          ctx,
          dclCenterX - blockW / 2,
          dclCenterY,
          dclCenterX - blockW / 2 - frLen,
          dclCenterY,
          frColor,
          `f_r = ${actualFrictionN.toFixed(1)} N`,
          { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 10 : 16 }
        );
      }

      // Carril de aceleración desacoplado en DCL
      const dclTrackY = isCompact ? 192 : height * 0.22;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(isCompact ? 20 : 30, dclTrackY);
      ctx.lineTo(isCompact ? width - 20 : width * 0.65, dclTrackY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        isCompact ? 'CARRIL EXTERIOR (a)' : 'CARRIL EXTERIOR (CERO ACELERACIÓN EN EL DCL)',
        isCompact ? 20 : 35,
        dclTrackY - 16
      );

      if (accelMs2 > 0.05) {
        const dclALen = Math.min(90, Math.max(20, accelMs2 * 35));
        drawVectorArrow(
          ctx,
          dclCenterX,
          dclTrackY,
          dclCenterX + dclALen,
          dclTrackY,
          '#10b981',
          `a = ${accelMs2.toFixed(2)} m/s²`,
          { labelPosition: 'below', labelOffset: 12 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('a = 0', dclCenterX, dclTrackY - 6);
      }
      ctx.restore();
    }
  }, [appliedForceN, actualFrictionN, regime, accelMs2, velocity, posX, normalN, weightN, massKg, fBreakN, fMruN, viewMode, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Controles superiores */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mr-1">
            Presets:
          </span>
          <button
            type="button"
            onClick={() => setAppliedForceN(5)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              appliedForceN === 5
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            F = 5 N (Reposo Estático)
          </button>
          <button
            type="button"
            onClick={() => setAppliedForceN(10)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              appliedForceN === 10
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            F = 10 N (Límite Arranque)
          </button>
          <button
            type="button"
            onClick={() => setAppliedForceN(8)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              appliedForceN === 8
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            F = 8 N (MRU: a = 0)
          </button>
          <button
            type="button"
            onClick={() => setAppliedForceN(14)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              appliedForceN === 14
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            F = 14 N (Acelerado)
          </button>
        </div>

        {/* Conmutador y herramientas */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            {viewMode === 'real' ? 'Ver DCL Canónico' : 'Ver Montaje 1:1'}
          </button>
          <button
            type="button"
            onClick={() => setShowHud(!showHud)}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title={showHud ? 'Ocultar HUD' : 'Mostrar HUD'}
          >
            {showHud ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-500" /> : <Play className="w-3.5 h-3.5 text-emerald-500" />}
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Slider interactivo de fuerza aplicada F */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Sliders className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Fuerza Aplicada F:</span>
        <input
          type="range"
          min="0"
          max="16"
          step="0.5"
          value={appliedForceN}
          onChange={(e) => setAppliedForceN(parseFloat(e.target.value))}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {appliedForceN.toFixed(1)} N
        </span>
      </div>

      {/* Canvas con altura garantizada */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría HUD Flotante */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
              <span className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Análisis de Rozamiento
              </span>
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase">Problema 40</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza Aplicada F:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{appliedForceN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento f_r:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{actualFrictionN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Régimen:</span>
              <span
                className={`font-bold ${
                  regime === 'static'
                    ? 'text-sky-700 dark:text-sky-300'
                    : regime === 'impending'
                    ? 'text-amber-600 dark:text-amber-400'
                    : regime === 'kinetic-mru'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-orange-400'
                }`}
              >
                {regime === 'static'
                  ? 'Estático (Reposo)'
                  : regime === 'impending'
                  ? 'Límite de Arranque'
                  : regime === 'kinetic-mru'
                  ? 'Cinético (MRU)'
                  : 'Cinético Acelerado'}
              </span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Coef. Estático μ_e:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{muE.toFixed(2)} (10N / 40N)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Coef. Cinético μ_c:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{muC.toFixed(2)} (8N / 40N)</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-emerald-700 dark:text-emerald-300">Aceleración a:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{accelMs2.toFixed(2)} m/s²</span>
            </div>
          </div>
        )}
    </div>
  );
};
