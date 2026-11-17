import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { Eye, Sparkles, CheckCircle2, Ruler, RotateCcw } from 'lucide-react';

export interface MirrorTreePersonSimulationConfig {
  type: 'mirror-tree-person';
  personDistMeters?: number; // 2 m
  treeDistBehindPerson?: number; // 1 m
  treeHeightMeters?: number; // 3 m
}

interface MirrorTreePersonCanvasProps {
  config?: MirrorTreePersonSimulationConfig;
}

export const MirrorTreePersonCanvas: React.FC<MirrorTreePersonCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros interactivos ajustables
  const [personDist, setPersonDist] = useState<number>(config?.personDistMeters || 2.0); // 2 m
  const [treeDistBehind, setTreeDistBehind] = useState<number>(config?.treeDistBehindPerson || 1.0); // 1 m
  const [treeHeight, setTreeHeight] = useState<number>(config?.treeHeightMeters || 3.0); // 3 m

  // Altura del ojo de la persona (típicamente 1.6 m sobre el suelo)
  const eyeHeight = 1.6;

  // Distancia del árbol al espejo: d_tree = personDist + treeDistBehind = 3 m
  const treeDist = personDist + treeDistBehind;

  // Semejanza de triángulos:
  // Distancia del ojo a la imagen virtual del árbol = personDist + treeDist = 2 + 3 = 5 m
  // Distancia del ojo al espejo = personDist = 2 m
  // L_espejo / h_árbol = personDist / (personDist + treeDist)
  const distEyeToVirtual = personDist + treeDist;
  const ratio = personDist / distEyeToVirtual; // 2 / 5 = 0.4
  const minMirrorLength = ratio * treeHeight; // 0.4 * 3 = 1.2 m

  // Altura de los bordes del espejo en la pared
  // Rayo a la copa del árbol (y = treeHeight = 3 m):
  // y_mirror_top = eyeHeight + ratio * (treeHeight - eyeHeight) = 1.6 + 0.4 * (3 - 1.6) = 1.6 + 0.56 = 2.16 m
  const mirrorTopY = eyeHeight + ratio * (treeHeight - eyeHeight);
  // Rayo a la base del árbol (y = 0 m):
  // y_mirror_bottom = eyeHeight + ratio * (0 - eyeHeight) = 1.6 + 0.4 * (-1.6) = 1.6 - 0.64 = 0.96 m
  const mirrorBottomY = eyeHeight + ratio * (0 - eyeHeight);
  const mirrorCalculatedLen = mirrorTopY - mirrorBottomY; // 2.16 - 0.96 = 1.20 m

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
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#040714' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#091326' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Sistema de Coordenadas:
    // El espejo está en X = 0 (en el canvas ubicado a ~42% del ancho).
    // A la izquierda de la pared está el espacio virtual (imagen virtual del árbol).
    // A la derecha de la pared está el espacio real (persona a 2m, árbol a 3m).
    const groundY = height * 0.82;
    const mirrorWallX = width * 0.44;

    // Escala espacial: Rango X de -4m (virtual) a +4.5m (real)
    const xMinPhys = -4.0;
    const xMaxPhys = 4.2;
    const yMaxPhys = 3.6;

    const toPxX = (xMeters: number) => mirrorWallX + (xMeters / (xMaxPhys - xMinPhys)) * (width * 0.88);
    const toPxY = (yMeters: number) => groundY - (yMeters / yMaxPhys) * (groundY - 35);

    const groundPxY = groundY;
    const wallPxX = mirrorWallX;
    const personPxX = toPxX(personDist);
    const treePxX = toPxX(treeDist);
    const virtualTreePxX = toPxX(-treeDist);

    // 1. Suelo
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, groundPxY, width, height - groundPxY);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, groundPxY);
    ctx.lineTo(width, groundPxY);
    ctx.stroke();

    // Pared vertical donde cuelga el espejo
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wallPxX, 20);
    ctx.lineTo(wallPxX, groundPxY);
    ctx.stroke();

    // Reverso opaco de la pared (rayado hacia la izquierda)
    ctx.strokeStyle = 'rgba(71, 85, 105, 0.4)';
    ctx.lineWidth = 1;
    for (let y = 30; y < groundPxY; y += 14) {
      ctx.beginPath();
      ctx.moveTo(wallPxX, y);
      ctx.lineTo(wallPxX - 10, y + 10);
      ctx.stroke();
    }

    // 2. Dibujar Árbol Real Botánico de Alta Fidelidad (en X = treeDist)
    const drawRealisticTree = (xPx: number, isVirtual = false) => {
      ctx.save();
      const alpha = isVirtual ? 0.35 : 1.0;
      ctx.globalAlpha = alpha;

      const treeTopPxY = toPxY(treeHeight);
      const treeTotalPxH = groundPxY - treeTopPxY;
      const scale = treeTotalPxH / 140;

      // Tronco leñoso
      const trunkW = 14 * scale;
      const trunkH = 26 * scale;
      const trunkY = groundPxY - trunkH;

      const trunkGrad = ctx.createLinearGradient(xPx - trunkW / 2, 0, xPx + trunkW / 2, 0);
      trunkGrad.addColorStop(0, '#3e1c08');
      trunkGrad.addColorStop(0.5, '#78350f');
      trunkGrad.addColorStop(1, '#2c1204');
      ctx.fillStyle = trunkGrad;
      ctx.fillRect(xPx - trunkW / 2, trunkY - 10 * scale, trunkW, trunkH + 10 * scale);

      // Follaje de pino en 5 niveles orgánicos
      const foliageBaseY = groundPxY - trunkH + 4 * scale;
      const foliageTotalH = treeTotalPxH - trunkH;
      const tiers = 5;
      const tierH = foliageTotalH / tiers;

      for (let t = 0; t < tiers; t++) {
        const yBottom = foliageBaseY - t * tierH * 0.88;
        const yTop = yBottom - tierH * 1.35;
        const tierMaxW = (44 - t * 6.5) * scale;

        const pineGrad = ctx.createRadialGradient(xPx, yBottom - tierH * 0.5, tierMaxW * 0.2, xPx, yBottom, tierMaxW);
        pineGrad.addColorStop(0, '#047857');
        pineGrad.addColorStop(0.7, '#059669');
        pineGrad.addColorStop(1, '#064e3b');

        ctx.fillStyle = pineGrad;
        ctx.beginPath();
        ctx.moveTo(xPx, yTop);

        const notches = 4;
        for (let n = 1; n <= notches; n++) {
          const ny = yTop + (yBottom - yTop) * (n / notches);
          const nx = xPx + tierMaxW * (n / notches);
          const dentY = ny - tierH * 0.12;
          const dentX = nx - tierMaxW * 0.16;
          ctx.quadraticCurveTo(nx - tierMaxW * 0.05, ny - tierH * 0.08, nx, ny);
          if (n < notches) ctx.lineTo(dentX, dentY);
        }

        ctx.quadraticCurveTo(xPx, yBottom + tierH * 0.15, xPx - tierMaxW, yBottom);

        for (let n = notches - 1; n >= 1; n--) {
          const ny = yTop + (yBottom - yTop) * (n / notches);
          const nx = xPx - tierMaxW * (n / notches);
          const dentY = ny - tierH * 0.12;
          const dentX = nx + tierMaxW * 0.16;
          ctx.lineTo(dentX, dentY);
          ctx.quadraticCurveTo(nx + tierMaxW * 0.05, ny - tierH * 0.08, nx, ny);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    // Árbol Real
    drawRealisticTree(treePxX, false);

    // Imagen Virtual del Árbol (detrás del espejo, translúcida)
    drawRealisticTree(virtualTreePxX, true);

    // Etiqueta del árbol virtual
    ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText("Imagen Virtual del Árbol (3m)", virtualTreePxX, toPxY(treeHeight) - 14);
    ctx.font = '9px monospace';
    ctx.fillText("(Detrás del espejo)", virtualTreePxX, toPxY(treeHeight) - 2);

    // Etiqueta del árbol real
    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Árbol Real (h = ${treeHeight.toFixed(1)}m)`, treePxX, toPxY(treeHeight) - 12);

    // 3. Dibujar a la Persona Observadora (en X = personDist, mirando hacia la izquierda hacia el espejo)
    const personEyePxX = personPxX;
    const personEyePxY = toPxY(eyeHeight);

    const drawPerson = () => {
      ctx.save();
      // Sombra
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.ellipse(personPxX, groundPxY, 14, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Piernas y pantalones
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(personPxX - 3, groundPxY);
      ctx.lineTo(personPxX - 2, toPxY(0.85));
      ctx.moveTo(personPxX + 3, groundPxY);
      ctx.lineTo(personPxX + 1, toPxY(0.85));
      ctx.stroke();

      // Torso
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.roundRect(personPxX - 7, toPxY(1.45), 14, toPxY(0.85) - toPxY(1.45), 3);
      ctx.fill();

      // Cabeza
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(personPxX, toPxY(1.62), 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Ojo mirando hacia el espejo (hacia la izquierda -X)
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(personPxX - 4, personEyePxY, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Cabello
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.arc(personPxX, toPxY(1.64), 7, -Math.PI * 0.8, Math.PI * 0.2);
      ctx.fill();

      ctx.restore();
    };

    drawPerson();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Persona (Ojo a 1.6m)', personPxX, toPxY(1.8) - 4);

    // 4. Trazado de Rayos Visuales hacia el Espejo
    // Puntos límite del espejo
    const mTopPxY = toPxY(mirrorTopY);
    const mBottomPxY = toPxY(mirrorBottomY);

    // Rayos virtuales (prolongaciones punteadas desde el espejo hasta la imagen virtual detrás de la pared)
    const virtualTopPxY = toPxY(treeHeight);
    const virtualBasePxY = groundPxY;

    ctx.save();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);

    // Rayo virtual hacia la copa
    ctx.beginPath();
    ctx.moveTo(wallPxX, mTopPxY);
    ctx.lineTo(virtualTreePxX, virtualTopPxY);
    ctx.stroke();

    // Rayo virtual hacia la base
    ctx.beginPath();
    ctx.moveTo(wallPxX, mBottomPxY);
    ctx.lineTo(virtualTreePxX, virtualBasePxY);
    ctx.stroke();
    ctx.restore();

    // Rayos reales reflejados (desde el árbol real hacia el espejo)
    ctx.save();
    ctx.strokeStyle = isDark ? '#facc15' : '#b45309';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 6;

    // Rayo desde la copa del árbol real hasta el borde superior del espejo
    ctx.beginPath();
    ctx.moveTo(treePxX, toPxY(treeHeight));
    ctx.lineTo(wallPxX, mTopPxY);
    ctx.stroke();

    // Rayo desde la base del árbol real hasta el borde inferior del espejo
    ctx.beginPath();
    ctx.moveTo(treePxX, groundPxY);
    ctx.lineTo(wallPxX, mBottomPxY);
    ctx.stroke();

    // Rayos desde el espejo hasta el ojo del observador
    ctx.beginPath();
    ctx.moveTo(wallPxX, mTopPxY);
    ctx.lineTo(personEyePxX - 4, personEyePxY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(wallPxX, mBottomPxY);
    ctx.lineTo(personEyePxX - 4, personEyePxY);
    ctx.stroke();
    ctx.restore();

    // 5. Dibujar la porción MÍNIMA útil del espejo plano en la pared
    ctx.save();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 6;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(wallPxX, mTopPxY);
    ctx.lineTo(wallPxX, mBottomPxY);
    ctx.stroke();
    ctx.restore();

    // Cota del espejo con corchete y valor oficial
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.5;
    const bracketX = wallPxX - 16;
    ctx.beginPath();
    ctx.moveTo(bracketX, mTopPxY);
    ctx.lineTo(bracketX - 6, mTopPxY);
    ctx.lineTo(bracketX - 6, mBottomPxY);
    ctx.lineTo(bracketX, mBottomPxY);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`L_mín = ${minMirrorLength.toFixed(2)} m`, bracketX - 10, (mTopPxY + mBottomPxY) / 2 + 4);

    // 6. Cotas de distancia en el piso
    const drawDimH = (x1: number, x2: number, y: number, text: string, color = '#94a3b8') => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.moveTo(x1, y - 4);
      ctx.lineTo(x1, y + 4);
      ctx.moveTo(x2, y - 4);
      ctx.lineTo(x2, y + 4);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(text, (x1 + x2) / 2, y + 14);
      ctx.restore();
    };

    drawDimH(wallPxX, personPxX, groundPxY + 18, `2 m (Persona)`, '#38bdf8');
    drawDimH(personPxX, treePxX, groundPxY + 18, `1 m`, '#f59e0b');
    drawDimH(wallPxX, treePxX, groundPxY + 38, `3 m (Árbol al Espejo)`, '#34d399');
    drawDimH(virtualTreePxX, wallPxX, groundPxY + 18, `3 m (Imagen Virtual)`, 'rgba(56, 189, 248, 0.6)');
  }, [personDist, treeDistBehind, treeHeight, minMirrorLength, mirrorTopY, mirrorBottomY, isDark, resizeTick]);
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 overflow-hidden my-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-sky-700 dark:text-cyan-400">
            <Ruler className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Espejo Plano y Campo Visual: Persona y Árbol de 3 m
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-sky-700 dark:text-cyan-300 border border-cyan-500/30">
                Semejanza de Triángulos: L_mín = 1,2 m
              </span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              El observador ve la imagen virtual del árbol completa mediante el cono de rayos que incide en el espejo.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-sky-700 dark:text-cyan-300 text-xs font-mono font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" /> Longitud exacta requerida: 1,20 m
        </div>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#030712] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controles Interactivos */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        {/* Slider de distancia de la persona al espejo */}
        <div className="flex-1 min-w-[200px] flex items-center gap-2">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">Persona-Espejo:</span>
          <input
            type="range"
            min="1.0"
            max="3.0"
            step="0.1"
            value={personDist}
            onChange={(e) => setPersonDist(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-xs font-mono text-sky-700 dark:text-cyan-300 font-bold min-w-[36px] text-right">
            {personDist.toFixed(1)}m
          </span>
        </div>

        {/* Slider de distancia del árbol detrás de la persona */}
        <div className="flex-1 min-w-[200px] flex items-center gap-2">
          <span className="text-xs font-mono text-slate-600 dark:text-slate-400">Persona-Árbol:</span>
          <input
            type="range"
            min="0.5"
            max="2.5"
            step="0.1"
            value={treeDistBehind}
            onChange={(e) => setTreeDistBehind(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
          />
          <span className="text-xs font-mono text-amber-700 dark:text-amber-300 font-bold min-w-[36px] text-right">
            {treeDistBehind.toFixed(1)}m
          </span>
        </div>

        {/* Botones de acción y salto a valores oficiales */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setPersonDist(2.0);
              setTreeDistBehind(1.0);
              setTreeHeight(3.0);
            }}
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Saltar a configuración oficial del problema (L = 1,20 m)"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Saltar a Configuración Oficial (L = 1,20 m)</span>
          </button>
          <button
            onClick={() => {
              setPersonDist(2.0);
              setTreeDistBehind(1.0);
              setTreeHeight(3.0);
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Restablecer valores iniciales (2 m, 1 m, 3 m)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Telemetría y deducción analítica */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Dist. Ojo - Imagen</span>
          <span className="text-sm font-bold text-sky-700 dark:text-sky-400">d = 2m + 3m = 5 m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Relación Semejanza</span>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-300">2m / 5m = 0,40</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Longitud Mínima</span>
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">L = 0,40 · 3m = {minMirrorLength.toFixed(2)} m</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-center">
          <span className="block text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-wider">Cota en Pared</span>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200">De 0,96m a 2,16m</span>
        </div>
      </div>
    </div>
  );
};
