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
    if (activeTab !== 'bench') return;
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

    // Fondo de laboratorio de óptica / sala de proyección
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#040711' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#090f1e' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const clampCenterX = (x: number, label: string) => {
      const tw = ctx.measureText(label).width;
      return Math.max(tw / 2 + 8, Math.min(width - tw / 2 - 8, x));
    };

    // Geometría horizontal y vertical adaptativa
    const axisY = Math.round(height * 0.54);
    const dimY1 = height - 38;
    const dimY2 = height - 14;
    const supportBottomY = dimY1 - 14;

    const chassisLeft = isCompact ? 10 : 18;
    const chassisW = isCompact ? 56 : 94;
    const chassisHalfH = isCompact ? 36 : 46;
    const chassisRight = chassisLeft + chassisW;
    const lampX = chassisLeft + (isCompact ? 18 : 24);

    const slideX = isCompact ? 102 : Math.max(178, Math.round(width * 0.24));
    const tS = Math.max(0, Math.min(1, (s - 9.0) / 3.0));
    const lensGapMin = isCompact ? 58 : 96;
    const lensGapMax = isCompact ? 80 : 164;
    const lensX = slideX + lensGapMin + tS * (lensGapMax - lensGapMin);

    const rightPad = isCompact ? 34 : 54;
    const minScreenGap = isCompact ? 74 : 120;
    const availScreen = Math.max(16, (width - rightPad) - (lensX + minScreenGap));
    const screenX = Math.min(width - rightPad, lensX + minScreenGap + ((sPrime - 180) / 120) * availScreen);

    // 1. Eje óptico con línea guía graduada
    ctx.strokeStyle = isDark ? '#1e293b' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(chassisLeft, axisY);
    ctx.lineTo(width - 12, axisY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Cono volumétrico de proyección desde la lente hasta la pantalla
    const lensRadiusY = isCompact ? 42 : 55;
    const screenRadiusY = isCompact ? 62 : 84;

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
    ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
    ctx.strokeStyle = isDark ? '#334155' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(chassisLeft, axisY - chassisHalfH, chassisW, chassisHalfH * 2, 8);
    ctx.fill();
    ctx.stroke();

    // Espejo reflector esférico detrás de la lámpara (contenido dentro del chasis)
    ctx.strokeStyle = isDark ? '#94a3b8' : '#cbd5e1';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(lampX + (isCompact ? 3 : 5), axisY, isCompact ? 15 : 22, -Math.PI / 3, Math.PI / 3, true);
    ctx.stroke();

    // Lámpara con filamento incandescente
    const bulbX = lampX + (isCompact ? 4 : 8);
    const glowR = isCompact ? 16 : 22;
    const lampGlow = ctx.createRadialGradient(bulbX, axisY, 2, bulbX, axisY, glowR);
    lampGlow.addColorStop(0, '#ffffff');
    lampGlow.addColorStop(0.3, '#fde047');
    lampGlow.addColorStop(0.7, 'rgba(245, 158, 11, 0.4)');
    lampGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(bulbX, axisY, glowR, 0, Math.PI * 2);
    ctx.fill();

    // Bombilla de cuarzo
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(bulbX, axisY, isCompact ? 5 : 7, 0, Math.PI * 2);
    ctx.fill();

    // Lentes condensadoras (doble lente plano-convexa dentro del chasis)
    const condH = isCompact ? 24 : 32;
    const condRx = isCompact ? 4 : 6.5;
    const cond1X = chassisLeft + chassisW * 0.66;
    const cond2X = chassisLeft + chassisW * 0.84;
    ctx.fillStyle = 'rgba(125, 211, 252, 0.35)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cond1X, axisY, condRx, condH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cond2X, axisY, condRx, condH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Etiqueta Proyector
    ctx.font = 'bold 9px system-ui';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'center';
    const projLabel = isCompact ? 'Proyector' : 'LÁMPARA & CONDENSADOR';
    const projLabelX = clampCenterX(chassisLeft + chassisW / 2, projLabel);
    ctx.fillText(projLabel, projLabelX, axisY + chassisHalfH + 14);

    // 4. Porta-diapositivas y Diapositiva (Transparencia) en x = slideX
    const slideH = isCompact ? 28 : 36;
    ctx.strokeStyle = isDark ? '#475569' : '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(slideX, axisY - slideH - 8);
    ctx.lineTo(slideX, axisY + slideH + 8);
    ctx.stroke();

    // Marco plástico/cartón de diapositiva (35 mm)
    ctx.fillStyle = isDark ? '#e2e8f0' : '#cbd5e1';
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

    // Marcador y etiqueta de la Diapositiva (separada del chasis y de Lente)
    const slideTitle = isCompact ? 'Diap. (x)' : 'Diapositiva (x)';
    ctx.font = 'bold 11px system-ui';
    const slideLabelTw = ctx.measureText(slideTitle).width;
    const slideLabelX = Math.max(chassisRight + slideLabelTw / 2 + 8, Math.min(width - slideLabelTw / 2 - 8, slideX));
    ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
    ctx.textAlign = 'center';
    ctx.fillText(slideTitle, slideLabelX, axisY - slideH - 24);
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText('h = 24 mm', slideLabelX, axisY - slideH - 12);

    // 5. Lente del Proyector (Convergente biconvexa, F = 9.6 cm) en x = lensX
    const lensR = isCompact ? 46 : 58;
    const lensGrad = ctx.createLinearGradient(lensX - 10, 0, lensX + 10, 0);
    lensGrad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
    lensGrad.addColorStop(0.5, 'rgba(186, 230, 253, 0.7)');
    lensGrad.addColorStop(1, 'rgba(56, 189, 248, 0.25)');

    ctx.save();
    ctx.fillStyle = lensGrad;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(lensX, axisY, 8, lensR, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Destello de vidrio óptico
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(lensX - 3, axisY - 16, 14, -0.4, 0.8);
    ctx.stroke();

    // Soporte de la lente (detenido antes de las cotas)
    ctx.fillStyle = isDark ? '#334155' : '#64748b';
    const lensStandH = Math.max(8, supportBottomY - (axisY + lensR));
    ctx.fillRect(lensX - 4, axisY + lensR, 8, lensStandH);
    ctx.restore();

    // Focos F y F' de la lente (proporcional a la distancia slide-lente)
    const fVisPx = (lensX - slideX) * (f / s);
    const fLeftX = lensX - fVisPx;
    const fRightX = lensX + fVisPx;

    // Foco izquierdo F
    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.beginPath();
    ctx.arc(fLeftX, axisY, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('F', fLeftX + 5, axisY + 13);

    // Foco derecho F'
    if (fRightX < screenX - 10) {
      ctx.beginPath();
      ctx.arc(fRightX, axisY, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillText("F'", fRightX, axisY + 13);
    }

    // Etiqueta Lente
    const lensTitle = isCompact ? 'Lente' : 'Lente Objetivo';
    ctx.font = 'bold 11px system-ui';
    const lensTitleX = clampCenterX(lensX, lensTitle);
    const lensTitleY = axisY - lensR - 20;
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.textAlign = 'center';
    ctx.fillText(lensTitle, lensTitleX, lensTitleY);
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText(`F = +${f.toFixed(1)} cm`, clampCenterX(lensX, `F = +${f.toFixed(1)} cm`), axisY - lensR - 8);

    // 6. Trazado de Rayos Didácticos 1:1
    const objTopY = axisY - slideH;
    const imgRealH = Math.min(screenRadiusY - 10, slideH * (sPrime / s) * 0.08);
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

    // Trípode y soporte de la pantalla (detenido por encima de las cotas)
    ctx.strokeStyle = isDark ? '#475569' : '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(screenX, axisY + screenRadiusY);
    ctx.lineTo(screenX, supportBottomY - 6);
    ctx.lineTo(screenX - 18, supportBottomY);
    ctx.moveTo(screenX, supportBottomY - 6);
    ctx.lineTo(screenX + 18, supportBottomY);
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
    const screenImgColor = isDark ? '#22c55e' : '#15803d';
    ctx.strokeStyle = screenImgColor;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(screenX + 6, axisY);
    ctx.lineTo(screenX + 6, imgTopY);
    ctx.stroke();

    ctx.fillStyle = screenImgColor;
    ctx.beginPath();
    ctx.moveTo(screenX + 6, imgTopY);
    ctx.lineTo(screenX + 2, imgTopY - 9);
    ctx.lineTo(screenX + 10, imgTopY - 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Etiqueta de la Pantalla
    ctx.fillStyle = screenImgColor;
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    const screenLabel = isCompact ? "Pantalla (x')" : "Pantalla (x')";
    ctx.fillText(screenLabel, clampCenterX(screenX, screenLabel), screenTopY - 22);
    ctx.font = '9px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    const magLabel = `h' = ${Math.round(baseSlideHeightMm * targetMagnification)} mm`;
    ctx.fillText(magLabel, clampCenterX(screenX, magLabel), screenTopY - 9);

    // 8. Cotas métricas inferiores (Distancias x, x' y d total)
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
    const xLabel = isCompact ? `x=${s.toFixed(1)}` : `x = ${s.toFixed(1)} cm`;
    ctx.fillText(xLabel, clampCenterX((slideX + lensX) / 2, xLabel), dimY1 - 4);

    // Cota 2: x' (Lente a Pantalla; imagen real => x' < 0)
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lensX, dimY1);
    ctx.lineTo(screenX, dimY1);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    const xpLabel = isCompact ? `x'=-${sPrime.toFixed(0)}` : `x' = -${sPrime.toFixed(0)} cm`;
    ctx.fillText(xpLabel, clampCenterX((lensX + screenX) / 2, xpLabel), dimY1 - 4);

    // Cota 3: d total (Diapositiva a Pantalla)
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(slideX, dimY2);
    ctx.lineTo(screenX, dimY2);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    const dLabel = isCompact
      ? `d = ${(s + sPrime).toFixed(0)} cm (${((s + sPrime) / 100).toFixed(2)} m)`
      : `d = x + |x'| = ${(s + sPrime).toFixed(1)} cm (${((s + sPrime) / 100).toFixed(2)} m)`;
    ctx.fillText(dLabel, clampCenterX((slideX + screenX) / 2, dLabel), dimY2 - 3);

    // Banderola de estado de foco en la zona superior (sin pisar objetos)
    ctx.save();
    ctx.textAlign = 'left';
    const bannerW = isCompact ? Math.min(248, width - 20) : 232;
    const bannerH = 38;
    const bannerX = isCompact ? (width - bannerW) / 2 : width - bannerW - 14;
    const bannerY = 12;

    ctx.fillStyle = isPerfectFocus
      ? isDark ? 'rgba(34, 197, 94, 0.15)' : 'rgba(220, 252, 231, 0.92)'
      : isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(254, 226, 226, 0.92)';
    ctx.strokeStyle = isPerfectFocus ? (isDark ? '#22c55e' : '#16a34a') : (isDark ? '#ef4444' : '#dc2626');
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bannerX, bannerY, bannerW, bannerH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 11px system-ui';
    ctx.fillStyle = isPerfectFocus
      ? isDark ? '#4ade80' : '#15803d'
      : isDark ? '#f87171' : '#b91c1c';
    ctx.fillText(isPerfectFocus ? '✓ ENFOQUE PERFECTO (100%)' : '⚠ IMAGEN FUERA DE FOCO', bannerX + 10, bannerY + 16);
    ctx.font = '10px monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(
      isPerfectFocus
        ? `A = -${targetMagnification}× | x=10cm | x'=-240cm`
        : `Nitidez: ${sharpness}% (Δ = ${defocusCm.toFixed(1)} cm)`,
      bannerX + 10,
      bannerY + 30
    );
    ctx.restore();

  }, [s, sPrime, f, targetMagnification, baseSlideHeightMm, sharpness, isPerfectFocus, defocusCm, activeTab, isDark, resizeTick]);
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070b16] overflow-hidden shadow-2xl transition-colors duration-300">
      {/* Cabecera interactiva con pestañas de visualización */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-200 dark:border-slate-800/80 px-4 py-3 bg-slate-50/90 dark:bg-[#0a0f20]/90 backdrop-blur-sm gap-2 transition-colors duration-300">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <Film className="w-5 h-5 text-sky-700 dark:text-cyan-400 shrink-0" />
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
            Simulador 1:1 - Proyector de Diapositivas (Óptica Geométrica)
          </span>
          <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-950/80 text-sky-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/60 whitespace-nowrap shrink-0">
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
        <div className="p-4 sm:p-6 bg-slate-100 dark:bg-[#04060d] flex flex-col items-center justify-center min-h-[380px] sm:min-h-[440px] transition-colors duration-300">
          <div
            data-audit-card="sim-projection-screen"
            className="w-full max-w-xl min-h-[300px] bg-white/95 dark:bg-slate-900/90 rounded-xl border-4 border-slate-300 dark:border-slate-700/80 shadow-2xl overflow-hidden flex flex-col items-center justify-between gap-4 p-4"
          >
            {/* Marco superior de pantalla */}
            <div className="w-full flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400 font-mono break-words">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
              <span>
                Pantalla de Proyección a x' = -{sPrime.toFixed(0)} cm | A = {currentMagnification.toFixed(1)}×
              </span>
            </div>

            {/* Imagen proyectada con filtro de desenfoque dinámico */}
            <div
              className="flex flex-col items-center justify-center py-2 transition-all duration-300"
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
            <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-t border-slate-200 dark:border-slate-800 pt-2">
              <span className={isPerfectFocus ? 'text-emerald-700 dark:text-emerald-400 font-bold break-words' : 'text-amber-700 dark:text-amber-400 break-words'}>
                {isPerfectFocus
                  ? '✓ FOCO ÓPTIMO: Imagen real, invertida y nítida ampliada 24 veces'
                  : `⚠ DESENFOCADO: Mueva la lente para enfocar (Nitidez ${sharpness}%)`}
              </span>
              <span className="text-slate-600 dark:text-slate-400 shrink-0">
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
          <div data-audit-card="sim-controls" className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="flex flex-wrap justify-between items-center mb-1.5 gap-2">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5 min-w-0">
                <Sliders className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400 shrink-0" />
                <span>
                  Distancia Diapositiva - Lente (<span className="text-sky-700 dark:text-cyan-400 font-mono font-bold">x</span>)
                </span>
              </span>
              <span className="text-xs font-mono font-bold text-sky-700 dark:text-cyan-300 px-2 py-0.5 rounded bg-sky-50 dark:bg-cyan-950/80 border border-sky-200 dark:border-cyan-800/60 whitespace-nowrap shrink-0">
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
          <div data-audit-card="sim-controls" className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="flex flex-wrap justify-between items-center mb-1.5 gap-2">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5 min-w-0">
                <Eye className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>
                  Distancia Lente - Pantalla (<span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">|x'|</span>)
                </span>
              </span>
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/60 whitespace-nowrap shrink-0">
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
