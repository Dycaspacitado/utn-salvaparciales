import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Eye, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { drawTechnicalGrid, drawVectorArrow } from './VectorUtils';
import { ImpulseAverageForceCasesSimulationConfig } from '@/types/exercise';

interface Props {
  config?: ImpulseAverageForceCasesSimulationConfig;
}

export const ImpulseAverageForceCasesCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const theme = isDark ? 'dark' : 'light';

  // States
  const [activeCase, setActiveCase] = useState<'a' | 'b' | 'c'>('a');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0); // 0 to 1
  const [showHud, setShowHud] = useState<boolean>(true);

  // Physical parameters:
  // Case a: Bullet in trunk: m = 0.05 kg, v0 = 500 m/s -> vf = 400 m/s, dt = 0.02s => F_avg = -250 N (opposite v)
  // Case b: Bouncing rubber ball: m = 2 kg, v0 = -30 m/s -> vf = +10 m/s, dt = 0.02s => F_avg = +4000 N (upwards)
  // Case c: Bouncing steel ball at 30 deg to wall: m = 0.04 kg, v = 5 m/s, dt = 0.02s => F_avg = -10 N (leftwards)

  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const animate = useCallback(
    (timestamp: number) => {
      if (!isPlaying) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (isPlaying) {
        setProgress((prev) => {
          const next = prev + dt * 0.8;
          return next > 1.2 ? 0 : next;
        });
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

    const sceneBottom = isCompact && showHud ? height - 160 : height;
    const animP = Math.min(1.0, Math.max(0.0, progress));

    if (activeCase === 'a') {
      // Caso a: Proyectil en Tronco (F_media = -250 N î)
      const trunkX = isCompact ? width * 0.50 : width * 0.40;
      const trunkY = isCompact ? sceneBottom * 0.50 : height * 0.50;
      const trunkW = isCompact ? 62 : 80;
      const trunkH = isCompact ? 130 : 160;

      // Tree trunk
      ctx.save();
      ctx.fillStyle = isDark ? '#78350f' : '#92400e';
      ctx.beginPath();
      ctx.rect(trunkX - trunkW / 2, trunkY - trunkH / 2, trunkW, trunkH);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#b45309' : '#78350f';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Tronco Fijo', trunkX, trunkY - trunkH / 2 - 12);
      ctx.restore();

      // Bullet position
      const bulletOffset = isCompact ? Math.min(125, width * 0.36) : 160;
      const bulletX = trunkX - bulletOffset + animP * bulletOffset * 2;
      const bulletY = trunkY;

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(bulletX, bulletY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // If bullet is inside trunk (0.35 <= animP <= 0.65): show braking force
      if (animP >= 0.35 && animP <= 0.65) {
        drawVectorArrow(
          ctx,
          bulletX,
          bulletY,
          bulletX - 60,
          bulletY,
          isDark ? '#ec4899' : '#be185d',
          'F_media = 250 N (← opuesta a v)',
          { labelPosition: 'end', labelOffset: 16 }
        );
      } else if (animP < 0.35) {
        drawVectorArrow(
          ctx,
          bulletX,
          bulletY - 18,
          bulletX + 45,
          bulletY - 18,
          isDark ? '#10b981' : '#059669',
          'v₀ = 500 m/s',
          { labelPosition: 'end', labelOffset: 12 }
        );
      } else {
        drawVectorArrow(
          ctx,
          bulletX,
          bulletY - 18,
          bulletX + 36,
          bulletY - 18,
          isDark ? '#10b981' : '#059669',
          'vf = 400 m/s',
          { labelPosition: 'end', labelOffset: 12 }
        );
      }
    } else if (activeCase === 'b') {
      // Caso b: Esfera de goma rebotando en el piso (F_media = +4000 N ĵ)
      const floorY = isCompact ? sceneBottom * 0.78 : height * 0.72;
      const centerX = isCompact ? width * 0.50 : width * 0.40;
      const floorHalfW = isCompact ? Math.min(130, width * 0.40) : 160;
      const dropH = isCompact ? 130 : 180;
      const rebH = isCompact ? 80 : 110;

      // Floor
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(centerX - floorHalfW, floorY);
      ctx.lineTo(centerX + floorHalfW, floorY);
      ctx.stroke();
      ctx.restore();

      // Ball height
      let ballY = 0;
      const rBall = 16;
      if (animP <= 0.5) {
        ballY = floorY - dropH + (animP / 0.5) * (dropH - rBall);
      } else {
        ballY = floorY - rBall - ((animP - 0.5) / 0.5) * rebH;
      }

      ctx.save();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(centerX, ballY, rBall, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('2 kg', centerX, ballY + 3);
      ctx.restore();

      // Impact zone (0.45 <= animP <= 0.55): massive normal force upwards
      if (animP >= 0.45 && animP <= 0.55) {
        drawVectorArrow(
          ctx,
          centerX,
          floorY,
          centerX,
          floorY - 110,
          isDark ? '#ec4899' : '#be185d',
          'F_media = 4.000 N (Hacia Arriba ↑)',
          { labelPosition: 'end', labelOffset: 18 }
        );
      } else if (animP < 0.45) {
        drawVectorArrow(
          ctx,
          centerX + 35,
          ballY,
          centerX + 35,
          ballY + 45,
          isDark ? '#10b981' : '#059669',
          'v₀ = 30 m/s (↓)',
          { labelPosition: 'end', labelOffset: 14 }
        );
      } else {
        drawVectorArrow(
          ctx,
          centerX + 35,
          ballY,
          centerX + 35,
          ballY - 35,
          isDark ? '#10b981' : '#059669',
          'vf = 10 m/s (↑)',
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
    } else {
      // Caso c: Rebote en zócalo vertical a 30° (F_media = -10 N î)
      const wallX = isCompact ? width * 0.68 : width * 0.55;
      const centerY = isCompact ? sceneBottom * 0.50 : height * 0.50;
      const wallHalfH = isCompact ? 105 : 150;
      const dxPath = isCompact ? Math.min(125, wallX - 28) : 150;
      const dyPath = isCompact ? 85 : 120;

      // Vertical Wall / Baseboard
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.rect(wallX, centerY - wallHalfH, 24, wallHalfH * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Zócalo Vertical', wallX + 12, centerY - wallHalfH - 10);
      ctx.restore();

      // Ball path at 30° to wall
      let bX = 0;
      let bY = 0;
      if (animP <= 0.5) {
        bX = wallX - dxPath - 10 + (animP / 0.5) * dxPath;
        bY = centerY - dyPath + (animP / 0.5) * dyPath;
      } else {
        bX = wallX - 10 - ((animP - 0.5) / 0.5) * dxPath;
        bY = centerY + ((animP - 0.5) / 0.5) * dyPath;
      }

      ctx.fillStyle = '#60a5fa';
      ctx.beginPath();
      ctx.arc(bX, bY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      if (animP >= 0.45 && animP <= 0.55) {
        drawVectorArrow(
          ctx,
          wallX - 10,
          centerY,
          wallX - 85,
          centerY,
          isDark ? '#ec4899' : '#be185d',
          'F_media = 10 N (Hacia la Izquierda ←)',
          { labelPosition: 'end', labelOffset: 16 }
        );
      }
    }

    // Telemetry HUD
    if (showHud) {
      const hudW = isCompact ? width - 20 : 295;
      const hudH = isCompact ? 142 : 175;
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
      ctx.fillText(
        activeCase === 'a'
          ? 'Caso a) Proyectil en Tronco (Δt = 0,02 s)'
          : activeCase === 'b'
          ? 'Caso b) Rebote en Piso (Δt = 0,02 s)'
          : 'Caso c) Rebote en Zócalo 30° (Δt = 0,02 s)',
        hudX + 12,
        hudY + 20
      );

      ctx.font = isCompact ? '10px monospace' : '11px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      if (activeCase === 'a') {
        ctx.fillText('m = 50 g = 0,05 kg | Δp = -5 N·s', hudX + 12, hudY + (isCompact ? 40 : 44));
        if (!isCompact) ctx.fillText('Δp = 0,05 · (400 - 500) = -5 N·s', hudX + 14, hudY + 64);
        ctx.fillText('F(media) = Δp / Δt = -5 / 0,02 = -250 N', hudX + 12, hudY + (isCompact ? 58 : 84));
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = isCompact ? 'bold 10.5px monospace' : 'bold 11px monospace';
        ctx.fillText('250 N, en sentido contrario a v', hudX + 12, hudY + (isCompact ? 84 : 112));
      } else if (activeCase === 'b') {
        ctx.fillText('m = 2 kg (v₀ = -30, vf = +10 m/s)', hudX + 12, hudY + (isCompact ? 40 : 44));
        if (!isCompact) ctx.fillText('Δp = 2 · (10 - (-30)) = +80 N·s', hudX + 14, hudY + 64);
        ctx.fillText('F(media) = 80 / 0,02 = +4.000 N', hudX + 12, hudY + (isCompact ? 58 : 84));
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = isCompact ? 'bold 10.5px monospace' : 'bold 11px monospace';
        ctx.fillText('4 · 10³ N, hacia arriba', hudX + 12, hudY + (isCompact ? 84 : 112));
      } else {
        ctx.fillText('m = 0,04 kg, v = 5 m/s, α = 30°', hudX + 12, hudY + (isCompact ? 40 : 44));
        if (!isCompact) ctx.fillText('Δvx = -2,5 - 2,5 = -5 m/s', hudX + 14, hudY + 64);
        ctx.fillText('Δpx = -0,2 N·s ⇒ F(media) = -10 N', hudX + 12, hudY + (isCompact ? 58 : 84));
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = isCompact ? 'bold 10.5px monospace' : 'bold 11px monospace';
        ctx.fillText('10 N, hacia la izquierda', hudX + 12, hudY + (isCompact ? 84 : 112));
      }

      ctx.fillStyle = isDark ? '#10b981' : '#059669';
      ctx.font = isCompact ? '9.5px sans-serif' : '10px sans-serif';
      ctx.fillText(
        isCompact ? 'I = Δp ⇒ F(media) = m·Δv/Δt (Problema 77)' : 'Teorema: I = Δp ⇒ F(media) = m·Δv / Δt',
        hudX + 12,
        hudY + (isCompact ? 114 : 138)
      );
      if (!isCompact) {
        ctx.fillText('Guía UTN FRBA: Pág. 19 y 42 (Problema 77)', hudX + 14, hudY + 154);
      }
      ctx.restore();
    }  }, [theme, isDark, activeCase, progress, showHud, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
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
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pausar' : 'Reanudar'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        {/* Case selector */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
          <button
            onClick={() => {
              setActiveCase('a');
              setProgress(0);
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all ${
              activeCase === 'a' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-600 dark:text-neutral-400'
            }`}
          >
            Caso a) Proyectil
          </button>
          <button
            onClick={() => {
              setActiveCase('b');
              setProgress(0);
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all ${
              activeCase === 'b' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-600 dark:text-neutral-400'
            }`}
          >
            Caso b) Rebote Piso
          </button>
          <button
            onClick={() => {
              setActiveCase('c');
              setProgress(0);
            }}
            className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all ${
              activeCase === 'c' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-600 dark:text-neutral-400'
            }`}
          >
            Caso c) Rebote Zócalo
          </button>
        </div>
      </div>
    </div>
  );
};
