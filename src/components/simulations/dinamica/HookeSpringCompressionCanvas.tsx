import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HookeSpringCompressionSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, ArrowLeft, Ruler } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface HookeSpringCompressionCanvasProps {
  config?: HookeSpringCompressionSimulationConfig;
}

export const HookeSpringCompressionCanvas: React.FC<HookeSpringCompressionCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [springK, setSpringK] = useState<number>(config?.springKNCm ?? 20); // 20 N/cm (= 2000 N/m)
  const [appliedForce, setAppliedForce] = useState<number>(config?.forceN ?? 100); // 100 N

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Compresión analítica según Ley de Hooke:
  // F = k * Δx  =>  Δx = F / k (en cm)
  const deltaXCm = springK > 0 ? appliedForce / springK : 0;
  const deltaXM = deltaXCm / 100;
  const springKNm = springK * 100; // N/m

  const handleReset = () => {
    setSpringK(config?.springKNCm ?? 20);
    setAppliedForce(config?.forceN ?? 100);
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
      // MONTAJE FÍSICO 1:1: PARED RÍGIDA, RESORTE COMPRIMIDO, PISTÓN Y REGLA
      // =======================================================================
      const isCompact = width < 500;
      const wallX = isCompact ? 26 : 80;
      const groundY = height * 0.62;
      const springCenterY = groundY - 45;

      // 1. Pared vertical izquierda (anclaje fijo)
      ctx.save();
      ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wallX, groundY - 140);
      ctx.lineTo(wallX, groundY);
      ctx.stroke();

      // Rayado técnico de la pared (hatching a la izquierda)
      ctx.lineWidth = 1;
      const hatchLen = 10;
      for (let y = groundY - 140; y <= groundY; y += 12) {
        ctx.beginPath();
        ctx.moveTo(wallX, y);
        ctx.lineTo(wallX - hatchLen, y + hatchLen);
        ctx.stroke();
      }

      // Guía / Superficie horizontal lisa de apoyo
      drawSurfaceWithHatching(ctx, wallX, groundY, width - (isCompact ? 16 : 40), isDark, isCompact ? 'Mesa Sin Fricción' : 'Mesa Horizontal Sin Fricción');

      // 2. Parámetros del resorte
      // Longitud natural: L0 = 15 cm
      const cmToPx = isCompact ? 9.5 : 14; // 1 cm = 14 px
      const naturalLengthCm = 15;
      const naturalLengthPx = naturalLengthCm * cmToPx; // 210 px
      const compressionPx = deltaXCm * cmToPx;
      const currentLengthPx = naturalLengthPx - compressionPx;

      const springStartX = wallX;
      const springEndX = wallX + currentLengthPx;

      // Dibujar espiras del resorte helicoidal (zigzag suave)
      const numCoils = 14;
      const coilRadius = 24;
      const step = currentLengthPx / (numCoils * 2);

      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(springStartX, springCenterY);

      for (let i = 1; i <= numCoils * 2 - 1; i++) {
        const x = springStartX + i * step;
        const y = i % 2 === 1 ? springCenterY - coilRadius : springCenterY + coilRadius;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(springEndX, springCenterY);
      ctx.stroke();

      // Anclaje a la pared
      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
      ctx.beginPath();
      ctx.arc(springStartX, springCenterY, 5, 0, Math.PI * 2);
      ctx.fill();

      // 3. Émbolo / Bloque compresor
      const plungerW = 44;
      const plungerH = 64;
      const plungerX = springEndX;
      const plungerY = groundY - plungerH;

      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.25)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(plungerX, plungerY, plungerW, plungerH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fde047' : '#b45309';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Émbolo', plungerX + plungerW / 2, plungerY + plungerH / 2);

      // 4. Vector de Fuerza Externa Compresora F (hacia la izquierda)
      if (appliedForce > 0) {
        const fArrowLen = Math.min(90, appliedForce * 0.55);
        drawVectorArrow(
          ctx,
          plungerX + plungerW + fArrowLen + 20,
          springCenterY,
          plungerX + plungerW + 2,
          springCenterY,
          '#ef4444',
          `F = ${appliedForce.toFixed(0)} N`,
          { labelPosition: 'above', labelOffset: 14 }
        );
      }

      // Vector de Fuerza Elástica Restauradora (hacia la derecha sobre el émbolo)
      if (appliedForce > 0) {
        drawVectorArrow(
          ctx,
          plungerX,
          springCenterY - 18,
          plungerX + 45,
          springCenterY - 18,
          '#38bdf8',
          `F_e = ${appliedForce.toFixed(0)} N`,
          { labelPosition: 'above', labelOffset: 12 }
        );
      }

      // 5. Regla métrica y cotas de dimensión
      const rulerY = groundY + 36;
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(wallX, rulerY);
      ctx.lineTo(wallX + naturalLengthPx + 40, rulerY);
      ctx.stroke();

      // Marcas de la regla cada 1 cm y 5 cm
      ctx.font = '8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let c = 0; c <= naturalLengthCm + 2; c++) {
        const mx = wallX + c * cmToPx;
        const isMajor = c % 5 === 0;
        ctx.beginPath();
        ctx.moveTo(mx, rulerY);
        ctx.lineTo(mx, rulerY + (isMajor ? 10 : 5));
        ctx.stroke();

        if (isMajor) {
          ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
          ctx.fillText(`${c}cm`, mx, rulerY + 22);
        }
      }

      // Líneas de cota técnica:
      // A) Longitud Natural L0 (posición original sin comprimir)
      const naturalEndPx = wallX + naturalLengthPx;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(naturalEndPx, springCenterY - 35);
      ctx.lineTo(naturalEndPx, groundY + 25);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'L₀' : 'L₀ (sin comprimir)', Math.min(width - 14, naturalEndPx), springCenterY - 40);

      // B) Cota de compresión Δx (entre posición actual y posición natural)
      if (compressionPx > 4) {
        const dimY = springCenterY - 48;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(springEndX, dimY);
        ctx.lineTo(naturalEndPx, dimY);
        ctx.stroke();

        // Flechitas en los extremos de la cota
        ctx.beginPath();
        ctx.moveTo(springEndX + 4, dimY - 3);
        ctx.lineTo(springEndX, dimY);
        ctx.lineTo(springEndX + 4, dimY + 3);
        ctx.moveTo(naturalEndPx - 4, dimY - 3);
        ctx.lineTo(naturalEndPx, dimY);
        ctx.lineTo(naturalEndPx - 4, dimY + 3);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`Δx = ${deltaXCm.toFixed(1)} cm`, (springEndX + naturalEndPx) / 2, dimY - 8);
      }

      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DE CUERPOS AISLADOS (CERO SUPERPOSICIÓN)
      // =======================================================================
      const colWidth = width / 3;
      const centerY = height * 0.45;

      // -----------------------------------------------------------------------
      // 1. DCL RESORTE AISLADO (Columna 1)
      // -----------------------------------------------------------------------
      const c1X = colWidth * 0.65;
      const rW = 75;
      const rH = 40;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.roundRect(c1X - rW / 2, centerY - rH / 2, rW, rH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('RESORTE', c1X, centerY - 2);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText(`(k = ${springK} N/cm)`, c1X, centerY + 12);

      // Fuerza de la pared hacia la derecha F_pared = 100 N
      drawVectorArrow(
        ctx,
        c1X - rW / 2,
        centerY,
        c1X - rW / 2 - 50,
        centerY,
        '#10b981',
        `F_pared = ${appliedForce} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );

      // Fuerza del émbolo hacia la izquierda F_émbolo = 100 N
      drawVectorArrow(
        ctx,
        c1X + rW / 2,
        centerY,
        c1X + rW / 2 + 50,
        centerY,
        '#ef4444',
        `F_émbolo = ${appliedForce} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );
      ctx.restore();

      // -----------------------------------------------------------------------
      // 2. DCL ÉMBOLO DE EMPUJE (Columna 2)
      // -----------------------------------------------------------------------
      const c2X = colWidth * 1.7;
      const eW = 54;
      const eH = 48;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.2)' : '#fef3c7';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.roundRect(c2X - eW / 2, centerY - eH / 2, eW, eH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fde047' : '#b45309';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ÉMBOLO', c2X, centerY + 4);

      // Fuerza externa aplicada hacia la izquierda F_ext = 100 N
      drawVectorArrow(
        ctx,
        c2X + eW / 2,
        centerY,
        c2X + eW / 2 + 55,
        centerY,
        '#ef4444',
        `F_ext = ${appliedForce} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );

      // Fuerza recuperadora del resorte hacia la derecha F_resorte = 100 N
      drawVectorArrow(
        ctx,
        c2X - eW / 2,
        centerY,
        c2X - eW / 2 - 55,
        centerY,
        '#38bdf8',
        `F_elást = ${appliedForce} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );

      // Normal y Peso vertical en equilibrio
      drawVectorArrow(ctx, c2X, centerY - eH / 2, c2X, centerY - eH / 2 - 40, '#10b981', `N`, {
        labelPosition: 'above',
        labelOffset: 14,
      });
      drawVectorArrow(ctx, c2X, centerY + eH / 2, c2X, centerY + eH / 2 + 40, '#64748b', `P`, {
        labelPosition: 'below',
        labelOffset: 14,
      });
      ctx.restore();

      // -----------------------------------------------------------------------
      // 3. DCL PARED RÍGIDA (Columna 3)
      // -----------------------------------------------------------------------
      const c3X = colWidth * 2.65;
      const pW = 40;
      const pH = 60;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.roundRect(c3X - pW / 2, centerY - pH / 2, pW, pH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PARED', c3X, centerY + 4);

      // Empuje del resorte hacia la izquierda
      drawVectorArrow(
        ctx,
        c3X - pW / 2,
        centerY,
        c3X - pW / 2 - 50,
        centerY,
        '#38bdf8',
        `F_resorte = ${appliedForce} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );
      // Reacción de soporte del suelo/estructura hacia la derecha
      drawVectorArrow(
        ctx,
        c3X + pW / 2,
        centerY,
        c3X + pW / 2 + 50,
        centerY,
        '#10b981',
        `R_soporte = ${appliedForce} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );
      ctx.restore();
    }
  }, [viewMode, springK, appliedForce, deltaXCm, deltaXM, isDark, resizeTick]);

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
              DCL Cuerpos Aislados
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

        {/* HUD Telemetría Ley de Hooke */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Ley de Hooke (Compresión)</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                F = k · Δx
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Aplicada F:</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{appliedForce} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Constante k:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{springK} N/cm</span>
                <span className="text-[9px] text-slate-600 dark:text-slate-400">({springKNm} N/m)</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Compresión Resultante Δx:</span>
                <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                  {deltaXCm.toFixed(2)} cm
                </span>
                <span className="text-[10px] text-slate-500 ml-1.5">({deltaXM.toFixed(4)} m)</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              Δx = 100 N / 20 N/cm = 5.00 cm (Cotejo oficial pág. 42)
            </div>
          </div>
        )}

      {/* Controles y Sliders Dinámicos */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Slider de Fuerza F (0 a 200 N) */}
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Fuerza F:</span>
            <input
              type="range"
              min="10"
              max="200"
              step="5"
              value={appliedForce}
              onChange={(e) => setAppliedForce(parseFloat(e.target.value))}
              className="w-28 sm:w-36 accent-red-600"
            />
            <span className="text-xs font-mono font-bold w-14 text-slate-700 dark:text-[#e7e1de]">
              {appliedForce} N
            </span>
          </div>

          {/* Slider de Constante Elástica k (10 a 50 N/cm) */}
          <div className="flex items-center gap-2">
            <Ruler className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Constante k:</span>
            <input
              type="range"
              min="10"
              max="50"
              step="2"
              value={springK}
              onChange={(e) => setSpringK(parseFloat(e.target.value))}
              className="w-28 sm:w-36 accent-sky-600"
            />
            <span className="text-xs font-mono font-bold w-16 text-slate-700 dark:text-[#e7e1de]">
              {springK} N/cm
            </span>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer text-xs font-mono"
            title="Restablecer valores originales del problema"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Original (F=100N, k=20N/cm)
          </button>
        </div>
      </div>
    </div>
  );
};
