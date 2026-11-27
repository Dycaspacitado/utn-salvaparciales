import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { StokesFallingSphereViscositySimulationConfig } from '@/types/exercise';

interface Props {
  config?: StokesFallingSphereViscositySimulationConfig;
}

export const StokesFallingSphereViscosityCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeS, setTimeS] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical parameters (Canon pág. 3: |g| = 10 m/s²):
  // R = 5 mm = 0.005 m ; V = (4/3)·pi·R^3 = 5.236e-7 m^3
  // P = rho_e * V * g = 3.770e-2 N ; E = rho_l * V * g = 0.367e-2 N
  // fv = P - E = 3.40e-2 N (guía impresa con g = 9.8: 3.33e-2 N)
  // kv = fv / v = 7.56e-2 N·s/m (guía: 7.4e-2) ; eta = kv / (6*pi*R) = 0.80 N·s/m^2 (guía: 0.79)
  const gCanon = 10;
  const radiusM = 0.005;
  const volM3 = (4 / 3) * Math.PI * radiusM ** 3;
  const weightN = 7200 * volM3 * gCanon;
  const buoyantN = 700 * volM3 * gCanon;
  const fvMax = weightN - buoyantN;
  const vL = 0.45; // m/s
  const kvVal = fvMax / vL;
  const etaVal = kvVal / (6 * Math.PI * radiusM);
  const tau = 0.05; // s (fast terminal approach)

  const currentV = vL * (1 - Math.exp(-timeS / tau));
  const currentFv = fvMax * (currentV / vL);

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeS(0);
  };

  const handleJumpToTerminal = () => {
    setTimeS(0.5);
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

    const sceneBottom = isCompact && showHud ? height - 170 : height;
    const tubeCenterX = isCompact ? width * 0.44 : width * 0.38;
    const tubeTopY = isCompact ? 30 : 45;
    const tubeBottomY = isCompact ? sceneBottom - 34 : height - 55;
    const tubeW = isCompact ? 96 : 120;
    const tubeH = tubeBottomY - tubeTopY;

    // Sphere vertical motion looped
    const sphereRadiusPx = 16;
    const travelH = tubeH - 60;
    const sphereY = tubeTopY + 30 + ((timeS * currentV * 180) % travelH);

    if (viewMode === 'physical') {
      // Viscous Liquid Tube Container
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(224, 242, 254, 0.5)';
      ctx.fillRect(tubeCenterX - tubeW / 2, tubeTopY, tubeW, tubeH);

      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2.5;
      // Tube left, bottom and right walls
      ctx.beginPath();
      ctx.moveTo(tubeCenterX - tubeW / 2, tubeTopY);
      ctx.lineTo(tubeCenterX - tubeW / 2, tubeBottomY);
      ctx.lineTo(tubeCenterX + tubeW / 2, tubeBottomY);
      ctx.lineTo(tubeCenterX + tubeW / 2, tubeTopY);
      ctx.stroke();

      // Liquid meniscus line
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(tubeCenterX - tubeW / 2, tubeTopY + 10);
      ctx.lineTo(tubeCenterX + tubeW / 2, tubeTopY + 10);
      ctx.stroke();

      // Graduated scale marks
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9px monospace';
      ctx.textAlign = 'right';
      for (let y = tubeTopY + 20; y <= tubeBottomY - 20; y += 35) {
        ctx.beginPath();
        ctx.moveTo(tubeCenterX - tubeW / 2, y);
        ctx.lineTo(tubeCenterX - tubeW / 2 + 8, y);
        ctx.stroke();
      }

      ctx.fillText('Líquido viscoso', tubeCenterX + tubeW / 2 - 10, tubeTopY + 28);
      ctx.fillText('ρ = 0,7 g/cm³', tubeCenterX + tubeW / 2 - 10, tubeTopY + 42);
      ctx.restore();

      // Solid Sphere Body
      ctx.save();
      const gradSphere = ctx.createRadialGradient(tubeCenterX - 4, sphereY - 4, 3, tubeCenterX, sphereY, sphereRadiusPx);
      gradSphere.addColorStop(0, '#94a3b8');
      gradSphere.addColorStop(0.7, '#475569');
      gradSphere.addColorStop(1, '#1e293b');
      ctx.fillStyle = gradSphere;
      ctx.beginPath();
      ctx.arc(tubeCenterX, sphereY, sphereRadiusPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('R = 5mm', tubeCenterX, sphereY + 3);
      ctx.restore();

      // Vectors:
      // Weight P downwards
      drawVectorArrow(
        ctx,
        tubeCenterX,
        sphereY + sphereRadiusPx,
        tubeCenterX,
        sphereY + sphereRadiusPx + 65,
        isDark ? '#ec4899' : '#be185d',
        `P = ${(weightN * 100).toFixed(2).replace('.', ',')}·10⁻² N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Empuje E upwards (offset left)
      drawVectorArrow(
        ctx,
        tubeCenterX - 14,
        sphereY - sphereRadiusPx,
        tubeCenterX - 14,
        sphereY - sphereRadiusPx - 26,
        isDark ? '#60a5fa' : '#2563eb',
        `E = ${(buoyantN * 100).toFixed(2).replace('.', ',')}·10⁻² N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Viscous Force f_v upwards (offset right)
      const fvLen = (currentFv / fvMax) * 58;
      drawVectorArrow(
        ctx,
        tubeCenterX + 14,
        sphereY - sphereRadiusPx,
        tubeCenterX + 14,
        sphereY - sphereRadiusPx - fvLen,
        isDark ? '#38bdf8' : '#0284c7',
        `fv = ${(currentFv * 100).toFixed(2).replace('.', ',')}·10⁻² N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Velocity in external right lane
      drawVectorArrow(
        ctx,
        tubeCenterX + tubeW / 2 + 25,
        sphereY,
        tubeCenterX + tubeW / 2 + 25,
        sphereY + (currentV / vL) * 50,
        isDark ? '#10b981' : '#059669',
        `v = ${currentV.toFixed(2)} m/s`,
        { labelPosition: 'end', labelOffset: 14 }
      );
    } else {
      // DCL Canónico de Cátedra
      const dclCenterX = isCompact ? width / 2 : width * 0.38;
      const dclCenterY = isCompact ? sceneBottom * 0.45 : height * 0.50;

      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = isCompact ? 'bold 12px sans-serif' : 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Canónico de la Esfera en Caída Viscosa', dclCenterX, isCompact ? 26 : 50);

      // Vertical Axis Y
      const axisSpan = isCompact ? 95 : 140;
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - axisSpan);
      ctx.lineTo(dclCenterX, dclCenterY + axisSpan);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText('+Y (Arriba)', dclCenterX + 34, dclCenterY - axisSpan + 8);

      // Sphere particle
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, isCompact ? 12 : 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Weight P downwards
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX,
        dclCenterY + (isCompact ? 68 : 95),
        isDark ? '#ec4899' : '#be185d',
        `P = ρ_e · V · g = ${(weightN * 100).toFixed(2).replace('.', ',')} · 10⁻² N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Empuje E upwards (left offset)
      drawVectorArrow(
        ctx,
        dclCenterX - 18,
        dclCenterY,
        dclCenterX - 18,
        dclCenterY - (isCompact ? 26 : 32),
        isDark ? '#60a5fa' : '#2563eb',
        `E = ${(buoyantN * 100).toFixed(2).replace('.', ',')} · 10⁻² N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Viscous Force f_v upwards (right offset)
      drawVectorArrow(
        ctx,
        dclCenterX + 18,
        dclCenterY,
        dclCenterX + 18,
        dclCenterY - (isCompact ? 60 : 78),
        isDark ? '#38bdf8' : '#0284c7',
        `fv = 6πηRv = ${(fvMax * 100).toFixed(2).replace('.', ',')} · 10⁻² N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = isCompact ? '10px sans-serif' : '11px sans-serif';
      const eqY = isCompact ? sceneBottom - 36 : dclCenterY + 125;
      ctx.fillText('Equilibrio en Velocidad Uniforme (a = 0, g = 10 m/s²):', dclCenterX, eqY);
      ctx.fillText(`ΣFy = E + fv - P = 0  ⇒  fv = ${(fvMax * 100).toFixed(2).replace('.', ',')} · 10⁻² N`, dclCenterX, eqY + 18);
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 295;
      const hudH = isCompact ? 152 : 195;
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
      ctx.fillText('Telemetría de la Ley de Stokes', hudX + 12, hudY + 20);

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (isCompact) {
        ctx.fillText(`R = 5 mm | v = ${currentV.toFixed(2)} m/s`, hudX + 12, hudY + 40);
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.fillText(`a) fv = ${(fvMax * 100).toFixed(2).replace('.', ',')}·10⁻² N (guía 9,8: 3,33)`, hudX + 12, hudY + 58);
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.fillText(`b) kv = ${(kvVal * 100).toFixed(2).replace('.', ',')}·10⁻² N·s/m (guía: 7,4)`, hudX + 12, hudY + 76);
        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.fillText(`c) η = ${etaVal.toFixed(2).replace('.', ',')} N·s/m² (guía: 0,79)`, hudX + 12, hudY + 94);
        ctx.fillStyle = isDark ? '#cbd5e1' : '#64748b';
        ctx.font = '9.5px sans-serif';
        ctx.fillText('Canon g=10 vs guía impresa (g=9,8) | Prob. 76', hudX + 12, hudY + 120);
      } else {
        ctx.fillText(`Radio R: 5 mm (V = 5,24·10⁻⁷ m³)`, hudX + 14, hudY + 42);
        ctx.fillText(`Velocidad uniforme v: ${currentV.toFixed(2)} m/s`, hudX + 14, hudY + 60);

        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.fillText(`a) fv = ${(fvMax * 100).toFixed(2).replace('.', ',')} · 10⁻² N (guía 9,8: 3,33)`, hudX + 14, hudY + 82);

        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.fillText(`b) kv = ${(kvVal * 100).toFixed(2).replace('.', ',')} · 10⁻² N·s/m (guía: 7,4)`, hudX + 14, hudY + 104);

        ctx.fillStyle = isDark ? '#10b981' : '#059669';
        ctx.fillText(`c) η = ${etaVal.toFixed(2).replace('.', ',')} N·s/m² (guía: 0,79)`, hudX + 14, hudY + 126);

        ctx.fillStyle = isDark ? '#cbd5e1' : '#64748b';
        ctx.font = '10px sans-serif';
        ctx.fillText('Canon g = 10 m/s² vs guía impresa (g = 9,8):', hudX + 14, hudY + 152);
        ctx.fillText('f = 3,33·10⁻² N | kv = 7,4·10⁻² N s/m | η = 0,79 N s/m²', hudX + 14, hudY + 168);
        ctx.fillText('Guía UTN FRBA: Pág. 3, 18 y 42 (Prob. 76)', hudX + 14, hudY + 184);
      }
      ctx.restore();
    }  }, [theme, isDark, timeS, currentV, currentFv, showHud, viewMode, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <button
            onClick={() => setViewMode((prev) => (prev === 'physical' ? 'dcl' : 'physical'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/90 dark:bg-neutral-800/90 text-slate-800 dark:text-neutral-100 shadow border border-slate-200 dark:border-neutral-700 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'physical' ? 'Ver DCL Canónico' : 'Ver Caída en Probeta'}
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
            Saltar a v = 0,45 m/s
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
          t = {timeS.toFixed(2)} s | fv = {(fvMax * 100).toFixed(2).replace('.', ',')}·10⁻² N | η = {etaVal.toFixed(2).replace('.', ',')} N·s/m²
        </div>
      </div>
    </div>
  );
};
