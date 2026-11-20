import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PrismRefractionSimulationConfig } from '@/types/exercise';
import { Compass, RotateCcw, Eye, Info, Sparkles } from 'lucide-react';

interface PrismRefractionCanvasProps {
  config?: PrismRefractionSimulationConfig;
}

export const PrismRefractionCanvas: React.FC<PrismRefractionCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Estados interactivos
  const [alphaDeg, setAlphaDeg] = useState<number>(config?.prismAngleDeg || 25);
  const [nPrism, setNPrism] = useState<number>(config?.refractiveIndex || 1.5);
  const [showAngles, setShowAngles] = useState<boolean>(true);
  const [showExtension, setShowExtension] = useState<boolean>(true);

  // Fórmulas físicas canónicas de Cátedra UTN
  const alphaRad = (alphaDeg * Math.PI) / 180;
  // Ley de Snell en cara 2: n * sin(alpha) = 1 * sin(beta)
  const sinBeta = nPrism * Math.sin(alphaRad);
  const isTotalInternalReflection = sinBeta > 1.0;
  const betaRad = isTotalInternalReflection ? Math.PI / 2 : Math.asin(sinBeta);
  const betaDeg = (betaRad * 180) / Math.PI;
  const deltaDeg = isTotalInternalReflection ? 0 : betaDeg - alphaDeg;

  // Conversión a grados y minutos canónicos UTN
  const formatDegMin = (valDeg: number) => {
    const d = Math.floor(valDeg);
    const m = Math.round((valDeg - d) * 60);
    return `${d}° ${m.toString().padStart(2, '0')}′`;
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
    const isCompact = width < 430;

    // Fondo técnico adaptativo
    ctx.fillStyle = isDark ? '#060a12' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Grilla sutil milimetrada
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.035)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    const step = 25;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Geometría del Prisma Óptico
    const apexX = Math.round(width * (isCompact ? 0.18 : 0.30));
    const apexY = Math.round(height * 0.15);
    const prismHeight = Math.round(height * 0.56);
    const baseY = apexY + prismHeight;
    const baseWidth = prismHeight * Math.tan(alphaRad);
    const cornerX = apexX + baseWidth;

    // 1. Dibujar Prisma de Vidrio
    const glassGrad = ctx.createLinearGradient(apexX, apexY, cornerX, baseY);
    glassGrad.addColorStop(0, 'rgba(30, 58, 138, 0.35)');
    glassGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.22)');
    glassGrad.addColorStop(1, 'rgba(14, 165, 233, 0.32)');
    ctx.fillStyle = glassGrad;

    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(apexX, baseY);
    ctx.lineTo(cornerX, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Rótulo del prisma
    ctx.font = isCompact ? 'bold 10.5px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#67e8f9' : '#0369a1';
    ctx.fillText(`Prisma n = ${nPrism.toFixed(2)}`, apexX + 8, baseY - 14);

    // 2. Trazado del Rayo Luminoso
    const rayY = apexY + prismHeight * 0.52;
    const rayStartX = Math.max(8, apexX - (isCompact ? 30 : width * 0.20));

    const hitX = apexX + (rayY - apexY) * Math.tan(alphaRad);
    const hitY = rayY;

    // Rayo incidente (amarillo/ámbar)
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(rayStartX, rayY);
    ctx.lineTo(apexX, rayY);
    ctx.stroke();

    // Flecha direccional incidente
    const midIncX = (rayStartX + apexX) / 2;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(midIncX + 6, rayY);
    ctx.lineTo(midIncX - 4, rayY - 4);
    ctx.lineTo(midIncX - 4, rayY + 4);
    ctx.fill();

    // Rayo interno dentro del prisma (sin desviación en la cara vertical normal)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(apexX, rayY);
    ctx.lineTo(hitX, hitY);
    ctx.stroke();

    // Flecha direccional interna
    const midIntX = (apexX + hitX) / 2;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(midIntX + 6, rayY);
    ctx.lineTo(midIntX - 4, rayY - 4);
    ctx.lineTo(midIntX - 4, rayY + 4);
    ctx.fill();

    // 3. Normal en la cara inclinada en (hitX, hitY)
    const normLen = isCompact ? 46 : 85;
    const normAngle = -alphaRad;
    const nStartX = hitX - Math.cos(normAngle) * (normLen * 0.45);
    const nStartY = hitY - Math.sin(normAngle) * (normLen * 0.45);
    const nEndX = hitX + Math.cos(normAngle) * normLen;
    const nEndY = hitY + Math.sin(normAngle) * normLen;

    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(51, 65, 85, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(nStartX, nStartY);
    ctx.lineTo(nEndX, nEndY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = isCompact ? '9.5px monospace' : '10px monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    const normLbl = isCompact ? 'Normal' : 'Normal (N)';
    const normTw = ctx.measureText(normLbl).width;
    ctx.textAlign = 'left';
    ctx.fillText(normLbl, Math.max(hitX + 8, Math.min(width - normTw - 8, nEndX + 4)), Math.max(18, nEndY - 6));

    // 4. Rayo Emergente y Desviación
    const barY = height - 48;
    if (!isTotalInternalReflection) {
      const deltaRad = (deltaDeg * Math.PI) / 180;
      const emergLen = Math.max(48, Math.min(width - hitX - 18, width * 0.36));
      const emergEndX = hitX + Math.cos(deltaRad) * emergLen;
      const emergEndY = Math.min(barY - 10, hitY + Math.sin(deltaRad) * emergLen);

      // Extensión rectilínea sin desvío del rayo incidente original (línea punteada)
      if (showExtension) {
        const extEndX = Math.min(width - 12, hitX + emergLen * 0.94);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(hitX, hitY);
        ctx.lineTo(extEndX, hitY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = isCompact ? '9px monospace' : '10px monospace';
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.textAlign = 'right';
        ctx.fillText(isCompact ? 'Dir. orig.' : 'Dirección original incidente', Math.min(width - 8, extEndX), hitY - 8);
        ctx.textAlign = 'left';
      }

      // Rayo emergente real refractado
      ctx.strokeStyle = isDark ? '#10b981' : '#047857';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(hitX, hitY);
      ctx.lineTo(emergEndX, emergEndY);
      ctx.stroke();

      // Flecha en rayo emergente
      const midEmX = hitX + Math.cos(deltaRad) * (emergLen * 0.5);
      const midEmY = hitY + Math.sin(deltaRad) * (emergLen * 0.5);
      ctx.save();
      ctx.translate(midEmX, midEmY);
      ctx.rotate(deltaRad);
      ctx.fillStyle = isDark ? '#10b981' : '#047857';
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(-4, -4);
      ctx.lineTo(-4, 4);
      ctx.fill();
      ctx.restore();

      // Arcos de Ángulos Canónicos (alpha, beta, delta)
      if (showAngles) {
        ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(apexX, apexY, isCompact ? 24 : 32, Math.PI / 2 - alphaRad, Math.PI / 2);
        ctx.stroke();
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.font = isCompact ? 'bold 10.5px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`α = ${alphaDeg}°`, apexX + 8, apexY + (isCompact ? 38 : 48));

        // Arco de emergencia beta (por encima de Dir. original)
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(hitX, hitY, isCompact ? 28 : 44, normAngle, deltaRad);
        ctx.stroke();
        ctx.fillStyle = isDark ? '#c084fc' : '#6b21a8';
        const bLbl = `β = ${formatDegMin(betaDeg)}`;
        const bTw = ctx.measureText(bLbl).width;
        ctx.fillText(bLbl, Math.max(hitX + 12, Math.min(width - bTw - 8, hitX + (isCompact ? 22 : 40))), hitY - (isCompact ? 24 : 26));

        // Arco de desviación delta (debajo de la prolongación horizontal)
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(hitX, hitY, isCompact ? 42 : 72, 0, deltaRad);
        ctx.stroke();
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        const dLbl = `δ = ${formatDegMin(deltaDeg)}`;
        const dTw = ctx.measureText(dLbl).width;
        ctx.fillText(
          dLbl,
          Math.max(hitX + 12, Math.min(width - dTw - 8, hitX + (isCompact ? 30 : 66))),
          Math.min(barY - 10, hitY + (isCompact ? 24 : 28))
        );
      }
    } else {
      // Reflexión Total Interna
      ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
      ctx.font = isCompact ? 'bold 10px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
      const tirLbl = isCompact ? 'TIR (n·sen α > 1)' : '¡REFLEXIÓN TOTAL INTERNA! (n·sen α > 1)';
      const tirTw = ctx.measureText(tirLbl).width;
      ctx.textAlign = 'left';
      ctx.fillText(tirLbl, Math.max(8, Math.min(width - tirTw - 8, hitX + 8)), Math.max(22, hitY - 18));
    }

    // Telemetría canónica inferior (adaptativa Modo Claro/Oscuro y móvil)
    ctx.fillStyle = isDark ? 'rgba(3, 7, 18, 0.88)' : 'rgba(248, 250, 252, 0.95)';
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.3)' : 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(14, barY, width - 28, 40, 8);
    ctx.fill();
    ctx.stroke();

    if (width < 430) {
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillText(`α=${alphaDeg}°  |  β=${formatDegMin(betaDeg)}  |  δ=${formatDegMin(deltaDeg)}`, width / 2, barY + 24);
      ctx.textAlign = 'left';
    } else {
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('CÁTEDRA UTN:', 24, barY + 24);

      ctx.font = '11px monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.fillText(`α = ${alphaDeg}°`, width * 0.28, barY + 24);

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.fillText(`β = ${formatDegMin(betaDeg)}`, width * 0.46, barY + 24);

      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillText(`δ = ${formatDegMin(deltaDeg)}`, width * 0.68, barY + 24);
    }
  }, [alphaDeg, nPrism, showAngles, showExtension, alphaRad, betaDeg, deltaDeg, isTotalInternalReflection, isDark, resizeTick]);

  const handleReset = () => {
    setAlphaDeg(25);
    setNPrism(1.5);
    setShowAngles(true);
    setShowExtension(true);
  };
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-sky-700 dark:text-cyan-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Marcha de Rayos 1:1 en Prisma Óptico con Desviación Angular
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-sky-700 dark:text-cyan-300 font-mono font-normal border border-cyan-500/30">
                Problema 11 Canónico
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Deducción geométrica rigurosa de los ángulos α, β y el ángulo de desviación δ = β − α.
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-300 dark:border-slate-700 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Valores Oficiales</span>
        </button>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060a12]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controles interactivos */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-700 dark:text-slate-300 font-medium">Ángulo del prisma (α):</span>
            <span className="font-mono font-bold text-sky-700 dark:text-cyan-300">{alphaDeg}°</span>
          </div>
          <input
            type="range"
            min="10"
            max="40"
            step="1"
            value={alphaDeg}
            onChange={(e) => setAlphaDeg(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] text-slate-600 dark:text-slate-400 font-mono">
            <span>10°</span>
            <button onClick={() => setAlphaDeg(25)} className="text-sky-700 dark:text-cyan-400 font-bold hover:underline">
              25° (UTN)
            </button>
            <span>40°</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-700 dark:text-slate-300 font-medium">Índice del vidrio (n):</span>
            <span className="font-mono font-bold text-sky-700 dark:text-cyan-300">{nPrism.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="1.1"
            max="1.8"
            step="0.05"
            value={nPrism}
            onChange={(e) => setNPrism(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] text-slate-600 dark:text-slate-400 font-mono">
            <span>1.10</span>
            <button onClick={() => setNPrism(1.5)} className="text-sky-700 dark:text-cyan-400 font-bold hover:underline">
              1.50 (UTN)
            </button>
            <span>1.80</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/60 flex flex-col justify-between space-y-2">
          <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">Capas visuales didácticas:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAngles(!showAngles)}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold border transition-all ${
                showAngles
                  ? 'bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/40'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
              }`}
            >
              {showAngles ? '✓ Ángulos' : 'Ángulos'}
            </button>
            <button
              onClick={() => setShowExtension(!showExtension)}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold border transition-all ${
                showExtension
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
              }`}
            >
              {showExtension ? '✓ Prolongación' : 'Prolongación'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
