import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BesselLensPositionsSimulationConfig } from '@/types/exercise';
import { RotateCcw, Target, Sparkles, CheckCircle2 } from 'lucide-react';

interface BesselLensPositionsCanvasProps {
  config?: BesselLensPositionsSimulationConfig;
}

export const BesselLensPositionsCanvas: React.FC<BesselLensPositionsCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const totalD = config?.screenDistCm || 18; // D = 18 cm
  const f = config?.focalLengthCm || 4; // F = 4 cm
  const baseObjectH = config?.objectHeightCm || 5.0; // y = 5 cm

  // Posición de la lente respecto del objeto (cm)
  const [lensPos, setLensPos] = useState<number>(6.0); // Inicial en x1 = 6 cm

  // Posiciones de enfoque conjugadas exactas (Bessel)
  const isPos1 = Math.abs(lensPos - 6.0) < 0.2;
  const isPos2 = Math.abs(lensPos - 12.0) < 0.2;
  const isInFocus = isPos1 || isPos2;

  // Cálculos físicos:
  const s = lensPos; // x: distancia objeto-lente
  // Canon de lentes (cátedra): 1/x - 1/x' = 1/F => x' = -(F * x) / (x - F) (imagen real: x' < 0).
  // sPrimeTheory es el módulo |x'| calculado por la fórmula (se compara con la posición real de la pantalla).
  const sPrimeTheory = s > f ? (f * s) / (s - f) : 999;
  // Distancia real lente-pantalla = |x'| si la imagen enfoca en la pantalla:
  const screenDist = totalD - s;
  // x' canónico de la imagen sobre la pantalla (real => negativo)
  const screenImagePos = -screenDist;
  // Desenfoco relativo (diferencia entre donde se forma y la pantalla)
  const focusError = Math.abs(sPrimeTheory - screenDist);

  // Aumento lateral teórico si enfocara en la pantalla: A = x'/x
  const currentMagnification = screenImagePos / s;
  const currentImageHeight = Math.abs(currentMagnification) * baseObjectH;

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

    // Fondo oscuro
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Eje óptico horizontal
    const axisY = height * 0.52;
    const paddingX = 70;
    const railWidth = width - paddingX * 2;
    const pxPerCm = railWidth / totalD;

    const objX = paddingX; // Objeto en x = 0
    const screenX = paddingX + totalD * pxPerCm; // Pantalla en x = 18 cm
    const currentLensX = paddingX + lensPos * pxPerCm;

    // 1. Riel óptico graduado
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(objX - 20, axisY + 80);
    ctx.lineTo(screenX + 20, axisY + 80);
    ctx.stroke();

    // Eje de luz central
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(objX - 20, axisY);
    ctx.lineTo(screenX + 20, axisY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Marcas de distancia en el riel
    ctx.font = '9px monospace';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    for (let cm = 0; cm <= totalD; cm += 2) {
      const markX = paddingX + cm * pxPerCm;
      const isKey = cm === 6 || cm === 12;
      ctx.strokeStyle = isKey ? '#38bdf8' : '#334155';
      ctx.lineWidth = isKey ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(markX, axisY + 76);
      ctx.lineTo(markX, axisY + 84);
      ctx.stroke();
      ctx.fillStyle = isKey ? '#38bdf8' : '#64748b';
      ctx.fillText(`${cm}cm`, markX, axisY + 96);
    }

    // 2. Objeto luminoso en x = 0 cm (Flecha hacia arriba de y = 5 cm)
    const objScaleH = pxPerCm * 2.2;
    const objHeightPx = baseObjectH * objScaleH;
    const objTipY = axisY - objHeightPx;

    drawObjectArrow(ctx, objX, axisY, objTipY, '#38bdf8', `Objeto (y = ${baseObjectH} cm)`);

    // 3. Pantalla receptora en x = 18 cm
    const screenHeight = height * 0.75;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(screenX - 2, axisY - screenHeight / 2, 8, screenHeight);
    ctx.strokeStyle = isInFocus ? '#34d399' : '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX - 2, axisY - screenHeight / 2, 8, screenHeight);

    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillStyle = isInFocus ? '#34d399' : '#94a3b8';
    ctx.fillText('Pantalla (18 cm)', screenX + 12, axisY - screenHeight / 2 + 15);

    // 4. Lente Delgada Deslizable (F = 4 cm)
    const lensHeight = height * 0.65;
    drawThinLens(ctx, currentLensX, axisY, lensHeight, isInFocus);

    // Focos de la lente
    const f1X = currentLensX - f * pxPerCm;
    const f2X = currentLensX + f * pxPerCm;
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(f1X, axisY, 3.5, 0, Math.PI * 2);
    ctx.arc(f2X, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // 5. Trazado de Rayos de Luz
    if (s > f) {
      // Rayo 1: Paralelo que se refracta pasando por el foco F'
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objTipY);
      ctx.lineTo(currentLensX, objTipY);
      ctx.stroke();

      // Punto focal F' y continuación hacia la pantalla
      const slope1 = (axisY - objTipY) / (f2X - currentLensX);
      const ray1ScreenY = axisY + slope1 * (screenX - f2X);
      ctx.beginPath();
      ctx.moveTo(currentLensX, objTipY);
      ctx.lineTo(screenX, ray1ScreenY);
      ctx.stroke();

      // Rayo 2: Pasa por el centro óptico sin desviarse
      const slope2 = (axisY - objTipY) / (currentLensX - objX);
      const ray2ScreenY = axisY + slope2 * (screenX - currentLensX);
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objTipY);
      ctx.lineTo(currentLensX, axisY);
      ctx.lineTo(screenX, ray2ScreenY);
      ctx.stroke();

      // 6. Proyección sobre la Pantalla
      if (isInFocus) {
        // Enfoque nítido perfecto
        const imgH = isPos1 ? 10.0 : 2.5;
        const imgTipY = axisY + imgH * objScaleH; // Invertida (hacia abajo)

        // Glow de imagen nítida en pantalla
        ctx.shadowColor = '#34d399';
        ctx.shadowBlur = 12;
        drawObjectArrow(
          ctx,
          screenX,
          axisY,
          imgTipY,
          '#34d399',
          `Imagen Real Enforcada (y' = -${imgH} cm)`
        );
        ctx.shadowBlur = 0;
      } else {
        // Imagen borrosa / desenfocada
        const blurRadius = Math.min(30, focusError * 8);
        const blurY = (ray1ScreenY + ray2ScreenY) / 2;
        ctx.fillStyle = 'rgba(244, 63, 94, 0.25)';
        ctx.beginPath();
        ctx.ellipse(screenX, blurY, 6, blurRadius, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '10px Inter, sans-serif';
        ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
        ctx.textAlign = 'left';
        ctx.fillText('Desenfocado', screenX + 12, blurY);
      }
    }
  }, [lensPos, totalD, f, baseObjectH, isInFocus, isPos1, isPos2, s, focusError, isDark, resizeTick]);

  const drawObjectArrow = (
    ctx: CanvasRenderingContext2D,
    x: number,
    baseY: number,
    tipY: number,
    color: string,
    label: string
  ) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x, tipY);
    ctx.stroke();

    const dir = tipY < baseY ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(x - 6, tipY - dir * 10);
    ctx.lineTo(x, tipY);
    ctx.lineTo(x + 6, tipY - dir * 10);
    ctx.fill();

    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, tipY + dir * 14);
    ctx.restore();
  };

  const drawThinLens = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    h: number,
    focused: boolean
  ) => {
    ctx.save();
    // Vidrio
    const glassGrad = ctx.createLinearGradient(x - 10, y, x + 10, y);
    glassGrad.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
    glassGrad.addColorStop(0.5, focused ? 'rgba(52, 211, 153, 0.35)' : 'rgba(56, 189, 248, 0.35)');
    glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.15)');
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.ellipse(x, y, 8, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Contorno y flechas
    ctx.strokeStyle = focused ? '#34d399' : '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y - h / 2);
    ctx.lineTo(x, y + h / 2);
    ctx.stroke();

    // Flechas de lente convergente
    ctx.beginPath();
    ctx.moveTo(x - 6, y - h / 2 + 8);
    ctx.lineTo(x, y - h / 2);
    ctx.lineTo(x + 6, y - h / 2 + 8);
    ctx.moveTo(x - 6, y + h / 2 - 8);
    ctx.lineTo(x, y + h / 2);
    ctx.lineTo(x + 6, y + h / 2 - 8);
    ctx.stroke();

    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.fillStyle = focused ? '#34d399' : '#38bdf8';
    ctx.textAlign = 'center';
    ctx.fillText(`Lente (F = 4 cm)`, x, y - h / 2 - 8);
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
              Método de Bessel: Dos Posiciones Conjugadas de la Lente
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Objeto a 18 cm de la pantalla con lente convergente de F = 4 cm
          </p>
        </div>

        {/* Reinicio */}
        <button
          onClick={() => setLensPos(6.0)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
          <span>Reiniciar (x = 6 cm)</span>
        </button>
      </div>

      {/* Canvas High-DPI */}
      <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría Flotante Superior */}
        <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl shadow-lg text-xs space-y-1.5 font-mono pointer-events-none">
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-600 dark:text-slate-400">Distancia Pantalla D:</span>
            <span className="text-white font-bold">{totalD} cm</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sky-700 dark:text-cyan-400">Posición Lente x:</span>
            <span className="text-sky-700 dark:text-cyan-300 font-bold">{lensPos.toFixed(1)} cm</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-amber-700 dark:text-amber-400">Imagen en Pantalla x':</span>
            <span className="text-amber-700 dark:text-amber-300 font-bold">{screenImagePos.toFixed(1)} cm</span>
          </div>
          <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px]">
            {isPos1 ? (
              <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Posición 1: Enfoque Mayor (A = -2, y' = -10 cm)
              </span>
            ) : isPos2 ? (
              <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Posición 2: Enfoque Menor (A = -0.5, y' = -2.5 cm)
              </span>
            ) : (
              <span className="text-rose-700 dark:text-rose-400 font-bold">
                Lente fuera de foco (desplaza hacia 6 cm o 12 cm)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Controles interactivos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Slider de posición de lente */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Deslizar Lente sobre el Riel (x):</span>
            <span className="font-mono text-sky-700 dark:text-cyan-400 font-bold">{lensPos.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min="3"
            max="15"
            step="0.1"
            value={lensPos}
            onChange={(e) => setLensPos(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>3 cm</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">6 cm (Posición 1)</span>
            <span>9 cm (Centro)</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">12 cm (Posición 2)</span>
            <span>15 cm</span>
          </div>
        </div>

        {/* Presets de salto a las 2 posiciones conjugadas */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            Saltar a las Posiciones de Bessel:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setLensPos(6.0)}
              className="px-3 py-2 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/80 border border-cyan-500/40 text-sky-700 dark:text-cyan-300 text-xs font-bold transition-all cursor-pointer text-center"
            >
              🎯 Posición 1: x = 6 cm (Mayor)
            </button>
            <button
              onClick={() => setLensPos(12.0)}
              className="px-3 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-all cursor-pointer text-center"
            >
              🎯 Posición 2: x = 12 cm (Menor)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
