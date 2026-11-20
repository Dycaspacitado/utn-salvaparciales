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
    const isCompact = width < 460;

    // Fondo espacial de laboratorio adaptativo
    ctx.fillStyle = isDark ? '#050a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Dióptra horizontal en y = interfaceY
    const interfaceY = Math.round(height * 0.48);
    const interfaceX = Math.round(width * 0.5);
    const glassX = Math.round(width * 0.06);
    const glassW = Math.round(width * 0.88);
    const glassH = Math.round(height - interfaceY - 12);
    const glassRight = glassX + glassW;
    const glassBottom = interfaceY + glassH;

    // 1. Dibujar Zona de Vidrio (Inferior)
    const glassGrad = ctx.createLinearGradient(0, interfaceY, 0, glassBottom);
    glassGrad.addColorStop(0, isDark ? 'rgba(30, 58, 138, 0.35)' : 'rgba(191, 219, 254, 0.55)');
    glassGrad.addColorStop(0.5, isDark ? 'rgba(30, 64, 175, 0.25)' : 'rgba(147, 197, 253, 0.45)');
    glassGrad.addColorStop(1, isDark ? 'rgba(15, 23, 42, 0.6)' : 'rgba(96, 165, 250, 0.35)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(glassX, interfaceY, glassW, glassH);

    // Borde de la pastilla de vidrio
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.4)' : 'rgba(2, 132, 199, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(glassX, interfaceY, glassW, glassH);

    // Línea de la superficie de contacto Dióptra Vidrio - Aire
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(glassX, interfaceY);
    ctx.lineTo(glassRight, interfaceY);
    ctx.stroke();

    // Etiquetas de medios (estrictamente dentro de su zona Air vs Glass)
    ctx.textAlign = 'left';
    ctx.font = isCompact ? 'bold 10.5px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillText(isCompact ? 'AIRE (n = 1)' : 'AIRE (n = 1,00)', glassX + 6, 22);

    ctx.fillStyle = isDark ? '#60a5fa' : '#1d4ed8';
    ctx.font = isCompact ? 'bold 10px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact ? 'VIDRIO (n: rojo 1,51 | viol. 1,53)' : 'VIDRIO DISPERSIVO (n rojo = 1,51 | n violeta = 1,53)',
      glassX + 10,
      glassBottom - 12
    );

    // 2. Línea Normal punteada (vertical)
    if (showNormal) {
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(51, 65, 85, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(interfaceX, 16);
      ctx.lineTo(interfaceX, glassBottom - 8);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = isCompact ? 'bold 9.5px monospace' : '10px monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
      ctx.textAlign = 'left';
      ctx.fillText('Normal (N)', interfaceX + 6, 22);
    }

    // 3. Rayo Incidente (viaja desde el vidrio hacia la interfaz)
    const thetaIRad = (incidentAngleDeg * Math.PI) / 180;
    const rayLength = Math.min(height * 0.34, glassW * 0.42);
    const incStartX = interfaceX - Math.sin(thetaIRad) * rayLength;
    const incStartY = interfaceY + Math.cos(thetaIRad) * rayLength;

    // Haz incidente con halo
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(15, 23, 42, 0.14)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(incStartX, incStartY);
    ctx.lineTo(interfaceX, interfaceY);
    ctx.stroke();

    const incLineColor = isDark ? '#ffffff' : '#0f172a';
    ctx.strokeStyle = incLineColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(incStartX, incStartY);
    ctx.lineTo(interfaceX, interfaceY);
    ctx.stroke();

    // Flecha de propagación incidente
    const midIncX = (incStartX + interfaceX) / 2;
    const midIncY = (incStartY + interfaceY) / 2;
    drawArrow(ctx, incStartX, incStartY, midIncX, midIncY, incLineColor);

    // Arco de ángulo incidente (etiqueta alineada a derecha dentro del vidrio)
    const arcRadius = isCompact ? 30 : 40;
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(interfaceX, interfaceY, arcRadius, Math.PI / 2, Math.PI / 2 + thetaIRad);
    ctx.stroke();

    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.textAlign = 'right';
    const thetaLabel = `θᵢ = ${incidentAngleDeg.toFixed(1)}°`;
    const thetaTw = ctx.measureText(thetaLabel).width;
    const thetaX = Math.max(
      glassX + thetaTw + 8,
      interfaceX - Math.sin(thetaIRad) * (arcRadius + 16) - 10
    );
    const thetaY = Math.min(glassBottom - 26, interfaceY + Math.cos(thetaIRad) * (arcRadius + 16) + 2);
    ctx.fillText(thetaLabel, thetaX, thetaY);

    // Bandera de dispersión en zona libre del Aire (antes de las etiquetas de rayos refractados)
    const isVioletTIR = incidentAngleDeg >= thetaCritVioletDeg;
    const isRedTIR = incidentAngleDeg >= thetaCritRedDeg;
    if (showSpectrum && isVioletTIR && !isRedTIR) {
      ctx.fillStyle = 'rgba(234, 179, 8, 0.15)';
      ctx.beginPath();
      ctx.arc(interfaceX, interfaceY, 46, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.font = isCompact ? 'bold 10.5px Inter, sans-serif' : 'bold 12px Inter, sans-serif';
      const dispTitle = '🌈 ¡DISPERSIÓN TOTAL!';
      const dispTw = ctx.measureText(dispTitle).width;
      const dispX = isCompact ? glassX + 6 : Math.min(width - dispTw - 12, interfaceX + 16);
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillText(dispTitle, dispX, 46);

      ctx.font = isCompact ? '9.5px Inter, sans-serif' : '11px Inter, sans-serif';
      const dispSub = isCompact
        ? 'Violeta TIR; Rojo emerge.'
        : 'Violeta queda atrapado (TIR); Rojo emerge rasante al aire.';
      const dispSubTw = ctx.measureText(dispSub).width;
      const dispSubX = isCompact ? glassX + 6 : Math.min(width - dispSubTw - 12, interfaceX + 16);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.fillText(dispSub, dispSubX, 62);
    }

    // 4. Comportamiento del RAYO VIOLETA
    let violetGlassLabelY = interfaceY + 46;
    if (isVioletTIR) {
      const refEndX = interfaceX + Math.sin(thetaIRad) * rayLength;
      const refEndY = interfaceY + Math.cos(thetaIRad) * rayLength;

      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = isDark ? 10 : 0;
      ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(interfaceX, interfaceY);
      ctx.lineTo(refEndX, refEndY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.font = isCompact ? 'bold 9.5px Inter, sans-serif' : 'bold 11px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#c084fc' : '#6b21a8';
      const vLbl = isCompact
        ? `Violeta TIR (${incidentAngleDeg.toFixed(1)}°)`
        : `🟣 Violeta: Reflexión Total (${incidentAngleDeg.toFixed(1)}°)`;
      const vTw = ctx.measureText(vLbl).width;
      const vMaxY = isRedTIR ? glassBottom - 26 : glassBottom - 10;
      violetGlassLabelY = Math.min(vMaxY, Math.max(interfaceY + 40, refEndY + 14));
      ctx.textAlign = 'left';
      const vx = Math.max(interfaceX + 8, Math.min(glassRight - vTw - 6, refEndX - vTw / 2));
      ctx.fillText(vLbl, vx, violetGlassLabelY);
    } else {
      const sinThetaR = (nViolet / nAir) * Math.sin(thetaIRad);
      if (sinThetaR <= 1.0) {
        const thetaRRad = Math.asin(sinThetaR);
        const refrEndX = interfaceX + Math.sin(thetaRRad) * rayLength;
        const refrEndY = interfaceY - Math.cos(thetaRRad) * rayLength;

        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = isDark ? 8 : 0;
        ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(interfaceX, interfaceY);
        ctx.lineTo(refrEndX, refrEndY);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.font = isCompact ? 'bold 9.5px Inter, sans-serif' : 'bold 10px Inter, sans-serif';
        ctx.fillStyle = isDark ? '#c084fc' : '#6b21a8';
        ctx.textAlign = 'left';
        const vLbl = isCompact
          ? `Violeta (${((thetaRRad * 180) / Math.PI).toFixed(1)}°)`
          : `🟣 Violeta refractado (${((thetaRRad * 180) / Math.PI).toFixed(1)}°)`;
        const vTw = ctx.measureText(vLbl).width;
        const vx = Math.max(interfaceX + 8, Math.min(width - vTw - 8, refrEndX + 4));
        const vy = Math.max(40, Math.min(interfaceY - 34, refrEndY - 6));
        ctx.fillText(vLbl, vx, vy);
      }
    }

    // 5. Comportamiento del RAYO ROJO
    if (isRedTIR) {
      const refEndX = interfaceX + Math.sin(thetaIRad) * (rayLength * 0.92);
      const refEndY = interfaceY + Math.cos(thetaIRad) * (rayLength * 0.92);

      ctx.shadowColor = '#f87171';
      ctx.shadowBlur = isDark ? 10 : 0;
      ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(interfaceX, interfaceY);
      ctx.lineTo(refEndX, refEndY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.font = isCompact ? 'bold 9.5px Inter, sans-serif' : 'bold 10.5px Inter, sans-serif';
      ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
      const rLbl = isCompact ? `Rojo TIR (${incidentAngleDeg.toFixed(1)}°)` : `🔴 Rojo: Reflexión Total (${incidentAngleDeg.toFixed(1)}°)`;
      const rTw = ctx.measureText(rLbl).width;
      const rx = Math.max(interfaceX + 8, Math.min(glassRight - rTw - 6, refEndX - rTw / 2));
      ctx.textAlign = 'left';
      ctx.fillText(rLbl, rx, Math.min(glassBottom - 8, violetGlassLabelY + 16));
    } else {
      const sinThetaR = (nRed / nAir) * Math.sin(thetaIRad);
      if (sinThetaR <= 1.0) {
        const thetaRRad = Math.asin(sinThetaR);
        const refrLength = rayLength * 1.04;
        const refrEndX = interfaceX + Math.sin(thetaRRad) * refrLength;
        const refrEndY = interfaceY - Math.cos(thetaRRad) * refrLength;

        ctx.shadowColor = '#f87171';
        ctx.shadowBlur = isDark ? 12 : 0;
        ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(interfaceX, interfaceY);
        ctx.lineTo(refrEndX, refrEndY);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.font = isCompact ? 'bold 9.5px Inter, sans-serif' : 'bold 11px Inter, sans-serif';
        ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
        ctx.textAlign = 'left';
        const refrDeg = (thetaRRad * 180) / Math.PI;
        const rLbl = isCompact ? `Rojo refr. (${refrDeg.toFixed(1)}°)` : `🔴 Rayo Rojo Refractado al Aire (${refrDeg.toFixed(1)}°)`;
        const rTw = ctx.measureText(rLbl).width;
        const rx = Math.max(interfaceX + 8, Math.min(width - rTw - 8, refrEndX - rTw * 0.55));
        const ry = Math.min(interfaceY - 12, Math.max(82, refrEndY - 8));
        ctx.fillText(rLbl, rx, ry);
      }
    }

    // Punto de impacto en la interfaz
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(interfaceX, interfaceY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'left';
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
            Dióptra Vidrio (n rojo = 1,51, n violeta = 1,53) hacia Aire (n = 1,00)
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
      <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría debajo del lienzo (cero superposición y contraste en Claro/Oscuro) */}
      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 text-xs font-mono"
      >
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-amber-700 dark:text-amber-300 font-bold">Ángulo Incidencia θᵢ</div>
          <div className="text-slate-900 dark:text-white font-extrabold text-sm">{incidentAngleDeg.toFixed(1)}°</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-rose-700 dark:text-rose-400">Ángulo límite Rojo</div>
          <div className="text-slate-900 dark:text-slate-200 font-bold text-sm">{thetaCritRedDeg.toFixed(2)}°</div>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
          <div className="text-[11px] text-purple-700 dark:text-purple-400">Ángulo límite Violeta</div>
          <div className="text-slate-900 dark:text-slate-200 font-bold text-sm">{thetaCritVioletDeg.toFixed(2)}°</div>
        </div>
        <div className="sm:col-span-3 pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px]">
          {incidentAngleDeg >= thetaCritRedDeg ? (
            <span className="text-purple-700 dark:text-purple-400 font-bold">Ambos rayos sufren Reflexión Total</span>
          ) : incidentAngleDeg >= thetaCritVioletDeg ? (
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Separación: Violeta se refleja, Rojo emerge</span>
          ) : (
            <span className="text-sky-700 dark:text-cyan-300 font-bold">Ambos rayos se refractan al aire</span>
          )}
        </div>
      </div>

      {/* Controles interactivos y presets clave */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Slider de Ángulo */}
        <div data-audit-card="sim-controls" className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 overflow-hidden">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 gap-2">
            <span>Variar Ángulo de Incidencia θᵢ:</span>
            <span className="font-mono text-sky-700 dark:text-cyan-400 font-bold shrink-0">{incidentAngleDeg.toFixed(1)}°</span>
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
          <div className="flex justify-between items-center gap-2 text-[10px] font-mono text-slate-500">
            <span>30° (Refracta)</span>
            <span className="hidden md:inline text-purple-700 dark:text-purple-400">40,81° (V)</span>
            <span className="text-amber-700 dark:text-amber-400 font-bold">41° (Enunciado)</span>
            <span className="hidden md:inline text-rose-700 dark:text-rose-400">41,47° (R)</span>
            <span>50° (TIR)</span>
          </div>
        </div>

        {/* Botones de salto a eventos clave */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            Saltar Directo al Evento Físico Clave:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => setIncidentAngleDeg(40.81)}
              className="px-2.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900/80 border border-purple-300 dark:border-purple-500/40 text-purple-800 dark:text-purple-300 text-xs font-semibold transition-all cursor-pointer text-center"
              title="Ángulo límite del violeta"
            >
              🟣 Límite Violeta (40,81°)
            </button>
            <button
              onClick={() => setIncidentAngleDeg(41.0)}
              className="px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-500/20 hover:bg-amber-100 dark:hover:bg-amber-500/30 border border-amber-300 dark:border-amber-500/50 text-amber-800 dark:text-amber-300 text-xs font-bold transition-all shadow-sm cursor-pointer text-center"
              title="Pregunta del inciso B: incidencia a 41°"
            >
              ⭐ Inciso B (41,0°)
            </button>
            <button
              onClick={() => setIncidentAngleDeg(41.47)}
              className="px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80 border border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs font-semibold transition-all cursor-pointer text-center"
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
