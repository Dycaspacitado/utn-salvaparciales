import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Sparkles, Compass, CheckCircle2, RotateCcw } from 'lucide-react';

export interface RetroReflectorSimulationConfig {
  type: 'retro-reflector';
  initialAngleDeg?: number;
}

interface RetroReflectorCanvasProps {
  config?: RetroReflectorSimulationConfig;
}

export const RetroReflectorCanvas: React.FC<RetroReflectorCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Ángulo de incidencia en el primer espejo respecto a su superficie (o normal)
  const [alphaDeg, setAlphaDeg] = useState<number>(config?.initialAngleDeg || 35);
  const [showNormals, setShowNormals] = useState<boolean>(true);
  const [showAngleLabels, setShowAngleLabels] = useState<boolean>(true);
  const [pulsePhase, setPulsePhase] = useState<number>(0);

  // Animación del pulso de luz a lo largo del rayo
  useEffect(() => {
    let animId: number;
    const loop = () => {
      setPulsePhase((prev) => (prev + 0.02) % 1);
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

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

    // Fondo oscuro técnico
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, isDark ? '#040714' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#091122' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Vértice de los dos espejos a 90° (esquina inferior izquierda)
    const cornerX = width * 0.28;
    const cornerY = height * 0.78;
    const mirrorLength = Math.min(width * 0.58, height * 0.65);

    // Espejo 1 (Horizontal sobre el suelo, hacia la derecha)
    const m1EndX = cornerX + mirrorLength;
    const m1EndY = cornerY;

    // Espejo 2 (Vertical hacia arriba)
    const m2EndX = cornerX;
    const m2EndY = cornerY - mirrorLength;

    // 1. Dibujar estructura de soporte de los espejos (reverso opaco rayado)
    const drawMirrorBacking = (x1: number, y1: number, x2: number, y2: number, isVertical = false) => {
      ctx.save();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      const numHatches = 30;
      for (let i = 0; i <= numHatches; i++) {
        const t = i / numHatches;
        const hx = x1 + t * (x2 - x1);
        const hy = y1 + t * (y2 - y1);
        ctx.beginPath();
        if (isVertical) {
          ctx.moveTo(hx, hy);
          ctx.lineTo(hx - 8, hy + 8);
        } else {
          ctx.moveTo(hx, hy);
          ctx.lineTo(hx - 8, hy + 8);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    drawMirrorBacking(cornerX, cornerY, m1EndX, m1EndY, false);
    drawMirrorBacking(cornerX, cornerY, m2EndX, m2EndY, true);

    // Vidrio reflectante de los espejos (capa plateada brillante con bisel)
    // Espejo 1 (Horizontal)
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 4;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(cornerX - 4, cornerY);
    ctx.lineTo(m1EndX, m1EndY);
    ctx.stroke();

    // Espejo 2 (Vertical)
    ctx.beginPath();
    ctx.moveTo(cornerX, cornerY + 4);
    ctx.lineTo(m2EndX, m2EndY);
    ctx.stroke();
    ctx.restore();

    // Indicador de ángulo recto de 90° en la unión
    const squareSize = 16;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cornerX, cornerY - squareSize, squareSize, squareSize);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('90°', cornerX + squareSize + 4, cornerY - 6);

    // Etiquetas de los espejos
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Espejo E (Horizontal)', cornerX + mirrorLength * 0.55, cornerY + 24);

    ctx.save();
    ctx.translate(cornerX - 22, cornerY - mirrorLength * 0.55);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Espejo E' (Vertical)", 0, 0);
    ctx.restore();

    // 2. Geometría y Trazado de Rayos
    // Ángulo alpha respecto a la normal del espejo 1:
    const alphaRad = (alphaDeg * Math.PI) / 180;

    // Punto de impacto en el Espejo 1: P1
    // Lo ubicamos a un tercio a mitad del espejo
    const p1X = cornerX + mirrorLength * 0.52;
    const p1Y = cornerY;

    // El rayo incidente incide desde arriba a la derecha formando un ángulo alpha con la normal vertical de E
    const rayLength = mirrorLength * 0.75;
    const incStartX = p1X + rayLength * Math.sin(alphaRad);
    const incStartY = p1Y - rayLength * Math.cos(alphaRad);

    // Tras el rebote en E: el rayo se refleja con el mismo ángulo alpha con la normal vertical
    // Viaja hacia la izquierda y hacia arriba hasta impactar en el Espejo E' (x = cornerX)
    // Coordenadas del punto de impacto P2 en E':
    // dx = p1X - cornerX
    // dy = dx / tan(alphaRad)
    const dx = p1X - cornerX;
    const dy = dx / Math.tan(alphaRad);
    const p2X = cornerX;
    const p2Y = p1Y - dy;

    // Verificar si P2 cae dentro del espejo E'
    const fallsOnMirror2 = p2Y >= m2EndY && p2Y <= cornerY;

    // Tras el segundo rebote en E':
    // El rayo emerge hacia la derecha y hacia arriba
    // Vector dirección emergente: (+sin(alpha), -cos(alpha)) exactamente opuesto al vector incidente (-sin(alpha), cos(alpha))
    const emEndX = p2X + rayLength * Math.sin(alphaRad);
    const emEndY = p2Y - rayLength * Math.cos(alphaRad);

    // 3. Normales en P1 y P2
    if (showNormals) {
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      // Normal en P1 (Vertical)
      ctx.beginPath();
      ctx.moveTo(p1X, cornerY + 25);
      ctx.lineTo(p1X, cornerY - 90);
      ctx.stroke();

      // Normal en P2 (Horizontal)
      if (fallsOnMirror2) {
        ctx.beginPath();
        ctx.moveTo(cornerX - 25, p2Y);
        ctx.lineTo(cornerX + 90, p2Y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Arcos de Ángulos
    if (showAngleLabels && fallsOnMirror2) {
      ctx.save();
      ctx.strokeStyle = isDark ? '#facc15' : '#b45309';
      ctx.lineWidth = 1.2;

      // Ángulo de incidencia en P1 (con la normal)
      ctx.beginPath();
      ctx.arc(p1X, p1Y, 32, -Math.PI / 2, -Math.PI / 2 + alphaRad);
      ctx.stroke();

      // Ángulo de reflexión en P1 (con la normal)
      ctx.beginPath();
      ctx.arc(p1X, p1Y, 26, -Math.PI / 2 - alphaRad, -Math.PI / 2);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#facc15' : '#b45309';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`α = ${alphaDeg}°`, p1X + 20, p1Y - 40);
      ctx.fillText(`α = ${alphaDeg}°`, p1X - 20, p1Y - 40);

      // En el espejo 2: ángulo de incidencia = 90° - alpha
      const betaDeg = 90 - alphaDeg;
      const betaRad = (betaDeg * Math.PI) / 180;

      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.beginPath();
      ctx.arc(p2X, p2Y, 28, 0, betaRad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(p2X, p2Y, 22, -betaRad, 0);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.textAlign = 'left';
      ctx.fillText(`β = ${betaDeg}°`, p2X + 32, p2Y + 16);
      ctx.fillText(`β = ${betaDeg}°`, p2X + 32, p2Y - 14);

      ctx.restore();
    }

    // 5. Trazado del Haz Láser Neón de Alta Fidelidad
    const drawLaserSegment = (x1: number, y1: number, x2: number, y2: number, color = '#facc15') => {
      ctx.save();
      // Halo exterior
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.5;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Núcleo blanco brillante
      ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.lineWidth = 1.2;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    };

    // Tramo 1: Rayo Incidente (Amarillo Oro)
    drawLaserSegment(incStartX, incStartY, p1X, p1Y, '#facc15');

    // Flecha direccional en el rayo incidente
    const drawArrowhead = (x: number, y: number, angle: number, color = '#facc15') => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-5, -4.5);
      ctx.lineTo(-2, 0);
      ctx.lineTo(-5, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const incMidX = (incStartX + p1X) / 2;
    const incMidY = (incStartY + p1Y) / 2;
    const incAngle = Math.atan2(p1Y - incStartY, p1X - incStartX);
    drawArrowhead(incMidX, incMidY, incAngle, '#facc15');

    if (fallsOnMirror2) {
      // Tramo 2: Rayo Reflejado Intermedio (Cian Brillante)
      drawLaserSegment(p1X, p1Y, p2X, p2Y, '#38bdf8');
      const mid2X = (p1X + p2X) / 2;
      const mid2Y = (p1Y + p2Y) / 2;
      const angle2 = Math.atan2(p2Y - p1Y, p2X - p1X);
      drawArrowhead(mid2X, mid2Y, angle2, '#38bdf8');

      // Tramo 3: Rayo Emergente (Verde Esmeralda Neón)
      drawLaserSegment(p2X, p2Y, emEndX, emEndY, '#34d399');
      const emMidX = (p2X + emEndX) / 2;
      const emMidY = (p2Y + emEndY) / 2;
      const emAngle = Math.atan2(emEndY - p2Y, emEndX - p2X);
      drawArrowhead(emMidX, emMidY, emAngle, '#34d399');

      // Puntos de impacto con chispas de luz
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(p1X, p1Y, 3.5, 0, Math.PI * 2);
      ctx.arc(p2X, p2Y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Línea auxiliar punteada demostrativa de paralelismo
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(p1X, p1Y);
      ctx.lineTo(p1X - rayLength * Math.sin(alphaRad), p1Y + rayLength * Math.cos(alphaRad));
      ctx.stroke();
      ctx.restore();
    }

    // Etiquetas de los rayos
    ctx.font = 'bold 11px monospace';
    ctx.fillStyle = isDark ? '#facc15' : '#b45309';
    ctx.textAlign = 'left';
    ctx.fillText('Rayo Incidente', incStartX + 8, incStartY - 8);

    if (fallsOnMirror2) {
      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.fillText('Rayo Emergente (Paralelo)', emEndX + 8, emEndY - 8);
    }
  }, [alphaDeg, showNormals, showAngleLabels, pulsePhase, isDark, resizeTick]);
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Retro-Reflector Catadióptrico: Dos Espejos a 90°
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                Paralelismo Demostrado: δ = 180°
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Cualquiera sea el ángulo de incidencia α, el rayo emergente siempre es paralelo al incidente (desviación total 180°).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" /> Rayo emergente ∥ incidente
        </div>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#030712] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controles de Interactividad */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        {/* Slider de Ángulo de Incidencia */}
        <div className="flex-1 min-w-[240px] max-w-md flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
            Ángulo de incidencia α:
          </span>
          <input
            type="range"
            min="20"
            max="65"
            step="1"
            value={alphaDeg}
            onChange={(e) => setAlphaDeg(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
          <span className="text-sm font-mono text-amber-700 dark:text-amber-300 font-bold min-w-[38px] text-right">
            {alphaDeg}°
          </span>
          <button
            onClick={() => {
              setAlphaDeg(config?.initialAngleDeg || 35);
              setShowNormals(true);
              setShowAngleLabels(true);
            }}
            className="p-1.5 px-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Reiniciar ángulo al valor inicial (35°)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>

        {/* Toggles de visualización didáctica */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <label className="flex items-center gap-1.5 cursor-pointer text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={showNormals}
              onChange={(e) => setShowNormals(e.target.checked)}
              className="accent-cyan-400 rounded"
            />
            <span>Líneas normales</span>
          </label>

          <label className="flex items-center gap-1.5 cursor-pointer text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={showAngleLabels}
              onChange={(e) => setShowAngleLabels(e.target.checked)}
              className="accent-amber-400 rounded"
            />
            <span>Ángulos α y β</span>
          </label>
        </div>
      </div>

      {/* Telemetría Geométrica en Tiempo Real */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Ángulo Espejo E</span>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-300">α = {alphaDeg}°</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Ángulo Espejo E'</span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">β = 90° - α = {90 - alphaDeg}°</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Desviación Total</span>
          <span className="text-sm font-bold text-sky-700 dark:text-sky-400">δ = 2α + 2β = 180°</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Condición Vectorial</span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">u_emergente = -u_incidente</span>
        </div>
      </div>
    </div>
  );
};
