import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MarbleTableFourSpringsSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Ruler } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface MarbleTableFourSpringsCanvasProps {
  config?: MarbleTableFourSpringsSimulationConfig;
}

export const MarbleTableFourSpringsCanvas: React.FC<MarbleTableFourSpringsCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros de la simulación
  const [slabMass, setSlabMass] = useState<number>(config?.slabMassKg ?? 50); // 50 kg
  const [springK, setSpringK] = useState<number>(config?.springK ?? 10000); // 10000 N/m
  const [isLoaded, setIsLoaded] = useState<boolean>(true); // con mesada puesta vs resorte libre
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Constantes físicas del problema canónico
  const g = 10; // m/s^2 canónico UTN
  const totalWeightN = slabMass * g; // P = 500 N
  const numSprings = 4;
  const forcePerSpringN = isLoaded ? totalWeightN / numSprings : 0; // 125 N por resorte

  // Compresión y espacio libre
  // Δx = F / k = 125 N / 10000 N/m = 0.0125 m = 1.25 cm
  const freeLengthCm = config?.freeLengthCm ?? 5.0; // 5 cm
  const compressionM = springK > 0 ? forcePerSpringN / springK : 0;
  const compressionCm = compressionM * 100; // 1.25 cm
  const clearSpaceCm = isLoaded ? Math.max(0, freeLengthCm - compressionCm) : freeLengthCm; // 3.75 cm

  const handleReset = () => {
    setSlabMass(config?.slabMassKg ?? 50);
    setSpringK(config?.springK ?? 10000);
    setIsLoaded(true);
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
      // MODO 1: MONTAJE FÍSICO 1:1 CON PERSPECTIVA TÉCNICA FRONTAL
      // =======================================================================
      const groundY = height * 0.74;
      const isNarrow = width < 480;
      const tableBaseX1 = isNarrow ? 54 : Math.max(108, width * 0.16);
      const tableBaseX2 = isNarrow ? width - 24 : width * 0.82;
      const tableBaseWidth = tableBaseX2 - tableBaseX1;

      // 1. Mesa base horizontal de soporte rígido
      drawSurfaceWithHatching(ctx, tableBaseX1 - 20, groundY, tableBaseX2 + 20, isDark, 'Mesa Base Rígida Horizontal');

      // Patas de soporte de la mesa base
      ctx.save();
      ctx.fillStyle = isDark ? '#27272a' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      const legW = 16;
      const legH = height - groundY - 10;
      ctx.fillRect(tableBaseX1, groundY, legW, legH);
      ctx.strokeRect(tableBaseX1, groundY, legW, legH);
      ctx.fillRect(tableBaseX2 - legW, groundY, legW, legH);
      ctx.strokeRect(tableBaseX2 - legW, groundY, legW, legH);
      ctx.restore();

      // 2. Escala visual de altura: 5 cm libre = 180 px
      const pxPerCm = 36;
      const freeHeightPx = freeLengthCm * pxPerCm; // 180 px
      const currentHeightPx = clearSpaceCm * pxPerCm; // 135 px cuando cargada (5 - 1.25 = 3.75 cm)
      const slabBottomY = groundY - currentHeightPx;
      const slabThickness = 34;
      const slabTopY = slabBottomY - slabThickness;

      // Posiciones de los 4 resortes en la mesa
      // Distribuimos 4 resortes simétricamente
      const springCols = [
        tableBaseX1 + tableBaseWidth * 0.15,
        tableBaseX1 + tableBaseWidth * 0.38,
        tableBaseX1 + tableBaseWidth * 0.62,
        tableBaseX1 + tableBaseWidth * 0.85,
      ];

      // Dibujar los 4 resortes verticales
      springCols.forEach((sx, idx) => {
        const coils = 9;
        const coilWidth = 26;
        const topY = slabBottomY;
        const botY = groundY;
        const h = botY - topY;
        const step = h / (coils * 2);

        ctx.save();
        ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(sx, botY);
        ctx.lineTo(sx, botY - step / 2);

        for (let i = 0; i < coils * 2; i++) {
          const y = botY - step / 2 - i * step;
          const xOffset = i % 2 === 0 ? -coilWidth / 2 : coilWidth / 2;
          ctx.lineTo(sx + xOffset, y);
        }
        ctx.lineTo(sx, topY);
        ctx.stroke();

        // Placas de apoyo superior e inferior de cada resorte
        ctx.fillStyle = isDark ? '#64748b' : '#475569';
        ctx.fillRect(sx - coilWidth / 2 - 3, botY - 3, coilWidth + 6, 4);
        ctx.fillRect(sx - coilWidth / 2 - 3, topY - 1, coilWidth + 6, 4);

        // Rótulo del resorte
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = `bold ${isNarrow ? 8.5 : 9}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        const kSub = ['₁', '₂', '₃', '₄'][idx];
        ctx.fillText(isNarrow ? `k${kSub}` : `k${kSub}=${springK}`, sx, botY + 18);
        ctx.restore();
      });

      // 3. Mesada de mármol
      if (isLoaded) {
        ctx.save();
        const slabX = tableBaseX1 + tableBaseWidth * 0.08;
        const slabW = tableBaseWidth * 0.84;

        // Gradiente simulando textura de mármol pulido
        const marbleGrad = ctx.createLinearGradient(slabX, slabTopY, slabX + slabW, slabBottomY);
        if (isDark) {
          marbleGrad.addColorStop(0, '#334155');
          marbleGrad.addColorStop(0.3, '#475569');
          marbleGrad.addColorStop(0.7, '#334155');
          marbleGrad.addColorStop(1, '#1e293b');
        } else {
          marbleGrad.addColorStop(0, '#e2e8f0');
          marbleGrad.addColorStop(0.3, '#f1f5f9');
          marbleGrad.addColorStop(0.7, '#e2e8f0');
          marbleGrad.addColorStop(1, '#cbd5e1');
        }

        ctx.fillStyle = marbleGrad;
        ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(slabX, slabTopY, slabW, slabThickness, 4);
        ctx.fill();
        ctx.stroke();

        // Veteado de mármol decorativo
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(100, 116, 139, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(slabX + 30, slabTopY + 5);
        ctx.lineTo(slabX + 90, slabBottomY - 6);
        ctx.lineTo(slabX + 150, slabTopY + 12);
        ctx.moveTo(slabX + slabW - 120, slabBottomY - 4);
        ctx.lineTo(slabX + slabW - 60, slabTopY + 8);
        ctx.stroke();

        // Rótulo de la mesada
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
        ctx.font = `bold ${isNarrow ? 10 : 12}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(
          isNarrow
            ? `MESADA (${slabMass}kg · ${totalWeightN}N)`
            : `MESADA DE MÁRMOL (M = ${slabMass} kg · P = ${totalWeightN} N)`,
          slabX + slabW / 2,
          slabTopY + 21
        );
        ctx.restore();
      }

      // 4. Regla Técnica Vertical Graduada con Cotas de Longitud
      const rulerX = width - (isNarrow ? 12 : 24);
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;

      // Línea de referencia de la regla
      ctx.beginPath();
      ctx.moveTo(rulerX, groundY - freeHeightPx - 20);
      ctx.lineTo(rulerX, groundY);
      ctx.stroke();

      // Línea de referencia de altura libre L0 = 5 cm
      const freeY = groundY - freeHeightPx;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(tableBaseX1, freeY);
      ctx.lineTo(rulerX, freeY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`L₀ = ${freeLengthCm.toFixed(1)} cm (sin carga)`, rulerX - 8, freeY - 8);

      // Cota de compresión Δx (entre altura libre y posición de mesada)
      if (isLoaded && compressionCm > 0.05) {
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rulerX - 10, freeY);
        ctx.lineTo(rulerX - 10, slabBottomY);
        ctx.stroke();

        // Flechitas
        ctx.beginPath();
        ctx.moveTo(rulerX - 14, freeY + 4);
        ctx.lineTo(rulerX - 10, freeY);
        ctx.lineTo(rulerX - 6, freeY + 4);
        ctx.moveTo(rulerX - 14, slabBottomY - 4);
        ctx.lineTo(rulerX - 10, slabBottomY);
        ctx.lineTo(rulerX - 6, slabBottomY - 4);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`Δx = ${compressionCm.toFixed(2)} cm`, rulerX - 18, (freeY + slabBottomY) / 2 + 3);
        ctx.restore();
      }

      // Cota del espacio libre d = 3.75 cm (alineada limpia junto a la línea verde sin pisarla)
      const cotaDimX = isNarrow ? 14 : tableBaseX1 - 14;
      ctx.save();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cotaDimX, groundY);
      ctx.lineTo(cotaDimX, slabBottomY);
      ctx.stroke();

      // Flechitas cota d
      ctx.beginPath();
      ctx.moveTo(cotaDimX - 4, groundY - 4);
      ctx.lineTo(cotaDimX, groundY);
      ctx.lineTo(cotaDimX + 4, groundY - 4);
      ctx.moveTo(cotaDimX - 4, slabBottomY + 4);
      ctx.lineTo(cotaDimX, slabBottomY);
      ctx.lineTo(cotaDimX + 4, slabBottomY + 4);
      ctx.stroke();

      // Líneas guía auxiliares
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(cotaDimX, slabBottomY);
      ctx.lineTo(tableBaseX1 + tableBaseWidth * 0.08, slabBottomY);
      ctx.moveTo(cotaDimX, groundY);
      ctx.lineTo(tableBaseX1, groundY);
      ctx.stroke();

      ctx.fillStyle = '#10b981';
      ctx.font = `bold ${isNarrow ? 9.5 : 11}px "JetBrains Mono", monospace`;
      ctx.textAlign = isNarrow ? 'left' : 'right';
      const cotaTextX = isNarrow ? cotaDimX + 6 : cotaDimX - 6;
      ctx.fillText(`d=${clearSpaceCm.toFixed(2)}cm`, cotaTextX, (groundY + slabBottomY) / 2 - 2);
      ctx.font = '8.5px "JetBrains Mono", monospace';
      ctx.fillText(isNarrow ? 'libre' : '(Espacio libre)', cotaTextX, (groundY + slabBottomY) / 2 + 11);
      ctx.restore();

      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DE CUERPOS AISLADOS CON CERO SUPERPOSICIÓN (REGLA DE ORO #5)
      // =======================================================================
      const isNarrow = width < 460;
      const topCenterY = isNarrow ? height * 0.35 : height * 0.5;
      const botCenterY = isNarrow ? height * 0.77 : height * 0.5;

      // 1. Columna Izquierda: Ejes Canónicos
      const axisX = isNarrow ? 30 : Math.max(40, width * 0.11);
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(axisX, topCenterY + 68);
      ctx.lineTo(axisX, topCenterY - 68);
      ctx.stroke();
      // Flecha Y+
      ctx.beginPath();
      ctx.moveTo(axisX - 4, topCenterY - 62);
      ctx.lineTo(axisX, topCenterY - 68);
      ctx.lineTo(axisX + 4, topCenterY - 62);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+Y', axisX, topCenterY - 78);
      ctx.fillText('Equilibrio', axisX, topCenterY + 86);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('ΣFy = 0', axisX, topCenterY + 100);
      ctx.restore();

      // 2. DCL Mesada de Mármol
      const slabCenterX = isNarrow ? width * 0.58 : width * 0.45;
      const slabBoxW = isNarrow ? Math.min(188, width * 0.64) : Math.min(240, Math.max(150, width * 0.36));
      const slabBoxH = 44;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.4)' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(slabCenterX - slabBoxW / 2, topCenterY - slabBoxH / 2, slabBoxW, slabBoxH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = `bold ${isNarrow ? 10 : 11}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('MESADA AISLADA', slabCenterX, topCenterY - 2);
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText(`(M = ${slabMass} kg)`, slabCenterX, topCenterY + 12);

      // Vector Peso hacia abajo P = 500 N desde el centro de gravedad
      drawVectorArrow(
        ctx,
        slabCenterX,
        topCenterY + slabBoxH / 2,
        slabCenterX,
        topCenterY + slabBoxH / 2 + (isNarrow ? 52 : 80),
        '#ef4444',
        `P = ${totalWeightN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 4 Fuerzas Elásticas hacia arriba (escalonamiento alternado en dos niveles)
      const springOffsets = [-0.375, -0.125, 0.125, 0.375].map((f) => f * slabBoxW);
      springOffsets.forEach((off, i) => {
        const anchorX = slabCenterX + off;
        drawVectorArrow(
          ctx,
          anchorX,
          topCenterY - slabBoxH / 2,
          anchorX,
          topCenterY - slabBoxH / 2 - (isNarrow ? 44 : 60),
          '#10b981',
          `F_e${i + 1} = ${forcePerSpringN.toFixed(0)} N`,
          { labelPosition: 'end', labelOffset: i % 2 === 0 ? 14 : 42 }
        );
      });
      ctx.restore();

      // 3. DCL de 1 Resorte Aislado
      const springBoxX = isNarrow ? width * 0.56 : Math.min(width - 62, width * 0.84);
      const spW = isNarrow ? 82 : Math.min(76, Math.max(66, width * 0.16));
      const spH = isNarrow ? 52 : 60;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.15)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(springBoxX - spW / 2, botCenterY - spH / 2, spW, spH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('RESORTE i', springBoxX, botCenterY - 6);
      ctx.font = '8.5px "JetBrains Mono", monospace';
      ctx.fillText(`k = ${springK} N/m`, springBoxX, botCenterY + 8);
      ctx.fillText(`Δx = ${compressionCm.toFixed(2)} cm`, springBoxX, botCenterY + 20);

      // Fuerza normal de la base hacia arriba N_base = 125 N
      drawVectorArrow(
        ctx,
        springBoxX,
        botCenterY - spH / 2,
        springBoxX,
        botCenterY - spH / 2 - (isNarrow ? 36 : 50),
        '#0284c7',
        `N_base = ${forcePerSpringN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Fuerza que ejerce la mesada hacia abajo (3ª Ley con F_e) F_mesada = 125 N
      drawVectorArrow(
        ctx,
        springBoxX,
        botCenterY + spH / 2,
        springBoxX,
        botCenterY + spH / 2 + (isNarrow ? 36 : 50),
        '#ef4444',
        `F_mesada = ${forcePerSpringN.toFixed(0)} N`,
        { labelPosition: 'end', labelOffset: 14 }
      );
      ctx.restore();
    }
  }, [slabMass, springK, isLoaded, viewMode, compressionCm, clearSpaceCm, totalWeightN, forcePerSpringN, freeLengthCm, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Contenedor Canvas */}
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <div className="flex rounded-xl bg-white/90 dark:bg-[#181614]/90 p-0.5 border border-slate-200 dark:border-[#373432] shadow-sm backdrop-blur-xs">
            <button
              onClick={() => setViewMode('real')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'real'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Montaje 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'dcl'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              DCL Mesada y Resortes
            </button>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className="p-1.5 rounded-xl bg-white/90 dark:bg-[#181614]/90 border border-slate-200 dark:border-[#373432] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27] transition-all shadow-sm backdrop-blur-xs cursor-pointer"
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Problema 31 */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Equilibrio 4 Resortes en Paralelo</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                P = 4 · Fe
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Peso Total Mesada:</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{totalWeightN} N</span>
                <span className="text-[9px] text-slate-600 dark:text-slate-400"> (M = {slabMass} kg)</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Carga p/ Resorte:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{forcePerSpringN.toFixed(1)} N</span>
                <span className="text-[9px] text-slate-600 dark:text-slate-400"> (P / 4)</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Longitud Libre L₀:</span>
                <span className="font-bold text-slate-700 dark:text-[#e7e1de]">{freeLengthCm.toFixed(2)} cm</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Compresión Δx:</span>
                <span className="font-bold text-rose-500 dark:text-rose-400">{compressionCm.toFixed(2)} cm</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Espacio Libre Resultante d:</span>
                <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                  {clearSpaceCm.toFixed(2)} cm
                </span>
                <span className="text-[10px] text-slate-500 ml-1.5">({(clearSpaceCm / 100).toFixed(4)} m)</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              d = 5 cm - 1.25 cm = 3.75 cm (Cotejo oficial pág. 42)
            </div>
          </div>
        )}

      {/* Controles y Sliders Dinámicos */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Masa de la Mesada (20 a 100 kg) */}
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Masa Mesada:</span>
            <input
              type="range"
              min="20"
              max="100"
              step="5"
              value={slabMass}
              onChange={(e) => setSlabMass(parseFloat(e.target.value))}
              className="w-28 sm:w-36 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-14 text-slate-700 dark:text-[#e7e1de]">
              {slabMass} kg
            </span>
          </div>

          {/* Constante Elástica k (5000 a 20000 N/m) */}
          <div className="flex items-center gap-2">
            <Ruler className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Rigidez k:</span>
            <input
              type="range"
              min="5000"
              max="20000"
              step="1000"
              value={springK}
              onChange={(e) => setSpringK(parseFloat(e.target.value))}
              className="w-28 sm:w-36 accent-sky-600"
            />
            <span className="text-xs font-mono font-bold w-20 text-slate-700 dark:text-[#e7e1de]">
              {springK} N/m
            </span>
          </div>

          <button
            onClick={() => setIsLoaded(!isLoaded)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              isLoaded
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 border border-amber-300 dark:border-amber-700'
                : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700'
            }`}
          >
            {isLoaded ? 'Quitar Mesada' : 'Apoyar Mesada (50 kg)'}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer text-xs font-mono"
            title="Restablecer valores originales"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Original (M=50kg, k=10000N/m)
          </button>
        </div>
      </div>
    </div>
  );
};
