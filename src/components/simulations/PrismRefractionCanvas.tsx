import React, { useRef, useEffect, useState } from 'react';
import { PrismRefractionSimulationConfig } from '@/types/exercise';
import { Compass, RotateCcw, Eye, Info, Sparkles } from 'lucide-react';

interface PrismRefractionCanvasProps {
  config?: PrismRefractionSimulationConfig;
}

export const PrismRefractionCanvas: React.FC<PrismRefractionCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Estados interactivos
  const [alphaDeg, setAlphaDeg] = useState<number>(config?.prismAngleDeg || 25);
  const [nPrism, setNPrism] = useState<number>(config?.refractiveIndex || 1.5);
  const [showAngles, setShowAngles] = useState<boolean>(true);
  const [showExtension, setShowExtension] = useState<boolean>(true);

  // Fórmulas físicas canónicas de Cátedra UTN
  const alphaRad = (alphaDeg * Math.PI) / 180;
  // Ley de Snell en cara 2: n * sin(alpha) = 1 * sin(beta)
  const sinBeta = nPrism * Math.sin(alphaRad);
  const isTotalInternalReflection = sinBeta > 1.0;
  const betaRad = isTotalInternalReflection ? Math.PI / 2 : Math.asin(sinBeta);
  const betaDeg = (betaRad * 180) / Math.PI;
  const deltaDeg = isTotalInternalReflection ? 0 : betaDeg - alphaDeg;

  // Conversión a grados y minutos canónicos UTN
  const formatDegMin = (valDeg: number) => {
    const d = Math.floor(valDeg);
    const m = Math.round((valDeg - d) * 60);
    return `${d}° ${m.toString().padStart(2, '0')}′`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Fondo técnico oscuro
    ctx.fillStyle = '#060a12';
    ctx.fillRect(0, 0, width, height);

    // Grilla sutil milimetrada
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    const step = 25;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Geometría del Prisma Óptico
    // Prisma recto con cara izquierda vertical: Vértice superior en (apexX, apexY)
    // Cara vertical izquierda desde (apexX, apexY) hasta (apexX, baseY)
    // Base horizontal desde (apexX, baseY) hasta (apexX + baseWidth, baseY)
    // Cara inclinada hipoténusa entre (apexX, apexY) y (apexX + baseWidth, baseY)
    const apexX = width * 0.32;
    const apexY = height * 0.18;
    const prismHeight = height * 0.62;
    const baseY = apexY + prismHeight;
    // Ángulo en el vértice superior es alphaRad
    const baseWidth = prismHeight * Math.tan(alphaRad);
    const cornerX = apexX + baseWidth;

    // 1. Dibujar Prisma de Vidrio
    const glassGrad = ctx.createLinearGradient(apexX, apexY, cornerX, baseY);
    glassGrad.addColorStop(0, 'rgba(30, 58, 138, 0.35)');
    glassGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.22)');
    glassGrad.addColorStop(1, 'rgba(14, 165, 233, 0.32)');
    ctx.fillStyle = glassGrad;

    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(apexX, baseY);
    ctx.lineTo(cornerX, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Rótulo del prisma
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.fillStyle = '#67e8f9';
    ctx.fillText(`Prisma n = ${nPrism.toFixed(2)}`, apexX + 16, baseY - 20);

    // 2. Trazado del Rayo Luminoso
    // Rayo entra horizontalmente por la cara izquierda en y = rayY
    const rayY = apexY + prismHeight * 0.52;
    const rayStartX = width * 0.08;

    // Punto de impacto en la cara izquierda: (apexX, rayY)
    // El rayo viaja horizontalmente dentro del prisma hasta la cara inclinada.
    // Ecuación de la cara inclinada:
    // x(y) = apexX + (y - apexY) * tan(alphaRad)
    const hitX = apexX + (rayY - apexY) * Math.tan(alphaRad);
    const hitY = rayY;

    // Rayo incidente (amarillo/ámbar)
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(rayStartX, rayY);
    ctx.lineTo(apexX, rayY);
    ctx.stroke();

    // Flecha direccional incidente
    const midIncX = (rayStartX + apexX) / 2;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(midIncX + 6, rayY);
    ctx.lineTo(midIncX - 4, rayY - 4);
    ctx.lineTo(midIncX - 4, rayY + 4);
    ctx.fill();

    // Rayo interno dentro del prisma (sin desviación en la cara vertical normal)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(apexX, rayY);
    ctx.lineTo(hitX, hitY);
    ctx.stroke();

    // Flecha direccional interna
    const midIntX = (apexX + hitX) / 2;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(midIntX + 6, rayY);
    ctx.lineTo(midIntX - 4, rayY - 4);
    ctx.lineTo(midIntX - 4, rayY + 4);
    ctx.fill();

    // 3. Normal en la cara inclinada en (hitX, hitY)
    // El vector tangente a la cara inclinada va hacia abajo-derecha con ángulo alpha respecto a la vertical.
    // La normal apunta hacia arriba-derecha, inclinada un ángulo alpha respecto a la horizontal.
    const normLen = 85;
    const normAngle = -alphaRad; // respecto al eje horizontal hacia la derecha (+X)
    const nStartX = hitX - Math.cos(normAngle) * (normLen * 0.45);
    const nStartY = hitY - Math.sin(normAngle) * (normLen * 0.45);
    const nEndX = hitX + Math.cos(normAngle) * normLen;
    const nEndY = hitY + Math.sin(normAngle) * normLen;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(nStartX, nStartY);
    ctx.lineTo(nEndX, nEndY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '10px monospace';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText('Normal (N)', nEndX + 6, nEndY + 2);

    // 4. Rayo Emergente y Desviación
    if (!isTotalInternalReflection) {
      // El rayo emergente está desviado respecto a la normal en ángulo betaRad
      // Ángulo de la normal respecto a la horizontal = -alphaRad
      // El rayo emergente se refracta alejándose de la normal hacia abajo:
      // Ángulo absoluto del rayo emergente = betaRad - alphaRad = deltaRad
      const deltaRad = (deltaDeg * Math.PI) / 180;
      const emergLen = width * 0.36;
      const emergEndX = hitX + Math.cos(deltaRad) * emergLen;
      const emergEndY = hitY + Math.sin(deltaRad) * emergLen;

      // Extensión rectilínea sin desvío del rayo incidente original (línea punteada)
      if (showExtension) {
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(hitX, hitY);
        ctx.lineTo(hitX + emergLen * 0.85, hitY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = '10px monospace';
        ctx.fillStyle = '#f59e0b';
        ctx.fillText('Dirección original incidente', hitX + emergLen * 0.4, hitY - 8);
      }

      // Rayo emergente real refractado (verde cian brillante)
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(hitX, hitY);
      ctx.lineTo(emergEndX, emergEndY);
      ctx.stroke();

      // Flecha en rayo emergente
      const midEmX = hitX + Math.cos(deltaRad) * (emergLen * 0.5);
      const midEmY = hitY + Math.sin(deltaRad) * (emergLen * 0.5);
      ctx.save();
      ctx.translate(midEmX, midEmY);
      ctx.rotate(deltaRad);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(-4, -4);
      ctx.lineTo(-4, 4);
      ctx.fill();
      ctx.restore();

      // Arcos de Ángulos Canónicos (alpha, beta, delta)
      if (showAngles) {
        // Arco en el vértice superior del prisma (alpha)
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(apexX, apexY, 32, Math.PI / 2 - alphaRad, Math.PI / 2);
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillText(`α = ${alphaDeg}°`, apexX + 10, apexY + 48);

        // Arco de emergencia beta (entre el rayo emergente y la normal)
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        // de normAngle a deltaRad
        ctx.arc(hitX, hitY, 44, normAngle, deltaRad);
        ctx.stroke();
        ctx.fillStyle = '#c084fc';
        ctx.fillText(`β = ${formatDegMin(betaDeg)}`, hitX + 50, hitY + 2);

        // Arco de desviación delta (entre la prolongación horizontal y el rayo emergente)
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(hitX, hitY, 78, 0, deltaRad);
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.fillText(`δ = ${formatDegMin(deltaDeg)}`, hitX + 88, hitY + 20);
      }
    } else {
      // Reflexión Total Interna
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillText('¡REFLEXIÓN TOTAL INTERNA! (sin > 1)', hitX + 10, hitY - 15);
    }

    // Telemetría canónica inferior
    const barY = height - 48;
    ctx.fillStyle = 'rgba(3, 7, 18, 0.88)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.lineWidth = 1;
    ctx.roundRect(14, barY, width - 28, 40, 8);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('RESULTADOS DE CÁTEDRA UTN:', 24, barY + 24);

    ctx.font = '11px monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`α = ${alphaDeg}°`, width * 0.34, barY + 24);

    ctx.fillStyle = '#c084fc';
    ctx.fillText(`β = ${formatDegMin(betaDeg)}`, width * 0.50, barY + 24);

    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`δ = β - α = ${formatDegMin(deltaDeg)}`, width * 0.70, barY + 24);
  }, [alphaDeg, nPrism, showAngles, showExtension, alphaRad, betaDeg, deltaDeg, isTotalInternalReflection]);

  const handleReset = () => {
    setAlphaDeg(25);
    setNPrism(1.5);
    setShowAngles(true);
    setShowExtension(true);
  };

  return (
    <div className="rounded-3xl bg-slate-900/90 border border-slate-800 overflow-hidden shadow-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              Marcha de Rayos 1:1 en Prisma Óptico con Desviación Angular
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 font-mono font-normal border border-cyan-500/30">
                Problema 11 Canónico
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Deducción geométrica rigurosa de los ángulos $\alpha$, $\beta$ y el ángulo de desviación $\delta = \beta - \alpha$.
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Valores Oficiales</span>
        </button>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-84 rounded-2xl overflow-hidden border border-slate-800 bg-[#060a12]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controles interactivos */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium">Ángulo del prisma ($\alpha$):</span>
            <span className="font-mono font-bold text-cyan-300">{alphaDeg}°</span>
          </div>
          <input
            type="range"
            min="10"
            max="40"
            step="1"
            value={alphaDeg}
            onChange={(e) => setAlphaDeg(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>10°</span>
            <button onClick={() => setAlphaDeg(25)} className="text-cyan-400 font-bold hover:underline">
              25° (UTN)
            </button>
            <span>40°</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-medium">Índice del vidrio ($n$):</span>
            <span className="font-mono font-bold text-cyan-300">{nPrism.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="1.1"
            max="1.8"
            step="0.05"
            value={nPrism}
            onChange={(e) => setNPrism(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>1.10</span>
            <button onClick={() => setNPrism(1.5)} className="text-cyan-400 font-bold hover:underline">
              1.50 (UTN)
            </button>
            <span>1.80</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex flex-col justify-between space-y-2">
          <span className="text-xs text-slate-300 font-medium">Capas visuales didácticas:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setShowAngles(!showAngles)}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold border transition-all ${
                showAngles
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {showAngles ? '✓ Ángulos' : 'Ángulos'}
            </button>
            <button
              onClick={() => setShowExtension(!showExtension)}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold border transition-all ${
                showExtension
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {showExtension ? '✓ Prolongación' : 'Prolongación'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
