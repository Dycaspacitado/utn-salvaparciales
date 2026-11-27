import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { GravityPlanetPatternKgSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, CheckCircle, XCircle, ArrowDown, MoveRight, Scale } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface GravityPlanetPatternKgCanvasProps {
  config?: GravityPlanetPatternKgSimulationConfig;
}

export const GravityPlanetPatternKgCanvas: React.FC<GravityPlanetPatternKgCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const gEarth = config?.gravityEarth ?? 10; // 10 m/s^2
  const gPlanet = gEarth * (config?.gravityPlanetFactor ?? 6); // 60 m/s^2 (6 * g)
  const fPushN = 10; // 1 kgf = 10 N
  const mPattern = 1; // 1 kg patrón

  const [testMode, setTestMode] = useState<'free-fall' | 'horizontal-push' | 'scale-balance'>('free-fall');
  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const maxTime = testMode === 'free-fall' ? 1.5 : 2.0;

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
        setTime((prev) => {
          const next = prev + dt;
          if (next >= maxTime) {
            setIsPlaying(false);
            return maxTime;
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
  }, [isPlaying, maxTime]);

  // Dibujado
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

    drawTechnicalGrid(ctx, width, height, 30, isDark);

    const isCompact = width < 620;

    if (isCompact) {
      // Layout apilado vertical (Tierra arriba, Superplaneta abajo) para pantallas angostas
      const midY = Math.round(height * 0.49);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(12, midY);
      ctx.lineTo(width - 12, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.textAlign = 'center';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = '#2563eb';
      ctx.fillText('TIERRA (g = 10 m/s²) · m = 1 kg', width / 2, 18);

      ctx.fillStyle = '#d97706';
      ctx.fillText('SUPERPLANETA (g = 60 m/s² = 6g) · m = 1 kg', width / 2, midY + 18);

      if (testMode === 'free-fall') {
        const dEarthM = 0.5 * gEarth * time * time;
        const dPlanetM = 0.5 * gPlanet * time * time;
        const zoneH = midY - 46;
        const fallScale = (zoneH - 36) / (0.5 * gPlanet * maxTime * maxTime);
        const yE = 34 + dEarthM * fallScale;
        const yP = midY + 34 + dPlanetM * fallScale;
        const cx = width * 0.42;

        // Tierra
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.roundRect(cx - 16, yE - 14, 32, 28, 5);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.fillText('1 kg', cx, yE + 3);
        drawVectorArrow(ctx, cx, yE + 14, cx, yE + 36, '#ef4444', 'P = 10 N', { labelPosition: 'right', showBgPill: true });
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px ui-monospace, monospace';
        ctx.fillText(`y(Tierra) = ${dEarthM.toFixed(2)} m`, width / 2, midY - 10);

        // Planeta 6g
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.roundRect(cx - 16, yP - 14, 32, 28, 5);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.fillText('1 kg', cx, yP + 3);
        drawVectorArrow(ctx, cx, yP + 14, cx, yP + 52, '#ef4444', 'P = 60 N (6×)', { labelPosition: 'right', showBgPill: true });
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px ui-monospace, monospace';
        ctx.fillText(`y(Planeta) = ${dPlanetM.toFixed(2)} m (6×)`, width / 2, height - 10);
      } else if (testMode === 'horizontal-push') {
        const aHoriz = fPushN / mPattern;
        const xDist = 0.5 * aHoriz * time * time;
        const trackLen = width - 80;
        const scaleX = (trackLen - 70) / (0.5 * aHoriz * maxTime * maxTime);
        const t1Y = midY - 42;
        const t2Y = height - 44;

        drawSurfaceWithHatching(ctx, 20, t1Y, width - 20, isDark, '');
        drawSurfaceWithHatching(ctx, 20, t2Y, width - 20, isDark, '');

        const bx = 28 + xDist * scaleX;
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.roundRect(bx, t1Y - 34, 40, 34, 5);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.fillText('1 kg', bx + 20, t1Y - 14);
        drawVectorArrow(ctx, bx + 40, t1Y - 17, bx + 84, t1Y - 17, '#ef4444', 'F = 10 N', { labelPosition: 'above', showBgPill: true });
        ctx.fillStyle = '#06b6d4';
        ctx.font = 'bold 10.5px ui-monospace, monospace';
        ctx.fillText('aₓ = F/m = 10 m/s² = 1g', width / 2, t1Y - 62);

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.roundRect(bx, t2Y - 34, 40, 34, 5);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.fillText('1 kg', bx + 20, t2Y - 14);
        drawVectorArrow(ctx, bx + 40, t2Y - 17, bx + 84, t2Y - 17, '#ef4444', 'F = 10 N', { labelPosition: 'above', showBgPill: true });
        ctx.fillStyle = '#06b6d4';
        ctx.font = 'bold 10.5px ui-monospace, monospace';
        ctx.fillText('aₓ = 10 m/s² = 1g (¡NO 6g!)', width / 2, t2Y - 62);
      } else {
        const s1Y = midY - 56;
        const s2Y = height - 66;
        // Balanza Tierra
        ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(width / 2 - 65, s1Y, 130, 28, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
        ctx.font = 'bold 12px ui-monospace, monospace';
        ctx.fillText('PESO: 10 N (1 kgf)', width / 2, s1Y + 19);
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.roundRect(width / 2 - 22, s1Y - 44, 44, 44, 6);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10.5px ui-monospace, monospace';
        ctx.fillText('1 kg', width / 2, s1Y - 18);

        // Balanza Planeta
        ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.beginPath();
        ctx.roundRect(width / 2 - 65, s2Y, 130, 28, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#d97706';
        ctx.font = 'bold 12px ui-monospace, monospace';
        ctx.fillText('PESO: 60 N (6 kgf)', width / 2, s2Y + 19);
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.roundRect(width / 2 - 22, s2Y - 44, 44, 44, 6);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10.5px ui-monospace, monospace';
        ctx.fillText('1 kg', width / 2, s2Y - 18);

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px ui-monospace, monospace';
        ctx.fillText('Cambia el PESO (60 N); la MASA sigue siendo 1 kg.', width / 2, height - 14);
      }
      return;
    }

    // Divisor vertical central entre Tierra y Superplaneta (6g)
    const midX = width / 2;
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(midX, 15);
    ctx.lineTo(midX, height - 15);
    ctx.stroke();
    ctx.setLineDash([]);

    // Títulos de ambos laboratorios
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.textAlign = 'center';

    // Panel Izquierdo: Tierra
    ctx.fillStyle = '#2563eb';
    ctx.fillText('TIERRA (g = 10 m/s²)', midX / 2, 28);
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.fillText('Kilogramo Patrón: m = 1 kg', midX / 2, 42);

    // Panel Derecho: Planeta 6g
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = '#d97706';
    ctx.fillText('SUPERPLANETA (g = 60 m/s² = 6g)', midX + midX / 2, 28);
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.fillText('Kilogramo Patrón: m = 1 kg (invariante)', midX + midX / 2, 42);

    // =========================================================================
    // MODO 1: CAÍDA LIBRE (Afirmación d)
    // =========================================================================
    if (testMode === 'free-fall') {
      const topY = 70;
      const maxY = height - 50;
      const fallScale = (maxY - topY) / (0.5 * gPlanet * maxTime * maxTime); // escala para que el planeta entre en el canvas

      const yEarth = topY + 0.5 * gEarth * time * time * fallScale;
      const yPlanet = topY + 0.5 * gPlanet * time * time * fallScale;

      const dEarthM = 0.5 * gEarth * time * time;
      const dPlanetM = 0.5 * gPlanet * time * time;

      // Torre de caída Tierra
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(midX / 2 - 40, topY);
      ctx.lineTo(midX / 2 - 40, maxY);
      ctx.stroke();

      // Regla métrica Tierra
      [0, 5, 10].forEach((m) => {
        const py = topY + m * fallScale;
        if (py <= maxY) {
          ctx.beginPath();
          ctx.moveTo(midX / 2 - 45, py);
          ctx.lineTo(midX / 2 - 40, py);
          ctx.stroke();
          ctx.fillText(`${m}m`, midX / 2 - 58, py + 3);
        }
      });

      // Bloque Tierra
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.roundRect(midX / 2 - 18, yEarth - 18, 36, 36, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.fillText('1 kg', midX / 2, yEarth + 3);

      drawVectorArrow(ctx, midX / 2, yEarth + 18, midX / 2, yEarth + 45, '#ef4444', 'P = 10 N', {
        labelPosition: 'right',
        showBgPill: true,
      });

      // Torre de caída Planeta
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(midX + midX / 2 - 40, topY);
      ctx.lineTo(midX + midX / 2 - 40, maxY);
      ctx.stroke();

      // Regla métrica Planeta
      [0, 15, 30, 45, 60].forEach((m) => {
        const py = topY + m * fallScale;
        if (py <= maxY) {
          ctx.beginPath();
          ctx.moveTo(midX + midX / 2 - 45, py);
          ctx.lineTo(midX + midX / 2 - 40, py);
          ctx.stroke();
          ctx.fillText(`${m}m`, midX + midX / 2 - 58, py + 3);
        }
      });

      // Bloque Planeta
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(midX + midX / 2 - 18, yPlanet - 18, 36, 36, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.fillText('1 kg', midX + midX / 2, yPlanet + 3);

      drawVectorArrow(ctx, midX + midX / 2, yPlanet + 18, midX + midX / 2, yPlanet + 75, '#ef4444', 'P = 60 N', {
        labelPosition: 'right',
        subLabel: '6 veces mayor',
        showBgPill: true,
      });

      // Resumen visual afirmativo
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = '#10b981';
      ctx.textAlign = 'center';
      ctx.fillText(`Distancia en Tierra: y = ${dEarthM.toFixed(2)} m`, midX / 2, maxY + 24);
      ctx.fillText(`Distancia en Superplaneta: y = ${dPlanetM.toFixed(2)} m  (EXACTAMENTE 6x)`, midX + midX / 2, maxY + 24);
    }

    // =========================================================================
    // MODO 2: EMPUJE HORIZONTAL SOBRE MESA (Afirmación c)
    // =========================================================================
    if (testMode === 'horizontal-push') {
      const tableY = height * 0.65;
      const trackLen = midX - 60;
      const aHoriz = fPushN / mPattern; // a = 10 N / 1 kg = 10 m/s^2 (¡AMBOS IGUALES!)

      const xDist = 0.5 * aHoriz * time * time;
      const scaleX = (trackLen - 60) / (0.5 * aHoriz * maxTime * maxTime);

      // Mesa Tierra
      drawSurfaceWithHatching(ctx, 30, tableY, midX - 20, isDark, '');
      // Mesa Planeta
      drawSurfaceWithHatching(ctx, midX + 20, tableY, width - 30, isDark, '');

      // Bloque Tierra
      const bx1 = 40 + xDist * scaleX;
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.roundRect(bx1, tableY - 40, 44, 40, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText('1 kg', bx1 + 22, tableY - 18);

      // Fuerza horizontal Tierra
      drawVectorArrow(ctx, bx1 + 44, tableY - 20, bx1 + 95, tableY - 20, '#ef4444', 'F = 10 N', {
        labelPosition: 'above',
        showBgPill: true,
      });

      // Bloque Planeta
      const bx2 = midX + 40 + xDist * scaleX;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(bx2, tableY - 40, 44, 40, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText('1 kg', bx2 + 22, tableY - 18);

      // Fuerza horizontal Planeta
      drawVectorArrow(ctx, bx2 + 44, tableY - 20, bx2 + 95, tableY - 20, '#ef4444', 'F = 10 N', {
        labelPosition: 'above',
        showBgPill: true,
      });

      // Aceleraciones resultantes
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = '#06b6d4';
      ctx.textAlign = 'center';
      ctx.fillText(`aₓ = F / m = 10 m/s² = 1g`, midX / 2, tableY - 70);
      ctx.fillText(`aₓ = F / m = 10 m/s² = 1g  (¡NO ES 6g!)`, midX + midX / 2, tableY - 70);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText('En la mesa horizontal, la aceleración no depende de la gravedad vertical.', midX, height - 20);
    }

    // =========================================================================
    // MODO 3: BALANZA / MASA VS PESO (Afirmaciones a y b)
    // =========================================================================
    if (testMode === 'scale-balance') {
      const scaleY = height * 0.6;

      // Balanza Tierra
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(midX / 2 - 60, scaleY, 120, 30, 8);
      ctx.fill();
      ctx.stroke();

      // Display balanza Tierra
      ctx.fillStyle = isDark ? '#0284c7' : '#0369a1';
      ctx.font = 'bold 14px ui-monospace, monospace';
      ctx.fillText('PESO: 10 N (1 kgf)', midX / 2, scaleY + 20);

      // Kilogramo patrón apoyado
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.roundRect(midX / 2 - 25, scaleY - 50, 50, 50, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('m = 1 kg', midX / 2, scaleY - 22);

      // Balanza Planeta
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(midX + midX / 2 - 60, scaleY, 120, 30, 8);
      ctx.fill();
      ctx.stroke();

      // Display balanza Planeta
      ctx.fillStyle = '#d97706';
      ctx.font = 'bold 14px ui-monospace, monospace';
      ctx.fillText('PESO: 60 N (6 kgf)', midX + midX / 2, scaleY + 20);

      // Kilogramo patrón apoyado
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(midX + midX / 2 - 25, scaleY - 50, 50, 50, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('m = 1 kg', midX + midX / 2, scaleY - 22);

      // Conclusión didáctica de cátedra
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = '#ef4444';
      ctx.textAlign = 'center';
      ctx.fillText('El kilogramo patrón NO pasa a tener 6 kg de masa.', midX, scaleY + 60);
      ctx.fillStyle = '#10b981';
      ctx.fillText('Lo que se sextuplica es la FUERZA PESO (60 N), mientras su masa sigue siendo 1 kg.', midX, scaleY + 76);
    }
  }, [testMode, time, isPlaying, gEarth, gPlanet, isDark, resizeTick]);

  return (
    <div className="space-y-4">
      {/* Selector de Modos de Evaluación Epistemológica */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
        <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-neutral-400">
          Experimento Evaluado:
        </span>
        <div className="inline-flex flex-wrap rounded-xl p-1 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xs gap-1">
          <button
            onClick={() => {
              setTestMode('free-fall');
              setTime(0);
              setIsPlaying(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              testMode === 'free-fall'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-neutral-400 hover:text-emerald-500'
            }`}
          >
            <ArrowDown className="w-3.5 h-3.5" />
            <span>Afirmación d: Caída Libre (V)</span>
          </button>

          <button
            onClick={() => {
              setTestMode('horizontal-push');
              setTime(0);
              setIsPlaying(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              testMode === 'horizontal-push'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-neutral-400 hover:text-rose-500'
            }`}
          >
            <MoveRight className="w-3.5 h-3.5" />
            <span>Afirmación c: Empuje F = 10 N (F)</span>
          </button>

          <button
            onClick={() => {
              setTestMode('scale-balance');
              setTime(0);
              setIsPlaying(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              testMode === 'scale-balance'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-neutral-400 hover:text-amber-500'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Afirmaciones a y b: Masa vs Peso (F)</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner bg-slate-900">
        <canvas ref={canvasRef} className="w-full h-[380px] sm:h-[420px] block" />
      </div>

      {/* Panel de Veredicto de Cátedra */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs font-mono">
        <div className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800 flex items-start gap-2.5">
          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-800 dark:text-slate-200">a) El kg patrón es de 6 kg</div>
            <div className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold">FALSA</div>
            <div className="text-[10px] text-slate-500">El kg patrón es la unidad fundamental de masa (1 kg) por definición.</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800 flex items-start gap-2.5">
          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-800 dark:text-slate-200">b) Masa es de 6 kg</div>
            <div className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold">FALSA</div>
            <div className="text-[10px] text-slate-500">La masa es invariante; no cambia de planeta en planeta.</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800 flex items-start gap-2.5">
          <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-800 dark:text-slate-200">c) Acelera a 6g en mesa</div>
            <div className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold">FALSA</div>
            <div className="text-[10px] text-slate-500">a = F/m = 10 N / 1 kg = 10 m/s² = 1g (independiente de g vertical).</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800 flex items-start gap-2.5">
          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-800 dark:text-slate-200">d) Caída 6 veces mayor</div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">VERDADERA</div>
            <div className="text-[10px] text-slate-500">y = ½ g t². Con g' = 6g, la distancia recorrida es 6 veces mayor.</div>
          </div>
        </div>
      </div>

      {/* Controles */}
      {testMode !== 'scale-balance' && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0f172a] hover:bg-neutral-800 text-white dark:bg-amber-500 dark:text-neutral-950 dark:hover:bg-amber-400 transition-colors shadow-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Iniciar'}</span>
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setTime(0);
              }}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
              title="Reiniciar"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 min-w-[200px] flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={maxTime}
              step={0.05}
              value={time}
              onChange={(e) => {
                setIsPlaying(false);
                setTime(parseFloat(e.target.value));
              }}
              className="w-full accent-blue-600 dark:accent-amber-400 cursor-pointer"
            />
            <span className="text-xs font-mono text-slate-500 w-12 text-right">
              {time.toFixed(2)}s
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
