import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { OpposedSpringsEquilibriumSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, CheckCircle2 } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface OpposedSpringsEquilibriumCanvasProps {
  config?: OpposedSpringsEquilibriumSimulationConfig;
}

export const OpposedSpringsEquilibriumCanvas: React.FC<OpposedSpringsEquilibriumCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros canónicos
  const wallDistCm = config?.wallDistCm ?? 70; // 70 cm
  const l1Cm = config?.l1Cm ?? 20; // 20 cm
  const k1NCm = config?.k1NCm ?? 50; // 50 N/cm (= 5000 N/m)
  const l2Cm = config?.l2Cm ?? 30; // 30 cm
  const k2NCm = config?.k2NCm ?? 30; // 30 N/cm (= 3000 N/m)

  // Posición analítica exacta de equilibrio:
  // k1 * (x - l1) = k2 * (wallDist - l2 - x)  =>  x * (k1 + k2) = k1 * l1 + k2 * (wallDist - l2)
  // x = (50 * 20 + 30 * 40) / 80 = 2200 / 80 = 27.5 cm
  const equilibriumXCm = (k1NCm * l1Cm + k2NCm * (wallDistCm - l2Cm)) / (k1NCm + k2NCm); // 27.5 cm
  const equilibriumForceN = k1NCm * (equilibriumXCm - l1Cm); // 375 N

  // Estado interactivo de la posición actual del nudo
  const [nodeXCm, setNodeXCm] = useState<number>(equilibriumXCm); // default en equilibrio
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Elongaciones instantáneas respecto a las longitudes naturales
  const deltaX1Cm = nodeXCm - l1Cm; // alargamiento resorte 1
  const length2Cm = wallDistCm - nodeXCm;
  const deltaX2Cm = length2Cm - l2Cm; // alargamiento resorte 2

  // Fuerzas elásticas ejercidas sobre el nudo
  // Resorte 1 tira hacia la pared izquierda (-X) si deltaX1 > 0
  const force1N = k1NCm * deltaX1Cm; // a 27.5 cm es 50 * 7.5 = 375 N
  // Resorte 2 tira hacia la pared derecha (+X) si deltaX2 > 0
  const force2N = k2NCm * deltaX2Cm; // a 27.5 cm es 30 * 12.5 = 375 N
  // Fuerza neta sobre el nudo (+X hacia la derecha):
  const netForceN = force2N - force1N; // 0 en equilibrio

  const handleReset = () => {
    setNodeXCm(equilibriumXCm);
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

    const isCompact = width < 620;

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 - DOS PAREDES, RESORTES OPUESTOS Y NUDO
      // =======================================================================
      const leftWallX = isCompact ? 22 : width * 0.12;
      const rightWallX = isCompact ? width - 22 : width * 0.88;
      const trackWidthPx = rightWallX - leftWallX;
      const centerY = height * 0.52;
      const groundY = centerY + 45;

      const pxPerCm = trackWidthPx / wallDistCm; // escala gráfica cm -> px
      const nodeXPx = leftWallX + nodeXCm * pxPerCm;
      const eqXPx = leftWallX + equilibriumXCm * pxPerCm;

      // 1. Superficie horizontal lisa de apoyo
      drawSurfaceWithHatching(ctx, leftWallX - 10, groundY, rightWallX + 10, isDark, 'Guía Horizontal Sin Fricción');

      // 2. Pared izquierda fija (x = 0)
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(leftWallX, centerY - 80);
      ctx.lineTo(leftWallX, groundY);
      ctx.stroke();

      // Rayado de pared izquierda
      for (let y = centerY - 80; y <= groundY; y += 12) {
        ctx.beginPath();
        ctx.moveTo(leftWallX, y);
        ctx.lineTo(leftWallX - 10, y + 10);
        ctx.stroke();
      }

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = isCompact ? 'bold 9px "JetBrains Mono", monospace' : 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'Pared (0)' : 'Pared Izquierda (x = 0)', leftWallX + 8, centerY - 64);

      // 3. Pared derecha fija (x = 70 cm)
      ctx.beginPath();
      ctx.moveTo(rightWallX, centerY - 80);
      ctx.lineTo(rightWallX, groundY);
      ctx.stroke();

      // Rayado de pared derecha
      for (let y = centerY - 80; y <= groundY; y += 12) {
        ctx.beginPath();
        ctx.moveTo(rightWallX, y);
        ctx.lineTo(rightWallX + 10, y - 10);
        ctx.stroke();
      }

      ctx.textAlign = 'right';
      ctx.fillText(isCompact ? `Pared (${wallDistCm}cm)` : `Pared Derecha (${wallDistCm} cm)`, rightWallX - 8, centerY - 64);
      ctx.restore();

      // 4. Línea de referencia de la posición de equilibrio x = 27.5 cm
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(eqXPx, centerY - 95);
      ctx.lineTo(eqXPx, groundY + 20);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`x(eq) = ${equilibriumXCm.toFixed(1)} cm`, eqXPx, centerY - 102);

      // 5. Resorte 1 (Izquierdo, de leftWallX a nodeXPx)
      const r1LengthPx = nodeXPx - leftWallX;
      const coils1 = 11;
      const coilRad = 16;
      const step1 = r1LengthPx / (coils1 * 2);

      ctx.save();
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(leftWallX, centerY);
      ctx.lineTo(leftWallX + step1 / 2, centerY);
      for (let i = 0; i < coils1 * 2; i++) {
        const x = leftWallX + step1 / 2 + i * step1;
        const yOff = i % 2 === 0 ? -coilRad : coilRad;
        ctx.lineTo(x, centerY + yOff);
      }
      ctx.lineTo(nodeXPx, centerY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = isCompact ? 'bold 8.5px "JetBrains Mono", monospace' : 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? `R₁: k₁=${k1NCm}` : `Resorte 1 (l₁ = ${l1Cm} cm, k₁ = ${k1NCm} N/cm)`,
        (leftWallX + nodeXPx) / 2,
        centerY - 25
      );
      ctx.fillText(
        isCompact ? `Fe₁=${force1N.toFixed(0)}N` : `Δx₁ = ${deltaX1Cm.toFixed(1)} cm  ·  Fe₁ = ${force1N.toFixed(0)} N`,
        (leftWallX + nodeXPx) / 2,
        centerY + 30
      );
      ctx.restore();

      // 6. Resorte 2 (Derecho, de nodeXPx a rightWallX)
      const r2LengthPx = rightWallX - nodeXPx;
      const coils2 = 13;
      const step2 = r2LengthPx / (coils2 * 2);

      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(nodeXPx, centerY);
      ctx.lineTo(nodeXPx + step2 / 2, centerY);
      for (let i = 0; i < coils2 * 2; i++) {
        const x = nodeXPx + step2 / 2 + i * step2;
        const yOff = i % 2 === 0 ? -coilRad : coilRad;
        ctx.lineTo(x, centerY + yOff);
      }
      ctx.lineTo(rightWallX, centerY);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = isCompact ? 'bold 8.5px "JetBrains Mono", monospace' : 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        isCompact ? `R₂: k₂=${k2NCm}` : `Resorte 2 (l₂ = ${l2Cm} cm, k₂ = ${k2NCm} N/cm)`,
        (nodeXPx + rightWallX) / 2,
        centerY - 25
      );
      ctx.fillText(
        isCompact ? `Fe₂=${force2N.toFixed(0)}N` : `Δx₂ = ${deltaX2Cm.toFixed(1)} cm  ·  Fe₂ = ${force2N.toFixed(0)} N`,
        (nodeXPx + rightWallX) / 2,
        centerY + 30
      );
      ctx.restore();

      // 7. Nudo o Anillo Conector en la unión
      ctx.save();
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#b91c1c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(nodeXPx, centerY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`x = ${nodeXCm.toFixed(1)} cm`, nodeXPx, Math.abs(netForceN) > 5 ? centerY - 72 : centerY - 46);
      ctx.restore();

      // 8. Vector de fuerza neta restauradora en carril superior si fuera del equilibrio
      if (Math.abs(netForceN) > 5) {
        const netVecLen = Math.min(80, Math.max(25, Math.abs(netForceN) / 5));
        const netDir = netForceN > 0 ? 1 : -1;
        drawVectorArrow(
          ctx,
          nodeXPx,
          centerY - 50,
          nodeXPx + netDir * netVecLen,
          centerY - 50,
          '#ef4444',
          `F(neta) = ${Math.abs(netForceN).toFixed(0)} N (Restauradora)`,
          { labelPosition: 'end', labelOffset: 14 }
        );
      }
    } else {
      // =======================================================================
      // MODO 2: DCL DEL NUDO AISLADO CON EJES CANÓNICOS (CERO SUPERPOSICIÓN)
      // =======================================================================
      const dclCenterX = width * 0.5;
      const dclCenterY = height * 0.5;

      // 1. Eje Canónico Horizontal X
      const axisHalf = isCompact ? Math.max(100, width * 0.42) : 220;
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(dclCenterX - axisHalf, dclCenterY);
      ctx.lineTo(dclCenterX + axisHalf, dclCenterY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(dclCenterX + axisHalf - 6, dclCenterY - 4);
      ctx.lineTo(dclCenterX + axisHalf, dclCenterY);
      ctx.lineTo(dclCenterX + axisHalf - 6, dclCenterY + 4);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = isCompact ? 'bold 10px "JetBrains Mono", monospace' : 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(isCompact ? '+X' : '+X (Hacia Pared Derecha)', dclCenterX + axisHalf - 4, dclCenterY - 14);
      ctx.restore();

      // 2. Anillo / Nudo central aislado
      ctx.save();
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#b91c1c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`NUDO EN x = ${nodeXCm.toFixed(1)} cm`, dclCenterX, dclCenterY - 22);
      ctx.restore();

      // 3. Fuerzas Elásticas Opuestas
      const maxVec = isCompact ? width * 0.34 : 180;
      const scaleF = isCompact ? 0.16 : 0.28; // px por Newton
      const lenF1 = Math.min(maxVec, Math.max(28, force1N * scaleF));
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX - lenF1,
        dclCenterY,
        '#0284c7',
        isCompact ? `Fₑ₁=${force1N.toFixed(0)}N` : `Fe₁ = ${force1N.toFixed(0)} N (Resorte 1)`,
        { labelPosition: 'below', labelOffset: 16 }
      );

      const lenF2 = Math.min(maxVec, Math.max(28, force2N * scaleF));
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX + lenF2,
        dclCenterY,
        '#f59e0b',
        isCompact ? `Fₑ₂=${force2N.toFixed(0)}N` : `Fe₂ = ${force2N.toFixed(0)} N (Resorte 2)`,
        { labelPosition: 'below', labelOffset: 16 }
      );

      // Estado de balance
      ctx.save();
      const statusY = dclCenterY + 88;
      ctx.font = isCompact ? 'bold 10px "JetBrains Mono", monospace' : 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      if (Math.abs(netForceN) < 1) {
        ctx.fillStyle = '#10b981';
        ctx.fillText(
          isCompact ? '¡EQUILIBRIO! Fe₁ = Fe₂ = 375 N (ΣFx = 0)' : '¡EQUILIBRIO ESTÁTICO PERFECTO! (Fe1 = Fe2 = 375 N, ΣFx = 0)',
          dclCenterX,
          statusY
        );
      } else {
        ctx.fillStyle = '#ef4444';
        ctx.fillText(
          isCompact
            ? `F(neta) = ${netForceN.toFixed(0)} N (${netForceN > 0 ? '→' : '←'})`
            : `FUERZA NETA: F(neta) = ${netForceN.toFixed(0)} N (Hacia ${netForceN > 0 ? 'la derecha' : 'la izquierda'})`,
          dclCenterX,
          statusY
        );
      }
      ctx.restore();
    }
  }, [nodeXCm, viewMode, wallDistCm, l1Cm, k1NCm, l2Cm, k2NCm, equilibriumXCm, deltaX1Cm, deltaX2Cm, force1N, force2N, netForceN, isDark, resizeTick]);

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
              DCL Nudo de Unión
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

        {/* HUD Telemetría Problema 34 */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Equilibrio Resortes Antagónicos</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                Fe₁ = Fe₂
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Posición Actual x:</span>
                <span className="font-bold text-slate-700 dark:text-[#e7e1de]">{nodeXCm.toFixed(1)} cm</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Posición Equilibrio:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{equilibriumXCm.toFixed(1)} cm</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Resorte 1 (Fe₁):</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{force1N.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Resorte 2 (Fe₂):</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{force2N.toFixed(1)} N</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-[#2c2a27] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión de Equilibrio:</span>
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                    {equilibriumForceN.toFixed(0)} N
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Neta:</span>
                  <span className={`font-extrabold ${Math.abs(netForceN) < 1 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {netForceN.toFixed(1)} N
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              x = 27.5 cm · Fe = 375 N (Cotejo oficial pág. 42)
            </div>
          </div>
        )}

      {/* Controles y Sliders Dinámicos */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Slider Posición del Nudo x (20 a 40 cm) */}
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Posición Nudo x:</span>
            <input
              type="range"
              min="20.5"
              max="39.5"
              step="0.5"
              value={nodeXCm}
              onChange={(e) => setNodeXCm(parseFloat(e.target.value))}
              className="w-32 sm:w-44 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-16 text-slate-700 dark:text-[#e7e1de]">
              {nodeXCm.toFixed(1)} cm
            </span>
          </div>

          <button
            onClick={() => setNodeXCm(equilibriumXCm)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 font-mono text-xs font-bold transition-all cursor-pointer hover:bg-emerald-200"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Ir a Equilibrio (27.5 cm)
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer text-xs font-mono"
            title="Restablecer a valores originales"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
