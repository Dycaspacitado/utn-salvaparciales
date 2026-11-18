import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { CoupledCartsSpringSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Play, Pause, Activity } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface CoupledCartsSpringCanvasProps {
  config?: CoupledCartsSpringSimulationConfig;
}

export const CoupledCartsSpringCanvas: React.FC<CoupledCartsSpringCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del problema 36
  const maKg = config?.maKg ?? 4; // 4 kg
  const mbKg = config?.mbKg ?? 6; // 6 kg
  const kNm = config?.k ?? 120; // 120 N/m
  const l0M = config?.l0M ?? 0.5; // 0.5 m
  const forceN = config?.forceN ?? 50; // 50 N

  // Modos de estado del problema
  // a: Inicial (t = 0, dx = 0)
  // b: Comprimido a L = 0.3 m (dx = 0.2 m)
  // c: Aceleraciones iguales (aA = aB = 5 m/s^2, dx = 0.25 m)
  // custom: control continuo con slider
  const [activeState, setActiveState] = useState<'a' | 'b' | 'c' | 'custom'>('a');
  const [compressionM, setCompressionM] = useState<number>(0); // Δx en metros

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [animTime, setAnimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Sincronizar estado canónico
  const selectState = (state: 'a' | 'b' | 'c') => {
    setActiveState(state);
    setIsPlaying(false);
    setAnimTime(0);
    if (state === 'a') {
      setCompressionM(0); // Resorte sin deformar
    } else if (state === 'b') {
      setCompressionM(0.2); // Comprimido a 30 cm => dx = 50 - 30 = 20 cm = 0.2 m
    } else if (state === 'c') {
      setCompressionM(0.25); // aA = aB => Fe = 30 N => dx = 0.25 m => L = 0.25 m
    }
  };

  // Cálculos dinámicos según compresión actual
  // Fe = k * dx (fuerza elástica de compresión empuja a A hacia izquierda y a B hacia derecha)
  const currentDx = compressionM;
  const currentSpringLength = Math.max(0.1, l0M - currentDx);
  const springForceFe = kNm * currentDx; // Fe

  // Aceleraciones instantáneas
  // Carrito A: F - Fe = mA * aA => aA = (F - Fe) / mA
  const accelA = (forceN - springForceFe) / maKg;
  // Carrito B: Fe = mB * aB => aB = Fe / mB
  const accelB = springForceFe / mbKg;

  // Animación suave de tiempo si está en Play
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTimestamp = performance.now();
      const step = (now: number) => {
        const dt = (now - lastTimestamp) / 1000;
        lastTimestamp = now;
        setAnimTime((prev) => prev + dt);
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setAnimTime(0);
    selectState('a');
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

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 - MESA, DOS CARRITOS, RESORTE Y FUERZA F
      // =======================================================================
      const groundY = height * 0.65;
      const sc = Math.min(1, width / 540);
      const wheelR = Math.max(6, Math.round(8 * sc));
      const cartH = Math.max(46, Math.round(52 * sc));
      const cartW = Math.round(76 * sc);
      const forceArrowLen = Math.round(65 * sc);

      // Escala gráfica de resorte: L0 = 0.5 m => 140 px * sc
      const pxPerM = 280 * sc;
      const springLengthPx = currentSpringLength * pxPerM;

      // Posición de los carritos garantizando margen completo incluso en 280 px
      const baseStaticLeft = Math.max(forceArrowLen + 14, width * 0.14);
      const maxRoom = Math.max(0, width - 16 - (baseStaticLeft + cartW * 2 + springLengthPx));
      const timeOffsetPx = isPlaying && maxRoom > 12 ? ((0.5 * 5 * animTime * animTime) % maxRoom) : 0;
      const cartAX = baseStaticLeft + timeOffsetPx;
      const cartBX = cartAX + cartW + springLengthPx;

      // 1. Mesa lisa con rayado inferior
      drawSurfaceWithHatching(ctx, 20, groundY, width - 20, isDark, 'Mesa Horizontal Sin Rozamiento (μ = 0)');

      // Función auxiliar para dibujar carrito con ruedas
      const drawCart = (
        x: number,
        y: number,
        w: number,
        h: number,
        name: string,
        mass: number,
        colorFill: string,
        colorBorder: string
      ) => {
        ctx.save();
        // Chasis del carrito
        ctx.fillStyle = colorFill;
        ctx.strokeStyle = colorBorder;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(x, y - h, w, h - wheelR, 6);
        ctx.fill();
        ctx.stroke();

        // Rótulo de masa en la franja superior del chasis (libre de vectores de choque inferiores)
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = `bold ${width < 420 ? 10 : 11.5}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`Carrito ${name}`, x + w / 2, y - h + 13);
        ctx.font = `bold ${width < 420 ? 9 : 10}px "JetBrains Mono", monospace`;
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.fillText(`m = ${mass} kg`, x + w / 2, y - h + 25);

        // Ruedas
        const w1X = x + Math.max(11, w * 0.21);
        const w2X = x + w - Math.max(11, w * 0.21);
        const wheelY = y - wheelR;

        [w1X, w2X].forEach((wx) => {
          ctx.fillStyle = isDark ? '#334155' : '#64748b';
          ctx.strokeStyle = isDark ? '#0284c7' : '#0369a1';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(wx, wheelY, wheelR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Rayo de rueda
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(wx, wheelY, 2.5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      };

      // Dibujar Carrito A y B
      drawCart(
        cartAX,
        groundY,
        cartW,
        cartH,
        'A',
        maKg,
        isDark ? 'rgba(56, 189, 248, 0.2)' : '#e0f2fe',
        '#0284c7'
      );

      drawCart(
        cartBX,
        groundY,
        cartW,
        cartH,
        'B',
        mbKg,
        isDark ? 'rgba(168, 85, 247, 0.2)' : '#f3e8ff',
        '#9333ea'
      );

      // Resorte helicoidal entre carrito A y carrito B (ubicado en la zona inferior del chasis)
      const springStartX = cartAX + cartW;
      const springEndX = cartBX;
      const springCenterY = groundY - wheelR - 10;
      const coils = 9;
      const coilRad = Math.max(8, Math.round(11 * sc));
      const springStep = (springEndX - springStartX) / (coils * 2);

      ctx.save();
      ctx.strokeStyle = currentDx > 0 ? (isDark ? '#fbbf24' : '#d97706') : isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(springStartX, springCenterY);
      ctx.lineTo(springStartX + springStep / 2, springCenterY);
      for (let i = 0; i < coils * 2; i++) {
        const sx = springStartX + springStep / 2 + i * springStep;
        const sy = i % 2 === 0 ? springCenterY - coilRad : springCenterY + coilRad;
        ctx.lineTo(sx, sy);
      }
      ctx.lineTo(springEndX, springCenterY);
      ctx.stroke();
      ctx.restore();

      // Cota de longitud del resorte L y compresión Δx
      ctx.save();
      const dimY = width < 460 ? Math.min(groundY - cartH - 36, height * 0.42) : Math.min(groundY - cartH - 14, springCenterY - 30);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(springStartX, dimY);
      ctx.lineTo(springEndX, dimY);
      ctx.stroke();

      // Flechitas de cota
      ctx.beginPath();
      ctx.moveTo(springStartX + 4, dimY - 3);
      ctx.lineTo(springStartX, dimY);
      ctx.lineTo(springStartX + 4, dimY + 3);
      ctx.moveTo(springEndX - 4, dimY - 3);
      ctx.lineTo(springEndX, dimY);
      ctx.lineTo(springEndX - 4, dimY + 3);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.font = `bold ${width < 460 ? 9.5 : 10}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(
        width < 460
          ? `L=${(currentSpringLength * 100).toFixed(0)}cm (Δx=${(currentDx * 100).toFixed(0)}cm)`
          : `L = ${(currentSpringLength * 100).toFixed(0)} cm (Δx = ${(currentDx * 100).toFixed(0)} cm)`,
        (springStartX + springEndX) / 2,
        dimY - 8
      );
      ctx.restore();

      // Vector Fuerza Externa F = 50 N aplicada sobre A hacia la derecha
      drawVectorArrow(
        ctx,
        cartAX - forceArrowLen,
        springCenterY,
        cartAX,
        springCenterY,
        '#ef4444',
        `F = ${forceN} N`,
        { labelPosition: 'above', labelOffset: 24 }
      );

      // Si el resorte está comprimido, dibujar vectores de fuerza elástica escalonados sin solape
      if (springForceFe > 0) {
        const feLen = Math.min(Math.round(52 * sc), Math.max(16, springForceFe * 1.3 * sc));
        // Sobre A: resorte empuja hacia la izquierda (etiqueta debajo de la mesa/ruedas)
        drawVectorArrow(
          ctx,
          springStartX,
          springCenterY,
          springStartX - feLen,
          springCenterY,
          '#f59e0b',
          `F_e = ${springForceFe.toFixed(0)} N`,
          { labelPosition: 'below', labelOffset: 24 }
        );

        // Sobre B: resorte empuja hacia la derecha (etiqueta nivel 2 debajo para no tocar a F_e de A)
        drawVectorArrow(
          ctx,
          springEndX,
          springCenterY,
          springEndX + feLen,
          springCenterY,
          '#f59e0b',
          `F_e = ${springForceFe.toFixed(0)} N`,
          { labelPosition: 'below', labelOffset: 48 }
        );
      }

      // =======================================================================
      // CARRIL CINEMÁTICO DEDICADO SUPERIOR (REGLA DE ORO #5: DESACOPLADO DEL CUERPO)
      // =======================================================================
      const trackY = height * 0.19;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(30, trackY);
      ctx.lineTo(width - 30, trackY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${width < 460 ? 8.5 : 10}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(
        width < 460
          ? 'CARRIL DE ACELERACIONES (DESACOPLADO)'
          : 'CARRIL CINEMÁTICO DE ACELERACIONES (DESACOPLADO DE CUERPOS)',
        width / 2,
        trackY - 20
      );

      // Vector aA en carril cinemático DEBAJO de la línea del carril para nunca tocar el título
      const trackAX = cartAX + cartW / 2;
      const accelALen = Math.min(85, Math.max(15, accelA * 6));
      drawVectorArrow(
        ctx,
        trackAX,
        trackY,
        trackAX + accelALen,
        trackY,
        '#0284c7',
        `a_A = ${accelA.toFixed(2)} m/s²`,
        { labelPosition: 'below', labelOffset: 14 }
      );

      // Vector aB en carril cinemático DEBAJO de la línea del carril
      const trackBX = cartBX + cartW / 2;
      if (accelB > 0.05) {
        const accelBLen = Math.min(85, Math.max(15, accelB * 6));
        drawVectorArrow(
          ctx,
          trackBX,
          trackY,
          trackBX + accelBLen,
          trackY,
          '#9333ea',
          `a_B = ${accelB.toFixed(2)} m/s²`,
          { labelPosition: 'below', labelOffset: 14 }
        );
      } else {
        // En reposo instantáneo inicial
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('a_B = 0 m/s²', trackBX, trackY + 18);
        ctx.beginPath();
        ctx.arc(trackBX, trackY, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#9333ea';
        ctx.fill();
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS / EJES CANÓNICOS (ESCALADO Y CERO SOLAPES)
      // =======================================================================
      const dclCenterY = height * 0.58;
      const sc = Math.min(1, width / 560);
      const blockW = Math.max(46, Math.round(68 * sc));
      const blockH = Math.round(50 * sc);

      // Carrito A aislado a la izquierda y Carrito B a la derecha
      const dclAX = width < 420 ? width * 0.27 : width * 0.28;
      const dclBX = width < 420 ? width * 0.73 : width * 0.72;

      // Dibujar Ejes Canónicos tenues en el fondo de cada cuerpo
      [dclAX, dclBX].forEach((cx, idx) => {
        ctx.save();
        ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 3]);
        // Eje X
        ctx.beginPath();
        ctx.moveTo(cx - 88 * sc, dclCenterY);
        ctx.lineTo(cx + 88 * sc, dclCenterY);
        ctx.stroke();
        // Eje Y
        ctx.beginPath();
        ctx.moveTo(cx, dclCenterY - 82 * sc);
        ctx.lineTo(cx, dclCenterY + 82 * sc);
        ctx.stroke();
        ctx.restore();

        // Título bien separado por encima de la punta de N_A / N_B
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = `bold ${width < 420 ? 11 : 13}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(
          idx === 0 ? `DCL: Carrito A (${maKg} kg)` : `DCL: Carrito B (${mbKg} kg)`,
          cx,
          dclCenterY - 135
        );
      });

      // --- CUERPO A AISLADO ---
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dclAX - blockW / 2, dclCenterY - blockH / 2, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0369a1';
      ctx.font = `bold ${width < 420 ? 10 : 12}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(width < 420 ? 'A' : 'Cuerpo A', dclAX, dclCenterY + 4);
      ctx.restore();

      // Fuerzas de A:
      const fArrowScale = sc;
      // Normal NA (arriba, 40 N)
      drawVectorArrow(
        ctx,
        dclAX,
        dclCenterY - blockH / 2,
        dclAX,
        dclCenterY - blockH / 2 - 48 * sc,
        '#10b981',
        'N_A = 40 N',
        { labelPosition: 'end', labelOffset: 14 }
      );
      // Peso PA (abajo, 40 N)
      drawVectorArrow(
        ctx,
        dclAX,
        dclCenterY + blockH / 2,
        dclAX,
        dclCenterY + blockH / 2 + 48 * sc,
        '#ef4444',
        'P_A = 40 N',
        { labelPosition: 'end', labelOffset: 14 }
      );
      // Fuerza externa F = 50 N hacia la derecha
      drawVectorArrow(
        ctx,
        dclAX + blockW / 2,
        dclCenterY,
        dclAX + blockW / 2 + 56 * fArrowScale,
        dclCenterY,
        '#ef4444',
        `F = ${forceN} N`,
        { labelPosition: 'end', labelOffset: 14 }
      );
      // Fuerza elástica Fe hacia la izquierda (si está comprimido)
      if (springForceFe > 0) {
        const feLen = Math.min(58, Math.max(18, springForceFe * 1.4)) * sc;
        drawVectorArrow(
          ctx,
          dclAX - blockW / 2,
          dclCenterY,
          dclAX - blockW / 2 - feLen,
          dclCenterY,
          '#f59e0b',
          `F_e = ${springForceFe.toFixed(0)} N`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }

      // --- CUERPO B AISLADO ---
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : '#f3e8ff';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dclBX - blockW / 2, dclCenterY - blockH / 2, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#7e22ce';
      ctx.font = `bold ${width < 420 ? 10 : 12}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(width < 420 ? 'B' : 'Cuerpo B', dclBX, dclCenterY + 4);
      ctx.restore();

      // Fuerzas de B:
      // Normal NB (arriba, 60 N)
      drawVectorArrow(
        ctx,
        dclBX,
        dclCenterY - blockH / 2,
        dclBX,
        dclCenterY - blockH / 2 - 58 * sc,
        '#10b981',
        'N_B = 60 N',
        { labelPosition: 'end', labelOffset: 14 }
      );
      // Peso PB (abajo, 60 N)
      drawVectorArrow(
        ctx,
        dclBX,
        dclCenterY + blockH / 2,
        dclBX,
        dclCenterY + blockH / 2 + 58 * sc,
        '#ef4444',
        'P_B = 60 N',
        { labelPosition: 'end', labelOffset: 14 }
      );
      // Fuerza elástica Fe hacia la derecha
      if (springForceFe > 0) {
        const feLen = Math.min(58, Math.max(18, springForceFe * 1.4)) * sc;
        drawVectorArrow(
          ctx,
          dclBX + blockW / 2,
          dclCenterY,
          dclBX + blockW / 2 + feLen,
          dclCenterY,
          '#f59e0b',
          `F_e = ${springForceFe.toFixed(0)} N`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }

      // Carril superior desacoplado de aceleración en DCL
      const dclTrackY = height * 0.14;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(40, dclTrackY);
      ctx.lineTo(width - 40, dclTrackY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${width < 460 ? 8.5 : 10}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(
        width < 460
          ? 'CARRIL EXTERIOR (ACELERACIONES)'
          : 'CARRIL EXTERIOR: ACELERACIONES CINEMÁTICAS (CERO VECTOR SOBRE EL DCL)',
        width / 2,
        dclTrackY - 18
      );

      const dclALen = Math.min(80, Math.max(15, accelA * 6)) * sc;
      drawVectorArrow(
        ctx,
        dclAX,
        dclTrackY,
        dclAX + dclALen,
        dclTrackY,
        '#0284c7',
        `a_A = ${accelA.toFixed(2)} m/s²`,
        { labelPosition: 'below', labelOffset: 14 }
      );

      if (accelB > 0.05) {
        const dclBLen = Math.min(80, Math.max(15, accelB * 6)) * sc;
        drawVectorArrow(
          ctx,
          dclBX,
          dclTrackY,
          dclBX + dclBLen,
          dclTrackY,
          '#9333ea',
          `a_B = ${accelB.toFixed(2)} m/s²`,
          { labelPosition: 'below', labelOffset: 14 }
        );
      } else {
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('a_B = 0 m/s²', dclBX, dclTrackY + 18);
      }
      ctx.restore();
    }
  }, [activeState, compressionM, currentSpringLength, currentDx, springForceFe, accelA, accelB, forceN, maKg, mbKg, kNm, l0M, isPlaying, animTime, viewMode, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Controles superiores: Selector de Estados, Modos y Telemetría */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase mr-1">
            Estados:
          </span>
          <button
            type="button"
            onClick={() => selectState('a')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeState === 'a'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            a) Inicial (t = 0)
          </button>
          <button
            type="button"
            onClick={() => selectState('b')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeState === 'b'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            b) Comprimido a 30 cm
          </button>
          <button
            type="button"
            onClick={() => selectState('c')}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeState === 'c'
                ? 'bg-[#0066cc] text-white shadow-xs'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            c) a_A = a_B = 5 m/s²
          </button>
        </div>

        {/* Conmutador Vista y Telemetría */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            {viewMode === 'real' ? 'Ver DCL Aislado' : 'Ver Montaje 1:1'}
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
            {isPlaying ? 'Pausar' : 'Animar'}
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

      {/* Control interactivo de compresión */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Sliders className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Compresión Δx:</span>
        <input
          type="range"
          min="0"
          max="0.35"
          step="0.01"
          value={compressionM}
          onChange={(e) => {
            setActiveState('custom');
            setCompressionM(parseFloat(e.target.value));
          }}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-20 text-right">
          {(compressionM * 100).toFixed(0)} cm (L = {(currentSpringLength * 100).toFixed(0)} cm)
        </span>
      </div>

      {/* Contenedor Canvas Altura Garantizada */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-slate-900 shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría debajo del lienzo (cero superposición) */}
      {showHud && (
        <div className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs space-y-2 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <span className="font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" /> Telemetría Dinámica
            </span>
            <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase">
              {activeState === 'custom' ? 'Modo Libre' : `Caso (${activeState})`}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            <div>
              <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Fuerza Externa F</span>
              <span className="font-bold text-red-600 dark:text-red-400">{forceN} N</span>
            </div>
            <div>
              <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Deformación Δx</span>
              <span className="font-bold text-amber-600 dark:text-amber-300">{(currentDx * 100).toFixed(1)} cm</span>
            </div>
            <div>
              <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Fuerza Elástica F_e</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{springForceFe.toFixed(1)} N</span>
            </div>
            <div>
              <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Aceleración Carrito A</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">{accelA.toFixed(2)} m/s²</span>
            </div>
            <div>
              <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Aceleración Carrito B</span>
              <span className="font-bold text-purple-600 dark:text-purple-400">{accelB.toFixed(2)} m/s²</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
