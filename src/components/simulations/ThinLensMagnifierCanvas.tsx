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
    const isCompact = width < 480;

    // Fondo espacial de laboratorio adaptativo
    ctx.fillStyle = isDark ? '#060a12' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Eje óptico principal horizontal (escala que mantiene x=±25 cm dentro del lienzo)
    const axisY = Math.round(height * 0.52);
    const lensX = Math.round(width * 0.50);
    const pxPerCm = Math.max(3, (width - (isCompact ? 34 : 56)) / 52);

    // 1. Dibujar Banco Óptico y Eje Principal
    ctx.strokeStyle = isDark ? '#1e293b' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(14, axisY);
    ctx.lineTo(width - 14, axisY);
    ctx.stroke();

    // Graduaciones en el eje (cada 10 cm en móvil para evitar encimamientos)
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#64748b' : '#475569';
    ctx.textAlign = 'center';
    const tickStep = isCompact ? 10 : 5;
    for (let cm = -20; cm <= 20; cm += tickStep) {
      const gx = lensX + cm * pxPerCm;
      if (gx > 18 && gx < width - 18) {
        ctx.strokeStyle = isDark ? '#334155' : '#94a3b8';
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

    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.beginPath();
    ctx.arc(f1X, axisY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = isCompact ? 'bold 9.5px monospace' : 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`F (${f}cm)`, f1X, axisY - 8);

    ctx.beginPath();
    ctx.arc(f2X, axisY, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(`F' (${f}cm)`, f2X, axisY - 8);

    // 3. Dibujar Lente Delgada Biconvexa
    const lensHeight = height * 0.68;
    const lensTop = axisY - lensHeight / 2;
    const lensBottom = axisY + lensHeight / 2;

    const glassGrad = ctx.createLinearGradient(lensX - 12, axisY, lensX + 12, axisY);
    glassGrad.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
    glassGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.45)');
    glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.15)');
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.ellipse(lensX, axisY, 10, lensHeight / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(lensX, lensTop);
    ctx.lineTo(lensX, lensBottom);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(lensX - 8, lensTop + 10);
    ctx.lineTo(lensX, lensTop);
    ctx.lineTo(lensX + 8, lensTop + 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(lensX - 8, lensBottom - 10);
    ctx.lineTo(lensX, lensBottom);
    ctx.lineTo(lensX + 8, lensBottom - 10);
    ctx.stroke();

    ctx.font = isCompact ? 'bold 10px Inter, sans-serif' : 'bold 11px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.textAlign = 'center';
    ctx.fillText('Lente Convergente (+10 D)', lensX, Math.max(16, lensTop - 10));

    // 4. Objeto Flecha (altura acotada para que objeto e imagen quepan íntegros)
    const objX = lensX - objectDist * pxPerCm;
    const objHeightPx = Math.min(baseObjectH * pxPerCm * 1.8, height * 0.15);
    const objY = axisY - objHeightPx;
    const objColor = isDark ? '#38bdf8' : '#0284c7';
    const objLabel = isCompact
      ? `Obj (x=${objectDist.toFixed(1)}cm)`
      : `Objeto (y=${baseObjectH}cm, x=${objectDist.toFixed(1)}cm)`;

    drawArrowObject(ctx, objX, axisY, objY, objColor, objLabel, width, height);

    // 5. Trazado de Marcha de Rayos Notables
    if (!isAtFocus) {
      // Rayo 1: Paralelo -> foco F'
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, objY);
      ctx.stroke();

      const slope1 = (axisY - objY) / (f2X - lensX);
      const ray1EndX = width - 10;
      const ray1EndY = axisY + slope1 * (ray1EndX - f2X);
      ctx.beginPath();
      ctx.moveTo(lensX, objY);
      ctx.lineTo(ray1EndX, ray1EndY);
      ctx.stroke();

      // Rayo 2: Centro óptico sin desviarse
      const slope2 = (axisY - objY) / (lensX - objX);
      const ray2EndX = width - 10;
      const ray2EndY = axisY + slope2 * (ray2EndX - lensX);
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, axisY);
      ctx.lineTo(ray2EndX, ray2EndY);
      ctx.stroke();

      // 6. Imagen y Prolongaciones Virtuales
      if (isVirtual) {
        const imgX = Math.max(14, lensX - Math.abs(imageDist) * pxPerCm);
        const imgHeightPx = Math.min(axisY - 40, Math.abs(magnification) * objHeightPx);
        const imgY = axisY - imgHeightPx;

        ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.5)' : 'rgba(180, 83, 9, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(lensX, objY);
        ctx.lineTo(imgX, imgY);
        ctx.stroke();

        ctx.strokeStyle = isDark ? 'rgba(52, 211, 153, 0.5)' : 'rgba(4, 120, 87, 0.45)';
        ctx.beginPath();
        ctx.moveTo(lensX, axisY);
        ctx.lineTo(imgX, imgY);
        ctx.stroke();
        ctx.setLineDash([]);

        const virtLabel = isCompact
          ? `Img. Virtual (x'=+${Math.abs(imagePosCanon).toFixed(1)}cm, A=+${Math.abs(magnification).toFixed(1)})`
          : `Imagen Virtual (x'=+${Math.abs(imagePosCanon).toFixed(1)}cm, y'=${imageHeight.toFixed(1)}cm, A=+${Math.abs(magnification).toFixed(1)})`;

        drawGhostArrowObject(
          ctx,
          imgX,
          axisY,
          imgY,
          isDark ? '#c084fc' : '#6b21a8',
          virtLabel,
          width,
          height
        );
      } else {
        const imgX = Math.min(width - 14, lensX + imageDist * pxPerCm);
        const imgHeightPx = Math.min(height - axisY - 34, Math.abs(magnification) * objHeightPx);
        const imgY = axisY + imgHeightPx;

        const realLabel = isCompact
          ? `Img. Real (x'=${imagePosCanon.toFixed(1)}cm)`
          : `Imagen Real Invertida (x'=${imagePosCanon.toFixed(1)}cm, y'=${imageHeight.toFixed(1)}cm)`;

        drawArrowObject(
          ctx,
          imgX,
          axisY,
          imgY,
          isDark ? '#f43f5e' : '#be123c',
          realLabel,
          width,
          height
        );
      }
    } else {
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, objY);
      ctx.lineTo(width - 10, axisY + (axisY - objY));
      ctx.stroke();

      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(lensX, axisY);
      ctx.lineTo(width - 10, axisY + (axisY - objY));
      ctx.stroke();

      ctx.font = isCompact ? 'bold 10px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      const fNotice = isCompact
        ? 'Objeto en Foco: Rayos paralelos (x′ → ∞)'
        : '⚡ Objeto en el Foco: Los rayos emergen paralelos (Imagen en el infinito)';
      const fnTw = ctx.measureText(fNotice).width;
      ctx.textAlign = 'center';
      ctx.fillText(fNotice, Math.max(fnTw / 2 + 8, Math.min(width - fnTw / 2 - 8, width / 2)), 24);
    }
  }, [objectDist, f, baseObjectH, isAtFocus, imageDist, magnification, imageHeight, isVirtual, isDark, resizeTick]);

  const drawArrowObject = (
    ctx: CanvasRenderingContext2D,
    x: number,
    baseY: number,
    tipY: number,
    color: string,
    label: string,
    canvasW: number,
    canvasH: number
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

    ctx.font = canvasW < 480 ? 'bold 9.5px Inter, sans-serif' : 'bold 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    const tw = ctx.measureText(label).width;
    const lx = Math.max(tw / 2 + 8, Math.min(canvasW - tw / 2 - 8, x));
    const ly = Math.max(16, Math.min(canvasH - 10, tipY + dir * 16));
    ctx.fillText(label, lx, ly);
    ctx.restore();
  };

  const drawGhostArrowObject = (
    ctx: CanvasRenderingContext2D,
    x: number,
    baseY: number,
    tipY: number,
    color: string,
    label: string,
    canvasW: number,
    canvasH: number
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

    const dir = tipY < baseY ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(x - 8, tipY - dir * 12);
    ctx.lineTo(x, tipY);
    ctx.lineTo(x + 8, tipY - dir * 12);
    ctx.fill();

    ctx.font = canvasW < 480 ? 'bold 9.5px Inter, sans-serif' : 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    const tw = ctx.measureText(label).width;
    const lx = Math.max(tw / 2 + 8, Math.min(canvasW - tw / 2 - 8, x));
    const ly = Math.max(18, Math.min(canvasH - 10, tipY + dir * 18));
    ctx.fillText(label, lx, ly);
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
      <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría debajo del lienzo (cero superposición y contraste en Claro/Oscuro) */}
      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 text-xs font-mono"
      >
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">Distancia focal F</div>
          <div className="text-purple-800 dark:text-purple-300 font-bold text-sm">{f} cm (P = 10 D)</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-sky-700 dark:text-cyan-400">Distancia objeto x</div>
          <div className="text-sky-800 dark:text-cyan-300 font-bold text-sm">{objectDist.toFixed(1)} cm</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-amber-700 dark:text-amber-400">Distancia imagen x'</div>
          <div className="text-amber-800 dark:text-amber-300 font-bold text-sm">
            {isAtFocus ? '±∞ cm' : `${imagePosCanon > 0 ? '+' : ''}${imagePosCanon.toFixed(1)} cm`}
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400">Aumento lateral A</div>
          <div className="text-emerald-800 dark:text-emerald-300 font-bold text-sm">
            {isAtFocus ? 'Indefinido' : `A = ${magnification > 0 ? '+' : ''}${magnification.toFixed(2)}`}
          </div>
        </div>
        <div className="col-span-full pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px]">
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
          <div className="flex justify-between text-[10px] font-mono text-slate-600 dark:text-slate-400">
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => setObjectDist(5.0)}
              className="px-2.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900/80 border border-purple-300 dark:border-purple-500/40 text-purple-800 dark:text-purple-300 text-xs font-bold transition-all cursor-pointer text-center"
              title="Saltar a posición canónica del enunciado (x = 5 cm, A = +2)"
            >
              🔍 Saltar a Enunciado (5 cm)
            </button>
            <button
              onClick={() => setObjectDist(10.0)}
              className="px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-500/20 hover:bg-amber-100 dark:hover:bg-amber-500/30 border border-amber-300 dark:border-amber-500/50 text-amber-800 dark:text-amber-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Saltar a objeto en el foco (x = 10 cm, rayos paralelos)"
            >
              ⚡ Saltar al Foco (10 cm)
            </button>
            <button
              onClick={() => setObjectDist(20.0)}
              className="px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 border border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs font-semibold transition-all cursor-pointer text-center"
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
