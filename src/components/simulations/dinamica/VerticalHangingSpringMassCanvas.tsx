import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { VerticalHangingSpringMassSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Ruler } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface VerticalHangingSpringMassCanvasProps {
  config?: VerticalHangingSpringMassSimulationConfig;
}

export const VerticalHangingSpringMassCanvas: React.FC<VerticalHangingSpringMassCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros interactivos
  const [springK, setSpringK] = useState<number>(config?.springK ?? 25); // 25 N/m
  const [hangingMassKg, setHangingMassKg] = useState<number>(config?.hangingMassKg ?? 0.3); // 300 g = 0.3 kg
  const [targetStretchCm, setTargetStretchCm] = useState<number>(config?.targetStretchCm ?? 20); // 20 cm

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Fórmulas físicas canónicas
  const g = 10; // m/s^2
  const weightN = hangingMassKg * g; // 0.3 * 10 = 3 N
  // Estiramiento con sólo la masa: Δx1 = P / k
  const stretchOnlyWeightM = springK > 0 ? weightN / springK : 0;
  const stretchOnlyWeightCm = stretchOnlyWeightM * 100; // 12 cm
  // Para alcanzar el estiramiento meta (20 cm = 0.2 m):
  const targetStretchM = targetStretchCm / 100; // 0.20 m
  const targetSpringForceN = springK * targetStretchM; // 25 * 0.20 = 5 N
  // Fuerza adicional hacia abajo necesaria: F_adicional = Fe_meta - P
  const requiredForceN = Math.max(0, targetSpringForceN - weightN); // 5 - 3 = 2 N

  const handleReset = () => {
    setSpringK(config?.springK ?? 25);
    setHangingMassKg(config?.hangingMassKg ?? 0.3);
    setTargetStretchCm(config?.targetStretchCm ?? 20);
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
      // MODO 1: MONTAJE FÍSICO 1:1 - TRES ESTADOS TÉCNICOS COMPARATIVOS
      // 1) Sin deformar (L0)
      // 2) Con masa en equilibrio (Δx = 12 cm)
      // 3) Con masa + fuerza hacia abajo (Δx = 20 cm, F = 2 N)
      // =======================================================================
      const ceilingY = height * 0.16;
      const isCompact = width < 500;
      const naturalLengthPx = isCompact ? 105 : 130;
      const pxPerCm = isCompact ? 6.0 : 7.5; // 1 cm = 7.5 px -> 20 cm = 150 px

      // Techo rígido superior
      drawSurfaceWithHatching(ctx, isCompact ? 16 : 40, ceilingY, width - (isCompact ? 16 : 40), isDark, isCompact ? 'Techo Rígido' : 'Techo Rígido de Suspensión');

      const col1X = isCompact ? width * 0.18 : width * 0.20; // Estado Libre
      const col2X = width * 0.50; // Estado Sólo Masa (12 cm)
      const col3X = isCompact ? width * 0.80 : width * 0.80; // Estado Masa + Fuerza (20 cm)

      // Función auxiliar para dibujar un resorte vertical helicoidal
      const drawHangingSpring = (
        anchorX: number,
        stretchCm: number,
        color: string,
        numCoils = 11,
        coilRadius = 13
      ) => {
        const springLen = naturalLengthPx + stretchCm * pxPerCm;
        const startY = ceilingY;
        const endY = startY + springLen;
        const step = springLen / (numCoils * 2);

        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(anchorX, startY);
        ctx.lineTo(anchorX, startY + step / 2);

        for (let i = 0; i < numCoils * 2; i++) {
          const y = startY + step / 2 + i * step;
          const xOffset = i % 2 === 0 ? -coilRadius : coilRadius;
          ctx.lineTo(anchorX + xOffset, y);
        }
        ctx.lineTo(anchorX, endY);
        ctx.stroke();

        // Anillo superior e inferior
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.arc(anchorX, startY + 4, 3, 0, Math.PI * 2);
        ctx.arc(anchorX, endY - 4, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        return endY;
      };

      // -----------------------------------------------------------------------
      // 1. ESTADO A: Resorte Libre sin carga
      // -----------------------------------------------------------------------
      const botYA = drawHangingSpring(col1X, 0, isDark ? '#64748b' : '#94a3b8');

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ESTADO A: LIBRE', col1X, ceilingY - 14);
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText('(Longitud natural L₀)', col1X, botYA + 24);

      // Línea de referencia L0 horizontal punteada en todo el canvas
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(col1X - 40, botYA);
      ctx.lineTo(width - 40, botYA);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Posición 0 (Sin deformar)', col1X + 24, botYA - 5);

      // -----------------------------------------------------------------------
      // 2. ESTADO B: Con Masa Suspendida (P = 3 N -> Δx = 12 cm)
      // -----------------------------------------------------------------------
      const botYB = drawHangingSpring(col2X, stretchOnlyWeightCm, isDark ? '#38bdf8' : '#0284c7');

      // Bloque de masa 300 g
      const massW = 46;
      const massH = 34;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(col2X - massW / 2, botYB, massW, massH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${(hangingMassKg * 1000).toFixed(0)} g`, col2X, botYB + 16);
      ctx.font = '8.5px "JetBrains Mono", monospace';
      ctx.fillText(`P = ${weightN.toFixed(1)} N`, col2X, botYB + 28);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText('ESTADO B: SÓLO MASA', col2X, ceilingY - 14);

      // Cota de estiramiento 12 cm
      const cotaBX = col2X - 35;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cotaBX, botYA);
      ctx.lineTo(cotaBX, botYB);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cotaBX - 3, botYA + 4);
      ctx.lineTo(cotaBX, botYA);
      ctx.lineTo(cotaBX + 3, botYA + 4);
      ctx.moveTo(cotaBX - 3, botYB - 4);
      ctx.lineTo(cotaBX, botYB);
      ctx.lineTo(cotaBX + 3, botYB - 4);
      ctx.stroke();

      ctx.fillStyle = '#0284c7';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`Δx₁ = ${stretchOnlyWeightCm.toFixed(1)} cm`, cotaBX - 5, (botYA + botYB) / 2 + 3);
      ctx.restore();

      // -----------------------------------------------------------------------
      // 3. ESTADO C: Masa + Fuerza Adicional Requerida F = 2 N (Δx = 20 cm)
      // -----------------------------------------------------------------------
      const botYC = drawHangingSpring(col3X, targetStretchCm, '#10b981');

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.25)' : '#a7f3d0';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(col3X - massW / 2, botYC, massW, massH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#d1fae5' : '#047857';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${(hangingMassKg * 1000).toFixed(0)} g`, col3X, botYC + 16);
      ctx.font = '8.5px "JetBrains Mono", monospace';
      ctx.fillText(`P = ${weightN.toFixed(1)} N`, col3X, botYC + 28);

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText('ESTADO C: META 20 cm', col3X, ceilingY - 14);

      // Flecha de fuerza adicional aplicada hacia abajo F_ext = 2 N
      drawVectorArrow(
        ctx,
        col3X,
        botYC + massH,
        col3X,
        botYC + massH + 50,
        '#ef4444',
        `F_ext = ${requiredForceN.toFixed(1)} N (Requerida)`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Cota de estiramiento total meta = 20 cm
      const cotaCX = isCompact ? col3X - 32 : col3X + 35;
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cotaCX, botYA);
      ctx.lineTo(cotaCX, botYC);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cotaCX - 3, botYA + 4);
      ctx.lineTo(cotaCX, botYA);
      ctx.lineTo(cotaCX + 3, botYA + 4);
      ctx.moveTo(cotaCX - 3, botYC - 4);
      ctx.lineTo(cotaCX, botYC);
      ctx.lineTo(cotaCX + 3, botYC - 4);
      ctx.stroke();

      ctx.fillStyle = '#10b981';
      ctx.font = isCompact ? 'bold 9px "JetBrains Mono", monospace' : 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = isCompact ? 'right' : 'left';
      ctx.fillText(
        isCompact ? `Δx₂=${targetStretchCm.toFixed(0)}cm` : `Δx₂ = ${targetStretchCm.toFixed(1)} cm`,
        isCompact ? cotaCX - 5 : cotaCX + 6,
        (botYA + botYC) / 2 + 3
      );
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DE LOS DOS ESTADOS AISLADOS (CERO SUPERPOSICIÓN)
      // =======================================================================
      const centerY = height * 0.48;
      const dclB_X = width * 0.35;
      const dclC_X = width * 0.70;
      const boxSize = 52;

      // 1. Eje vertical Canónico +Y a la izquierda
      const axisX = width * 0.12;
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(axisX, centerY + 110);
      ctx.lineTo(axisX, centerY - 110);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(axisX - 4, centerY - 104);
      ctx.lineTo(axisX, centerY - 110);
      ctx.lineTo(axisX + 4, centerY - 104);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+Y', axisX, centerY - 120);
      ctx.fillText('Eje Canónico', axisX, centerY + 128);
      ctx.restore();

      // -----------------------------------------------------------------------
      // 2. DCL ESTADO B: SÓLO MASA (Δx = 12 cm)
      // -----------------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(dclB_X - boxSize / 2, centerY - boxSize / 2, boxSize, boxSize, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MASA m', dclB_X, centerY - 4);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('300 g', dclB_X, centerY + 10);

      // Peso P hacia abajo = 3 N
      drawVectorArrow(
        ctx,
        dclB_X,
        centerY + boxSize / 2,
        dclB_X,
        centerY + boxSize / 2 + 75,
        '#ef4444',
        `P = ${weightN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Fuerza elástica hacia arriba Fe = 3 N
      drawVectorArrow(
        ctx,
        dclB_X,
        centerY - boxSize / 2,
        dclB_X,
        centerY - boxSize / 2 - 75,
        '#0284c7',
        `F_e = ${weightN.toFixed(1)} N (k · 12 cm)`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText('DCL: Sólo Peso (12 cm)', dclB_X, centerY - boxSize / 2 - 95);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('ΣFy = Fe - P = 0', dclB_X, centerY + boxSize / 2 + 100);
      ctx.restore();

      // -----------------------------------------------------------------------
      // 3. DCL ESTADO C: MASA + FUERZA ADICIONAL REQUERIDA (Δx = 20 cm)
      // -----------------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.2)' : '#d1fae5';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(dclC_X - boxSize / 2, centerY - boxSize / 2, boxSize, boxSize, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#34d399' : '#059669';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('MASA m', dclC_X, centerY - 4);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('300 g', dclC_X, centerY + 10);

      // Fuerza elástica restauradora hacia arriba Fe = 5 N
      drawVectorArrow(
        ctx,
        dclC_X,
        centerY - boxSize / 2,
        dclC_X,
        centerY - boxSize / 2 - 110,
        '#10b981',
        `F_e = ${targetSpringForceN.toFixed(1)} N (k · 20 cm)`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Peso P hacia abajo = 3 N (anclado a la izquierda de la base)
      drawVectorArrow(
        ctx,
        dclC_X - 12,
        centerY + boxSize / 2,
        dclC_X - 12,
        centerY + boxSize / 2 + 75,
        '#ef4444',
        `P = ${weightN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      // Fuerza adicional F_ext requerida hacia abajo = 2 N (anclada a la derecha de la base)
      drawVectorArrow(
        ctx,
        dclC_X + 12,
        centerY + boxSize / 2,
        dclC_X + 12,
        centerY + boxSize / 2 + 50,
        '#f59e0b',
        `F_ext = ${requiredForceN.toFixed(1)} N`,
        { labelPosition: 'end', labelOffset: 14 }
      );

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.fillText('DCL: Con Fuerza Externa (20 cm)', dclC_X, centerY - boxSize / 2 - 125);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('ΣFy = Fe - P - Fext = 0', dclC_X, centerY + boxSize / 2 + 100);
      ctx.fillText('5 N - 3 N - 2 N = 0  ✓', dclC_X, centerY + boxSize / 2 + 114);
      ctx.restore();
    }
  }, [springK, hangingMassKg, targetStretchCm, viewMode, weightN, stretchOnlyWeightCm, targetSpringForceN, requiredForceN, isDark, resizeTick]);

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
              DCL Comparativo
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

        {/* HUD Telemetría Problema 33 */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Calibración & Fuerza Requerida</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                Fe = P + F
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Rigidez k (Calibrada):</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{springK} N/m</span>
                <span className="text-[9px] text-slate-600 dark:text-slate-400"> (5 N / 0.2 m)</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Peso Masa (300 g):</span>
                <span className="font-bold text-slate-700 dark:text-[#e7e1de]">{weightN.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Estiramiento Sólo Peso:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">{stretchOnlyWeightCm.toFixed(1)} cm</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Estiramiento Meta:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{targetStretchCm.toFixed(1)} cm</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Adicional Requerida F:</span>
                <span className="text-base font-extrabold text-amber-600 dark:text-amber-400">
                  {requiredForceN.toFixed(2)} N
                </span>
                <span className="text-[10px] text-slate-500 ml-1.5">(Fe = 5 N equilibra 3 N + 2 N)</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              F = 2 N (Cotejo oficial pág. 42)
            </div>
          </div>
        )}

      {/* Controles y Sliders Dinámicos */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Masa Suspendida (0.1 a 0.5 kg) */}
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Masa m:</span>
            <input
              type="range"
              min="0.1"
              max="0.5"
              step="0.05"
              value={hangingMassKg}
              onChange={(e) => setHangingMassKg(parseFloat(e.target.value))}
              className="w-24 sm:w-32 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-16 text-slate-700 dark:text-[#e7e1de]">
              {(hangingMassKg * 1000).toFixed(0)} g
            </span>
          </div>

          {/* Rigidez k (15 a 40 N/m) */}
          <div className="flex items-center gap-2">
            <Ruler className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Rigidez k:</span>
            <input
              type="range"
              min="15"
              max="40"
              step="5"
              value={springK}
              onChange={(e) => setSpringK(parseFloat(e.target.value))}
              className="w-24 sm:w-32 accent-emerald-600"
            />
            <span className="text-xs font-mono font-bold w-16 text-slate-700 dark:text-[#e7e1de]">
              {springK} N/m
            </span>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer text-xs font-mono"
            title="Restablecer valores originales"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Original (m=300g, k=25N/m)
          </button>
        </div>
      </div>
    </div>
  );
};
