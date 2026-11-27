import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { EarthMoonMassWeightSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Globe, Moon, FastForward } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface EarthMoonMassWeightCanvasProps {
  config?: EarthMoonMassWeightSimulationConfig;
}

export const EarthMoonMassWeightCanvas: React.FC<EarthMoonMassWeightCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const forceN = config?.forceN ?? 1800; // 1800 N
  const targetDistanceM = config?.distanceM ?? 50; // 50 m
  const targetTimeS = config?.timeS ?? 20; // 20 s
  const gEarth = config?.gravityEarth ?? 10; // 10 m/s^2
  const gMoon = config?.gravityMoon ?? 10 / 6; // 1.667 m/s^2

  // Aceleración cinemática calculada: a = 2 * d / t^2 = 2 * 50 / 400 = 0.25 m/s^2
  const acceleration = (2 * targetDistanceM) / (targetTimeS * targetTimeS);
  // Masa inercial calculada: m = F / a = 1800 / 0.25 = 7200 kg
  const massKg = forceN / acceleration;

  const [world, setWorld] = useState<'earth' | 'moon'>('earth');
  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showFbdDetails, setShowFbdDetails] = useState<boolean>(true);

  const gCurrent = world === 'earth' ? gEarth : gMoon;
  const weightCurrent = massKg * gCurrent; // 72000 N en Tierra, 12000 N en Luna
  const currentPos = 0.5 * acceleration * time * time;
  const currentVel = acceleration * time;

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
          if (next >= targetTimeS) {
            setIsPlaying(false);
            return targetTimeS;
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
  }, [isPlaying, targetTimeS]);

  // Dibujado en Canvas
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

    // =========================================================================
    // 1. HUD FIJO EN POSICIÓN ESTÁTICA (Esquina Superior Izquierda)
    //    Para que velocidad y aceleración queden fijas y no sigan al móvil
    // =========================================================================
    const isCompact = width < 620;
    const hudX = isCompact ? 12 : 20;
    const hudY = isCompact ? 10 : 18;
    const hudW = isCompact ? Math.min(210, width - 24) : 215;
    const hudH = isCompact ? 86 : 105;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.92)' : 'rgba(255, 255, 255, 0.95)';
    ctx.strokeStyle = isDark ? '#30363d' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(hudX, hudY, hudW, hudH, 10);
    ctx.fill();
    ctx.stroke();

    // Título HUD
    ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
    ctx.fillStyle = world === 'earth' ? '#2563eb' : '#d97706';
    ctx.textAlign = 'left';
    ctx.fillText(
      world === 'earth'
        ? (isCompact ? 'TIERRA (g = 10 m/s²)' : 'LABORATORIO TIERRA (g = 10 m/s²)')
        : (isCompact ? 'LUNA (g = 1.67 m/s²)' : 'SUPERFICIE LUNAR (g = 1.67 m/s²)'),
      hudX + 12,
      hudY + (isCompact ? 16 : 18)
    );

    ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hudX + 10, hudY + (isCompact ? 22 : 25));
    ctx.lineTo(hudX + hudW - 10, hudY + (isCompact ? 22 : 25));
    ctx.stroke();

    // Métricas fijas
    const r1Y = hudY + (isCompact ? 38 : 44);
    const r2Y = hudY + (isCompact ? 56 : 64);
    const r3Y = hudY + (isCompact ? 74 : 84);
    const valX = hudX + hudW - 12;

    ctx.font = isCompact ? '10px ui-monospace, monospace' : '11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('Velocidad v(t):', hudX + 12, r1Y);
    ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = '#06b6d4';
    ctx.textAlign = 'right';
    ctx.fillText(`${currentVel.toFixed(2)} m/s`, valX, r1Y);

    ctx.textAlign = 'left';
    ctx.font = isCompact ? '10px ui-monospace, monospace' : '11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('Aceleración a:', hudX + 12, r2Y);
    ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = '#10b981';
    ctx.textAlign = 'right';
    ctx.fillText(`${acceleration.toFixed(2)} m/s²`, valX, r2Y);

    ctx.textAlign = 'left';
    ctx.font = isCompact ? '10px ui-monospace, monospace' : '11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('Fuerza Neta F:', hudX + 12, r3Y);
    ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = '#ef4444';
    ctx.textAlign = 'right';
    ctx.fillText(`${forceN} N`, valX, r3Y);
    ctx.restore();

    // =========================================================================
    // 2. PISTA FÍSICA Y REGLA MÉTRICA
    // =========================================================================
    const blockW = isCompact ? 50 : 60;
    const blockH = isCompact ? 34 : 42;
    const fbdWidth = isCompact ? width - 16 : (showFbdDetails ? (width < 760 ? 236 : 260) : 0);
    const marginX = isCompact ? 28 : 35;
    const trackWidth = isCompact
      ? Math.max(120, width - marginX - blockW - 20)
      : width - marginX - fbdWidth - (showFbdDetails ? 30 : 35);
    const groundY = isCompact
      ? Math.round(height * (showFbdDetails ? 0.39 : 0.68))
      : height * 0.72;

    drawSurfaceWithHatching(ctx, isCompact ? 14 : marginX - 15, groundY, isCompact ? width - 14 : marginX + trackWidth + 20, isDark, '');

    // Marcas de distancia
    const scalePxPerMeter = trackWidth / targetDistanceM;

    ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'center';

    const ticks = isCompact ? [0, 25, 50] : [0, 10, 25, 40, 50];
    ticks.forEach((dist) => {
      const px = marginX + dist * scalePxPerMeter;
      ctx.beginPath();
      ctx.moveTo(px, groundY);
      ctx.lineTo(px, groundY + 7);
      ctx.stroke();
      ctx.fillText(`${dist}m`, px, groundY + 20);
    });

    if (!isCompact) {
      ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.textAlign = 'left';
      const subTxt = 'Pista horizontal lisa (μ = 0) · Fuerza horizontal constante';
      if (ctx.measureText(subTxt).width <= trackWidth + 10) {
        ctx.fillText(subTxt, marginX, groundY + 36);
      }
    }

    // =========================================================================
    // 3. BLOQUE MÓVIL (Con vectores nítidos)
    // =========================================================================
    const blockX = marginX + currentPos * scalePxPerMeter;
    const blockY = groundY - blockH;

    // Sombra del bloque
    ctx.fillStyle = isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(blockX - 2, groundY, blockW + 4, 3);

    // Cuerpo del bloque
    const blockGrad = ctx.createLinearGradient(blockX, blockY, blockX + blockW, blockY + blockH);
    if (world === 'earth') {
      blockGrad.addColorStop(0, isDark ? '#1e3a8a' : '#bfdbfe');
      blockGrad.addColorStop(1, isDark ? '#1d4ed8' : '#60a5fa');
    } else {
      blockGrad.addColorStop(0, isDark ? '#78350f' : '#fef3c7');
      blockGrad.addColorStop(1, isDark ? '#b45309' : '#f59e0b');
    }
    ctx.fillStyle = blockGrad;
    ctx.strokeStyle = world === 'earth' ? '#2563eb' : '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(blockX, blockY, blockW, blockH, 6);
    ctx.fill();
    ctx.stroke();

    // Etiqueta del bloque
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('m = 7200 kg', blockX + blockW / 2, blockY + blockH / 2 - 2);
    ctx.font = '9px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillText(world === 'earth' ? 'Tierra' : 'Luna', blockX + blockW / 2, blockY + blockH / 2 + 10);

    // Vector de Fuerza F (hacia la derecha)
    const forceArrowLen = 50;
    drawVectorArrow(
      ctx,
      blockX + blockW,
      blockY + blockH / 2,
      blockX + blockW + forceArrowLen,
      blockY + blockH / 2,
      '#ef4444',
      'F = 1800 N',
      { labelPosition: 'above', showBgPill: true }
    );

    // Vector velocidad sobre el bloque
    if (currentVel > 0.1) {
      const vLen = Math.min(50, currentVel * 8);
      drawVectorArrow(
        ctx,
        blockX + blockW,
        blockY + 10,
        blockX + blockW + vLen,
        blockY + 10,
        '#06b6d4',
        'v',
        { labelPosition: 'above', showBgPill: true }
      );
    }

    // =========================================================================
    // 4. PANEL DEDICADO DCL ESPACIOSO Y LEGIBLE
    // =========================================================================
    if (showFbdDetails) {
      const fbdBoxW = fbdWidth;
      const fbdX = isCompact ? width / 2 : width - fbdBoxW / 2 - 15;
      const fbdTopY = isCompact ? Math.round(height * 0.45) : 12;
      const fbdBoxH = isCompact ? height - fbdTopY - 8 : height - 24;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.95)' : 'rgba(255, 255, 255, 0.98)';
      ctx.strokeStyle = isDark ? '#30363d' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(fbdX - fbdBoxW / 2, fbdTopY, fbdBoxW, fbdBoxH, 12);
      ctx.fill();
      ctx.stroke();

      // Título DCL
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText('DIAGRAMA DCL', fbdX, fbdTopY + (isCompact ? 18 : 22));

      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillStyle = world === 'earth' ? '#2563eb' : '#d97706';
      ctx.fillText(world === 'earth' ? 'Contexto: Tierra (g = 10 m/s²)' : 'Contexto: Luna (g = 1.67 m/s²)', fbdX, fbdTopY + (isCompact ? 32 : 37));

      // -----------------------------------------------------------------------
      // TARJETA DE ECUACIONES COMPACTA AL PIE (Ajustada a su contenido exacto)
      // -----------------------------------------------------------------------
      const eqCardH = isCompact ? 90 : 126;
      const eqCardY = fbdTopY + fbdBoxH - eqCardH - (isCompact ? 8 : 12);
      const eqCardW = fbdBoxW - (isCompact ? 14 : 16);
      const eqCardX = fbdX - eqCardW / 2;

      // Origen del DCL centrado en el amplio espacio superior
      const originY = Math.round((fbdTopY + (isCompact ? 38 : 48) + eqCardY) / 2);
      const axisHalfW = isCompact ? 64 : 100;
      const axisHalfH = isCompact ? 48 : 85;

      // Ejes auxiliares amplios y elegantes
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(fbdX - axisHalfW, originY);
      ctx.lineTo(fbdX + axisHalfW, originY);
      ctx.moveTo(fbdX, originY - axisHalfH);
      ctx.lineTo(fbdX, originY + axisHalfH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.fillText('+y', fbdX, originY - axisHalfH - 6);
      ctx.fillText('+x', fbdX + axisHalfW + 8, originY + 3);

      // Partícula puntual prominente
      ctx.beginPath();
      ctx.arc(fbdX, originY, isCompact ? 6 : 8, 0, Math.PI * 2);
      ctx.fillStyle = '#06b6d4';
      ctx.fill();
      ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.lineWidth = 2;
      ctx.stroke();

      // =======================================================================
      // VECTORES EN DCL GRANDES Y VISIBLES
      // =======================================================================
      const fLen = isCompact ? 46 : 78;
      drawVectorArrow(ctx, fbdX, originY, fbdX + fLen, originY, '#ef4444', 'F', {
        labelPosition: 'above',
        subLabel: '1800 N',
        showBgPill: true,
        lineWidth: 3,
        arrowHeadSize: isCompact ? 9 : 11,
      });

      const arrowLen = isCompact
        ? (world === 'earth' ? 42 : 28)
        : (world === 'earth' ? 72 : 44);
      const weightLabel = world === 'earth' ? '72 kN' : '12 kN';

      drawVectorArrow(ctx, fbdX, originY, fbdX, originY - arrowLen, '#10b981', 'N', {
        labelPosition: 'left',
        subLabel: weightLabel,
        showBgPill: true,
        lineWidth: 3,
        arrowHeadSize: isCompact ? 9 : 11,
      });

      drawVectorArrow(ctx, fbdX, originY, fbdX, originY + arrowLen, '#f59e0b', 'P', {
        labelPosition: 'left',
        subLabel: weightLabel,
        showBgPill: true,
        lineWidth: 3,
        arrowHeadSize: isCompact ? 9 : 11,
      });

      // Fondo y borde de la tarjeta de ecuaciones al pie
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.65)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(eqCardX, eqCardY, eqCardW, eqCardH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      const leftPad = eqCardX + (isCompact ? 10 : 12);
      let currTextY = eqCardY + (isCompact ? 15 : 18);

      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText('LEYES DE NEWTON (DCL):', leftPad, currTextY);

      if (isCompact) {
        ctx.font = '9.5px ui-monospace, monospace';
        currTextY += 17;
        ctx.fillStyle = '#10b981';
        ctx.fillText(`• Y: N = P = ${weightCurrent.toLocaleString()} N`, leftPad, currTextY);
        currTextY += 17;
        ctx.fillStyle = '#ef4444';
        ctx.fillText('• X: F = m·a ⇒ a = F / m', leftPad, currTextY);
        currTextY += 17;
        ctx.font = 'bold 10px ui-monospace, monospace';
        ctx.fillStyle = '#10b981';
        ctx.fillText('  a = 1800 / 7200 = 0.25 m/s²', leftPad, currTextY);
      } else {
        currTextY += 19;
        ctx.font = '10px ui-monospace, monospace';
        ctx.fillStyle = '#10b981';
        ctx.fillText('• Eje Y (Equilibrio vertical):', leftPad, currTextY);
        currTextY += 15;
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.fillText(`  N - P = 0 ⇒ N = ${weightCurrent.toLocaleString()} N`, leftPad, currTextY);

        currTextY += 19;
        ctx.fillStyle = '#ef4444';
        ctx.fillText('• Eje X (Dinámica 2da Ley):', leftPad, currTextY);
        currTextY += 15;
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.fillText('  F = m · a  ⇒  a = F / m', leftPad, currTextY);
        currTextY += 15;
        ctx.font = 'bold 10.5px ui-monospace, monospace';
        ctx.fillStyle = '#10b981';
        ctx.fillText('  a = 1800N / 7200kg = 0.25 m/s²', leftPad, currTextY);
      }

      ctx.restore();
    }
  }, [world, time, currentPos, currentVel, weightCurrent, showFbdDetails, isPlaying, acceleration, forceN, isDark, resizeTick]);

  return (
    <div className="space-y-4">
      {/* Selector de Mundo (Tierra vs Luna) */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-neutral-400">
            Escenario de Gravedad:
          </span>
          <div className="inline-flex rounded-xl p-1 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xs">
            <button
              onClick={() => setWorld('earth')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                world === 'earth'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Tierra (g = 10 m/s²)</span>
            </button>
            <button
              onClick={() => setWorld('moon')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                world === 'moon'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-400 hover:text-amber-500'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Luna (g = 1.67 m/s²)</span>
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowFbdDetails(!showFbdDetails)}
          className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
            showFbdDetails
              ? 'bg-blue-500/10 text-blue-600 border-blue-500/30 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/30'
              : 'bg-transparent text-slate-500 border-slate-300 dark:border-neutral-700'
          }`}
        >
          {showFbdDetails ? 'Ocultar Panel DCL' : 'Ver Panel DCL'}
        </button>
      </div>

      {/* Canvas con altura generosa */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner bg-slate-900">
        <canvas ref={canvasRef} className="w-full h-[540px] sm:h-[600px] lg:h-[640px] block" />
      </div>

      {/* Telemetría en Tiempo Real */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Tiempo t</div>
          <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {time.toFixed(2)} <span className="text-[10px] font-normal text-slate-400">s</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Posición x(t)</div>
          <div className="text-sm font-bold text-blue-600 dark:text-blue-400">
            {currentPos.toFixed(2)} <span className="text-[10px] font-normal text-slate-400">m</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Velocidad v(t)</div>
          <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">
            {currentVel.toFixed(2)} <span className="text-[10px] font-normal text-slate-400">m/s</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Aceleración a</div>
          <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {acceleration.toFixed(2)} <span className="text-[10px] font-normal text-slate-400">m/s²</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Masa Inercial m</div>
          <div className="text-sm font-bold text-purple-600 dark:text-purple-400">
            {massKg.toLocaleString()} <span className="text-[10px] font-normal text-slate-400">kg</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Peso P ({world === 'earth' ? 'Tierra' : 'Luna'})</div>
          <div className="text-sm font-bold text-amber-600 dark:text-amber-400">
            {weightCurrent.toLocaleString()} <span className="text-[10px] font-normal text-slate-400">N</span>
          </div>
        </div>
      </div>

      {/* Controles de Reproducción y Scrubber */}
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
            title="Reiniciar a t = 0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(targetTimeS);
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Fin (20s · 50m)</span>
          </button>
        </div>

        {/* Scrubber de tiempo */}
        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={targetTimeS}
            step={0.1}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-blue-600 dark:accent-amber-400 cursor-pointer"
          />
          <span className="text-xs font-mono text-slate-500 w-12 text-right">
            {time.toFixed(1)}s
          </span>
        </div>
      </div>
    </div>
  );
};
