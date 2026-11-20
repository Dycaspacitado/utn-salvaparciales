import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Sparkles, RotateCcw, Waves, Eye } from 'lucide-react';

export interface PoolLightConeSimulationConfig {
  type: 'pool-light-cone';
  depthMeters?: number; // h = 2 m
  refractiveIndexWater?: number; // n = 4/3
}

interface PoolLightConeCanvasProps {
  config?: PoolLightConeSimulationConfig;
}

export const PoolLightConeCanvas: React.FC<PoolLightConeCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const depth = config?.depthMeters || 2.0; // 2 metros
  const nWater = config?.refractiveIndexWater || 4 / 3;
  const nAir = 1.0;

  // Ángulo límite / crítico: sin(theta_c) = nAir / nWater = 3/4 = 0.75
  const thetaCRad = Math.asin(nAir / nWater);
  const thetaCDeg = (thetaCRad * 180) / Math.PI; // 48.59°

  // Radio y Diámetro de la mancha luminosa: R = h * tan(theta_c)
  const radiusMeters = depth * Math.tan(thetaCRad); // 2 * tan(48.59°) = 2.268 m
  const diameterMeters = radiusMeters * 2; // 4.536 m (la guía imprime 4,356 por errata)

  // Rayo explorador interactivo
  const [rayAngleDeg, setRayAngleDeg] = useState<number>(35);
  const [showRaysSpread, setShowRaysSpread] = useState<boolean>(true);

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
    ctx.fillStyle = isDark ? '#050a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Geometría en píxeles
    const airHeight = height * 0.38;
    const poolBottomY = height * 0.88;
    const surfaceY = airHeight;
    const poolCenterX = width * 0.5;
    const poolLeft = width * 0.08;
    const poolRight = width * 0.92;

    // Escala píxeles por metro
    const scale = (width * 0.72) / 6.0;

    // 1. Dibujar Agua de la piscina (de surfaceY a poolBottomY)
    const waterGrad = ctx.createLinearGradient(0, surfaceY, 0, poolBottomY);
    waterGrad.addColorStop(0, isDark ? 'rgba(14, 165, 233, 0.25)' : 'rgba(56, 189, 248, 0.28)');
    waterGrad.addColorStop(0.7, isDark ? 'rgba(3, 105, 161, 0.45)' : 'rgba(14, 165, 233, 0.38)');
    waterGrad.addColorStop(1, isDark ? 'rgba(2, 44, 84, 0.7)' : 'rgba(2, 132, 199, 0.48)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(poolLeft, surfaceY, poolRight - poolLeft, poolBottomY - surfaceY);

    // Fondo y paredes de la piscina (azulejos)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.strokeRect(poolLeft, surfaceY, poolRight - poolLeft, poolBottomY - surfaceY);

    // Superficie del agua con oleaje sutil
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(poolLeft, surfaceY);
    ctx.lineTo(poolRight, surfaceY);
    ctx.stroke();

    // 2. Foco luminoso en el fondo de la piscina
    const bulbX = poolCenterX;
    const bulbY = poolBottomY;

    // Resplandor del foco
    const bulbGlow = ctx.createRadialGradient(bulbX, bulbY, 2, bulbX, bulbY, 60);
    bulbGlow.addColorStop(0, 'rgba(253, 224, 71, 0.9)');
    bulbGlow.addColorStop(0.4, 'rgba(250, 204, 21, 0.3)');
    bulbGlow.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = bulbGlow;
    ctx.beginPath();
    ctx.arc(bulbX, bulbY, 60, Math.PI, 0);
    ctx.fill();

    // Lámpara subacuática física
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(bulbX, bulbY - 4, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3. Cono de Luz que escapa al aire (Mancha luminosa)
    const rPx = radiusMeters * scale;
    const spotLeftPx = poolCenterX - rPx;
    const spotRightPx = poolCenterX + rPx;

    // Sombra del cono refractante
    const coneGrad = ctx.createLinearGradient(bulbX, bulbY, bulbX, surfaceY);
    coneGrad.addColorStop(0, 'rgba(250, 204, 21, 0.35)');
    coneGrad.addColorStop(1, 'rgba(250, 204, 21, 0.08)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(bulbX, bulbY);
    ctx.lineTo(spotLeftPx, surfaceY);
    ctx.lineTo(spotRightPx, surfaceY);
    ctx.closePath();
    ctx.fill();

    // Rayos en ángulo crítico (Bordes del cono)
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 2]);

    // Borde izquierdo
    ctx.beginPath();
    ctx.moveTo(bulbX, bulbY);
    ctx.lineTo(spotLeftPx, surfaceY);
    ctx.stroke();

    // Rayo rasante que emerge paralelo a la superficie (90°)
    ctx.beginPath();
    ctx.moveTo(spotLeftPx, surfaceY);
    ctx.lineTo(spotLeftPx - 45, surfaceY);
    ctx.stroke();

    // Borde derecho
    ctx.beginPath();
    ctx.moveTo(bulbX, bulbY);
    ctx.lineTo(spotRightPx, surfaceY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(spotRightPx, surfaceY);
    ctx.lineTo(spotRightPx + 45, surfaceY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4. Mancha luminosa elíptica en la superficie del agua
    ctx.save();
    ctx.fillStyle = 'rgba(254, 240, 138, 0.65)';
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.ellipse(poolCenterX, surfaceY, rPx, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = isDark ? '#fef08a' : '#b45309';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Cota del diámetro de la mancha (D = 4.536 m)
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(spotLeftPx, surfaceY - 24);
    ctx.lineTo(spotRightPx, surfaceY - 24);
    ctx.stroke();

    // Flechas de cota
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo(spotLeftPx, surfaceY - 24);
    ctx.lineTo(spotLeftPx + 6, surfaceY - 28);
    ctx.lineTo(spotLeftPx + 6, surfaceY - 20);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(spotRightPx, surfaceY - 24);
    ctx.lineTo(spotRightPx - 6, surfaceY - 28);
    ctx.lineTo(spotRightPx - 6, surfaceY - 20);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.textAlign = 'center';
    const dLbl = isCompact ? `D = ${diameterMeters.toFixed(3)} m` : `Diámetro D = ${diameterMeters.toFixed(3)} m`;
    const dTw = ctx.measureText(dLbl).width;
    ctx.fillText(dLbl, Math.max(dTw / 2 + 8, Math.min(width - dTw / 2 - 8, poolCenterX)), surfaceY - 34);

    // Cota de profundidad h = 2 m (alineada hacia adentro de la piscina para no cortar borde izquierdo)
    const depthCotaX = poolLeft + 10;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(depthCotaX, surfaceY + 4);
    ctx.lineTo(depthCotaX, poolBottomY - 4);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h = ${depth.toFixed(1)} m`, depthCotaX + 6, (surfaceY + poolBottomY) / 2);

    // 5. Rayo interactivo variable (demostración de reflexión total)
    const rayRad = (rayAngleDeg * Math.PI) / 180;
    const hitX = poolCenterX + (poolBottomY - surfaceY) * Math.tan(rayRad);
    const isTotalReflection = rayAngleDeg >= thetaCDeg;

    ctx.save();
    ctx.strokeStyle = isTotalReflection ? '#f43f5e' : (isDark ? '#38bdf8' : '#0284c7');
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(bulbX, bulbY);
    ctx.lineTo(hitX, surfaceY);
    ctx.stroke();

    // Normal en el punto de incidencia
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(51, 65, 85, 0.45)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(hitX, surfaceY - 35);
    ctx.lineTo(hitX, surfaceY + 35);
    ctx.stroke();
    ctx.setLineDash([]);

    if (isTotalReflection) {
      // Rayo reflejado internamente al 100% hacia abajo
      const reflX = hitX + (poolBottomY - surfaceY) * Math.tan(rayRad);
      ctx.strokeStyle = '#f43f5e';
      ctx.beginPath();
      ctx.moveTo(hitX, surfaceY);
      ctx.lineTo(reflX, poolBottomY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fca5a5' : '#991b1b';
      ctx.font = isCompact ? 'bold 9.5px monospace' : 'bold 10px monospace';
      const tirLbl = isCompact
        ? `TIR (${rayAngleDeg}° > ${thetaCDeg.toFixed(1)}°)`
        : `Reflexión Total Interna (${rayAngleDeg}° > ${thetaCDeg.toFixed(1)}°)`;
      const tirTw = ctx.measureText(tirLbl).width;
      const tirX = Math.max(poolLeft + 6, Math.min(poolRight - tirTw - 6, hitX + 8));
      ctx.textAlign = 'left';
      ctx.fillText(tirLbl, tirX, surfaceY + 22);
    } else {
      // Rayo refractado al aire según Snell: n_water * sin(theta) = 1 * sin(theta_air)
      const sinAir = nWater * Math.sin(rayRad);
      const airRad = Math.asin(Math.min(1, sinAir));
      const airOutX = hitX + 60 * Math.sin(airRad);
      const airOutY = surfaceY - 60 * Math.cos(airRad);

      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.moveTo(hitX, surfaceY);
      ctx.lineTo(airOutX, airOutY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#7dd3fc' : '#0369a1';
      ctx.font = isCompact ? 'bold 9.5px monospace' : 'bold 10px monospace';
      const airDeg = ((airRad * 180) / Math.PI).toFixed(1);
      const airLbl = isCompact ? `θ₂ = ${airDeg}°` : `Refracción al aire (θ₂ = ${airDeg}°)`;
      const airTw = ctx.measureText(airLbl).width;
      const airX = Math.max(poolLeft + 6, Math.min(width - airTw - 8, hitX + 8));
      ctx.textAlign = 'left';
      ctx.fillText(airLbl, airX, surfaceY - 14);
    }
    ctx.restore();

    // Ángulo crítico rotulado dentro del cono cerca del foco
    ctx.fillStyle = isDark ? '#fbbf24' : '#92400e';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`θc = ${thetaCDeg.toFixed(1)}°`, bulbX, bulbY - 34);
  }, [depth, nWater, diameterMeters, radiusMeters, thetaCDeg, rayAngleDeg, isDark, resizeTick]);
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-sky-700 dark:text-cyan-400">
            <Waves className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Piscina con Foco Subacuático y Mancha Luminosa Superficial
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-sky-700 dark:text-cyan-300 border border-cyan-500/30">
                Ángulo Límite θc = 48.6°
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Profundidad h = 2 m. Solo los rayos con θ ≤ θc logran emerger al aire, formando una mancha circular de diámetro D = 4,536 m.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-amber-700 dark:text-amber-400 flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Cono Refractante
          </span>
          <span className="text-rose-700 dark:text-rose-400 flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span> Reflexión Total (Oscuridad)
          </span>
        </div>
      </div>

      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#050a14] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Control interactivo del rayo explorador */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Explorar Rayo:</span>
          <input
            type="range"
            min="0"
            max="65"
            step="1"
            value={rayAngleDeg}
            onChange={(e) => setRayAngleDeg(parseFloat(e.target.value))}
            className="w-40 sm:w-60 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${rayAngleDeg >= thetaCDeg ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30' : 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30'}`}>
            θ₁ = {rayAngleDeg}° {rayAngleDeg >= thetaCDeg ? '(Reflexión Total)' : '(Emerge al aire)'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setRayAngleDeg(Math.round(thetaCDeg))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 text-xs font-semibold transition-colors"
            title="Saltar directamente al ángulo límite crítico θc = 48,6°"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Saltar a Ángulo Límite (48,6°)</span>
          </button>

          <button
            onClick={() => setRayAngleDeg(35)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold transition-colors"
            title="Reiniciar ángulo al valor inicial (35°)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar (35°)</span>
          </button>
        </div>
      </div>

      {/* Telemetría */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Profundidad (h)</span>
          <span className="text-sm font-bold text-sky-700 dark:text-sky-400">{depth.toFixed(2)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Ángulo Crítico (θc)</span>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-300">{thetaCDeg.toFixed(2)}°</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Radio mancha (R)</span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{radiusMeters.toFixed(3)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Diámetro Final (D)</span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{diameterMeters.toFixed(3)} m</span>
        </div>
      </div>
    </div>
  );
};
