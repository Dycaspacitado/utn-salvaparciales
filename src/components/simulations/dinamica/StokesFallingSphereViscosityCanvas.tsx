import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { StokesFallingSphereViscositySimulationConfig } from '@/types/exercise';

interface Props {
  config?: StokesFallingSphereViscositySimulationConfig;
}

export const StokesFallingSphereViscosityCanvas: React.FC<Props> = ({ config }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // States
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [timeS, setTimeS] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'physical' | 'dcl'>('physical');

  // Physical parameters:
  // R = 5 mm = 0.005 m
  // rho_sphere = 7200 kg/m^3
  // rho_liquid = 700 kg/m^3
  // v_terminal = 0.45 m/s
  // V = (4/3) * pi * R^3 = 5.236e-7 m^3
  // m = rho_sphere * V = 3.77e-3 kg
  // P = m * g = 3.77e-3 * 9.8 ~ 3.694e-2 N
  // E = rho_liquid * V * g = 0.359e-2 N
  // f_v = P - E = 3.33e-2 N
  // k_v = f_v / v = 3.335e-2 / 0.45 = 7.41e-2 N s / m
  // eta = k_v / (6 * pi * R) = 7.41e-2 / (6 * pi * 0.005) = 0.786 ~ 0.79 N s / m^2
  const vL = 0.45; // m/s
  const tau = 0.05; // s (fast terminal approach)

  const currentV = vL * (1 - Math.exp(-timeS / tau));
  const currentFv = 3.33e-2 * (currentV / vL);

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
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [animate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const tubeCenterX = width * 0.38;
    const tubeTopY = 45;
    const tubeBottomY = height - 55;
    const tubeW = 120;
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
        'P = 3,69·10⁻² N',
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
        'E = 0,36·10⁻² N',
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Viscous Force f_v upwards (offset right)
      const fvLen = (currentFv / 3.33e-2) * 58;
      drawVectorArrow(
        ctx,
        tubeCenterX + 14,
        sphereY - sphereRadiusPx,
        tubeCenterX + 14,
        sphereY - sphereRadiusPx - fvLen,
        isDark ? '#38bdf8' : '#0284c7',
        `fv = ${(currentFv * 100).toFixed(2)}·10⁻² N`,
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
      const dclCenterX = width * 0.38;
      const dclCenterY = height * 0.50;

      ctx.save();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DCL Canónico de la Esfera en Caída Viscosa', dclCenterX, 50);

      // Vertical Axis Y
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - 140);
      ctx.lineTo(dclCenterX, dclCenterY + 140);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px monospace';
      ctx.fillText('+Y (Arriba)', dclCenterX + 25, dclCenterY - 130);

      // Sphere particle
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Weight P downwards
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX,
        dclCenterY + 95,
        isDark ? '#ec4899' : '#be185d',
        'P = ρ_e · V · g = 3,69 · 10⁻² N',
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Empuje E upwards (left offset)
      drawVectorArrow(
        ctx,
        dclCenterX - 18,
        dclCenterY,
        dclCenterX - 18,
        dclCenterY - 32,
        isDark ? '#60a5fa' : '#2563eb',
        'E = 0,36 · 10⁻² N',
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Viscous Force f_v upwards (right offset)
      drawVectorArrow(
        ctx,
        dclCenterX + 18,
        dclCenterY,
        dclCenterX + 18,
        dclCenterY - 78,
        isDark ? '#38bdf8' : '#0284c7',
        'fv = 6πηRv = 3,33 · 10⁻² N',
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#fbbf24' : '#d97706';
      ctx.font = '11px sans-serif';
      ctx.fillText('Equilibrio en Velocidad Uniforme (a = 0):', dclCenterX, dclCenterY + 125);
      ctx.fillText('ΣFy = E + fv - P = 0  ⇒  fv = P - E = 3,33 · 10⁻² N', dclCenterX, dclCenterY + 145);
      ctx.restore();
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = 295;
      const hudH = 195;
      const hudX = width - hudW - 20;
      const hudY = 20;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Telemetría de la Ley de Stokes', hudX + 14, hudY + 22);

      ctx.font = '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`Radio R: 5 mm (V = 5,24·10⁻⁷ m³)`, hudX + 14, hudY + 42);
      ctx.fillText(`Velocidad uniforme v: ${currentV.toFixed(2)} m/s`, hudX + 14, hudY + 60);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillText(`a) fv = P - E = 3,33 · 10⁻² N`, hudX + 14, hudY + 82);

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillText(`b) kv = fv / v = 7,4 · 10⁻² N·s/m`, hudX + 14, hudY + 104);

      ctx.fillStyle = isDark ? '#10b981' : '#059669';
      ctx.fillText(`c) η = kv / (6πR) = 0,79 N·s/m²`, hudX + 14, hudY + 126);

      ctx.fillStyle = isDark ? '#cbd5e1' : '#64748b';
      ctx.font = '10px sans-serif';
      ctx.fillText('Respuestas oficiales de cátedra:', hudX + 14, hudY + 152);
      ctx.fillText('f = 3,33·10⁻² N | kv = 7,4·10⁻² N s/m | η = 0,79 N s/m²', hudX + 14, hudY + 168);
      ctx.fillText('Guía UTN FRBA: Pág. 18 y 42 (Problema 76)', hudX + 14, hudY + 184);
      ctx.restore();
    }
  }, [theme, isDark, timeS, currentV, currentFv, showHud, viewMode]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-xl overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d0f12]">
        <canvas ref={canvasRef} width={800} height={520} className="w-full h-full block" />

        <div className="absolute top-3 left-3 flex gap-2">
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
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl">
        <div className="flex items-center gap-2">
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
          t = {timeS.toFixed(2)} s | fv = 3,33·10⁻² N | η = 0,79 N·s/m²
        </div>
      </div>
    </div>
  );
};
