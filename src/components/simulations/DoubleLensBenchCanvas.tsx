import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DoubleLensBenchSimulationConfig } from '@/types/exercise';
import { RotateCcw, ZoomIn, Eye, Sparkles, Sliders } from 'lucide-react';

interface DoubleLensBenchCanvasProps {
  config: DoubleLensBenchSimulationConfig;
}

export const DoubleLensBenchCanvas: React.FC<DoubleLensBenchCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros nominales del problema
  const defaultF1 = config.focalLength1 ?? 12.0; // f1 = 12 cm
  const defaultF2 = config.focalLength2 ?? 8.0; // f2 = 8 cm
  const defaultD = config.lensSeparation ?? 40.0; // d = 40 cm entre lentes
  const defaultX1 = config.objectDistance ?? 20.0; // x1 = 20 cm
  const baseObjectH = config.objectHeight ?? 1.8; // h0 = 1.8 cm

  // Estado interactivo
  const [f1] = useState<number>(defaultF1);
  const [f2] = useState<number>(defaultF2);
  const [d] = useState<number>(defaultD);
  const [x1, setX1] = useState<number>(defaultX1);
  const [activeRayFilter, setActiveRayFilter] = useState<'all' | 'lens1' | 'lens2'>('all');

  // Canon de lentes (Resumen de cátedra V.4): 1/x - 1/x' = 1/F, A = x'/x (imagen real: x' < 0).
  // Para dibujar se usan x1Prime / x2Prime = -x' (distancia geométrica a la derecha de cada lente,
  // > 0 si la imagen es real); los rótulos y la telemetría muestran x' canónico (x1PrimeCanon / x2PrimeCanon).
  // Lente 1:
  // 1/x1 - 1/x'1 = 1/F1 => x'1 = -(F1 * x1) / (x1 - F1)
  const x1Prime = useMemo(() => {
    if (Math.abs(x1 - f1) < 0.1) return 9999;
    return (f1 * x1) / (x1 - f1);
  }, [x1, f1]);
  const x1PrimeCanon = -x1Prime;

  const a1 = useMemo(() => {
    if (Math.abs(x1 - f1) < 0.1) return 9999;
    return x1PrimeCanon / x1;
  }, [x1PrimeCanon, x1, f1]);

  const h1 = useMemo(() => a1 * baseObjectH, [a1, baseObjectH]);

  // Lente 2:
  // La imagen 1 actúa como objeto para la Lente 2.
  // Distancia objeto a la lente 2: x2 = d + x'1 (con x'1 canónico, negativo si I1 es real)
  const x2 = useMemo(() => d + x1PrimeCanon, [d, x1PrimeCanon]);

  // 1/x2 - 1/x'2 = 1/F2 => x'2 = -(F2 * x2) / (x2 - F2)
  const x2Prime = useMemo(() => {
    if (Math.abs(x2 - f2) < 0.1) return 9999;
    return (f2 * x2) / (x2 - f2);
  }, [x2, f2]);
  const x2PrimeCanon = -x2Prime;

  const a2 = useMemo(() => {
    if (Math.abs(x2 - f2) < 0.1 || Math.abs(x2) < 0.01) return 9999;
    return x2PrimeCanon / x2;
  }, [x2PrimeCanon, x2, f2]);

  const h2 = useMemo(() => a2 * h1, [a2, h1]);
  const aTotal = useMemo(() => a1 * a2, [a1, a2]);

  // Dibujado sobre canvas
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
    ctx.resetTransform();
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Fondo espacial de laboratorio óptico de precisión
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Eje óptico horizontal
    const axisY = height * 0.52;

    // Auto-fit horizontal: calcula el bounding box real desde el objeto O hasta la imagen final I2
    const paddingLeft = Math.max(28, width * 0.06);
    const paddingRight = Math.max(28, width * 0.06);
    const minCm = Math.min(-24, -x1 - 4);
    // Para xMax consideramos la posición real de I2 si es proyectable o el valor nominal (80 cm + margen)
    const nominalFinalImgX = d + (x2Prime > 0 && x2Prime < 65 ? x2Prime : 40);
    const maxCm = Math.max(82, nominalFinalImgX + 5);
    const spanCm = maxCm - minCm;
    const pxPerCm = Math.min(6.8, (width - paddingLeft - paddingRight) / spanCm);
    const l1X = paddingLeft + (-minCm) * pxPerCm;
    const l2X = l1X + d * pxPerCm;

    const toScreenX = (cmFromL1: number) => l1X + cmFromL1 * pxPerCm;

    // Auto-fit vertical: escala la altura de las flechas según el espacio libre sobre el eje óptico
    // Evita que la imagen final (A = +6 => h2 = 10,8 cm) sobrepase el margen superior del canvas
    const headroomAboveAxis = Math.max(38, axisY - 48);
    const maxExpectedHeightCm = Math.max(6.2 * baseObjectH, Math.abs(h2 || 6 * baseObjectH));
    const pxPerObjectH = Math.min(13, headroomAboveAxis / maxExpectedHeightCm);

    // 1. Riel del Banco Óptico
    const railY = axisY + height * 0.38;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(20, railY, width - 40, 14);
    ctx.fillStyle = '#334155';
    ctx.fillRect(20, railY + 2, width - 40, 2);

    // Patas de soporte del banco
    ctx.fillStyle = '#475569';
    ctx.fillRect(40, railY + 14, 16, 20);
    ctx.fillRect(width - 56, railY + 14, 16, 20);

    // 2. Eje Óptico Principal
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(20, axisY);
    ctx.lineTo(width - 20, axisY);
    ctx.stroke();

    // Graduaciones métricas en el eje (cada 10 cm con marcas intermedias)
    ctx.font = '9px monospace';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    for (let cm = -30; cm <= 85; cm += 5) {
      const gx = toScreenX(cm);
      if (gx > 25 && gx < width - 25) {
        const isMajor = cm % 10 === 0;
        ctx.strokeStyle = isMajor ? '#475569' : '#1e293b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx, axisY - (isMajor ? 6 : 3));
        ctx.lineTo(gx, axisY + (isMajor ? 6 : 3));
        ctx.stroke();

        if (isMajor) {
          ctx.fillText(`${cm}`, gx, axisY + 18);
        }
      }
    }

    // 3. Focos de Lente 1 (F1 = 12 cm)
    const f1FrontX = toScreenX(-f1);
    const f1BackX = toScreenX(f1);

    // F1 objeto
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(f1FrontX, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 9px monospace';
    ctx.fillText('F₁', f1FrontX, axisY - 8);

    // F'1 imagen
    ctx.beginPath();
    ctx.arc(f1BackX, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText("F'₁", f1BackX, axisY - 8);

    // 4. Focos de Lente 2 (F2 = 8 cm)
    const f2FrontX = l2X - f2 * pxPerCm;
    const f2BackX = l2X + f2 * pxPerCm;

    ctx.fillStyle = '#2dd4bf';
    ctx.beginPath();
    ctx.arc(f2FrontX, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText('F₂', f2FrontX, axisY - 8);

    ctx.beginPath();
    ctx.arc(f2BackX, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText("F'₂", f2BackX, axisY - 8);

    // 5. Dibujar Lentes Delgadas Biconvexas (Lente 1 y Lente 2)
    const drawLens = (lx: number, fVal: number, label: string, color: string) => {
      const lensH = height * 0.62;
      const lensTop = axisY - lensH / 2;
      const lensBottom = axisY + lensH / 2;

      // Montura vertical en el riel
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(lx, lensBottom);
      ctx.lineTo(lx, railY);
      ctx.stroke();

      // Vidrio biconvexo estilizado
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(lx, axisY, 11, lensH / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Puntas de flecha superior e inferior (símbolo convencional de lente convergente)
      ctx.fillStyle = color;
      // Flecha superior
      ctx.beginPath();
      ctx.moveTo(lx, lensTop - 6);
      ctx.lineTo(lx - 5, lensTop);
      ctx.lineTo(lx + 5, lensTop);
      ctx.closePath();
      ctx.fill();
      // Flecha inferior
      ctx.beginPath();
      ctx.moveTo(lx, lensBottom + 6);
      ctx.lineTo(lx - 5, lensBottom);
      ctx.lineTo(lx + 5, lensBottom);
      ctx.closePath();
      ctx.fill();

      // Etiqueta de la lente
      ctx.font = 'bold 11px monospace';
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.fillText(label, lx, lensTop - 12);
      ctx.font = '9px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`F = +${fVal} cm`, lx, lensTop - 2);

      ctx.restore();
    };

    drawLens(l1X, f1, 'Lente 1 (L₁)', '#38bdf8');
    drawLens(l2X, f2, 'Lente 2 (L₂)', '#34d399');

    // Cota de distancia entre lentes (d = 40 cm)
    const cotY = axisY - height * 0.36;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(l1X, cotY);
    ctx.lineTo(l2X, cotY);
    ctx.moveTo(l1X, cotY - 4);
    ctx.lineTo(l1X, cotY + 4);
    ctx.moveTo(l2X, cotY - 4);
    ctx.lineTo(l2X, cotY + 4);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`d = ${d} cm`, (l1X + l2X) / 2, cotY - 6);

    // 6. Objeto Inicial O (Flecha azul brillante hacia arriba en x = -x1)
    const objX = toScreenX(-x1);
    const objTopY = axisY - baseObjectH * pxPerObjectH;

    // Dibujo de la flecha objeto
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.fillStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(objX, axisY);
    ctx.lineTo(objX, objTopY);
    ctx.stroke();

    // Punta de flecha objeto
    ctx.beginPath();
    ctx.moveTo(objX, objTopY - 2);
    ctx.lineTo(objX - 5, objTopY + 7);
    ctx.lineTo(objX + 5, objTopY + 7);
    ctx.closePath();
    ctx.fill();

    // Etiqueta del objeto
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Objeto O', objX, objTopY - 10);
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`x₁ = ${x1} cm`, objX, axisY + 30);

    // 7. Rayos de Lente 1 hacia Imagen Intermedia I1
    const img1X = toScreenX(x1Prime);
    const img1Y = axisY - h1 * pxPerObjectH; // h1 es negativo => img1Y está debajo del eje

    if (activeRayFilter === 'all' || activeRayFilter === 'lens1') {
      // Rayo 1: Paralelo al eje -> pasa por F'1
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)'; // Ámbar
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(objX, objTopY);
      ctx.lineTo(l1X, objTopY);
      ctx.lineTo(img1X, img1Y);
      ctx.stroke();

      // Rayo 2: Central por el centro óptico O1 sin desviarse
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)'; // Cian
      ctx.beginPath();
      ctx.moveTo(objX, objTopY);
      ctx.lineTo(l1X, axisY);
      ctx.lineTo(img1X, img1Y);
      ctx.stroke();

      // Rayo 3: Por foco objeto F1 -> emerge paralelo
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.75)'; // Violeta
      ctx.beginPath();
      ctx.moveTo(objX, objTopY);
      ctx.lineTo(f1FrontX, axisY);
      ctx.lineTo(l1X, img1Y);
      ctx.lineTo(img1X, img1Y);
      ctx.stroke();
    }

    // 8. Imagen Intermedia I1 (Flecha ámbar invertida)
    if (x1Prime > 0 && x1Prime < 900) {
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(img1X, axisY);
      ctx.lineTo(img1X, img1Y);
      ctx.stroke();

      // Punta de flecha hacia abajo
      ctx.beginPath();
      ctx.moveTo(img1X, img1Y + 2);
      ctx.lineTo(img1X - 5, img1Y - 7);
      ctx.lineTo(img1X + 5, img1Y - 7);
      ctx.closePath();
      ctx.fill();

      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText("I₁ (Objeto p/ L₂)", img1X, img1Y + 16);
      ctx.font = '9px monospace';
      ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
      ctx.fillText(`x'₁ = ${x1PrimeCanon.toFixed(1)} cm`, img1X, axisY - 14);
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText(`(x₂ = ${x2.toFixed(1)} cm)`, img1X, axisY + 30);
    }

    // 9. Rayos de Lente 2 hacia Imagen Final I2
    const img2X = l2X + x2Prime * pxPerCm;
    const img2Y = axisY - h2 * pxPerObjectH; // h2 es positivo (+6 * h0) => erecta!

    if ((activeRayFilter === 'all' || activeRayFilter === 'lens2') && x2 > 0 && x2Prime < 900) {
      // Rayo desde punta de I1 paralelo al eje hacia Lente 2 -> refracta por F'2
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.75)'; // Verde esmeralda
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(img1X, img1Y);
      ctx.lineTo(l2X, img1Y);
      ctx.lineTo(img2X, img2Y);
      ctx.stroke();

      // Rayo desde punta de I1 por centro óptico O2 sin desviarse hacia I2
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.75)'; // Verde azulado
      ctx.beginPath();
      ctx.moveTo(img1X, img1Y);
      ctx.lineTo(l2X, axisY);
      ctx.lineTo(img2X, img2Y);
      ctx.stroke();

      // Rayo desde punta de I1 por foco objeto F2 hacia L2 -> emerge paralelo
      ctx.strokeStyle = 'rgba(167, 243, 208, 0.75)';
      ctx.beginPath();
      ctx.moveTo(img1X, img1Y);
      ctx.lineTo(f2FrontX, axisY);
      ctx.lineTo(l2X, img2Y);
      ctx.lineTo(img2X, img2Y);
      ctx.stroke();
    }

    // 10. Imagen Final I2 (Flecha verde esmeralda derecha / erecta, 6x mayor)
    const isImg2Inside = img2X < width - 12 && img2X > l2X;
    if (x2Prime > 0 && x2Prime < 900 && isImg2Inside) {
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.fillStyle = '#34d399';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(img2X, axisY);
      ctx.lineTo(img2X, img2Y);
      ctx.stroke();

      // Punta de flecha hacia arriba (¡es derecha respecto al objeto original!)
      ctx.beginPath();
      ctx.moveTo(img2X, img2Y - 2);
      ctx.lineTo(img2X - 6, img2Y + 8);
      ctx.lineTo(img2X + 6, img2Y + 8);
      ctx.closePath();
      ctx.fill();

      // Etiqueta destacada
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('I₂ (Imagen Final)', img2X, Math.max(16, img2Y - 10));
      ctx.font = '9px monospace';
      ctx.fillStyle = isDark ? '#6ee7b7' : '#047857';
      ctx.fillText(`x'₂ = ${x2PrimeCanon.toFixed(1)} cm`, img2X, axisY - 14);
      ctx.fillText(`A = +${aTotal.toFixed(1)} (6× Mayor)`, img2X, axisY + 30);
    } else if (x2Prime > 0 && x2Prime < 900 && !isImg2Inside) {
      // Indicador badge cuando la imagen final queda fuera del límite derecho
      ctx.fillStyle = 'rgba(6, 78, 59, 0.9)';
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(width - 110, axisY - 36, 102, 28, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`→ I₂ en x'₂ = ${x2PrimeCanon.toFixed(0)}cm`, width - 59, axisY - 22);
      ctx.fillStyle = isDark ? '#6ee7b7' : '#065f46';
      ctx.fillText(`(fuera de encuadre)`, width - 59, axisY - 11);
    }

  }, [x1, f1, f2, d, baseObjectH, x1Prime, x1PrimeCanon, x2PrimeCanon, a1, h1, x2, x2Prime, a2, h2, aTotal, activeRayFilter, isDark, resizeTick]);

  // Reset a valores de la guía
  const resetToNominal = () => {
    setX1(defaultX1);
    setActiveRayFilter('all');
  };
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xl text-slate-900 dark:text-slate-100">
      {/* Header con título y badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400">
            <ZoomIn className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm sm:text-base flex items-center gap-2">
              Banco Óptico: Combinación de Dos Lentes Delgadas Convergentes
              <span className="text-xs font-normal text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                A = +6 | x'₂ = -40 cm
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              L₁ (F₁ = 12 cm) y L₂ (F₂ = 8 cm) separadas 40 cm. Objeto a 20 cm de L₁. Trazado de rayos y aumentos sucesivos.
            </p>
          </div>
        </div>

        {/* Selector de rayos */}
        <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <span className="text-slate-600 dark:text-slate-400 px-1 font-semibold flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
            Rayos:
          </span>
          <button
            onClick={() => setActiveRayFilter('all')}
            className={`px-2 py-1 rounded-lg font-medium transition-all ${
              activeRayFilter === 'all'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setActiveRayFilter('lens1')}
            className={`px-2 py-1 rounded-lg font-medium transition-all ${
              activeRayFilter === 'lens1'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Lente 1
          </button>
          <button
            onClick={() => setActiveRayFilter('lens2')}
            className={`px-2 py-1 rounded-lg font-medium transition-all ${
              activeRayFilter === 'lens2'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Lente 2
          </button>
        </div>
      </div>

      {/* Canvas del Banco Óptico */}
      <div className="relative w-full h-[440px] sm:h-[500px] bg-slate-50 dark:bg-slate-950 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controles interactivos y slider de distancia objeto x1 */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setX1(20.0)}
            className="p-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 transition-all flex items-center gap-1.5 text-xs font-semibold px-3"
            title="Saltar a configuración canónica del problema (x1 = 20 cm, A = +6)"
          >
            <Sparkles className="w-4 h-4" />
            Saltar a Posición Canónica (x₁ = 20 cm)
          </button>
          <button
            onClick={resetToNominal}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-1.5 text-xs font-semibold px-3"
            title="Restablecer valores nominales de la guía (x1 = 20 cm)"
          >
            <RotateCcw className="w-4 h-4" />
            Reiniciar
          </button>
        </div>

        {/* Slider interactivo de posición del objeto x1 */}
        <div className="flex items-center gap-3 w-full sm:w-80">
          <span className="text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap flex items-center gap-1 font-mono">
            <Sliders className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
            x₁ (distancia objeto):
          </span>
          <input
            type="range"
            min={14}
            max={30}
            step={0.5}
            value={x1}
            onChange={(e) => setX1(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
          <span className="text-xs font-mono text-sky-700 dark:text-sky-400 w-14 text-right font-bold">
            {x1.toFixed(1)} cm
          </span>
        </div>
      </div>

      {/* Telemetría óptica analítica en 4 bloques */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
        {/* Bloque 1: Primera Lente */}
        <div className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-3 rounded-xl space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-amber-700 dark:text-amber-400 font-bold uppercase tracking-wider text-[11px]">
              Lente 1 (F₁ = +12 cm)
            </span>
            <span className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">x₁ = {x1.toFixed(1)} cm</span>
          </div>
          <div className="font-mono text-sm text-slate-800 dark:text-slate-200">
            x'₁ = <span className="font-bold text-amber-700 dark:text-amber-300">{x1PrimeCanon.toFixed(1)} cm</span>
          </div>
          <div className="font-mono text-xs text-slate-600 dark:text-slate-400">
            A₁ = x'₁/x₁ = <span className="text-amber-700 dark:text-amber-400">{a1.toFixed(2)}</span>
          </div>
          <div className="text-[11px] text-slate-700 dark:text-slate-300 font-medium pt-1 border-t border-slate-200 dark:border-slate-800/60">
            {x1PrimeCanon < 0 ? "✓ Real (x' < 0), Invertida, Mayor" : "Virtual (x' > 0), Derecha"}
          </div>
        </div>

        {/* Bloque 2: Segunda Lente */}
        <div data-audit-card="sim-telemetry" className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-3 rounded-xl space-y-1 overflow-hidden">
          <div className="flex items-center justify-between flex-wrap gap-1">
            <span className="text-teal-700 dark:text-teal-400 font-bold uppercase tracking-wider text-[11px]">
              Lente 2 (F₂ = +8 cm)
            </span>
            <span className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">x₂ = d + x'₁ = {x2.toFixed(1)} cm</span>
          </div>
          <div className="font-mono text-sm text-slate-800 dark:text-slate-200">
            x'₂ = <span className="font-bold text-teal-700 dark:text-teal-300">{x2PrimeCanon.toFixed(1)} cm</span>
          </div>
          <div className="font-mono text-xs text-slate-600 dark:text-slate-400">
            A₂ = x'₂/x₂ = <span className="text-teal-700 dark:text-teal-400">{a2.toFixed(2)}</span>
          </div>
          <div className="text-[11px] text-slate-700 dark:text-slate-300 font-medium pt-1 border-t border-slate-200 dark:border-slate-800/60">
            {x2PrimeCanon < 0 ? "✓ Real (x' < 0), Invertida respecto a I₁" : "Virtual (x' > 0)"}
          </div>
        </div>

        {/* Bloque 3: Combinación y Aumento Total */}
        <div data-audit-card="sim-telemetry" className="bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 p-3 rounded-xl space-y-1 overflow-hidden">
          <div className="flex items-center justify-between flex-wrap gap-1">
            <span className="text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
              Sistema Total (d = 40 cm)
            </span>
            <span className="text-[10px] text-emerald-700 dark:text-emerald-400/80 font-mono">A = A₁ · A₂</span>
          </div>
          <div className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">
            Aumento Total: {aTotal >= 0 ? `+${aTotal.toFixed(1)}` : aTotal.toFixed(1)}
          </div>
          <div className="font-mono text-xs text-slate-600 dark:text-slate-400">
            Posición final: x'₂ = <span className="text-slate-800 dark:text-slate-200 font-semibold">{x2PrimeCanon.toFixed(1)} cm</span> (a {x2Prime.toFixed(1)} cm tras L₂)
          </div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-300/90 font-medium pt-1 border-t border-slate-200 dark:border-slate-800/60">
            ✓ Imagen Final Real, Derecha (re-invertida) y Aumentada 6×
          </div>
        </div>
      </div>
    </div>
  );
};
