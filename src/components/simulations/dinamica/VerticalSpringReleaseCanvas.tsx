import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { VerticalSpringReleaseSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Play, Pause, Activity } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface VerticalSpringReleaseCanvasProps {
  config?: VerticalSpringReleaseSimulationConfig;
}

export const VerticalSpringReleaseCanvas: React.FC<VerticalSpringReleaseCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos del problema 37
  const weightN = config?.weightN ?? 12; // 12 N
  const l0M = config?.l0M ?? 0.4; // 0.4 m (40 cm)
  const lEquilM = config?.lEquilM ?? 0.7; // 0.7 m (70 cm)
  const kNm = config?.k ?? 40; // 40 N/m
  const g = 10; // 10 m/s^2
  const massKg = weightN / g; // 1.2 kg

  // Estados canónicos
  // a: Equilibrio estático (L = 0.7 m, dx = 0.3 m, a = 0)
  // b: Elevado 20 cm respecto a equilibrio (L = 0.5 m, dx = 0.1 m, a = 20/3 m/s^2 abajo)
  // c: Aceleración a = g hacia arriba (Fe = 24 N, dx = 0.6 m, L = 1.0 m)
  const [activeState, setActiveState] = useState<'a' | 'b' | 'c' | 'custom'>('a');
  const [currentLengthM, setCurrentLengthM] = useState<number>(0.7); // Longitud total L

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [animTime, setAnimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Frecuencia angular de oscilación libre omega = sqrt(k / m) = sqrt(40 / 1.2) = sqrt(100/3) ~ 5.77 rad/s
  const omega = Math.sqrt(kNm / massKg);

  const selectState = (state: 'a' | 'b' | 'c') => {
    setActiveState(state);
    setIsPlaying(false);
    setAnimTime(0);
    if (state === 'a') {
      setCurrentLengthM(0.7); // Equilibrio
    } else if (state === 'b') {
      setCurrentLengthM(0.5); // Elevado 20 cm (L = 0.7 - 0.2 = 0.5 m)
    } else if (state === 'c') {
      setCurrentLengthM(1.0); // a = g hacia arriba (dx = 0.6 m, L = 0.4 + 0.6 = 1.0 m)
    }
  };

  // En caso de animación si se suelta desde 'b'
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

  // Dinámica física
  // Si está oscilando desde el punto inicial L_init = 0.5 m, la amplitud es A = 0.2 m
  // y(t) = - A * cos(omega * t) medido desde el equilibrio (L_eq = 0.7 m)
  const effectiveLengthM = isPlaying && activeState === 'b'
    ? lEquilM - 0.2 * Math.cos(omega * animTime)
    : currentLengthM;

  const elongationM = effectiveLengthM - l0M; // dx respecto de L0
  const springForceN = kNm * Math.max(0, elongationM); // Fe = k * dx hacia arriba
  // Eje vertical hacia abajo positivo: P - Fe = m * a => a = (P - Fe) / m
  // o si eje hacia arriba: Fe - P = m * a_up => a_up = (Fe - P) / m
  const netForceUpN = springForceN - weightN;
  const accelUpMs2 = netForceUpN / massKg;
  const accelDownMs2 = -accelUpMs2;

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
      // MODO 1: MONTAJE FÍSICO 1:1 - TECHO, REGLA GRADUADA, RESORTE Y CUERPO
      // =======================================================================
      const ceilingY = 55;
      const springCenterX = isCompact ? width * 0.42 : width * 0.38;
      const rulerX = isCompact ? width * 0.22 : width * 0.16;

      // Escala métrica vertical: 1.0 m = 320 px => 320 px/m
      const pxPerM = 320;
      const l0Px = l0M * pxPerM; // 0.4 m = 128 px
      const lEquilPx = lEquilM * pxPerM; // 0.7 m = 224 px
      const currentLPx = effectiveLengthM * pxPerM;

      const bodyY = ceilingY + currentLPx;
      const bodyRadius = 24;

      // 1. Techo rígido con rayado
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(rulerX - 20, ceilingY);
      ctx.lineTo(width * 0.65, ceilingY);
      ctx.stroke();

      for (let x = rulerX - 20; x <= width * 0.65; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, ceilingY);
        ctx.lineTo(x + 10, ceilingY - 12);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Regla Graduada Vertical a la izquierda
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rulerX, ceilingY);
      ctx.lineTo(rulerX, ceilingY + 1.1 * pxPerM);
      ctx.stroke();

      // Marcas de la regla (cada 10 cm = 0.1 m = 32 px)
      for (let m = 0; m <= 1.1; m += 0.1) {
        const markY = ceilingY + m * pxPerM;
        const isMajor = Math.round(m * 10) % 2 === 0;
        const markLen = isMajor ? 14 : 8;

        ctx.beginPath();
        ctx.moveTo(rulerX - markLen, markY);
        ctx.lineTo(rulerX, markY);
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${(m * 100).toFixed(0)} cm`, rulerX - markLen - 4, markY + 3);
      }
      ctx.restore();

      // Líneas de referencia punteadas notables
      const drawRefLine = (yPos: number, label: string, color: string) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(rulerX, yPos);
        ctx.lineTo(springCenterX + (isCompact ? 30 : 70), yPos);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.font = `bold ${isCompact ? 9 : 9.5}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(label, springCenterX + (isCompact ? 34 : 75), yPos + 3);
        ctx.restore();
      };

      // Línea L0 (40 cm)
      drawRefLine(
        ceilingY + l0Px,
        isCompact ? 'L₀ = 40 cm' : 'L₀ = 40 cm (longitud natural)',
        isDark ? '#38bdf8' : '#0284c7'
      );
      // Línea Leq (70 cm)
      drawRefLine(
        ceilingY + lEquilPx,
        isCompact ? 'L(eq) = 70 cm' : 'L(eq) = 70 cm (equilibrio estático)',
        isDark ? '#10b981' : '#059669'
      );

      // 3. Resorte Helicoidal Vertical (de ceilingY a bodyY)
      const springLengthPx = bodyY - ceilingY;
      const coils = 12;
      const coilRad = 16;
      const stepY = springLengthPx / (coils * 2);

      ctx.save();
      ctx.strokeStyle = elongationM > 0.4 ? '#ef4444' : isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(springCenterX, ceilingY);
      ctx.lineTo(springCenterX, ceilingY + stepY / 2);
      for (let i = 0; i < coils * 2; i++) {
        const sy = ceilingY + stepY / 2 + i * stepY;
        const sx = i % 2 === 0 ? springCenterX - coilRad : springCenterX + coilRad;
        ctx.lineTo(sx, sy);
      }
      ctx.lineTo(springCenterX, bodyY);
      ctx.stroke();
      ctx.restore();

      // 4. Cuerpo suspendido esférico / cilíndrico
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(springCenterX, bodyY + bodyRadius, bodyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#78350f';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${massKg} kg`, springCenterX, bodyY + bodyRadius + 4);
      ctx.restore();

      // 5. Vectores de Fuerzas sobre el cuerpo en el montaje
      // Fuerza elástica Fe hacia arriba
      if (springForceN > 0) {
        const feArrowLen = Math.min(80, Math.max(16, springForceN * 3));
        drawVectorArrow(
          ctx,
          springCenterX,
          bodyY,
          springCenterX,
          bodyY - feArrowLen,
          '#0284c7',
          `F_e = ${springForceN.toFixed(1)} N`,
          { labelPosition: 'left', labelOffset: 12 }
        );
      }

      // Peso P = 12 N hacia abajo
      const weightArrowLen = Math.min(80, weightN * 3);
      drawVectorArrow(
        ctx,
        springCenterX,
        bodyY + bodyRadius * 2,
        springCenterX,
        bodyY + bodyRadius * 2 + weightArrowLen,
        '#ef4444',
        `P = ${weightN} N`,
        { labelPosition: 'left', labelOffset: 12 }
      );

      // =======================================================================
      // CARRIL CINEMÁTICO LATERAL EXTERIOR (REGLA DE ORO #5: DESACOPLADO)
      // =======================================================================
      const lateralTrackX = isCompact ? width * 0.85 : width * 0.78;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lateralTrackX, ceilingY);
      ctx.lineTo(lateralTrackX, ceilingY + 1.1 * pxPerM);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      if (isCompact) {
        ctx.textAlign = 'right';
        ctx.fillText('CARRIL a', width - 10, ceilingY - 14);
      } else {
        ctx.textAlign = 'center';
        ctx.fillText('CARRIL CINEMÁTICO EXTERIOR', lateralTrackX, ceilingY - 14);
      }

      // Vector Aceleración resultante en carril lateral
      const trackBodyY = bodyY + bodyRadius;
      if (Math.abs(accelUpMs2) > 0.1) {
        const accelArrowLen = Math.min(90, Math.max(18, Math.abs(accelUpMs2) * 7));
        const targetTrackY = accelUpMs2 > 0 ? trackBodyY - accelArrowLen : trackBodyY + accelArrowLen;
        const labelText = accelUpMs2 > 0
          ? (isCompact ? `a=${accelUpMs2.toFixed(1)}↑` : `a = ${accelUpMs2.toFixed(2)} m/s² (↑)`)
          : (isCompact ? `a=${accelDownMs2.toFixed(1)}↓` : `a = ${accelDownMs2.toFixed(2)} m/s² (↓)`);
        const accelColor = accelUpMs2 > 0 ? '#10b981' : '#f97316';

        drawVectorArrow(
          ctx,
          lateralTrackX,
          trackBodyY,
          lateralTrackX,
          targetTrackY,
          accelColor,
          labelText,
          { labelPosition: isCompact ? 'left' : 'right', labelOffset: isCompact ? 10 : 14 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        if (isCompact) {
          ctx.textAlign = 'right';
          ctx.fillText('a = 0 (Eq.)', lateralTrackX - 8, trackBodyY + 4);
        } else {
          ctx.textAlign = 'left';
          ctx.fillText('a = 0 m/s² (Equilibrio)', lateralTrackX + 10, trackBodyY + 4);
        }
        ctx.beginPath();
        ctx.arc(lateralTrackX, trackBodyY, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DESACOPLADO CON EJES CANÓNICOS
      // =======================================================================
      const dclCenterX = isCompact ? width * 0.36 : width * 0.45;
      const dclCenterY = height * 0.52;
      const bodyRadius = 28;

      // Ejes canónicos
      ctx.save();
      ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      // Eje X
      ctx.beginPath();
      ctx.moveTo(Math.max(12, dclCenterX - (isCompact ? 85 : 110)), dclCenterY);
      ctx.lineTo(Math.min(width - 12, dclCenterX + (isCompact ? 85 : 110)), dclCenterY);
      ctx.stroke();
      // Eje Y
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - 140);
      ctx.lineTo(dclCenterX, dclCenterY + 140);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('+Y (arriba)', dclCenterX + 10, dclCenterY - 142);
      ctx.fillText('+X', dclCenterX + (isCompact ? 68 : 100), dclCenterY - 8);
      ctx.restore();

      // Título DCL arriba del diagrama
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = `bold ${width < 420 ? 11 : 13}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('DCL: Cuerpo Suspendido (m = 1,2 kg)', width / 2, 24);

      // Cuerpo circular aislado
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, bodyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#78350f';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Cuerpo', dclCenterX, dclCenterY - 2);
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`${massKg} kg`, dclCenterX, dclCenterY + 12);
      ctx.restore();

      // Vector Fuerza Elástica Fe hacia arriba (rótulo a la izquierda para no tocar '+Y (arriba)' ni el título)
      if (springForceN > 0) {
        const feLen = Math.min(92, Math.max(25, springForceN * 3.5));
        drawVectorArrow(
          ctx,
          dclCenterX,
          dclCenterY - bodyRadius,
          dclCenterX,
          dclCenterY - bodyRadius - feLen,
          '#0284c7',
          `F_e = ${springForceN.toFixed(1)} N`,
          { labelPosition: 'left', labelOffset: 12 }
        );
      }

      // Vector Peso P = 12 N hacia abajo
      const pLen = Math.min(96, weightN * 3.8);
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY + bodyRadius,
        dclCenterX,
        dclCenterY + bodyRadius + pLen,
        '#ef4444',
        `P = ${weightN} N`,
        { labelPosition: 'left', labelOffset: 12 }
      );

      // Carril lateral cinemático exterior en DCL (adaptado a móvil)
      const dclTrackX = isCompact ? width * 0.80 : width * 0.78;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(dclTrackX, dclCenterY - 115);
      ctx.lineTo(dclTrackX, dclCenterY + 115);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      if (isCompact) {
        ctx.textAlign = 'right';
        ctx.fillText('CARRIL a', width - 10, dclCenterY - 142);
      } else {
        ctx.textAlign = 'center';
        ctx.fillText('CARRIL EXTERIOR', dclTrackX, dclCenterY - 142);
      }

      if (Math.abs(accelUpMs2) > 0.1) {
        const aLen = Math.min(90, Math.max(20, Math.abs(accelUpMs2) * 8));
        const aTargetY = accelUpMs2 > 0 ? dclCenterY - aLen : dclCenterY + aLen;
        const aColor = accelUpMs2 > 0 ? '#10b981' : '#f97316';
        const aText = accelUpMs2 > 0 ? `a = ${accelUpMs2.toFixed(2)} m/s²` : `a = ${accelDownMs2.toFixed(2)} m/s²`;
        drawVectorArrow(
          ctx,
          dclTrackX,
          dclCenterY,
          dclTrackX,
          aTargetY,
          aColor,
          aText,
          { labelPosition: isCompact ? 'left' : 'end', labelOffset: isCompact ? 10 : 14 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        if (isCompact) {
          ctx.textAlign = 'right';
          ctx.fillText('a = 0 (Eq.)', width - 10, dclCenterY + 4);
        } else {
          ctx.textAlign = 'left';
          ctx.fillText('a = 0 (Equilibrio)', dclTrackX + 10, dclCenterY + 4);
        }
      }
      ctx.restore();
    }
  }, [activeState, currentLengthM, effectiveLengthM, elongationM, springForceN, netForceUpN, accelUpMs2, accelDownMs2, weightN, massKg, kNm, l0M, lEquilM, isPlaying, animTime, viewMode, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Selector superior de los 3 estados */}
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
            a) Equilibrio Estático (L = 70 cm)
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
            b) Elevado 20 cm (L = 50 cm)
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
            c) a = g hacia arriba (L = 100 cm)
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
          {activeState === 'b' && (
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-500" /> : <Play className="w-3.5 h-3.5 text-emerald-500" />}
              {isPlaying ? 'Pausar' : 'Soltar'}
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

      {/* Slider continuo de longitud L */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Sliders className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Longitud Total L:</span>
        <input
          type="range"
          min="0.3"
          max="1.1"
          step="0.01"
          value={currentLengthM}
          onChange={(e) => {
            setActiveState('custom');
            setCurrentLengthM(parseFloat(e.target.value));
          }}
          className="flex-1 accent-[#0066cc] dark:accent-amber-400 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-24 text-right">
          {(currentLengthM * 100).toFixed(0)} cm (Δx = {(elongationM * 100).toFixed(0)} cm)
        </span>
      </div>

      {/* Contenedor Canvas Altura Garantizada */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-slate-900 shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría debajo del lienzo para cero superposición sobre el carril exterior */}
      {showHud && (
        <div className="p-3 rounded-xl bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-2 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-1.5">
            <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" /> Telemetría Vertical
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">
              {activeState === 'custom' ? 'Modo Continuo' : `Estado (${activeState})`}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Longitud Natural L₀</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">{(l0M * 100).toFixed(0)} cm</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Longitud Actual L</span>
              <span className="font-bold text-amber-600 dark:text-amber-300">{(effectiveLengthM * 100).toFixed(1)} cm</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Elongación Δx</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{(elongationM * 100).toFixed(1)} cm</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Fuerza Elástica F_e</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">{springForceN.toFixed(1)} N (↑)</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Peso P = m·g</span>
              <span className="font-bold text-red-600 dark:text-red-400">{weightN} N (↓)</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Aceleración a</span>
              <span
                className={`font-bold ${
                  accelUpMs2 > 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : accelDownMs2 > 0
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {Math.abs(accelUpMs2) < 0.05
                  ? '0.00 m/s² (Equilibrio)'
                  : accelUpMs2 > 0
                  ? `${accelUpMs2.toFixed(2)} m/s² (↑)`
                  : `${accelDownMs2.toFixed(2)} m/s² (↓)`}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
