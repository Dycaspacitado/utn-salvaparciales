import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { ParachuteTerminalVelocityViscositySimulationConfig } from '@/types/exercise';

interface Props {
  config?: ParachuteTerminalVelocityViscositySimulationConfig;
}

export const ParachuteTerminalVelocityViscosityCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeS, setTimeS] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical parameters:
  // Weight P = 700 N (m = 70 kg)
  // Terminal velocity vL = 7 m/s
  // At terminal velocity: P = Fv = kv * vL => kv = P / vL = 700 / 7 = 100 N s / m
  // Tau = m / kv = 70 / 100 = 0.7 s
  // v(t) = vL * (1 - exp(-t / tau))
  const P = 700; // N
  const m = 70; // kg
  const kv = 100; // N s / m
  const vL = 7.0; // m/s
  const tau = m / kv; // 0.7 s

  const currentV = vL * (1 - Math.exp(-timeS / tau));
  const currentFv = kv * currentV;
  const currentA = (P - currentFv) / m; // m/s^2 downwards

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeS(0);
  };

  const handleJumpToTerminal = () => {
    setTimeS(4.0); // 4s >> 0.7s (steady state)
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        setTimeS((prev) => prev + dt);
      }
      animationRef.current = requestAnimationFrame(animate);
    },
    [isPlaying]
  );

  useEffect(() => {
    if (!isPlaying) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      lastTimeRef.current = null;
      return;
    }
    lastTimeRef.current = null;
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [isPlaying, animate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const isCompact = rect.width > 0 && rect.width < 620;
    let width = 800;
    let height = 520;
    if (isCompact) {
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height > 0 ? rect.height : 540;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
      ctx.fillRect(0, 0, width, height);
    } else {
      fitLogicalViewport(ctx, canvas, width, height, isDark ? '#0d1117' : '#f8fafc');
    }
    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const sceneBottom = isCompact && showHud ? height - 162 : height;
    const centerX = isCompact ? width / 2 : width * 0.44;
    const centerY = isCompact ? sceneBottom * 0.45 : height * 0.48;
    // Skydiver vertical position: looped descent
    const skydiverY = isCompact
      ? 95 + ((timeS * currentV * 18) % Math.max(80, sceneBottom - 180))
      : 160 + ((timeS * currentV * 18) % (height - 240));

    if (viewMode === 'physical') {
      // Clouds / Atmosphere background lines
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
      ctx.lineWidth = 1.5;
      for (let y = 60; y < height; y += 80) {
        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(width * 0.8, y);
        ctx.stroke();
      }
      ctx.restore();

      // Parachute Canopy
      ctx.save();
      const canopyW = 100;
      const canopyH = 45;
      const canopyX = centerX;
      const canopyY = skydiverY - 65;

      ctx.beginPath();
      ctx.arc(canopyX, canopyY, canopyW / 2, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Parachute lines
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#64748b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(canopyX - canopyW / 2, canopyY);
      ctx.lineTo(centerX, skydiverY - 10);
      ctx.moveTo(canopyX - canopyW / 4, canopyY);
      ctx.lineTo(centerX, skydiverY - 10);
      ctx.moveTo(canopyX + canopyW / 4, canopyY);
      ctx.lineTo(centerX, skydiverY - 10);
      ctx.moveTo(canopyX + canopyW / 2, canopyY);
      ctx.lineTo(centerX, skydiverY - 10);
      ctx.stroke();
      ctx.restore();

      // Skydiver Body
      ctx.save();
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(centerX, skydiverY, 8, 0, Math.PI * 2); // Head
      ctx.fill();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillRect(centerX - 4, skydiverY + 8, 8, 16); // Body
      ctx.restore();

      // Forces on Skydiver:
      // Weight P downwards (constant 700 N)
      drawVectorArrow(
        ctx,
        centerX,
        skydiverY + 24,
        centerX,
        skydiverY + 95,
        isDark ? '#ec4899' : '#be185d',
        'P = 700 N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Viscous Force Fv upwards (proportional to speed kv * v)
      const fvArrowLen = Math.min(85, (currentFv / 700) * 70);
      drawVectorArrow(
        ctx,
        centerX,
        canopyY,
        centerX,
        canopyY - fvArrowLen,
        isDark ? '#38bdf8' : '#0284c7',
        `Fv = ${currentFv.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Kinematic speed in decoupled side lane
      drawVectorArrow(
        ctx,
        centerX + 55,
        skydiverY,
        centerX + 55,
        skydiverY + (currentV / 7) * 45,
        isDark ? '#10b981' : '#059669',
        `v = ${currentV.toFixed(2)} m/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL Canónico de Cátedra
      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Canónico del Paracaidista en Régimen Viscoso', centerX, 50);

      // Vertical Axis Y
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - 140);
      ctx.lineTo(centerX, centerY + 140);
      ctx.stroke();

      ctx.font = '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText('+Y (Arriba)', centerX + 15, centerY - 130);

      // Body particle at origin
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 11, 0, Math.PI * 2);
      ctx.fill();

      // Force: Weight P downwards
      drawVectorArrow(
        ctx,
        centerX,
        centerY,
        centerX,
        centerY + 95,
        isDark ? '#ec4899' : '#be185d',
        'P = 700 N (hacia abajo)',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Force: Viscous Drag Fv upwards
      drawVectorArrow(
        ctx,
        centerX,
        centerY,
        centerX,
        centerY - 95,
        isDark ? '#38bdf8' : '#0284c7',
        `Fv = kv·v = ${(kv * vL).toFixed(0)} N (hacia arriba)`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // In steady state: a = 0
      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = isCompact ? '9.5px sans-serif' : '11px sans-serif';
      ctx.fillText('Condición de Velocidad Límite Constante (a = 0):', centerX, centerY + (isCompact ? 98 : 125));
      ctx.fillText(
        isCompact
          ? 'P = kv·vL ⇒ kv = 700 N / 7 m/s = 100 N·s/m'
          : 'ΣFy = P - Fv = 0  ⇒  P = kv · vL  ⇒  kv = P / vL = 700 N / (7 m/s) = 100 N·s/m',
        centerX,
        centerY + (isCompact ? 116 : 145)
      );
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 285;
      const hudH = isCompact ? 144 : 175;
      const hudX = isCompact ? 10 : width - hudW - 20;
      const hudY = isCompact ? height - hudH - 10 : 20;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 11px sans-serif' : 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Telemetría de Caída Viscosa', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`Peso P: ${P} N (70 kg) | v: ${currentV.toFixed(2)} m/s`, hudX + 12, hudY + 40);
        ctx.fillText(`Fv: ${currentFv.toFixed(1)} N | a: ${currentA.toFixed(2)} m/s²`, hudX + 12, hudY + 58);
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`kv = ${kv} N·s/m`, hudX + 12, hudY + 84);
        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon: kv = 100 N·s/m | Problema 75 UTN FRBA', hudX + 12, hudY + 112);
      } else {
        ctx.fillText(`Peso P: ${P} N (m = 70 kg)`, hudX + 14, hudY + 44);
        ctx.fillText(`Velocidad actual: ${currentV.toFixed(2)} m/s`, hudX + 14, hudY + 64);
        ctx.fillText(`Fuerza viscosa Fv: ${currentFv.toFixed(1)} N`, hudX + 14, hudY + 84);
        ctx.fillText(`Aceleración a: ${currentA.toFixed(2)} m/s²`, hudX + 14, hudY + 104);

        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(`kv = ${kv} N·s/m`, hudX + 14, hudY + 128);

        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.font = '10px sans-serif';
        ctx.fillText('Respuesta canónica oficial: kv = 100 N s / m', hudX + 14, hudY + 150);
        ctx.fillText('Guía UTN FRBA: Pág. 18 y 42 (Problema 75)', hudX + 14, hudY + 166);
      }
      ctx.restore();
    }  }, [theme, isDark, timeS, currentV, currentFv, currentA, showHud, viewMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode((prev) => (prev === 'physical' ? 'dcl' : 'physical'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'physical' ? 'Ver DCL Canónico' : 'Ver Caída 1:1'}
          </button>
          <button
            onClick={() => setShowHud((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            {showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          </button>
        </div>

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d0f12] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            onClick={handleJumpToTerminal}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors"
          >
            Saltar a Régimen Terminal (v = 7 m/s)
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-neutral-400 font-mono">
          t = {timeS.toFixed(1)} s | kv = P/vL = 100 N·s/m
        </div>
      </div>
    </div>
  );
};
