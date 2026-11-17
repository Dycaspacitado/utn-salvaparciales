import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { TotalReflectionDispersionSimulationConfig } from '@/types/exercise';
import { Sparkles, RotateCcw, Eye, Info } from 'lucide-react';

interface TotalReflectionDispersionCanvasProps {
  config?: TotalReflectionDispersionSimulationConfig;
}

export const TotalReflectionDispersionCanvas: React.FC<TotalReflectionDispersionCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const nRed = config?.nRed || 1.51;
  const nViolet = config?.nViolet || 1.53;
  const nAir = 1.0;

  // Ángulos límites teóricos
  const thetaCritRedDeg = (Math.asin(nAir / nRed) * 180) / Math.PI; // 41.47°
  const thetaCritVioletDeg = (Math.asin(nAir / nViolet) * 180) / Math.PI; // 40.81°

  // Estado del ángulo de incidencia
  const [incidentAngleDeg, setIncidentAngleDeg] = useState<number>(
    config?.initialIncidentAngleDeg || 41.0
  );
  const [showNormal, setShowNormal] = useState<boolean>(true);
  const [showSpectrum, setShowSpectrum] = useState<boolean>(true);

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
    ctx.fillStyle = isDark ? '#050a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Dióptra horizontal en y = interfaceY
    const interfaceY = height * 0.46;
    const interfaceX = width * 0.5;

    // 1. Dibujar Zona de Vidrio (Inferior)
    const glassGrad = ctx.createLinearGradient(0, interfaceY, 0, height);
    glassGrad.addColorStop(0, 'rgba(30, 58, 138, 0.35)');
    glassGrad.addColorStop(0.5, 'rgba(30, 64, 175, 0.25)');
    glassGrad.addColorStop(1, 'rgba(15, 23, 42, 0.6)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(width * 0.08, interfaceY, width * 0.84, height * 0.48);

    // Borde de la pastilla de vidrio
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(width * 0.08, interfaceY, width * 0.84, height * 0.48);

    // Línea de la superficie de contacto Dióptra Vidrio - Aire
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(width * 0.08, interfaceY);
    ctx.lineTo(width * 0.92, interfaceY);
    ctx.stroke();

    // Etiquetas de medios
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText('AIRE (n = 1,00)', width * 0.12, interfaceY - 24);

    ctx.fillStyle = '#60a5fa';
    ctx.fillText('VIDRIO DISPERSIVO (n_rojo = 1,51 | n_violeta = 1,53)', width * 0.12, interfaceY + 28);

    // 2. Línea Normal punteada (vertical)
    if (showNormal) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(interfaceX, interfaceY - height * 0.35);
      ctx.lineTo(interfaceX, interfaceY + height * 0.38);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '10px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.fillText('Normal (N)', interfaceX + 6, interfaceY - height * 0.3);
    }

    // 3. Rayo Incidente (Luz blanca que viaja desde el vidrio hacia la interfaz)
    const thetaIRad = (incidentAngleDeg * Math.PI) / 180;
    const rayLength = height * 0.35;
    const incStartX = interfaceX - Math.sin(thetaIRad) * rayLength;
    const incStartY = interfaceY + Math.cos(thetaIRad) * rayLength;

    // Haz incidente blanco brillante con halo
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(incStartX, incStartY);
    ctx.lineTo(interfaceX, interfaceY);
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(incStartX, incStartY);
    ctx.lineTo(interfaceX, interfaceY);
    ctx.stroke();

    // Flecha de propagación incidente
    const midIncX = (incStartX + interfaceX) / 2;
    const midIncY = (incStartY + interfaceY) / 2;
    drawArrow(ctx, incStartX, incStartY, midIncX, midIncY, '#ffffff');

    // Arco de ángulo incidente
    const arcRadius = 40;
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // Desde normal (ángulo 3*PI/2) hasta el rayo incidente
    ctx.arc(interfaceX, interfaceY, arcRadius, Math.PI / 2, Math.PI / 2 + thetaIRad);
    ctx.stroke();

    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(
      `θi = ${incidentAngleDeg.toFixed(1)}°`,
      interfaceX - arcRadius - 45,
      interfaceY + arcRadius + 15
    );

    // 4. Comportamiento del RAYO VIOLETA
    const isVioletTIR = incidentAngleDeg >= thetaCritVioletDeg;
    if (isVioletTIR) {
      // Reflexión Total Interna (rebota en el vidrio a ángulo thetaI hacia abajo y a la derecha)
      const refEndX = interfaceX + Math.sin(thetaIRad) * rayLength;
      const refEndY = interfaceY + Math.cos(thetaIRad) * rayLength;

      // Glow violeta
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(interfaceX, interfaceY);
      ctx.lineTo(refEndX, refEndY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Etiqueta
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.fillText('🟣 Rayo Violeta: Reflexión Total (41°)', refEndX - 10, refEndY + 18);
    } else {
      // Refracción al aire: sin(thetaR) = (nViolet / nAir) * sin(thetaI)
      const sinThetaR = (nViolet / nAir) * Math.sin(thetaIRad);
      if (sinThetaR <= 1.0) {
        const thetaRRad = Math.asin(sinThetaR);
        const refrEndX = interfaceX + Math.sin(thetaRRad) * rayLength;
        const refrEndY = interfaceY - Math.cos(thetaRRad) * rayLength;

        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 8;
        ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(interfaceX, interfaceY);
        ctx.lineTo(refrEndX, refrEndY);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
        ctx.fillText(`🟣 Violeta refractado (${((thetaRRad * 180) / Math.PI).toFixed(1)}°)`, refrEndX + 5, refrEndY);
      }
    }

    // 5. Comportamiento del RAYO ROJO
    const isRedTIR = incidentAngleDeg >= thetaCritRedDeg;
    if (isRedTIR) {
      // Reflexión total roja
      const refEndX = interfaceX + Math.sin(thetaIRad) * (rayLength * 0.95);
      const refEndY = interfaceY + Math.cos(thetaIRad) * (rayLength * 0.95);

      ctx.shadowColor = '#f87171';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(interfaceX, interfaceY);
      ctx.lineTo(refEndX, refEndY);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else {
      // Refracción al aire: sin(thetaR) = (nRed / nAir) * sin(thetaI)
      const sinThetaR = (nRed / nAir) * Math.sin(thetaIRad);
      if (sinThetaR <= 1.0) {
        const thetaRRad = Math.asin(sinThetaR);
        const refrLength = rayLength * 1.05;
        const refrEndX = interfaceX + Math.sin(thetaRRad) * refrLength;
        const refrEndY = interfaceY - Math.cos(thetaRRad) * refrLength;

        ctx.shadowColor = '#f87171';
        ctx.shadowBlur = 12;
        ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(interfaceX, interfaceY);
        ctx.lineTo(refrEndX, refrEndY);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Etiqueta del rayo rojo rasante
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
        const refrDeg = (thetaRRad * 180) / Math.PI;
        ctx.fillText(`🔴 Rayo Rojo Refractado al Aire (${refrDeg.toFixed(1)}°)`, refrEndX - 100, Math.max(25, refrEndY - 12));
      }
    }

    // Espectro de dispersión si 40.81° <= thetaI <= 41.47°
    if (showSpectrum && isVioletTIR && !isRedTIR) {
      // Zona de separación cromática extrema
      ctx.fillStyle = 'rgba(234, 179, 8, 0.15)';
      ctx.beginPath();
      ctx.arc(interfaceX, interfaceY, 50, 0, Math.PI * 2);
      ctx.fill();

      // Indicador de "Separación de Colores"
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillText('🌈 ¡DISPERSIÓN TOTAL!', interfaceX + 25, interfaceY - 45);
      ctx.font = '11px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.fillText('Violeta queda atrapado (TIR); Rojo emerge rasante al aire.', interfaceX + 25, interfaceY - 28);
    }

    // Punto de impacto en la interfaz
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(interfaceX, interfaceY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [incidentAngleDeg, showNormal, showSpectrum, nRed, nViolet, isDark, resizeTick]);

  const drawArrow = (
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: string
  ) => {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    const arrowLen = 10;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(
      toX - arrowLen * Math.cos(angle - Math.PI / 6),
      toY - arrowLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      toX - arrowLen * Math.cos(angle + Math.PI / 6),
      toY - arrowLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();
  };
  return (
    <div className="w-full bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
      {/* Header de controles */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Laboratorio de Reflexión Total Interna y Dispersión Cromática
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Dióptra Vidrio (n_rojo = 1,51, n_violeta = 1,53) hacia Aire (n = 1,00)
          </p>
        </div>

        {/* Botón de reinicio a 35° */}
        <button
          onClick={() => setIncidentAngleDeg(35.0)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
          <span>Reiniciar (35°)</span>
        </button>
      </div>

      {/* Canvas interactivo High-DPI */}
      <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría Flotante Superior */}
        <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3 rounded-xl shadow-lg text-xs space-y-1.5 font-mono pointer-events-none">
          <div className="flex items-center justify-between gap-4">
            <span className="text-amber-700 dark:text-amber-300 font-bold">Ángulo Incidencia:</span>
            <span className="text-white font-extrabold">{incidentAngleDeg.toFixed(1)}°</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-rose-700 dark:text-rose-400">θ_L (Rojo):</span>
            <span className="text-slate-800 dark:text-slate-200">{thetaCritRedDeg.toFixed(2)}°</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-purple-700 dark:text-purple-400">θ_L (Violeta):</span>
            <span className="text-slate-800 dark:text-slate-200">{thetaCritVioletDeg.toFixed(2)}°</span>
          </div>
          <div className="pt-1 border-t border-slate-200 dark:border-slate-800 text-[11px]">
            {incidentAngleDeg >= thetaCritRedDeg ? (
              <span className="text-purple-700 dark:text-purple-400 font-bold">Ambos rayos sufren Reflexión Total</span>
            ) : incidentAngleDeg >= thetaCritVioletDeg ? (
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">Separación: Violeta se refleja, Rojo emerge</span>
            ) : (
              <span className="text-sky-700 dark:text-cyan-300 font-bold">Ambos rayos se refractan al aire</span>
            )}
          </div>
        </div>
      </div>

      {/* Controles interactivos y presets clave */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Slider de Ángulo */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Variar Ángulo de Incidencia θᵢ:</span>
            <span className="font-mono text-sky-700 dark:text-cyan-400 font-bold">{incidentAngleDeg.toFixed(1)}°</span>
          </div>
          <input
            type="range"
            min="30"
            max="50"
            step="0.1"
            value={incidentAngleDeg}
            onChange={(e) => setIncidentAngleDeg(parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>30° (Ambos refractan)</span>
            <span className="text-purple-700 dark:text-purple-400">40,81° (Límite Violeta)</span>
            <span className="text-amber-700 dark:text-amber-400 font-bold">41° (Enunciado)</span>
            <span className="text-rose-700 dark:text-rose-400">41,47° (Límite Rojo)</span>
            <span>50° (TIR Total)</span>
          </div>
        </div>

        {/* Botones de salto a eventos clave */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            Saltar Directo al Evento Físico Clave:
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setIncidentAngleDeg(40.81)}
              className="px-2.5 py-1.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/80 border border-purple-500/40 text-purple-700 dark:text-purple-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Ángulo límite del violeta"
            >
              🟣 Límite Violeta (40,81°)
            </button>
            <button
              onClick={() => setIncidentAngleDeg(41.0)}
              className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-700 dark:text-amber-300 text-xs font-bold transition-all shadow-md shadow-amber-500/10 cursor-pointer text-center"
              title="Pregunta del inciso B: incidencia a 41°"
            >
              ⭐ Inciso B (41,0°)
            </button>
            <button
              onClick={() => setIncidentAngleDeg(41.47)}
              className="px-2.5 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Ángulo límite del rojo"
            >
              🔴 Límite Rojo (41,47°)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
