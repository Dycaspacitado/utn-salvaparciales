import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DarkChamberSimulationConfig } from '@/types/exercise';
import { Sparkles, RotateCcw, Eye, Info } from 'lucide-react';

interface DarkChamberCanvasProps {
  config: DarkChamberSimulationConfig;
}

export const DarkChamberCanvas: React.FC<DarkChamberCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Estados interactivos
  const [treeHeight, setTreeHeight] = useState<number>(config.treeHeight || 1.8);
  const [distanceToWall, setDistanceToWall] = useState<number>(config.objectDistance || config.distanceToWall || 12);
  const [chamberDepth, setChamberDepth] = useState<number>(config.chamberDepth || 3);

  // Cálculo físico: h' = (h * d') / d
  const hPrime = (treeHeight * chamberDepth) / distanceToWall;

  const handleReset = () => {
    setTreeHeight(config.treeHeight || 1.8);
    setDistanceToWall(config.objectDistance || config.distanceToWall || 12);
    setChamberDepth(config.chamberDepth || 3);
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

    // Fondo oscuro de laboratorio
    ctx.fillStyle = isDark ? '#060a14' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Piso / Suelo horizontal
    const groundY = height * 0.75;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Posición X de la pared con el orificio (apertura)
    const isCompact = width < 420;
    const wallX = isCompact ? width * 0.54 : width * 0.62;
    const holeY = groundY - 60; // Altura del orificio respecto al suelo
    const chamberBackX = wallX + (isCompact ? width * 0.24 : Math.min(width * 0.3, 160));

    // Escala vertical visual (píxeles por metro)
    const scaleY = (height * 0.5) / 2.5;

    // Posición X del arbolito de Navidad
    const treeX = Math.max(isCompact ? 34 : 45, wallX - (distanceToWall / 14) * (wallX - (isCompact ? 42 : 60)));
    const treePxHeight = treeHeight * scaleY;
    const treeTopY = groundY - treePxHeight;

    // 1. Cuarto Oscuro (Interior sombreado e iluminado)
    ctx.fillStyle = '#02040a';
    ctx.fillRect(wallX, groundY - 140, chamberBackX - wallX, 140);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    // Pared con orificio
    ctx.beginPath();
    ctx.moveTo(wallX, groundY - 150);
    ctx.lineTo(wallX, holeY - 4);
    ctx.moveTo(wallX, holeY + 4);
    ctx.lineTo(wallX, groundY);
    ctx.stroke();

    // Orificio iluminado
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(wallX, holeY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Techo y pared de fondo del cuarto oscuro
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wallX, groundY - 140);
    ctx.lineTo(chamberBackX, groundY - 140);
    ctx.lineTo(chamberBackX, groundY);
    ctx.stroke();

    // Etiqueta del cuarto oscuro
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = isCompact ? 'bold 9px monospace' : 'bold 10px monospace';
    ctx.textAlign = 'center';
    const cuLabel = isCompact ? 'CUARTO' : 'CUARTO OSCURO';
    const cuTw = ctx.measureText(cuLabel).width;
    const cuCx = Math.max(cuTw / 2 + 6, Math.min(width - cuTw / 2 - 6, (wallX + chamberBackX) / 2));
    ctx.fillText(cuLabel, cuCx, groundY - 148);
    ctx.font = '9px monospace';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`(d' = ${chamberDepth}m)`, (wallX + chamberBackX) / 2, groundY - 10);

    // 2. Trazado de Rayos Rectilíneos pasando por el orificio
    // Rayo 1: Desde la cúspide (estrella) del arbolito hacia la pared del fondo
    // Pendiente m1 = (holeY - treeTopY) / (wallX - treeX)
    const m1 = (holeY - treeTopY) / (wallX - treeX);
    const imgBottomY = holeY + m1 * (chamberBackX - wallX);

    // Rayo 2: Desde la base del arbolito hacia la pared del fondo
    const m2 = (holeY - groundY) / (wallX - treeX);
    const imgTopY = holeY + m2 * (chamberBackX - wallX);

    // Rayo láser ámbar desde la estrella superior
    ctx.save();
    ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.lineWidth = 1.5;
    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(treeX, treeTopY);
    ctx.lineTo(wallX, holeY);
    ctx.lineTo(chamberBackX, imgBottomY);
    ctx.stroke();

    // Rayo láser cian desde la base
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.moveTo(treeX, groundY);
    ctx.lineTo(wallX, holeY);
    ctx.lineTo(chamberBackX, imgTopY);
    ctx.stroke();
    ctx.restore();

    // 3. Dibujar el Arbolito de Navidad Iluminado de Alta Fidelidad
    const drawChristmasTree = (x: number, base: number, hPx: number, isInverted = false) => {
      ctx.save();
      const dir = isInverted ? -1 : 1;
      const scale = hPx / 130;

      // Soporte de base (maceta o pie de hierro forjado)
      const potW = 20 * scale;
      const potH = 10 * scale;
      const potTopY = base - potH * dir;

      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - potW / 2, base);
      ctx.lineTo(x + potW / 2, base);
      ctx.lineTo(x + (potW * 0.35), potTopY);
      ctx.lineTo(x - (potW * 0.35), potTopY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Alturas de tronco y follaje
      const trunkW = 12 * scale;
      const trunkVisibleH = 12 * scale;
      const trunkOverlap = 14 * scale; // penetración dentro del follaje para asegurar contacto total
      const foliageBaseY = potTopY - trunkVisibleH * dir;

      // Dibujar Tronco que conecta firmemente maceta y follaje (sin separación)
      const trunkY1 = potTopY + (2 * scale * dir); // un poco dentro de la maceta
      const trunkY2 = foliageBaseY - (trunkOverlap * dir); // bien adentro de las ramas de pino

      const trunkTop = Math.min(trunkY1, trunkY2);
      const trunkBottom = Math.max(trunkY1, trunkY2);
      const trunkHeight = trunkBottom - trunkTop;

      const trunkGrad = ctx.createLinearGradient(x - trunkW / 2, 0, x + trunkW / 2, 0);
      trunkGrad.addColorStop(0, '#3e1c08');
      trunkGrad.addColorStop(0.4, '#78350f');
      trunkGrad.addColorStop(0.8, '#522409');
      trunkGrad.addColorStop(1, '#2c1204');
      ctx.fillStyle = trunkGrad;
      ctx.fillRect(x - trunkW / 2, trunkTop, trunkW, trunkHeight);

      // Follaje de Pino en 5 capas con agujas orgánicas
      const foliageTotalH = hPx - potH - trunkVisibleH;
      const tiers = 5;
      const tierH = foliageTotalH / tiers;

      for (let t = 0; t < tiers; t++) {
        const tProgress = t / (tiers - 1);
        const yBottom = foliageBaseY - (t * tierH * 0.88 * dir);
        const yTop = yBottom - (tierH * 1.35 * dir);
        const tierMaxW = (48 - t * 7.5) * scale;

        // Gradiente de pino por nivel (sombra interior oscura a verde esmeralda exterior)
        const pineGrad = ctx.createRadialGradient(x, yBottom - (tierH * 0.5 * dir), tierMaxW * 0.2, x, yBottom, tierMaxW);
        if (t === 0) {
          pineGrad.addColorStop(0, '#064e3b');
          pineGrad.addColorStop(0.6, '#047857');
          pineGrad.addColorStop(1, '#022c22');
        } else if (t < 3) {
          pineGrad.addColorStop(0, '#047857');
          pineGrad.addColorStop(0.7, '#059669');
          pineGrad.addColorStop(1, '#064e3b');
        } else {
          pineGrad.addColorStop(0, '#10b981');
          pineGrad.addColorStop(0.7, '#059669');
          pineGrad.addColorStop(1, '#047857');
        }

        ctx.fillStyle = pineGrad;
        ctx.beginPath();
        // Cúspide del nivel
        ctx.moveTo(x, yTop);

        // Lado derecho con muescas de agujas de pino
        const notches = 4;
        for (let n = 1; n <= notches; n++) {
          const ny = yTop + ((yBottom - yTop) * (n / notches));
          const nx = x + (tierMaxW * (n / notches));
          const dentY = ny - (tierH * 0.12 * dir);
          const dentX = nx - (tierMaxW * 0.16);
          ctx.quadraticCurveTo(nx - (tierMaxW * 0.05), ny - (tierH * 0.08 * dir), nx, ny);
          if (n < notches) {
            ctx.lineTo(dentX, dentY);
          }
        }

        // Base curva del nivel
        ctx.quadraticCurveTo(x, yBottom + (tierH * 0.15 * dir), x - tierMaxW, yBottom);

        // Lado izquierdo con muescas simétricas
        for (let n = notches - 1; n >= 1; n--) {
          const ny = yTop + ((yBottom - yTop) * (n / notches));
          const nx = x - (tierMaxW * (n / notches));
          const dentY = ny - (tierH * 0.12 * dir);
          const dentX = nx + (tierMaxW * 0.16);
          ctx.lineTo(dentX, dentY);
          ctx.quadraticCurveTo(nx + (tierMaxW * 0.05), ny - (tierH * 0.08 * dir), nx, ny);
        }
        ctx.closePath();
        ctx.fill();

        // Borde fino de agujas
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Guirnalda dorada serpenteante
        ctx.save();
        ctx.strokeStyle = isDark ? '#fef08a' : '#b45309';
        ctx.lineWidth = 1.2 * scale;
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 4;
        ctx.beginPath();
        const garlandY = yBottom - (tierH * 0.3 * dir);
        ctx.moveTo(x - tierMaxW * 0.75, garlandY - (4 * dir * scale));
        ctx.quadraticCurveTo(x, garlandY + (8 * dir * scale), x + tierMaxW * 0.75, garlandY - (4 * dir * scale));
        ctx.stroke();
        ctx.restore();

        // Esferas y adornos navideños con reflejo especular 3D
        const ornamentColors = ['#ef4444', '#38bdf8', '#fbbf24', '#c084fc', '#ec4899'];
        const numOrnaments = 3;
        for (let o = 0; o < numOrnaments; o++) {
          const oxRatio = (o - 1) * 0.55;
          const ox = x + oxRatio * tierMaxW * 0.65;
          const oy = yBottom - (tierH * 0.22 * dir);
          const oRadius = (3.2 - t * 0.35) * scale;
          const oColor = ornamentColors[(t * 2 + o) % ornamentColors.length];

          // Sombra/cuerpo de la esfera
          const bGrad = ctx.createRadialGradient(ox - oRadius * 0.3, oy - oRadius * 0.3 * dir, oRadius * 0.1, ox, oy, oRadius);
          bGrad.addColorStop(0, '#ffffff');
          bGrad.addColorStop(0.3, oColor);
          bGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');

          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.arc(ox, oy, oRadius, 0, Math.PI * 2);
          ctx.fill();

          // Reflejo blanco especular
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath();
          ctx.arc(ox - oRadius * 0.35, oy - oRadius * 0.35 * dir, oRadius * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Estrella de Belén Dorada en la punta (3D con biselado y resplandor)
      const starCenterY = foliageBaseY - (foliageTotalH * 0.98 * dir);
      const starOuterR = 8.5 * scale;
      const starInnerR = 3.8 * scale;

      ctx.save();
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = isInverted ? 6 : 14;

      // Dibujar estrella de 5 puntas
      const drawStarPath = (spikes = 5) => {
        let rot = (Math.PI / 2) * 3;
        let sx = x;
        let sy = starCenterY;
        const step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(x, starCenterY - (starOuterR * dir));
        for (let i = 0; i < spikes; i++) {
          sx = x + Math.cos(rot) * starOuterR;
          sy = starCenterY + Math.sin(rot) * starOuterR * dir;
          ctx.lineTo(sx, sy);
          rot += step;

          sx = x + Math.cos(rot) * starInnerR;
          sy = starCenterY + Math.sin(rot) * starInnerR * dir;
          ctx.lineTo(sx, sy);
          rot += step;
        }
        ctx.lineTo(x, starCenterY - (starOuterR * dir));
        ctx.closePath();
      };

      drawStarPath(5);
      const starGrad = ctx.createRadialGradient(x, starCenterY, starInnerR * 0.5, x, starCenterY, starOuterR);
      starGrad.addColorStop(0, '#fffbeb');
      starGrad.addColorStop(0.5, '#fde047');
      starGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = starGrad;
      ctx.fill();

      // Centro luminoso
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, starCenterY, 2.5 * scale, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      ctx.restore();
    };

    // Dibujar árbol real en el exterior
    drawChristmasTree(treeX, groundY, treePxHeight, false);

    // Etiqueta del árbol exterior
    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.textAlign = 'center';
    const treeLabel = isCompact ? `Árbol (${treeHeight.toFixed(2)} m)` : `Árbol de Navidad (h = ${treeHeight.toFixed(2)} m)`;
    const treeTw = ctx.measureText(treeLabel).width;
    const treeLabelX = Math.max(treeTw / 2 + 8, Math.min(wallX - treeTw / 2 - 6, treeX));
    ctx.fillText(treeLabel, treeLabelX, Math.max(20, treeTopY - 14));

    // Cota de distancia d = 12 m
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(treeX, groundY + 16);
    ctx.lineTo(wallX, groundY + 16);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '10px monospace';
    const dLabel = `d = ${distanceToWall.toFixed(1)} m`;
    const dTw = ctx.measureText(dLabel).width;
    const dCenterX = Math.max(dTw / 2 + 8, Math.min(wallX - dTw / 2 - 4, (treeX + wallX) / 2));
    ctx.fillText(dLabel, dCenterX, groundY + 28);

    // 4. Dibujar Imagen Proyectada Invertida en la pared opuesta del cuarto oscuro
    const imgPxHeight = Math.abs(imgBottomY - imgTopY);
    drawChristmasTree(chamberBackX - 1, imgTopY, imgPxHeight, true);

    // Cota de altura de la imagen proyectada
    ctx.strokeStyle = isDark ? '#f43f5e' : '#e11d48';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(chamberBackX + 6, imgTopY);
    ctx.lineTo(chamberBackX + 6, imgBottomY);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f43f5e' : '#be123c';
    ctx.font = 'bold 10px monospace';
    const hPrimeLabel = `h' = ${(hPrime * 100).toFixed(1)} cm`;
    const hPrimeTw = Math.max(ctx.measureText(hPrimeLabel).width, ctx.measureText('(Invertida)').width);
    if (chamberBackX + 12 + hPrimeTw <= width - 6) {
      ctx.textAlign = 'left';
      ctx.fillText(hPrimeLabel, chamberBackX + 12, (imgTopY + imgBottomY) / 2);
      ctx.font = '9px monospace';
      ctx.fillText('(Invertida)', chamberBackX + 12, (imgTopY + imgBottomY) / 2 + 12);
    } else {
      const belowX = Math.min(width - hPrimeTw / 2 - 8, (wallX + chamberBackX) / 2);
      ctx.textAlign = 'center';
      ctx.fillText(hPrimeLabel, belowX, groundY + 18);
      ctx.font = '9px monospace';
      ctx.fillText('(Invertida)', belowX, groundY + 30);
    }
  }, [treeHeight, distanceToWall, chamberDepth, hPrime, isDark, resizeTick]);
  return (
    <div className="my-6 rounded-3xl bg-white dark:bg-[#060a14] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-amber-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Modelo Didáctico: Cámara Oscura con Árbol Iluminado
            </h4>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Observa cómo los rayos de luz cruzan el orificio formando la imagen invertida del arbolito sobre la pared del cuarto.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 text-xs font-semibold transition-colors"
            title="Saltar directamente a la configuración canónica oficial (h = 1.8 m, d = 12 m, d' = 3 m)"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Saltar a Valores Canónicos (h'=45 cm)</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors"
            title="Restablecer valores originales del enunciado (1.8m, 12m, 3m)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060a14] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Tip explicativo debajo del lienzo (cero superposición) */}
      <div className="mt-3 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-center gap-2">
        <Info className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
        <span>Propagación rectilínea: el rayo de la estrella termina abajo y el de la base arriba</span>
      </div>

      {/* Controles deslizantes y telemetría */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/70">
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Altura del Árbol (h):</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">{treeHeight.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="3.0"
              step="0.1"
              value={treeHeight}
              onChange={(e) => setTreeHeight(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Distancia a la Pared (d):</span>
              <span className="text-sky-700 dark:text-sky-400 font-bold">{distanceToWall.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              step="0.5"
              value={distanceToWall}
              onChange={(e) => setDistanceToWall(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Profundidad del Cuarto (d'):</span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">{chamberDepth.toFixed(1)} m</span>
            </div>
            <input
              type="range"
              min="1.5"
              max="6.0"
              step="0.25"
              value={chamberDepth}
              onChange={(e) => setChamberDepth(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>
        </div>

        {/* Diagnóstico Analítico */}
        <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2.5 text-xs font-mono">
          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Tamaño en Pared (h'):</span>
            <span className="font-bold text-sm text-rose-700 dark:text-rose-400">
              {(hPrime * 100).toFixed(1)} cm ({hPrime.toFixed(3)} m)
            </span>
          </div>

          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Relación Semejanza:</span>
            <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
              h'/h = {(hPrime / treeHeight).toFixed(3)}
            </span>
          </div>

          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Orientación:</span>
            <span className="font-semibold text-purple-700 dark:text-purple-300">
              Invertida verticalmente
            </span>
          </div>

          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Fórmula:</span>
            <span className="font-semibold text-sky-700 dark:text-cyan-300">
              h' = (h · d') / d
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
