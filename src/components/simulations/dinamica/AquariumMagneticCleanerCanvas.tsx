import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { AquariumMagneticCleanerSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Play, Pause, Activity } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface AquariumMagneticCleanerCanvasProps {
  config?: AquariumMagneticCleanerSimulationConfig;
}

export const AquariumMagneticCleanerCanvas: React.FC<AquariumMagneticCleanerCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del problema 39
  const massKg = (config?.massG ?? 100) / 1000; // 0.1 kg (100 g)
  const muE = config?.muE ?? 0.4;
  const muC = config?.muC ?? 0.3;
  const g = 10; // 10 m/s^2
  const weightN = massKg * g; // 1 N

  // Casos canónicos:
  // a: F = 2.5 N (Fuerza mínima para no caer)
  // b: F = 1.0 N (Fuerza insuficiente, cae con a = 7 m/s^2)
  // c: F = 5.0 N (Fuerza sobrada, permanece en reposo con fr = 1 N)
  // custom: control libre mediante slider
  const [activeCase, setActiveCase] = useState<'a' | 'b' | 'c' | 'custom'>('a');
  const [magForceN, setMagForceN] = useState<number>(config?.forceN ?? 2.5);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [slideY, setSlideY] = useState<number>(0); // Desplazamiento vertical de caída en px
  const [fallVelocity, setFallVelocity] = useState<number>(0);

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  const selectCase = (c: 'a' | 'b' | 'c') => {
    setActiveCase(c);
    setIsPlaying(false);
    setSlideY(0);
    setFallVelocity(0);
    if (c === 'a') {
      setMagForceN(2.5);
    } else if (c === 'b') {
      setMagForceN(1.0);
    } else if (c === 'c') {
      setMagForceN(5.0);
    }
  };

  // Dinámica de contacto con pared vertical
  // Eje horizontal: N = F_mag
  const normalN = magForceN;
  // Rozamiento estático máximo: fe_max = muE * N
  const feMax = muE * normalN;

  // ¿Desliza?
  const willSlide = weightN > feMax + 0.001; // si P > fe_max desliza
  // Fuerza de fricción real actuante:
  // Si no desliza: fr = P = 1 N
  // Si desliza: fr = fc = muC * N
  const actualFrictionN = willSlide ? muC * normalN : weightN;

  // Aceleración vertical hacia abajo:
  // P - fc = m * a => a = (P - fc) / m
  const accelDownMs2 = willSlide ? (weightN - actualFrictionN) / massKg : 0;

  // Animación de caída si desliza
  useEffect(() => {
    let animId: number;
    if (isPlaying && willSlide) {
      let lastTimestamp = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
        lastTimestamp = now;

        setFallVelocity((prevV) => prevV + accelDownMs2 * dt);
        setSlideY((prevY) => {
          let nextY = prevY + fallVelocity * dt * 70;
          if (nextY > 210) {
            // Fondo de la pecera alcanzado
            nextY = 210;
            setIsPlaying(false);
          }
          return nextY;
        });

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, willSlide, accelDownMs2, fallVelocity]);

  const handleReset = () => {
    setIsPlaying(false);
    setSlideY(0);
    setFallVelocity(0);
    selectCase('a');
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

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 - PECERA CON AGUA, VIDRIO Y DOS IMANES
      // =======================================================================
      const glassX = isCompact ? width * 0.42 : width * 0.44;
      const glassTopY = 45;
      const glassBottomY = height * 0.88;
      const glassThickness = 14;

      const cleanerW = 44;
      const cleanerH = 58;
      const initialCleanerY = glassTopY + 70;
      const currentCleanerY = initialCleanerY + slideY;

      // 1. Agua del acuario a la izquierda del vidrio
      ctx.save();
      const waterGrad = ctx.createLinearGradient(0, glassTopY, glassX, glassBottomY);
      waterGrad.addColorStop(0, isDark ? 'rgba(6, 182, 212, 0.12)' : 'rgba(6, 182, 212, 0.18)');
      waterGrad.addColorStop(1, isDark ? 'rgba(14, 116, 144, 0.25)' : 'rgba(14, 116, 144, 0.35)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(20, glassTopY, glassX - 20, glassBottomY - glassTopY);

      // Superficie superior del agua (ondulada)
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, glassTopY);
      ctx.lineTo(glassX, glassTopY);
      ctx.stroke();

      // Burbujitas en el agua
      const bubbles = [
        { x: 50, y: 120, r: 4 },
        { x: 90, y: 190, r: 6 },
        { x: 130, y: 90, r: 3 },
        { x: 110, y: 260, r: 5 },
        { x: 60, y: 320, r: 7 },
      ];
      bubbles.forEach((b) => {
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(2, 132, 199, 0.3)';
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = `bold ${isCompact ? 9.5 : 11}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'AGUA (INTERIOR)' : 'AGUA DEL ACUARIO (INTERIOR)', isCompact ? 22 : 30, glassTopY + 22);
      ctx.restore();

      // 2. Pared vertical de vidrio de la pecera
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.3)' : 'rgba(203, 213, 225, 0.5)';
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(glassX, glassTopY, glassThickness, glassBottomY - glassTopY);
      ctx.fill();
      ctx.stroke();

      // Fondo de la pecera (apoyo)
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(20, glassBottomY);
      ctx.lineTo(Math.min(width - 12, glassX + 120), glassBottomY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Fondo del acuario', glassX - 42, glassBottomY + 18);
      ctx.fillText('Aire (Exterior)', glassX + (isCompact ? 56 : 70), glassTopY + 22);
      ctx.restore();

      // 3. Imán interior (en el agua, pegado al vidrio por la izquierda)
      const innerX = glassX - cleanerW;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.3)' : '#d1fae5';
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(innerX, currentCleanerY, cleanerW, cleanerH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#065f46';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Limpiador', innerX + cleanerW / 2, currentCleanerY + cleanerH / 2 - 4);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('100 g', innerX + cleanerW / 2, currentCleanerY + cleanerH / 2 + 10);
      ctx.restore();

      // 4. Imán exterior (en el aire, pegado al vidrio por la derecha)
      const outerX = glassX + glassThickness;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(244, 63, 94, 0.25)' : '#ffe4e6';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(outerX, currentCleanerY, cleanerW - 4, cleanerH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#9f1239';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Imán Ext.', outerX + (cleanerW - 4) / 2, currentCleanerY + cleanerH / 2 - 3);
      ctx.font = '8.5px "JetBrains Mono", monospace';
      ctx.fillText('Atracción', outerX + (cleanerW - 4) / 2, currentCleanerY + cleanerH / 2 + 10);
      ctx.restore();

      // 5. Líneas de atracción magnética entre ambos imanes
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 3]);
      for (let y = currentCleanerY + 12; y <= currentCleanerY + cleanerH - 12; y += 14) {
        ctx.beginPath();
        ctx.moveTo(glassX - 4, y);
        ctx.lineTo(glassX + glassThickness + 4, y);
        ctx.stroke();
      }
      ctx.restore();

      // 6. Vectores en el cuerpo interior
      const centerY = currentCleanerY + cleanerH / 2;

      // Fuerza magnética horizontal de atracción (hacia la derecha sobre el limpiador interior)
      const magArrowLen = Math.min(65, Math.max(18, magForceN * 12));
      drawVectorArrow(
        ctx,
        innerX - 10,
        centerY,
        innerX + cleanerW / 2,
        centerY,
        '#0284c7',
        `F_{mag} = ${magForceN.toFixed(1)} N`,
        { labelPosition: 'left', labelOffset: 12 }
      );

      // Peso vertical hacia abajo P = 1 N
      drawVectorArrow(
        ctx,
        innerX + cleanerW / 2,
        currentCleanerY + cleanerH,
        innerX + cleanerW / 2,
        currentCleanerY + cleanerH + 45,
        '#ef4444',
        `P = ${weightN} N`,
        { labelPosition: 'below', labelOffset: 12 }
      );

      // Fuerza de rozamiento vertical hacia arriba
      const frArrowLen = Math.min(60, Math.max(18, actualFrictionN * 35));
      drawVectorArrow(
        ctx,
        innerX + cleanerW / 2,
        currentCleanerY,
        innerX + cleanerW / 2,
        currentCleanerY - frArrowLen,
        '#10b981',
        `f_r = ${actualFrictionN.toFixed(2)} N`,
        { labelPosition: 'above', labelOffset: 12 }
      );

      // =======================================================================
      // CARRIL CINEMÁTICO LATERAL DESACOPLADO EXTERIOR (REGLA DE ORO #5)
      // =======================================================================
      const trackX = isCompact ? width * 0.84 : width * 0.82;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(trackX, glassTopY);
      ctx.lineTo(trackX, glassBottomY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      if (isCompact) {
        ctx.textAlign = 'right';
        ctx.fillText('CARRIL a', width - 10, glassTopY - 14);
      } else {
        ctx.textAlign = 'center';
        ctx.fillText('CARRIL CINEMÁTICO EXTERIOR', trackX, glassTopY - 14);
      }

      if (willSlide) {
        const aLen = Math.min(95, Math.max(25, accelDownMs2 * 11));
        drawVectorArrow(
          ctx,
          trackX,
          centerY,
          trackX,
          centerY + aLen,
          '#f97316',
          isCompact ? `a=${accelDownMs2.toFixed(1)}↓` : `a = ${accelDownMs2.toFixed(1)} m/s² (↓)`,
          { labelPosition: isCompact ? 'left' : 'right', labelOffset: isCompact ? 10 : 14 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        if (isCompact) {
          ctx.textAlign = 'center';
          ctx.fillText('a = 0', trackX, centerY + 18);
        } else {
          ctx.textAlign = 'left';
          ctx.fillText('a = 0 (No resbala)', trackX + 10, centerY + 4);
        }
        ctx.beginPath();
        ctx.arc(trackX, centerY, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL LIMPIADOR INTERIOR CON EJES CANÓNICOS
      // =======================================================================
      const dclCenterX = isCompact ? width * 0.42 : width * 0.46;
      const dclCenterY = height * 0.52;
      const blockW = isCompact ? 66 : 76;
      const blockH = isCompact ? 56 : 64;

      // Ejes canónicos
      ctx.save();
      ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      // Eje X (Horizontal perpendicular a la pared)
      ctx.beginPath();
      ctx.moveTo(Math.max(12, dclCenterX - (isCompact ? 95 : 130)), dclCenterY);
      ctx.lineTo(Math.min(width - 12, dclCenterX + (isCompact ? 95 : 130)), dclCenterY);
      ctx.stroke();
      // Eje Y (Vertical paralelo a la pared)
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - 120);
      ctx.lineTo(dclCenterX, dclCenterY + 120);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('+Y (Rozamiento)', dclCenterX + 10, dclCenterY - 110);
      ctx.fillText(isCompact ? '+X' : '+X (Atracción)', dclCenterX + (isCompact ? 70 : 90), dclCenterY - 8);
      ctx.restore();

      // Título DCL
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = `bold ${isCompact ? 11 : 13}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? 'DCL: Limpiador (0,1 kg)' : 'DCL: Limpiador Interior Aislado (m = 0,1 kg)',
        isCompact ? width / 2 : dclCenterX,
        dclCenterY - 165
      );

      // Bloque aislado central
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.25)' : '#d1fae5';
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dclCenterX - blockW / 2, dclCenterY - blockH / 2, blockW, blockH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#065f46';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Limpiador', dclCenterX, dclCenterY - 2);
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('100 g', dclCenterX, dclCenterY + 12);
      ctx.restore();

      // 4 Fuerzas ortogonales exactas del DCL:
      // 1. Normal N ejercida por el vidrio hacia la izquierda (N = F_mag)
      const nLen = Math.min(isCompact ? 48 : 100, Math.max(25, normalN * 18));
      drawVectorArrow(
        ctx,
        dclCenterX - blockW / 2,
        dclCenterY,
        dclCenterX - blockW / 2 - nLen,
        dclCenterY,
        '#0284c7',
        `N = ${normalN.toFixed(1)} N`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // 2. Atracción Magnética F_mag hacia la derecha (hacia el vidrio)
      const fmagLen = Math.min(isCompact ? 48 : 100, Math.max(25, magForceN * 18));
      drawVectorArrow(
        ctx,
        dclCenterX + blockW / 2,
        dclCenterY,
        dclCenterX + blockW / 2 + fmagLen,
        dclCenterY,
        '#f59e0b',
        `F_{mag} = ${magForceN.toFixed(1)} N`,
        { labelPosition: isCompact ? 'below' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // 3. Rozamiento f_r hacia arriba
      const frLen = Math.min(isCompact ? 62 : 100, Math.max(25, actualFrictionN * 45));
      const frColor = willSlide ? '#f97316' : '#10b981';
      const frLabel = willSlide
        ? (isCompact ? `f_c = ${actualFrictionN.toFixed(2)} N` : `f_c = μ_c·N = ${actualFrictionN.toFixed(2)} N`)
        : (isCompact ? `f_e = ${actualFrictionN.toFixed(2)} N` : `f_e = P = ${actualFrictionN.toFixed(2)} N`);
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY - blockH / 2,
        dclCenterX,
        dclCenterY - blockH / 2 - frLen,
        frColor,
        frLabel,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 4. Peso P vertical hacia abajo (P = 1 N)
      const pLen = 50;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY + blockH / 2,
        dclCenterX,
        dclCenterY + blockH / 2 + pLen,
        '#ef4444',
        `P = ${weightN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Carril de aceleración lateral en DCL
      const dclTrackX = isCompact ? width * 0.85 : width * 0.8;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(dclTrackX, dclCenterY - 120);
      ctx.lineTo(dclTrackX, dclCenterY + 120);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      if (isCompact) {
        ctx.textAlign = 'right';
        ctx.fillText('CARRIL a', width - 10, dclCenterY - 150);
      } else {
        ctx.textAlign = 'center';
        ctx.fillText('CARRIL CINEMÁTICO', dclTrackX, dclCenterY - 150);
      }

      if (willSlide) {
        const aLen = Math.min(100, Math.max(25, accelDownMs2 * 12));
        drawVectorArrow(
          ctx,
          dclTrackX,
          dclCenterY,
          dclTrackX,
          dclCenterY + aLen,
          '#f97316',
          isCompact ? `a=${accelDownMs2.toFixed(1)}↓` : `a = ${accelDownMs2.toFixed(1)} m/s² (↓)`,
          { labelPosition: isCompact ? 'left' : 'right', labelOffset: isCompact ? 10 : 14 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        if (isCompact) {
          ctx.textAlign = 'right';
          ctx.fillText('a = 0', width - 10, dclCenterY + 4);
        } else {
          ctx.textAlign = 'left';
          ctx.fillText('a = 0 (Reposo)', dclTrackX + 10, dclCenterY + 4);
        }
      }
      ctx.restore();
    }
  }, [activeCase, magForceN, normalN, feMax, willSlide, actualFrictionN, accelDownMs2, weightN, slideY, fallVelocity, viewMode, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Selector de los 3 casos */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mr-1">
            Casos:
          </span>
          <button
            type="button"
            onClick={() => selectCase('a')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeCase === 'a'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            a) F_min = 2,5 N (Límite no caer)
          </button>
          <button
            type="button"
            onClick={() => selectCase('b')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeCase === 'b'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            b) F = 1 N (Cae: a = 7 m/s²)
          </button>
          <button
            type="button"
            onClick={() => selectCase('c')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeCase === 'c'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            c) F = 5 N (Sobra: f_e = 1 N)
          </button>
        </div>

        {/* Conmutador y controles */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            {viewMode === 'real' ? 'Ver DCL Imán' : 'Ver Montaje Pecera'}
          </button>
          <button
            type="button"
            onClick={() => setShowHud(!showHud)}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title={showHud ? 'Ocultar HUD' : 'Mostrar HUD'}
          >
            {showHud ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          {willSlide && (
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-500" /> : <Play className="w-3.5 h-3.5 text-emerald-500" />}
              {isPlaying ? 'Pausar' : 'Ver Caída'}
            </button>
          )}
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

      {/* Slider continuo de Fuerza Magnética F */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Sliders className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Atracción Magnética F:</span>
        <input
          type="range"
          min="0.5"
          max="6.0"
          step="0.1"
          value={magForceN}
          onChange={(e) => {
            setActiveCase('custom');
            setMagForceN(parseFloat(e.target.value));
          }}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {magForceN.toFixed(1)} N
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
              <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Pecera & Magnetismo
              </span>
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase">
                {activeCase === 'custom' ? 'Continuo' : `Caso (${activeCase})`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Normal N = F_mag:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{normalN.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Peso Limpiador P:</span>
              <span className="font-bold text-red-600 dark:text-red-400">{weightN} N (100 g)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento Máx f_e,máx:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{feMax.toFixed(2)} N (μ_e={muE})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento Real f_r:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{actualFrictionN.toFixed(2)} N</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-700 dark:text-slate-300">Estado Cinemático:</span>
              <span className={`font-bold ${willSlide ? 'text-orange-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                {willSlide ? '¡Desliza hacia abajo!' : 'En Reposo (Sostenido)'}
              </span>
            </div>
            {willSlide && (
              <div className="flex justify-between">
                <span className="text-orange-300">Aceleración de Caída a:</span>
                <span className="font-bold text-orange-400">{accelDownMs2.toFixed(1)} m/s² (↓)</span>
              </div>
            )}
          </div>
        )}
    </div>
  );
};
