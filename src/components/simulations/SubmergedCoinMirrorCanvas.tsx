import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SubmergedCoinMirrorSimulationConfig } from '@/types/exercise';
import { RotateCcw, Droplets, ArrowUpDown, Sparkles } from 'lucide-react';

interface SubmergedCoinMirrorCanvasProps {
  config?: SubmergedCoinMirrorSimulationConfig;
}

export const SubmergedCoinMirrorCanvas: React.FC<SubmergedCoinMirrorCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const totalHeightH = config?.mirrorHeightH || 20; // h = 20 cm
  const nWater = config?.waterRefractiveIndex || 1.333; // n = 4/3

  // Altura del agua p (cm)
  const [waterLevelP, setWaterLevelP] = useState<number>(config?.waterLevelP || 12); // por defecto 12 cm
  const [showRays, setShowRays] = useState<boolean>(true);
  const [showDimensions, setShowDimensions] = useState<boolean>(true);

  // Cálculos físicos:
  // Desplazamiento aparente de la moneda hacia arriba: Δy = p * (1 - 1/n)
  const apparentLift = waterLevelP * (1 - 1 / nWater);
  // Distancia aparente del objeto al espejo: d_aparente = h - Δy
  const distApparentToMirror = totalHeightH - apparentLift;
  // Distancia total entre moneda real y su imagen final: 2h - p*(n-1)/n
  const totalDistance = 2 * totalHeightH - waterLevelP * ((nWater - 1) / nWater);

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
    const isCompact = width < 420;

    // Fondo adaptativo Claro / Oscuro
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Mapeo vertical
    const mirrorY = Math.round(height * 0.44);
    const bottomY = Math.round(height * 0.88);
    const beakerHeightPx = bottomY - mirrorY;
    const pxPerCm = beakerHeightPx / totalHeightH;

    const beakerWidth = Math.round(isCompact ? Math.min(92, width * 0.36) : width * 0.34);
    const beakerLeft = Math.round((width - beakerWidth) / 2);
    const beakerRight = beakerLeft + beakerWidth;
    const centerX = Math.round(width * 0.5);

    // Altura del agua en píxeles
    const waterHeightPx = waterLevelP * pxPerCm;
    const waterSurfaceY = bottomY - waterHeightPx;

    // 1. Dibujar Agua en el Vaso
    if (waterLevelP > 0) {
      const waterGrad = ctx.createLinearGradient(0, waterSurfaceY, 0, bottomY);
      waterGrad.addColorStop(0, isDark ? 'rgba(14, 165, 233, 0.4)' : 'rgba(56, 189, 248, 0.36)');
      waterGrad.addColorStop(1, isDark ? 'rgba(3, 105, 161, 0.65)' : 'rgba(2, 132, 199, 0.52)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(beakerLeft, waterSurfaceY, beakerWidth, waterHeightPx);

      // Superficie del agua
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(beakerLeft, waterSurfaceY);
      ctx.lineTo(beakerRight, waterSurfaceY);
      ctx.stroke();

      // Etiqueta de agua (en margen derecho, separada de cota p)
      ctx.font = isCompact ? '9.5px Inter, sans-serif' : '10px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#7dd3fc' : '#0369a1';
      ctx.textAlign = 'left';
      const wLbl = isCompact ? `Agua (n=${nWater.toFixed(2)})` : `Agua (n = ${nWater.toFixed(2)})`;
      const wTw = ctx.measureText(wLbl).width;
      const wX = Math.max(beakerRight + 8, Math.min(width - wTw - 6, beakerRight + 10));
      ctx.fillText(wLbl, wX, Math.min(bottomY - 28, waterSurfaceY + 14));
    }

    // 2. Dibujar Vaso de Vidrio
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(beakerLeft, mirrorY + 10);
    ctx.lineTo(beakerLeft, bottomY);
    ctx.lineTo(beakerRight, bottomY);
    ctx.lineTo(beakerRight, mirrorY + 10);
    ctx.stroke();

    // Fondo del vaso base
    ctx.fillStyle = '#334155';
    ctx.fillRect(beakerLeft - 6, bottomY, beakerWidth + 12, 6);

    // 3. Moneda Real en el fondo del vaso (etiqueta debajo de la base)
    const coinY = bottomY - 3;
    drawCoin(ctx, centerX, coinY, isDark ? '#fbbf24' : '#b45309', 'Moneda Real', bottomY + 18, width);

    // 4. Moneda Aparente (centrada dentro del agua para no cortar bordes del vaso)
    const apparentCoinY = bottomY - apparentLift * pxPerCm;
    if (waterLevelP > 0.5) {
      drawGhostCoin(
        ctx,
        centerX,
        apparentCoinY,
        isDark ? 'rgba(251, 191, 36, 0.85)' : '#92400e',
        isCompact ? 'Aparente' : 'Moneda Aparente',
        Math.max(waterSurfaceY + 12, apparentCoinY - 12),
        width
      );
      // Flecha de desplazamiento aparente (cota interna o izquierda sin chocar con h)
      const dyLineX = beakerLeft - (isCompact ? 8 : 16);
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(dyLineX, coinY);
      ctx.lineTo(dyLineX, apparentCoinY);
      ctx.stroke();
      ctx.setLineDash([]);
      if (showDimensions && apparentLift >= 1) {
        const dyLeftX = (isCompact ? beakerLeft - 18 : beakerLeft - 36);
        ctx.font = 'bold 9px monospace';
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        const dyLbl = isCompact ? `Δy=${apparentLift.toFixed(1)}cm` : `Δy = ${apparentLift.toFixed(2)} cm`;
        const dyTw = ctx.measureText(dyLbl).width;
        ctx.textAlign = 'right';
        ctx.fillText(dyLbl, Math.max(dyTw + 6, dyLeftX), Math.min(bottomY - 6, Math.max(mirrorY + 42, (coinY + apparentCoinY) / 2)));
      }
    }

    // 5. Espejo Plano Superior E en mirrorY
    const mirrorWidth = beakerWidth + (isCompact ? 28 : 56);
    const mirrorLeft = centerX - mirrorWidth / 2;
    const mirrorRight = centerX + mirrorWidth / 2;

    // Rayado posterior del espejo
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.5;
    for (let x = mirrorLeft; x < mirrorRight; x += 8) {
      ctx.beginPath();
      ctx.moveTo(x, mirrorY - 6);
      ctx.lineTo(x + 6, mirrorY);
      ctx.stroke();
    }

    // Superficie reflectora inferior del espejo
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(mirrorLeft, mirrorY);
    ctx.lineTo(mirrorRight, mirrorY);
    ctx.stroke();

    ctx.font = isCompact ? 'bold 10px Inter, sans-serif' : 'bold 11px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    const mLbl = isCompact ? 'Espejo E' : 'Espejo Plano (E)';
    const mTw = ctx.measureText(mLbl).width;
    if (mirrorRight + 10 + mTw <= width - 6) {
      ctx.textAlign = 'left';
      ctx.fillText(mLbl, mirrorRight + 10, mirrorY + 4);
    } else {
      ctx.textAlign = 'right';
      ctx.fillText(mLbl, width - 8, mirrorY - 12);
    }

    // 6. Imagen Virtual Final formada por el espejo (centrada arriba para no chocar con espejo)
    const finalImageY = mirrorY - distApparentToMirror * pxPerCm;
    drawGhostCoin(
      ctx,
      centerX,
      finalImageY,
      isDark ? '#34d399' : '#047857',
      'Imagen Final',
      Math.max(16, finalImageY - 13),
      width
    );

    // 7. Rayos de Luz Trazados
    if (showRays) {
      const raySeparation = isCompact ? 12 : 16;
      [-1, 1].forEach((dir) => {
        const startX = centerX + dir * 4;
        const startY = coinY;

        if (waterLevelP > 0) {
          const surfX = centerX + dir * raySeparation;
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(surfX, waterSurfaceY);
          ctx.stroke();

          const mirrorHitX = centerX + dir * (raySeparation * 1.5);
          ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(surfX, waterSurfaceY);
          ctx.lineTo(mirrorHitX, mirrorY);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(surfX, waterSurfaceY);
          ctx.lineTo(centerX, apparentCoinY);
          ctx.stroke();
          ctx.setLineDash([]);

          const obsX = mirrorHitX + dir * (isCompact ? 20 : 30);
          const obsY = mirrorY - 45;
          ctx.strokeStyle = isDark ? '#34d399' : '#047857';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(mirrorHitX, mirrorY);
          ctx.lineTo(obsX, obsY);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(52, 211, 153, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(mirrorHitX, mirrorY);
          ctx.lineTo(centerX, finalImageY);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          const mirrorHitX = centerX + dir * 20;
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(mirrorHitX, mirrorY);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(52, 211, 153, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(mirrorHitX, mirrorY);
          ctx.lineTo(centerX, finalImageY);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });
    }

    // 8. Cotas de Dimensiones (h y p estrictamente en los márgenes laterales sin cortes)
    if (showDimensions) {
      const dimX = beakerLeft - (isCompact ? 14 : 30);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(dimX, mirrorY);
      ctx.lineTo(dimX, bottomY);
      ctx.moveTo(dimX - 4, mirrorY);
      ctx.lineTo(dimX + 4, mirrorY);
      ctx.moveTo(dimX - 4, bottomY);
      ctx.lineTo(dimX + 4, bottomY);
      ctx.stroke();

      ctx.font = isCompact ? 'bold 9.5px monospace' : 'bold 11px monospace';
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      const hLbl = isCompact ? `h=${totalHeightH}cm` : `h = ${totalHeightH} cm`;
      const hTw = ctx.measureText(hLbl).width;
      ctx.textAlign = 'right';
      ctx.fillText(hLbl, Math.max(hTw + 6, dimX - 5), mirrorY + 22);

      // Cota de agua p
      if (waterLevelP > 1) {
        const dimWaterX = beakerRight + (isCompact ? 12 : 28);
        ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(dimWaterX, waterSurfaceY);
        ctx.lineTo(dimWaterX, bottomY);
        ctx.moveTo(dimWaterX - 4, waterSurfaceY);
        ctx.lineTo(dimWaterX + 4, waterSurfaceY);
        ctx.moveTo(dimWaterX - 4, bottomY);
        ctx.lineTo(dimWaterX + 4, bottomY);
        ctx.stroke();

        ctx.font = isCompact ? 'bold 9.5px monospace' : 'bold 11px monospace';
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        const pLbl = isCompact ? `p=${waterLevelP}cm` : `p = ${waterLevelP} cm`;
        const pTw = ctx.measureText(pLbl).width;
        ctx.textAlign = 'left';
        const pX = Math.max(dimWaterX + 4, Math.min(width - pTw - 6, dimWaterX + 6));
        const pY = Math.min(bottomY - 6, Math.max(waterSurfaceY + 32, (waterSurfaceY + bottomY) / 2));
        ctx.fillText(pLbl, pX, pY);
      }
    }
    ctx.textAlign = 'left';
  }, [waterLevelP, totalHeightH, nWater, showRays, showDimensions, apparentLift, distApparentToMirror, isDark, resizeTick]);

  const drawCoin = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    label: string,
    labelY: number,
    canvasW: number
  ) => {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = isDark ? '#fef08a' : '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 20, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.fillStyle = color;
    const tw = ctx.measureText(label).width;
    ctx.textAlign = 'center';
    ctx.fillText(label, Math.max(tw / 2 + 6, Math.min(canvasW - tw / 2 - 6, x)), labelY);
    ctx.restore();
  };

  const drawGhostCoin = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    label: string,
    labelY: number,
    canvasW: number
  ) => {
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.35)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.ellipse(x, y, 18, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.fillStyle = color;
    const tw = ctx.measureText(label).width;
    ctx.textAlign = 'center';
    ctx.fillText(label, Math.max(tw / 2 + 6, Math.min(canvasW - tw / 2 - 6, x)), labelY);
    ctx.restore();
  };
  return (
    <div className="w-full bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Espejo Horizontal y Refracción en Vaso con Agua
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Deducción analítica de la distancia imagen: D = 2h - p(n - 1)/n
          </p>
        </div>

        {/* Reinicio */}
        <button
          onClick={() => setWaterLevelP(0)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
          <span>Vaso Vacío (p = 0)</span>
        </button>
      </div>

      {/* Canvas High-DPI */}
      <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría debajo del lienzo (cero superposición y contraste en Claro/Oscuro) */}
      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 text-xs font-mono"
      >
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">Altura espejo h</div>
          <div className="text-slate-900 dark:text-white font-bold text-sm">{totalHeightH} cm</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-sky-700 dark:text-cyan-400">Altura agua p</div>
          <div className="text-sky-800 dark:text-cyan-300 font-bold text-sm">{waterLevelP} cm</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-amber-700 dark:text-amber-400">Ascenso aparente Δy</div>
          <div className="text-amber-800 dark:text-amber-300 font-bold text-sm">{apparentLift.toFixed(2)} cm</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">Dist. Moneda-Imagen</div>
          <div className="text-emerald-800 dark:text-emerald-300 font-extrabold text-sm">{totalDistance.toFixed(2)} cm</div>
        </div>
      </div>

      {/* Controles interactivos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Slider de nivel de agua */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Nivel de Agua en el Vaso (p):</span>
            <span className="font-mono text-sky-700 dark:text-cyan-400 font-bold">{waterLevelP} cm</span>
          </div>
          <input
            type="range"
            min="0"
            max={totalHeightH}
            step="1"
            value={waterLevelP}
            onChange={(e) => setWaterLevelP(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-600 dark:text-slate-400">
            <span>0 cm (Vacío)</span>
            <span>10 cm (Mitad)</span>
            <span>20 cm (Lleno hasta el espejo)</span>
          </div>
        </div>

        {/* Presets Rápidos */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            Escenarios de Estudio del Enunciado:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => setWaterLevelP(0)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Saltar a escenario Inciso a (Vaso Vacío, D = 2h)"
            >
              Saltar a Inciso a) Vacío (D = 2h)
            </button>
            <button
              onClick={() => setWaterLevelP(10)}
              className="px-2.5 py-1.5 rounded-xl bg-sky-50 dark:bg-cyan-950/60 hover:bg-sky-100 dark:hover:bg-cyan-900/80 border border-sky-300 dark:border-cyan-500/40 text-sky-800 dark:text-cyan-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Nivel intermedio p = 10 cm"
            >
              Medio Lleno (p = 10 cm)
            </button>
            <button
              onClick={() => setWaterLevelP(20)}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/80 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-bold transition-all cursor-pointer text-center"
              title="Saltar a escenario Inciso b (Vaso Lleno, p = 20 cm)"
            >
              Saltar a Inciso b) Lleno Total
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
