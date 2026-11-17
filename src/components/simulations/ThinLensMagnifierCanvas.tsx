import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ThinLensMagnifierSimulationConfig } from '@/types/exercise';
import { RotateCcw, ZoomIn, Eye, Sparkles } from 'lucide-react';

interface ThinLensMagnifierCanvasProps {
  config?: ThinLensMagnifierSimulationConfig;
}

export const ThinLensMagnifierCanvas: React.FC<ThinLensMagnifierCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const powerD = config?.powerDiopters || 10; // P = 10 Dioptrías
  const f = 100 / powerD; // f = 10 cm
  const baseObjectH = config?.objectHeightCm || 2.0; // 2 cm

  // Posición interactiva del objeto (cm desde la lente)
  const [objectDist, setObjectDist] = useState<number>(config?.objectDistCm || 5.0); // 5 cm

  // Canon de lentes (Resumen de cátedra V.4): 1/x - 1/x' = 1/F, A = x'/x
  // => x' = (F * x) / (F - x). x' > 0: imagen virtual; x' < 0: imagen real.
  // imageDist es la distancia geométrica al lado derecho de la lente (> 0 real, < 0 virtual),
  // es decir imageDist = -x'; se usa solo para dibujar. La telemetría muestra x' canónico.
  const isAtFocus = Math.abs(objectDist - f) < 0.1;
  const imageDist = isAtFocus ? 9999 : (f * objectDist) / (objectDist - f);
  const imagePosCanon = isAtFocus ? 9999 : -imageDist; // x' en cm
  const magnification = isAtFocus ? 9999 : imagePosCanon / objectDist; // A = x'/x
  const imageHeight = isAtFocus ? 9999 : Math.abs(magnification) * baseObjectH;
  const isVirtual = !isAtFocus && imageDist < 0;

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

    // Fondo espacial de laboratorio
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Eje óptico principal horizontal
    const axisY = height * 0.52;
    const lensX = width * 0.48; // Centro de la lente
    const pxPerCm = width / 45; // Escala: 45 cm visibles

    // 1. Dibujar Banco Óptico y Eje Principal
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(20, axisY);
    ctx.lineTo(width - 20, axisY);
    ctx.stroke();

    // Graduaciones en el eje
    ctx.font = '9px monospace';
    ctx.fillStyle = '#475569';
    ctx.textAlign = 'center';
    for (let cm = -25; cm <= 20; cm += 5) {
      const gx = lensX + cm * pxPerCm;
      if (gx > 20 && gx < width - 20) {
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx, axisY - 4);
        ctx.lineTo(gx, axisY + 4);
        ctx.stroke();
        ctx.fillText(`${cm}`, gx, axisY + 14);
      }
    }

    // 2. Focos F y F' de la lente convergente (a +- f = 10 cm)
    const f1X = lensX - f * pxPerCm;
    const f2X = lensX + f * pxPerCm;

    // Foco 1 (Izquierdo)
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(f1X, axisY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 10px monospace';
    ctx.fillText(`F (${f} cm)`, f1X, axisY - 8);

    // Foco 2 (Derecho)
    ctx.beginPath();
    ctx.arc(f2X, axisY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(`F' (${f} cm)`, f2X, axisY - 8);

    // 3. Dibujar Lente Delgada Biconvexa
    const lensHeight = height * 0.72;
    const lensTop = axisY - lensHeight / 2;
    const lensBottom = axisY + lensHeight / 2;

    // Cuerpo de vidrio translúcido
    const glassGrad = ctx.createLinearGradient(lensX - 12, axisY, lensX + 12, axisY);
    glassGrad.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
    glassGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
    glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.15)');
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.ellipse(lensX, axisY, 10, lensHeight / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Contorno y flechas en los extremos (símbolo internacional de lente convergente)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(lensX, lensTop);
    ctx.lineTo(lensX, lensBottom);
    ctx.stroke();

    // Flecha punta arriba
    ctx.beginPath();
    ctx.moveTo(lensX - 8, lensTop + 10);
    ctx.lineTo(lensX, lensTop);
    ctx.lineTo(lensX + 8, lensTop + 10);
    ctx.stroke();

    // Flecha punta abajo
    ctx.beginPath();
    ctx.moveTo(lensX - 8, lensBottom - 10);
    ctx.lineTo(lensX, lensBottom);
    ctx.lineTo(lensX + 8, lensBottom - 10);
    ctx.stroke();

    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.fillText('Lente Convergente (+10 D)', lensX, lensTop - 10);

    // 4. Objeto Flecha (Física UTN: colocado a distancia objectDist de la lente)
    // Usamos el convenio estándar de iluminación de izquierda a derecha (x = lensX - objectDist * pxPerCm)
    const objX = lensX - objectDist * pxPerCm;
    const objHeightPx = baseObjectH * pxPerCm * 2.2;
    const objY = axisY - objHeightPx;

    drawArrowObject(ctx, objX, axisY, objY, '#38bdf8', `Objeto (y=${baseObjectH}cm, x=${objectDist.toFixed(1)}cm)`);

    // 5. Trazado de Marcha de Rayos Notables
    if (!isAtFocus) {
      // Rayo 1: Paralelo al eje principal que se refracta pasando por el foco F'
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, objY);
      ctx.stroke();

      // Rayo refractado a través de F'
      const slope1 = (axisY - objY) / (f2X - lensX);
      const ray1EndX = width;
      const ray1EndY = axisY + slope1 * (ray1EndX - f2X);
      ctx.beginPath();
      ctx.moveTo(lensX, objY);
      ctx.lineTo(ray1EndX, ray1EndY);
      ctx.stroke();

      // Rayo 2: Pasa por el centro óptico sin desviarse
      const slope2 = (axisY - objY) / (lensX - objX);
      const ray2EndX = width;
      const ray2EndY = axisY + slope2 * (ray2EndX - lensX);
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, axisY);
      ctx.lineTo(ray2EndX, ray2EndY);
      ctx.stroke();

      // 6. Imagen y Prolongaciones Virtuales (Efecto Lupa si x < F)
      if (isVirtual) {
        // Prolongación del Rayo 1 hacia atrás
        const imgX = lensX - Math.abs(imageDist) * pxPerCm;
        const imgHeightPx = Math.abs(magnification) * objHeightPx;
        const imgY = axisY - imgHeightPx;

        ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(lensX, objY);
        ctx.lineTo(imgX, imgY);
        ctx.stroke();

        // Prolongación del Rayo 2 hacia atrás
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.5)';
        ctx.beginPath();
        ctx.moveTo(lensX, axisY);
        ctx.lineTo(imgX, imgY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Dibujar Imagen Virtual (Línea punteada, derecha y mayor)
        drawGhostArrowObject(
          ctx,
          imgX,
          axisY,
          imgY,
          '#c084fc',
          `Imagen Virtual (x'=+${Math.abs(imagePosCanon).toFixed(1)}cm, y'=${imageHeight.toFixed(1)}cm, A=+${Math.abs(magnification).toFixed(1)})`
        );
      } else {
        // Imagen Real (x > F, x' < 0, invertida del lado derecho)
        const imgX = lensX + imageDist * pxPerCm;
        const imgHeightPx = Math.abs(magnification) * objHeightPx;
        const imgY = axisY + imgHeightPx; // Hacia abajo

        drawArrowObject(
          ctx,
          imgX,
          axisY,
          imgY,
          '#f43f5e',
          `Imagen Real Invertida (x'=${imagePosCanon.toFixed(1)}cm, y'=${imageHeight.toFixed(1)}cm)`
        );
      }
    } else {
      // Objeto en el foco: rayos paralelos
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, objY);
      ctx.lineTo(width, axisY + (axisY - objY));
      ctx.stroke();

      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, axisY);
      ctx.lineTo(width, axisY + (axisY - objY));
      ctx.stroke();

      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillText('⚡ Objeto en el Foco: Los rayos emergen paralelos (Imagen en el infinito)', lensX + 80, axisY - 60);
    }
  }, [objectDist, f, baseObjectH, isAtFocus, imageDist, magnification, imageHeight, isVirtual, isDark, resizeTick]);

  const drawArrowObject = (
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

    // Punta de flecha
    const dir = tipY < baseY ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(x - 6, tipY - dir * 10);
    ctx.lineTo(x, tipY);
    ctx.lineTo(x + 6, tipY - dir * 10);
    ctx.fill();

    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, tipY + dir * 16);
    ctx.restore();
  };

  const drawGhostArrowObject = (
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
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x, tipY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Punta
    const dir = tipY < baseY ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(x - 8, tipY - dir * 12);
    ctx.lineTo(x, tipY);
    ctx.lineTo(x + 8, tipY - dir * 12);
    ctx.fill();

    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, tipY + dir * 18);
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
              Lente Delgada Convergente y Efecto Lupa
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Potencia P = +10 D (F = 10 cm) | Objeto y = 2 cm a x = 5 cm
          </p>
        </div>

        {/* Reinicio */}
        <button
          onClick={() => setObjectDist(5.0)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
          <span>Reiniciar (x = 5 cm)</span>
        </button>
      </div>

      {/* Canvas High-DPI */}
      <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría Flotante Superior */}
        <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl shadow-lg text-xs space-y-1.5 font-mono pointer-events-none">
          <div className="flex items-center justify-between gap-4">
            <span className="text-slate-600 dark:text-slate-400">Distancia focal F:</span>
            <span className="text-purple-700 dark:text-purple-300 font-bold">{f} cm (P = 10 D)</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-sky-700 dark:text-cyan-400">Distancia objeto x:</span>
            <span className="text-sky-700 dark:text-cyan-300 font-bold">{objectDist.toFixed(1)} cm</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-amber-700 dark:text-amber-400">Distancia imagen x':</span>
            <span className="text-amber-700 dark:text-amber-300 font-bold">
              {isAtFocus ? '±∞ cm' : `${imagePosCanon > 0 ? '+' : ''}${imagePosCanon.toFixed(1)} cm`}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-emerald-700 dark:text-emerald-400">Aumento lateral A:</span>
            <span className="text-emerald-700 dark:text-emerald-300 font-bold">
              {isAtFocus ? 'Indefinido' : `A = ${magnification > 0 ? '+' : ''}${magnification.toFixed(2)}`}
            </span>
          </div>
          <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px]">
            {isAtFocus ? (
              <span className="text-amber-700 dark:text-amber-400 font-bold">Rayos paralelos (enfoque al infinito)</span>
            ) : isVirtual ? (
              <span className="text-purple-700 dark:text-purple-300 font-bold">
                Imagen Virtual, Derecha y Mayor (y' = {imageHeight.toFixed(1)} cm)
              </span>
            ) : (
              <span className="text-rose-700 dark:text-rose-400 font-bold">
                Imagen Real, Invertida (y' = {imageHeight.toFixed(1)} cm)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Controles interactivos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Slider de posición del objeto */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Mover Objeto respecto de la Lente (x):</span>
            <span className="font-mono text-sky-700 dark:text-cyan-400 font-bold">{objectDist.toFixed(1)} cm</span>
          </div>
          <input
            type="range"
            min="2"
            max="25"
            step="0.5"
            value={objectDist}
            onChange={(e) => setObjectDist(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>2 cm</span>
            <span className="text-purple-700 dark:text-purple-400 font-bold">5 cm (Enunciado)</span>
            <span className="text-amber-700 dark:text-amber-400">10 cm (Foco)</span>
            <span>25 cm (Real invertida)</span>
          </div>
        </div>

        {/* Presets de estudio */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            Posiciones Notables de Estudio:
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setObjectDist(5.0)}
              className="px-2.5 py-1.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/80 border border-purple-500/40 text-purple-700 dark:text-purple-300 text-xs font-bold transition-all cursor-pointer text-center"
              title="Saltar a posición canónica del enunciado (x = 5 cm, A = +2)"
            >
              🔍 Saltar a Enunciado (5 cm)
            </button>
            <button
              onClick={() => setObjectDist(10.0)}
              className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-700 dark:text-amber-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Saltar a objeto en el foco (x = 10 cm, rayos paralelos)"
            >
              ⚡ Saltar al Foco (10 cm)
            </button>
            <button
              onClick={() => setObjectDist(20.0)}
              className="px-2.5 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Saltar a objeto en el doble focal (x = 20 cm, imagen real)"
            >
              📷 Saltar a Real (20 cm)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
