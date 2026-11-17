import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { fitLogicalViewport } from '@/utils/canvasTheme';
import { DivergingLensAntSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, ZoomIn } from 'lucide-react';

interface DivergingLensAntCanvasProps {
  config?: DivergingLensAntSimulationConfig;
}

export const DivergingLensAntCanvas: React.FC<DivergingLensAntCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Valores ópticos por defecto del Problema 13:
  // Objeto a 100 cm, F = -100 cm (P = -1 D), imagen virtual con x' = +50 cm
  const defaultObjectDist = config?.objectDistCm ?? 100;
  const fFixed = config?.focalLengthCm ?? -100; // cm

  const [objectDist, setObjectDist] = useState<number>(defaultObjectDist);
  const [antHeight] = useState<number>(30); // px base para la hormiga

  // Canon de lentes (Resumen de cátedra V.4): 1/x - 1/x' = 1/F, A = x'/x
  // => x' = (x * |F|) / (x + |F|) para F < 0. x' > 0: imagen virtual (mismo lado que el objeto).
  const absF = Math.abs(fFixed);
  const imageDist = (objectDist * absF) / (objectDist + absF); // x' en cm (> 0, virtual)
  const magnification = imageDist / objectDist; // A = x'/x = +0.5 cuando x = 100 y |F| = 100
  const powerDiopters = 100 / fFixed; // -1.0 D

  useEffect(() => {
    draw();
  }, [objectDist, isDark, resizeTick]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 900;
    const height = 400;
    fitLogicalViewport(ctx, canvas, width, height, isDark ? '#090d16' : '#f8fafc');

    // Fondo óptico degradado
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, isDark ? '#090d16' : '#f8fafc');
    bg.addColorStop(1, isDark ? '#020617' : '#f8fafc');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Banco Óptico
    const axisY = height * 0.52;
    const lensX = width * 0.42; // Centro óptico
    const pxPerCm = 2.4; // Escala: 100 cm = 240 px

    // Eje Óptico Principal
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(30, axisY);
    ctx.lineTo(width - 30, axisY);
    ctx.stroke();

    // Flecha del eje óptico
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.moveTo(width - 25, axisY);
    ctx.lineTo(width - 35, axisY - 4);
    ctx.lineTo(width - 35, axisY + 4);
    ctx.closePath();
    ctx.fill();

    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'right';
    ctx.fillText('Eje Óptico', width - 40, axisY - 10);

    // Focos de la lente divergente (|F| = 100 cm)
    const focalPx = absF * pxPerCm;
    const f1X = lensX - focalPx; // Foco objeto/virtual del lado izquierdo
    const f2X = lensX + focalPx; // Foco imagen del lado derecho

    // Marcas de Focos
    const drawFocalPoint = (fx: number, label: string) => {
      ctx.fillStyle = '#f87171';
      ctx.beginPath();
      ctx.arc(fx, axisY, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(248, 113, 113, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(fx, axisY - 30);
      ctx.lineTo(fx, axisY + 30);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
      ctx.fillText(label, fx, axisY + 22);
      ctx.font = '9px sans-serif';
      ctx.fillText(`${absF} cm`, fx, axisY + 34);
    };

    if (f1X > 40) drawFocalPoint(f1X, "F'");
    if (f2X < width - 40) drawFocalPoint(f2X, 'F');

    // LENTE DIVERGENTE (Bicóncava de alta definición con símbolo óptico internacional)
    const lensHeight = 220;
    const lensTop = axisY - lensHeight / 2;
    const lensBottom = axisY + lensHeight / 2;
    const lensHalfThickEdge = 16;
    const lensHalfThickCenter = 4;

    // Cuerpo de vidrio bicóncavo
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lensX - lensHalfThickEdge, lensTop);
    ctx.quadraticCurveTo(lensX - lensHalfThickCenter, axisY, lensX - lensHalfThickEdge, lensBottom);
    ctx.lineTo(lensX + lensHalfThickEdge, lensBottom);
    ctx.quadraticCurveTo(lensX + lensHalfThickCenter, axisY, lensX + lensHalfThickEdge, lensTop);
    ctx.closePath();

    const glassGrad = ctx.createLinearGradient(lensX - 20, 0, lensX + 20, 0);
    glassGrad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
    glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
    glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.25)');
    ctx.fillStyle = glassGrad;
    ctx.fill();

    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Símbolos de flechas divergentes en los extremos (prec/succ)
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    // Extremo superior: forma en V invertida invertida (divergente)
    ctx.beginPath();
    ctx.moveTo(lensX - 12, lensTop + 14);
    ctx.lineTo(lensX, lensTop);
    ctx.lineTo(lensX + 12, lensTop + 14);
    ctx.stroke();

    // Extremo inferior: forma en V invertida (divergente)
    ctx.beginPath();
    ctx.moveTo(lensX - 12, lensBottom - 14);
    ctx.lineTo(lensX, lensBottom);
    ctx.lineTo(lensX + 12, lensBottom - 14);
    ctx.stroke();

    ctx.restore();

    // Rótulo de la lente
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Lente Divergente', lensX, lensTop - 18);
    ctx.font = '10px sans-serif';
    ctx.fillText(`P = ${powerDiopters.toFixed(1)} D (F = -100 cm)`, lensX, lensTop - 4);

    // FUNCIÓN PARA DIBUJAR UNA HORMIGA VECTORIAL REALISTA
    const drawAnt = (cx: number, cy: number, scale: number, isVirtual: boolean) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const color = isVirtual ? 'rgba(192, 132, 252, 0.9)' : '#f59e0b';
      const eyeColor = isVirtual ? '#ffffff' : '#000000';

      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;

      // 1. Abdomen posterior (gáster)
      ctx.beginPath();
      ctx.ellipse(14, -8, 12, 8, Math.PI / 8, 0, Math.PI * 2);
      ctx.fill();

      // Franjas del abdomen
      ctx.strokeStyle = isVirtual ? 'rgba(255, 255, 255, 0.4)' : '#b45309';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(14, -8, 6, 0, Math.PI);
      ctx.stroke();

      // 2. Pecíolo (cintura delgada de la hormiga)
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(3, -7, 3, 2, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3. Tórax (mesosoma)
      ctx.beginPath();
      ctx.ellipse(-6, -7, 8, 5, -Math.PI / 12, 0, Math.PI * 2);
      ctx.fill();

      // 4. Cabeza
      ctx.beginPath();
      ctx.ellipse(-17, -8, 6, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ojo compuesto
      ctx.fillStyle = eyeColor;
      ctx.beginPath();
      ctx.arc(-18, -10, 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Antenas articuladas
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-19, -11);
      ctx.lineTo(-24, -18);
      ctx.lineTo(-28, -16);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-17, -11);
      ctx.lineTo(-20, -19);
      ctx.lineTo(-23, -19);
      ctx.stroke();

      // Mandíbulas
      ctx.beginPath();
      ctx.moveTo(-21, -6);
      ctx.lineTo(-25, -5);
      ctx.stroke();

      // 6 Patas articuladas realistas
      const legPairs = [
        { sx: -10, kneeX: -14, kneeY: -16, footX: -18, footY: 0 },
        { sx: -6, kneeX: -5, kneeY: -17, footX: -6, footY: 0 },
        { sx: -2, kneeX: 6, kneeY: -16, footX: 10, footY: 0 }
      ];

      legPairs.forEach(({ sx, kneeX, kneeY, footX, footY }) => {
        // Pata izquierda
        ctx.beginPath();
        ctx.moveTo(sx, -7);
        ctx.lineTo(kneeX, kneeY);
        ctx.lineTo(footX, footY);
        ctx.stroke();

        // Pata derecha (perspectiva de profundidad)
        ctx.beginPath();
        ctx.moveTo(sx, -5);
        ctx.lineTo(kneeX + 4, kneeY + 3);
        ctx.lineTo(footX + 5, footY);
        ctx.stroke();
      });

      // Flecha indicadora de altura sobre la hormiga
      ctx.strokeStyle = isVirtual ? '#c084fc' : '#fbbf24';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -antHeight);
      ctx.stroke();

      ctx.fillStyle = isVirtual ? '#c084fc' : '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(0, -antHeight - 4);
      ctx.lineTo(-3, -antHeight + 2);
      ctx.lineTo(3, -antHeight + 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    // POSICIONES FÍSICAS EN EL CANVAS
    // La hormiga (objeto) está situada a la derecha de la lente según el enunciado ("1 m a la derecha")
    const antX = lensX + objectDist * pxPerCm;
    const antTipY = axisY - antHeight;

    // Dibujo de la Hormiga Real (Objeto)
    drawAnt(antX, axisY, 1.0, false);

    // Cota de distancia de la hormiga
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(antX, axisY + 15);
    ctx.lineTo(antX, axisY + 45);
    ctx.moveTo(lensX, axisY + 15);
    ctx.lineTo(lensX, axisY + 45);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lensX, axisY + 38);
    ctx.lineTo(antX, axisY + 38);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`x = ${objectDist.toFixed(0)} cm (Objeto: Hormiga)`, (lensX + antX) / 2, axisY + 52);

    // POSICIÓN DE LA IMAGEN VIRTUAL
    // En una lente divergente con objeto a la derecha, la luz viaja de derecha a izquierda hacia la lente.
    // La imagen virtual se forma del mismo lado (derecha), más cerca de la lente (x' = +50 cm).
    const imageX = lensX + imageDist * pxPerCm;
    const imgHeight = antHeight * magnification;
    const imgTipY = axisY - imgHeight;

    // Dibujo de la Hormiga Virtual (Imagen reducida, derecha)
    drawAnt(imageX, axisY, magnification, true);

    // Cota de distancia de la imagen virtual
    ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lensX, axisY + 68);
    ctx.lineTo(imageX, axisY + 68);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`x' = +${imageDist.toFixed(1)} cm (Imagen Virtual)`, (lensX + imageX) / 2, axisY + 82);

    // TRAZADO DE RAYOS ÓPTICOS NOTABLES
    // Los rayos parten de la punta de la hormiga (cabeza/antena en antTipY):
    // 1. Rayo Paralelo:
    // Parte de antX a antTipY, viaja horizontalmente hacia la izquierda hasta la lente (lensX, antTipY).
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(antX, antTipY);
    ctx.lineTo(lensX, antTipY);
    ctx.stroke();

    // Flecha de sentido de propagación hacia la izquierda
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo((antX + lensX) / 2 - 5, antTipY);
    ctx.lineTo((antX + lensX) / 2 + 3, antTipY - 3);
    ctx.lineTo((antX + lensX) / 2 + 3, antTipY + 3);
    ctx.closePath();
    ctx.fill();

    // Al refractarse en la lente divergente, el rayo diverge alejándose del eje óptico como si proviniera del foco imagen F (f2X):
    // La recta pasa por (f2X, axisY) y (lensX, antTipY).
    // Vector director desde f2X hacia lensX:
    const dxF = lensX - f2X; // negativo
    const dyF = antTipY - axisY; // negativo
    const distF = Math.sqrt(dxF * dxF + dyF * dyF);
    const uxF = dxF / distF;
    const uyF = dyF / distF;

    // Rayo refractado emergente hacia la izquierda:
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lensX, antTipY);
    ctx.lineTo(lensX + uxF * 180, antTipY + uyF * 180);
    ctx.stroke();

    // Prolongación virtual punteada hacia atrás (hacia el foco F a la derecha):
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(lensX, antTipY);
    ctx.lineTo(f2X, axisY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Rayo Central:
    // Pasa directo por el centro óptico (lensX, axisY) desde la punta del objeto sin desviarse:
    const dxC = lensX - antX;
    const dyC = axisY - antTipY;
    const distC = Math.sqrt(dxC * dxC + dyC * dyC);
    const uxC = dxC / distC;
    const uyC = dyC / distC;

    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(antX, antTipY);
    ctx.lineTo(lensX + uxC * 180, axisY + uyC * 180);
    ctx.stroke();

    // Flecha de sentido hacia la lente
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo((antX + lensX) / 2 - 5, (antTipY + axisY) / 2);
    ctx.lineTo((antX + lensX) / 2 + 3, (antTipY + axisY) / 2 - 3);
    ctx.lineTo((antX + lensX) / 2 + 3, (antTipY + axisY) / 2 + 3);
    ctx.closePath();
    ctx.fill();

    // Punto de Intersección Virtual de los Rayos (Cúspide de la Imagen)
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(imageX, imgTipY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Etiqueta encima del rayo paralelo con línea guía sutil hacia la intersección
    const labelY = Math.min(imgTipY - 46, antTipY - 22);
    ctx.save();
    ctx.strokeStyle = isDark ? 'rgba(192, 132, 252, 0.7)' : 'rgba(126, 34, 206, 0.7)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(imageX, imgTipY - 5);
    ctx.lineTo(imageX, labelY + 10);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = 'bold 10.5px sans-serif';
    const ivText = 'Intersección Virtual';
    const ivW = ctx.measureText(ivText).width + 14;
    const ivX = Math.max(12, Math.min(900 - ivW - 12, imageX - ivW / 2));
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(ivX, labelY - 10, ivW, 20, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#e9d5ff' : '#6b21a8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ivText, ivX + ivW / 2, labelY);
    ctx.restore();
  };

  const handleReset = () => {
    setObjectDist(100);
  };
  return (
    <div className="flex flex-col w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between px-5 py-3.5 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-700/70 gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-3 w-3 rounded-full bg-purple-400 animate-pulse" />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
            Banco Óptico 1:1 - Lente Delgada Divergente y Hormiga (Problema 13)
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/30 rounded-lg text-xs font-semibold">
            P = -1,0 D | F = -100 cm
          </span>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative w-full bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="relative w-full max-w-4xl h-[440px] sm:h-[500px] flex items-center justify-center transition-colors duration-300">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner"
          />
        </div>
      </div>

      {/* Telemetría Óptica */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 px-5 py-3.5 bg-slate-50/90 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🐜 Posición Hormiga (x)</span>
          <span className="text-amber-700 dark:text-amber-400 font-mono text-base font-semibold">
            {objectDist.toFixed(0)} cm
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🔍 Imagen Virtual (x')</span>
          <span className="text-purple-700 dark:text-purple-400 font-mono text-base font-semibold">
            +{imageDist.toFixed(1)} cm
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">🎯 Distancia Focal (F)</span>
          <span className="text-rose-700 dark:text-rose-400 font-mono text-base font-semibold">
            -100,0 cm
          </span>
        </div>

        <div className="flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">⚡ Potencia Óptica (P)</span>
          <span className="text-rose-700 dark:text-rose-400 font-mono text-base font-semibold">
            -1,00 D
          </span>
        </div>

        <div className="col-span-2 md:col-span-1 flex flex-col bg-white/95 dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 font-medium">📐 Aumento Lateral (A)</span>
          <span className="text-sky-700 dark:text-cyan-400 font-mono text-base font-semibold">
            +{magnification.toFixed(2)}×
          </span>
        </div>
      </div>

      {/* Controles interactivos */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-5 py-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 w-full md:w-80">
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium whitespace-nowrap">Distancia Hormiga:</span>
          <input
            type="range"
            min={40}
            max={180}
            step={1}
            value={objectDist}
            onChange={(e) => setObjectDist(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-400"
          />
          <span className="text-purple-700 dark:text-purple-400 font-mono text-xs font-semibold w-12 text-right">
            {objectDist.toFixed(0)}cm
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setObjectDist(100)}
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-purple-700 dark:text-purple-300 border border-purple-500/30 rounded-lg text-xs font-medium transition-all"
            title="Saltar a posición canónica del enunciado (x = 100 cm, x' = +50 cm)"
          >
            🎯 Saltar a Enunciado (x = 100 cm)
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium transition-all border border-slate-300 dark:border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
};
