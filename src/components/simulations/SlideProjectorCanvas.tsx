import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SlideProjectorSimulationConfig } from '@/types/exercise';
import { RotateCcw, Sparkles, Sliders, Eye, Film } from 'lucide-react';

interface SlideProjectorCanvasProps {
  config?: SlideProjectorSimulationConfig;
}

export const SlideProjectorCanvas: React.FC<SlideProjectorCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const f = config?.focalLengthCm ?? 9.6; // cm
  const targetMagnification = config?.magnification ?? 24; // 24x
  const baseSlideHeightMm = config?.slideHeightMm ?? 24; // 24 mm = 2.4 cm

  // Canon de lentes (Resumen de cátedra V.4): 1/x - 1/x' = 1/F, A = x'/x (imagen real: x' < 0).
  // Aquí `s` = x (distancia diapositiva-lente) y `sPrime` = |x'| (distancia lente-pantalla, módulo);
  // el x' canónico de la imagen sobre la pantalla es -sPrime. Solo cambian los rótulos, no el dibujo.
  // Posición interactiva de la lente respecto a la diapositiva (x) y pantalla respecto a la lente (|x'|)
  const [s, setS] = useState<number>(10.0); // cm (nominal = 10 cm)
  const [sPrime, setSPrime] = useState<number>(240.0); // cm (nominal = 240 cm)
  const [activeTab, setActiveTab] = useState<'bench' | 'screen'>('bench');

  // Cálculo de la distancia imagen ideal dada la posición del objeto x:
  // 1/x - 1/x' = 1/F => |x'|ideal = (F * x) / (x - F)
  const isTooClose = s <= f;
  const sPrimeIdeal = isTooClose ? 9999 : (f * s) / (s - f);

  // Aumento lateral real en el plano focal de la pantalla:
  const currentMagnification = -sPrime / s; // A = x'/x con x' = -sPrime
  const targetSlideToScreenDist = 10.0 + 240.0; // 250 cm = 2.5 m
  const currentTotalDist = s + sPrime;

  // Medida de nitidez / foco (0 a 100%)
  const defocusCm = Math.abs(sPrime - sPrimeIdeal);
  const sharpness = Math.max(0, Math.min(100, Math.round(100 - defocusCm * 4)));
  const isPerfectFocus = Math.abs(s - 10.0) < 0.05 && Math.abs(sPrime - 240.0) < 1.0;

  // Restablecer al punto nominal exacto del ejercicio
  const handleReset = () => {
    setS(10.0);
    setSPrime(240.0);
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

    // Fondo oscuro de laboratorio de óptica / sala de proyección
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#040711' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#090f1e' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Eje óptico principal
    const axisY = height * 0.52;
    const lampX = 40;
    const slideX = 140; // Posición de la diapositiva fija en el banco óptico

    // Mapeo no lineal / comprimido para visualizar 250 cm en el ancho del canvas:
    // Zona cercana (0 a 20 cm) expandida para ver con claridad la lente y diapositiva
    // Zona lejana (20 a 260 cm) comprimida para abarcar la pantalla
    const lensX = slideX + Math.min(160, Math.max(40, (s / 10.0) * 80));
    const screenX = Math.min(width - 50, lensX + 80 + ((sPrime - 180) / 120) * (width - lensX - 140));

    // 1. Eje óptico con línea guía graduada
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(20, axisY);
    ctx.lineTo(width - 20, axisY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Cono volumétrico de proyección desde la lente hasta la pantalla
    const lensRadiusY = 55;
    const screenRadiusY = 85;

    const beamGrad = ctx.createLinearGradient(lensX, axisY, screenX, axisY);
    beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
    beamGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.20)');
    beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0.08)');

    ctx.save();
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(lensX, axisY - lensRadiusY);
    ctx.lineTo(screenX, axisY - screenRadiusY);
    ctx.lineTo(screenX, axisY + screenRadiusY);
    ctx.lineTo(lensX, axisY + lensRadiusY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3. Proyector: Lámpara halógena + Espejo cóncavo reflector + Condensador
    // Carcasa del proyector (chasis metálico negro y plateado)
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(lampX - 20, axisY - 50, 105, 100, 8);
    ctx.fill();
    ctx.stroke();

    // Espejo reflector esférico detrás de la lámpara
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(lampX - 5, axisY, 26, -Math.PI / 3, Math.PI / 3, true);
    ctx.stroke();

    // Lámpara con filamento incandescente
    const lampGlow = ctx.createRadialGradient(lampX + 12, axisY, 2, lampX + 12, axisY, 24);
    lampGlow.addColorStop(0, '#ffffff');
    lampGlow.addColorStop(0.3, '#fde047');
    lampGlow.addColorStop(0.7, 'rgba(245, 158, 11, 0.4)');
    lampGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(lampX + 12, axisY, 24, 0, Math.PI * 2);
    ctx.fill();

    // Bombilla de cuarzo
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(lampX + 12, axisY, 7, 0, Math.PI * 2);
    ctx.fill();

    // Lentes condensadoras (doble lente plano-convexa)
    ctx.fillStyle = 'rgba(125, 211, 252, 0.35)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(lampX + 50, axisY, 7, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(lampX + 66, axisY, 7, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Etiqueta Proyector
    ctx.font = 'bold 9px system-ui';
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.fillText('LÁMPARA & CONDENSADOR', lampX + 32, axisY + 62);

    // 4. Porta-diapositivas y Diapositiva (Transparencia) en x = slideX
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(slideX, axisY - 45);
    ctx.lineTo(slideX, axisY + 45);
    ctx.stroke();

    // Marco plástico/cartón de diapositiva (35 mm)
    const slideH = 36;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(slideX - 2, axisY - slideH, 4, slideH);

    // Miniatura de diapositiva (Flecha/Objeto vertical orientado hacia arriba)
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(slideX, axisY - slideH + 4);
    ctx.lineTo(slideX - 5, axisY - slideH + 12);
    ctx.lineTo(slideX + 5, axisY - slideH + 12);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(slideX, axisY);
    ctx.lineTo(slideX, axisY - slideH + 8);
    ctx.stroke();

    // Marcador y etiqueta de la Diapositiva
    ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('Diapositiva (x)', slideX, axisY - 50);
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`h = 24 mm`, slideX, axisY - 38);

    // 5. Lente del Proyector (Convergente biconvexa, F = 9.6 cm) en x = lensX
    const lensR = 60;
    const lensGrad = ctx.createLinearGradient(lensX - 10, 0, lensX + 10, 0);
    lensGrad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
    lensGrad.addColorStop(0.5, 'rgba(186, 230, 253, 0.7)');
    lensGrad.addColorStop(1, 'rgba(56, 189, 248, 0.25)');

    ctx.save();
    ctx.fillStyle = lensGrad;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(lensX, axisY, 9, lensR, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Destello de vidrio óptico
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(lensX - 3, axisY - 20, 16, -0.4, 0.8);
    ctx.stroke();

    // Soporte de la lente
    ctx.fillStyle = '#334155';
    ctx.fillRect(lensX - 4, axisY + lensR, 8, height - (axisY + lensR) - 15);
    ctx.restore();

    // Focos F y F' de la lente (a +- F = 9.6 cm)
    // En escala visual: fScale = (80 / 10.0) * 9.6 = 76.8 px
    const fVisPx = (80 / 10.0) * 9.6;
    const fLeftX = lensX - fVisPx;
    const fRightX = lensX + fVisPx;

    // Foco izquierdo F
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(fLeftX, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 9px monospace';
    ctx.fillText('F', fLeftX, axisY + 14);

    // Foco derecho F'
    ctx.beginPath();
    ctx.arc(fRightX, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText("F'", fRightX, axisY + 14);

    // Etiqueta Lente
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px system-ui';
    ctx.fillText('Lente Objetivo', lensX, axisY - lensR - 10);
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`F = +${f.toFixed(1)} cm`, lensX, axisY - lensR + 2);

    // 6. Trazado de Rayos Didácticos 1:1
    // Rayo 1: Paralelo al eje óptico, pasa por el foco derecho F' y llega a la pantalla
    const objTopY = axisY - slideH;
    const imgRealH = slideH * (sPrime / s) * 0.08; // Proporción visual para el canvas
    const imgTopY = axisY + imgRealH;

    // Rayo 1 (Cian): Paralelo -> Refracta pasando por F'
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(slideX, objTopY);
    ctx.lineTo(lensX, objTopY);
    ctx.lineTo(screenX, imgTopY);
    ctx.stroke();

    // Rayo 2 (Ámbar): Pasa por el Centro Óptico O sin desviarse
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(slideX, objTopY);
    ctx.lineTo(lensX, axisY);
    ctx.lineTo(screenX, imgTopY);
    ctx.stroke();

    // Flechas direccionales en los rayos
    const drawRayArrow = (x1: number, y1: number, x2: number, y2: number, color: string) => {
      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;
      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(midX - 7 * Math.cos(angle - 0.4), midY - 7 * Math.sin(angle - 0.4));
      ctx.lineTo(midX - 7 * Math.cos(angle + 0.4), midY - 7 * Math.sin(angle + 0.4));
      ctx.closePath();
      ctx.fill();
    };

    drawRayArrow(slideX, objTopY, lensX, objTopY, '#38bdf8');
    drawRayArrow(lensX, objTopY, screenX, imgTopY, '#38bdf8');
    drawRayArrow(slideX, objTopY, lensX, axisY, '#fbbf24');
    drawRayArrow(lensX, axisY, screenX, imgTopY, '#fbbf24');

    // 7. Pantalla de Proyección en x = screenX
    const screenH = screenRadiusY * 2;
    const screenTopY = axisY - screenRadiusY;

    // Trípode y soporte de la pantalla
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(screenX, axisY + screenRadiusY);
    ctx.lineTo(screenX, height - 15);
    // Patas de trípode
    ctx.lineTo(screenX - 25, height - 5);
    ctx.moveTo(screenX, height - 15);
    ctx.lineTo(screenX + 25, height - 5);
    ctx.stroke();

    // Lienzo de la pantalla (Blanco mate)
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(screenX - 4, screenTopY, 8, screenH, 3);
    ctx.fill();
    ctx.stroke();

    // Imagen proyectada en la pantalla (Invertida, hacia abajo)
    // Con desenfoque si no está en foco
    ctx.save();
    if (!isPerfectFocus) {
      ctx.filter = `blur(${Math.min(8, defocusCm * 0.4).toFixed(1)}px)`;
      ctx.globalAlpha = Math.max(0.4, 1 - defocusCm * 0.03);
    }

    // Flecha de imagen invertida en la pantalla
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(screenX + 6, axisY);
    ctx.lineTo(screenX + 6, imgTopY);
    ctx.stroke();

    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.moveTo(screenX + 6, imgTopY);
    ctx.lineTo(screenX + 2, imgTopY - 9);
    ctx.lineTo(screenX + 10, imgTopY - 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Etiqueta de la Pantalla
    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 11px system-ui';
    ctx.fillText('Pantalla (x\')', screenX, screenTopY - 24);
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`h' = ${Math.round(baseSlideHeightMm * targetMagnification)} mm`, screenX, screenTopY - 12);

    // 8. Cotas métricas inferiores (Distancias x, x' y d total)
    const dimY1 = height - 32;
    const dimY2 = height - 12;

    // Cota 1: x (Diapositiva a Lente)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(slideX, dimY1);
    ctx.lineTo(lensX, dimY1);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`x = ${s.toFixed(1)} cm`, (slideX + lensX) / 2, dimY1 - 4);

    // Cota 2: x' (Lente a Pantalla; imagen real => x' < 0)
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lensX, dimY1);
    ctx.lineTo(screenX, dimY1);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.fillText(`x' = -${sPrime.toFixed(0)} cm`, (lensX + screenX) / 2, dimY1 - 4);

    // Cota 3: d total (Diapositiva a Pantalla)
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(slideX, dimY2);
    ctx.lineTo(screenX, dimY2);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(`d = x + |x'| = ${(s + sPrime).toFixed(1)} cm (${((s + sPrime) / 100).toFixed(2)} m)`, (slideX + screenX) / 2, dimY2 - 3);

    // Banderola de estado de foco en la esquina superior
    ctx.save();
    ctx.textAlign = 'left';
    ctx.fillStyle = isPerfectFocus ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)';
    ctx.strokeStyle = isPerfectFocus ? '#22c55e' : '#ef4444';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(width - 240, 16, 224, 38, 8);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 11px system-ui';
    ctx.fillStyle = isPerfectFocus ? '#4ade80' : '#f87171';
    ctx.fillText(isPerfectFocus ? '✓ ENFOQUE PERFECTO (100%)' : '⚠ IMAGEN FUERA DE FOCO', width - 228, 32);
    ctx.font = '10px monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(
      isPerfectFocus
        ? `A = -${targetMagnification}× | x=10cm | x'=-240cm`
        : `Nitidez: ${sharpness}% (Δ = ${defocusCm.toFixed(1)} cm)`,
      width - 228,
      46
    );
    ctx.restore();

  }, [s, sPrime, f, targetMagnification, baseSlideHeightMm, sharpness, isPerfectFocus, defocusCm, isDark, resizeTick]);
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070b16] overflow-hidden shadow-2xl transition-colors duration-300">
      {/* Cabecera interactiva con pestañas de visualización */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-200 dark:border-slate-800/80 px-4 py-3 bg-slate-50/90 dark:bg-[#0a0f20]/90 backdrop-blur-sm gap-2 transition-colors duration-300">
        <div className="flex items-center gap-2">
          <Film className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
            Simulador 1:1 - Proyector de Diapositivas (Óptica Geométrica)
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-950/80 text-sky-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/60">
            F = +{f} cm | A = -24×
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('bench')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'bench'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/50'
            }`}
          >
            📽️ Banco Óptico 1:1
          </button>
          <button
            onClick={() => setActiveTab('screen')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'screen'
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/50'
            }`}
          >
            🖼️ Vista Pantalla (24×)
          </button>
        </div>
      </div>

      {/* Contenido Visual */}
      {activeTab === 'bench' ? (
        <div className="relative w-full h-[440px] sm:h-[500px] bg-slate-50 dark:bg-[#050811] transition-colors duration-300">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
      ) : (
        /* Vista de la Pantalla de Proyección */
        <div className="p-6 bg-slate-100 dark:bg-[#04060d] flex flex-col items-center justify-center min-h-[440px] transition-colors duration-300">
          <div className="relative w-full max-w-xl aspect-[16/10] bg-white/95 dark:bg-slate-900/90 rounded-xl border-4 border-slate-300 dark:border-slate-700/80 shadow-2xl overflow-hidden flex flex-col items-center justify-center p-4">
            {/* Marco de pantalla */}
            <div className="absolute top-2 left-3 flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400 font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Pantalla de Proyección a x' = -{sPrime.toFixed(0)} cm | A = {currentMagnification.toFixed(1)}×
            </div>

            {/* Imagen proyectada con filtro de desenfoque dinámico */}
            <div
              className="flex flex-col items-center justify-center transition-all duration-300"
              style={{
                filter: isPerfectFocus ? 'none' : `blur(${Math.min(12, defocusCm * 0.5).toFixed(1)}px)`,
                opacity: isPerfectFocus ? 1 : Math.max(0.4, 1 - defocusCm * 0.04),
              }}
            >
              {/* Diapositiva invertida (como se proyecta en la realidad) */}
              <div className="relative w-48 h-32 rounded-lg bg-gradient-to-br from-indigo-900 via-sky-800 to-amber-900 border-2 border-white/40 shadow-lg flex flex-col items-center justify-center text-white p-3 rotate-180">
                <div className="text-xl font-bold tracking-wider">UTN FRBA</div>
                <div className="text-xs text-sky-200 font-mono">FÍSICA I - CÁTEDRA</div>
                <div className="mt-2 text-xs bg-amber-500/80 px-2 py-0.5 rounded text-slate-950 font-bold">
                  24 mm → 576 mm
                </div>
              </div>
            </div>

            {/* Notificación de enfoque */}
            <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-xs font-mono">
              <span className={isPerfectFocus ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-amber-700 dark:text-amber-400'}>
                {isPerfectFocus
                  ? '✓ FOCO ÓPTIMO: Imagen real, invertida y nítida ampliada 24 veces'
                  : `⚠ DESENFOCADO: Mueva la lente para enfocar (Nitidez ${sharpness}%)`}
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                Tamaño proyectado: {(baseSlideHeightMm * Math.abs(currentMagnification)).toFixed(0)} mm
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Controles de Precisión y Sliders */}
      <div className="p-4 bg-slate-50 dark:bg-[#090e1d] border-t border-slate-200 dark:border-slate-800 space-y-4 transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Slider 1: Distancia objeto x (Diapositiva a Lente) */}
          <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
                Distancia Diapositiva - Lente (<span className="text-sky-700 dark:text-cyan-400 font-mono font-bold">x</span>)
              </span>
              <span className="text-xs font-mono font-bold text-sky-700 dark:text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
                {s.toFixed(2)} cm
              </span>
            </div>
            <input
              type="range"
              min="9.0"
              max="12.0"
              step="0.05"
              value={s}
              onChange={(e) => setS(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>9.0 cm</span>
              <span className="text-sky-700 dark:text-cyan-400 font-semibold">10.0 cm (Valor exacto)</span>
              <span>12.0 cm</span>
            </div>
          </div>

          {/* Slider 2: Distancia imagen |x'| (Lente a Pantalla) */}
          <div className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                Distancia Lente - Pantalla (<span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">|x'|</span>)
              </span>
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/60">
                {sPrime.toFixed(0)} cm ({(sPrime / 100).toFixed(2)} m)
              </span>
            </div>
            <input
              type="range"
              min="180"
              max="300"
              step="1"
              value={sPrime}
              onChange={(e) => setSPrime(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
              <span>180 cm</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">240 cm (Valor exacto)</span>
              <span>300 cm</span>
            </div>
          </div>
        </div>

        {/* Botones de acción rápida y telemetría */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600/30 text-sky-700 dark:text-cyan-300 hover:bg-cyan-600/50 border border-cyan-500/40 text-xs font-semibold transition-all shadow-sm"
              title="Saltar directamente al instante exacto de foco canónico (d = 250 cm)"
            >
              <Sparkles className="w-3.5 h-3.5" /> Saltar al Foco Canónico (x=10 cm, d=250 cm)
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              Distancia total: <span className="text-amber-700 dark:text-amber-400 font-bold">{currentTotalDist.toFixed(1)} cm</span> ({ (currentTotalDist/100).toFixed(2) } m)
            </div>
            <div className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              Aumento lateral: <span className="text-emerald-700 dark:text-emerald-400 font-bold">{currentMagnification.toFixed(1)}×</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
