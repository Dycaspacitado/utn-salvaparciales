import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclinedPlaneObliqueForceSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface InclinedPlaneObliqueForceCanvasProps {
  config?: InclinedPlaneObliqueForceSimulationConfig;
}

export const InclinedPlaneObliqueForceCanvas: React.FC<InclinedPlaneObliqueForceCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const weightP = config?.weightN ?? 600; // 600 N
  const massKg = weightP / 10; // 60 kg (g = 10 m/s^2)
  const inclineDeg = config?.inclineDeg ?? 37;
  const inclineRad = (inclineDeg * Math.PI) / 180;
  const v0Initial = config?.v0 ?? 5; // 5 m/s hacia abajo de la rampa

  // Selector de vista: Montaje Físico 1:1 vs DCL Canónico Ejes X'-Y'
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');

  // Fuerza interactiva (por defecto 500 N)
  const [forcePull, setForcePull] = useState<number>(config?.forceN ?? 500);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Descomposición analítica en coordenadas de rampa:
  // Eje X' paralelo: positivo hacia ARRIBA de la rampa
  // Eje Y' perpendicular: positivo normal hacia afuera de la rampa
  // Con los valores de la guía: cos 37° = 0,8 y sen 37° = 0,6 (la geometría del dibujo usa el ángulo real)
  const F_paralela = forcePull * 0.8; // 500 * 0,8 = 400 N
  const F_perpendicular = forcePull * 0.6; // 500 * 0,6 = 300 N

  const P_paralela = -weightP * 0.6; // -600 * 0,6 = -360 N (hacia abajo)
  const P_perpendicular = weightP * 0.8; // 600 * 0,8 = 480 N

  // Reacción normal del plano: R_N = P_perp - F_perp = 480 - 300 = 180 N
  const normalRN = Math.max(0, P_perpendicular - F_perpendicular);

  // Aceleración a lo largo de la rampa (+ hacia arriba, - hacia abajo):
  // F_net_x' = F_paralela + P_paralela = 400 - 360 = +40 N => a = 40 / 60 = 2/3 m/s^2
  const netForceParallel = F_paralela + P_paralela;
  const accelParallel = netForceParallel / massKg; // m/s^2

  // Cinemática a lo largo de la rampa (s = 0 en t = 0, bajando con v = -v0Initial):
  // v(t) = -v0Initial + accelParallel * t
  // s(t) = -v0Initial * t + 0.5 * accelParallel * t^2
  const currentVel = -v0Initial + accelParallel * simTime;
  const currentDisp = -v0Initial * simTime + 0.5 * accelParallel * simTime * simTime;

  // Loop de simulación
  useEffect(() => {
    let animId: number;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= 10.0) {
            setIsPlaying(false);
            return 10.0;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Dibujado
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

    // Fondo
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1
      // =======================================================================
      const groundY = height - 55;
      const rampMaxH = Math.min(height * 0.58, 280, (width - 120) * Math.tan(inclineRad));
      const rampLength = rampMaxH / Math.sin(inclineRad);
      const rampOriginX = 50;
      const rampOriginY = groundY;

      const rampTopX = rampOriginX + rampLength * Math.cos(inclineRad);
      const rampTopY = groundY - rampMaxH;

      // Rampa (triángulo con sombreado de suelo)
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(rampOriginX, rampOriginY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX, rampOriginY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Suelo horizontal bajo la rampa
      drawSurfaceWithHatching(ctx, 30, rampOriginY, width - 30, isDark);

      // Arco de inclinación de 37° de la rampa
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(rampOriginX, rampOriginY, 40, 0, -inclineRad, true);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('37°', rampOriginX + 48, rampOriginY - 14);

      // =======================================================================
      // BLOQUE DESLIZANTE
      // =======================================================================
      const baseRampDist = rampLength * 0.50;
      const scalePx = 14;
      const blockDistAlongRamp = Math.max(40, Math.min(rampLength - 45, baseRampDist + currentDisp * scalePx));

      const blockBaseCenterX = rampOriginX + blockDistAlongRamp * Math.cos(inclineRad);
      const blockBaseCenterY = rampOriginY - blockDistAlongRamp * Math.sin(inclineRad);

      const blockW = 60;
      const blockH = 40;

      ctx.save();
      // Trasladar y rotar según el plano inclinado
      ctx.translate(blockBaseCenterX, blockBaseCenterY);
      ctx.rotate(-inclineRad);

      // Bloque apoyado sobre la superficie
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-blockW / 2, -blockH, blockW, blockH, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m = 60 kg', 0, -blockH / 2);

      // Cable tirando hacia arriba del plano con ángulo de 37° respecto del plano
      const cableAngleRelRad = (37 * Math.PI) / 180;
      const cableLen = 78;
      const cableEndX = (blockW / 2) + cableLen * Math.cos(cableAngleRelRad);
      const cableEndY = -blockH / 2 - cableLen * Math.sin(cableAngleRelRad);

      // Línea de referencia paralela a la rampa
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(blockW / 2, -blockH / 2);
      ctx.lineTo(blockW / 2 + 45, -blockH / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arco de 37° relativo a la rampa
      ctx.strokeStyle = '#a855f7';
      ctx.beginPath();
      ctx.arc(blockW / 2, -blockH / 2, 22, 0, -cableAngleRelRad, true);
      ctx.stroke();
      ctx.fillStyle = '#a855f7';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('37°', blockW / 2 + 28, -blockH / 2 - 8);

      // Cable
      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(blockW / 2, -blockH / 2);
      ctx.lineTo(cableEndX, cableEndY);
      ctx.stroke();

      // Vector Fuerza F: Proyección hacia afuera con labelPosition: 'end' y labelOffset: 16
      drawVectorArrow(ctx, blockW / 2, -blockH / 2, cableEndX, cableEndY, '#7c3aed', 'F', {
        lineWidth: 3,
        subLabel: `${forcePull.toFixed(0)} N`,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Vector Normal R_N perpendicular hacia arriba de la rampa
      // Longitud mínima de 50 px, labelPosition: 'end' y labelOffset: 16 (hacia afuera, libre de colisión)
      const rnLen = Math.max(50, (normalRN / 600) * 90);
      drawVectorArrow(ctx, 0, -blockH, 0, -blockH - rnLen, '#2563eb', 'R_N', {
        lineWidth: 2.8,
        subLabel: `${normalRN.toFixed(0)} N`,
        labelPosition: 'end',
        labelOffset: 16,
      });

      ctx.restore();

      // =======================================================================
      // VECTOR PESO P VERTICAL (Nace en cara inferior del bloque)
      // =======================================================================
      drawVectorArrow(ctx, blockBaseCenterX, blockBaseCenterY, blockBaseCenterX, blockBaseCenterY + 68, '#dc2626', 'P', {
        lineWidth: 3,
        subLabel: `${weightP} N`,
        labelPosition: 'below',
        labelOffset: 14,
      });

      // =======================================================================
      // INDICADOR CINEMÁTICO DE ACELERACIÓN FLOTANTE (DESACOPLADO DE LAS FUERZAS)
      // La aceleración NO es una fuerza. Flota paralelo a la rampa por delante del bloque.
      // =======================================================================
      const hOff = 22; // Distancia perpendicular sobre la superficie de la rampa
      if (Math.abs(accelParallel) > 0.05) {
        const isUphill = accelParallel > 0;
        const aLen = 46;
        let sStart: number;
        let sEnd: number;

        if (isUphill) {
          sStart = Math.min(rampLength - aLen - 15, blockDistAlongRamp + blockW / 2 + 25);
          sEnd = sStart + aLen;
        } else {
          sStart = Math.max(aLen + 15, blockDistAlongRamp - blockW / 2 - 25);
          sEnd = sStart - aLen;
        }

        const aX1 = rampOriginX + sStart * Math.cos(inclineRad) - hOff * Math.sin(inclineRad);
        const aY1 = rampOriginY - sStart * Math.sin(inclineRad) - hOff * Math.cos(inclineRad);
        const aX2 = rampOriginX + sEnd * Math.cos(inclineRad) - hOff * Math.sin(inclineRad);
        const aY2 = rampOriginY - sEnd * Math.sin(inclineRad) - hOff * Math.cos(inclineRad);

        const aLabel = `a = ${Math.abs(accelParallel).toFixed(2)} m/s² ${isUphill ? '(Sube)' : '(Baja)'}`;
        drawVectorArrow(ctx, aX1, aY1, aX2, aY2, '#10b981', aLabel, {
          lineWidth: 3,
          labelPosition: 'above',
          labelOffset: 12,
        });
      } else {
        // Preset MRU: a = 0 (Velocidad Constante)
        const sBadge = Math.min(rampLength - 65, blockDistAlongRamp + blockW / 2 + 50);
        const bX = rampOriginX + sBadge * Math.cos(inclineRad) - hOff * Math.sin(inclineRad);
        const bY = rampOriginY - sBadge * Math.sin(inclineRad) - hOff * Math.cos(inclineRad);

        ctx.save();
        ctx.font = 'bold 10px "JetBrains Mono", ui-monospace, monospace';
        const badgeText = 'MRU: a = 0 (Velocidad Constante)';
        const bMetrics = ctx.measureText(badgeText);
        const bw = bMetrics.width + 16;
        const bh = 22;

        ctx.fillStyle = isDark ? 'rgba(6, 78, 59, 0.92)' : 'rgba(236, 253, 245, 0.96)';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(bX - bw / 2, bY - bh / 2, bw, bh, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#6ee7b7' : '#047857';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, bX, bY);
        ctx.restore();
      }
    } else {
      // =======================================================================
      // MODO 2: DCL CANÓNICO EJES X'-Y' (FRBA FÍSICA I)
      // =======================================================================
      const dclCenterX = showHud && width >= 640 ? width * 0.38 : width * 0.48;
      const dclCenterY = height * 0.52;
      const scale = 0.22; // px por Newton

      // 1. Ejes Cartesianos Inclinados Ortogonales a 37°
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 4]);

      // Eje X' (-X' a +X')
      const xLenPos = 210;
      const xLenNeg = 170;
      ctx.beginPath();
      ctx.moveTo(dclCenterX - xLenNeg * Math.cos(inclineRad), dclCenterY + xLenNeg * Math.sin(inclineRad));
      ctx.lineTo(dclCenterX + xLenPos * Math.cos(inclineRad), dclCenterY - xLenPos * Math.sin(inclineRad));
      ctx.stroke();

      // Eje Y' (-Y' a +Y')
      const yLenPos = 170;
      const yLenNeg = 160;
      ctx.beginPath();
      ctx.moveTo(dclCenterX + yLenNeg * Math.sin(inclineRad), dclCenterY + yLenNeg * Math.cos(inclineRad));
      ctx.lineTo(dclCenterX - yLenPos * Math.sin(inclineRad), dclCenterY - yLenPos * Math.cos(inclineRad));
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulos de ejes
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.textAlign = 'left';
      ctx.fillText("+X' (Rampa ↑)", dclCenterX + (xLenPos + 6) * Math.cos(inclineRad), dclCenterY - (xLenPos + 6) * Math.sin(inclineRad));
      ctx.textAlign = 'right';
      ctx.fillText("-X' (Rampa ↓)", dclCenterX - (xLenNeg + 6) * Math.cos(inclineRad), dclCenterY + (xLenNeg + 6) * Math.sin(inclineRad));

      ctx.textAlign = 'center';
      ctx.fillText("+Y' (Normal ⊥)", dclCenterX - (yLenPos + 14) * Math.sin(inclineRad), dclCenterY - (yLenPos + 14) * Math.cos(inclineRad));
      ctx.fillText("-Y'", dclCenterX + (yLenNeg + 14) * Math.sin(inclineRad), dclCenterY + (yLenNeg + 14) * Math.cos(inclineRad));

      // Referencia horizontal tenue y arco de inclinación de 37° respecto a la horizontal
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(dclCenterX - 80, dclCenterY);
      ctx.lineTo(dclCenterX + 100, dclCenterY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arco 37° entre horizontal y +X'
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 45, 0, -inclineRad, true);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('37°', dclCenterX + 50, dclCenterY - 14);

      // 2. Bloque en el origen del DCL
      ctx.save();
      ctx.translate(dclCenterX, dclCenterY);
      ctx.rotate(-inclineRad);
      ctx.fillStyle = isDark ? 'rgba(51, 65, 85, 0.45)' : 'rgba(203, 213, 225, 0.4)';
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-24, -16, 48, 32, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Origen puntual
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // 3. VECTORES DE FUERZAS EN DCL:
      // A) Normal R_N sobre +Y'
      const rnDclLen = Math.max(45, normalRN * scale);
      const rnTipX = dclCenterX - rnDclLen * Math.sin(inclineRad);
      const rnTipY = dclCenterY - rnDclLen * Math.cos(inclineRad);
      drawVectorArrow(ctx, dclCenterX, dclCenterY, rnTipX, rnTipY, '#2563eb', 'R_N', {
        lineWidth: 3,
        subLabel: `${normalRN.toFixed(0)} N`,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // B) Fuerza F a 37° respecto a +X' (74° total respecto de horizontal)
      const cableDclAngle = 2 * inclineRad; // 74°
      const fDclLen = forcePull * scale;
      const fTipX = dclCenterX + fDclLen * Math.cos(cableDclAngle);
      const fTipY = dclCenterY - fDclLen * Math.sin(cableDclAngle);

      if (forcePull > 10) {
        // Vector F
        drawVectorArrow(ctx, dclCenterX, dclCenterY, fTipX, fTipY, '#7c3aed', 'F', {
          lineWidth: 3.2,
          subLabel: `${forcePull.toFixed(0)} N`,
          labelPosition: 'end',
          labelOffset: 16,
        });

        // Componente F_x' a lo largo de +X'
        const fxLen = F_paralela * scale;
        const fxTipX = dclCenterX + fxLen * Math.cos(inclineRad);
        const fxTipY = dclCenterY - fxLen * Math.sin(inclineRad);
        drawVectorArrow(ctx, dclCenterX, dclCenterY, fxTipX, fxTipY, '#a855f7', "F_x'", {
          lineWidth: 2.2,
          subLabel: `${F_paralela.toFixed(0)} N`,
          labelPosition: 'end',
          labelOffset: 16,
        });

        // Línea de proyección desde F hasta F_x'
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(fTipX, fTipY);
        ctx.lineTo(fxTipX, fxTipY);
        ctx.stroke();

        // Componente F_y' proyectada sobre +Y'
        const fyLen = F_perpendicular * scale;
        const fyTipX = dclCenterX - fyLen * Math.sin(inclineRad);
        const fyTipY = dclCenterY - fyLen * Math.cos(inclineRad);

        // Línea de proyección desde F hasta +Y'
        ctx.beginPath();
        ctx.moveTo(fTipX, fTipY);
        ctx.lineTo(fyTipX, fyTipY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Rótulo/indicador de F_y' en el cateto del triángulo de descomposición
        const midTriangleX = (fTipX + fxTipX) / 2;
        const midTriangleY = (fTipY + fxTipY) / 2;
        ctx.fillStyle = '#9333ea';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`F_y' = ${F_perpendicular.toFixed(0)} N`, midTriangleX + 6, midTriangleY);

        // Arco de 37° entre +X' y F
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(dclCenterX, dclCenterY, 32, -inclineRad, -cableDclAngle, true);
        ctx.stroke();
        ctx.fillStyle = '#a855f7';
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.fillText('37°', dclCenterX + 36 * Math.cos(1.5 * inclineRad), dclCenterY - 36 * Math.sin(1.5 * inclineRad));
      }

      // C) Peso P vertical hacia abajo y sus componentes
      const pDclLen = weightP * scale;
      const pTipX = dclCenterX;
      const pTipY = dclCenterY + pDclLen;

      // Componente P_x' a lo largo de -X'
      const pxLen = Math.abs(P_paralela) * scale;
      const pxTipX = dclCenterX - pxLen * Math.cos(inclineRad);
      const pxTipY = dclCenterY + pxLen * Math.sin(inclineRad);
      drawVectorArrow(ctx, dclCenterX, dclCenterY, pxTipX, pxTipY, '#ef4444', "P_x'", {
        lineWidth: 2.2,
        subLabel: `${Math.abs(P_paralela).toFixed(0)} N`,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Componente P_y' a lo largo de -Y'
      const pyLen = P_perpendicular * scale;
      const pyTipX = dclCenterX + pyLen * Math.sin(inclineRad);
      const pyTipY = dclCenterY + pyLen * Math.cos(inclineRad);
      drawVectorArrow(ctx, dclCenterX, dclCenterY, pyTipX, pyTipY, '#f87171', "P_y'", {
        lineWidth: 2.2,
        subLabel: `${P_perpendicular.toFixed(0)} N`,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Líneas de descomposición de P
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pTipX, pTipY);
      ctx.lineTo(pxTipX, pxTipY);
      ctx.moveTo(pTipX, pTipY);
      ctx.lineTo(pyTipX, pyTipY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Vector Peso P vertical
      drawVectorArrow(ctx, dclCenterX, dclCenterY, pTipX, pTipY, '#dc2626', 'P', {
        lineWidth: 3.2,
        subLabel: `${weightP} N`,
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Arco de 37° entre -Y' y P vertical
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 34, Math.PI / 2 - inclineRad, Math.PI / 2, false);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('37°', dclCenterX + 12, dclCenterY + 44);

      // D) Indicador de Aceleración a lo largo de +X' (flotante paralelo)
      const aDclOffsetDist = 38;
      const aDclStartX = dclCenterX - aDclOffsetDist * Math.sin(inclineRad);
      const aDclStartY = dclCenterY - aDclOffsetDist * Math.cos(inclineRad);

      if (Math.abs(accelParallel) > 0.05) {
        const isUp = accelParallel > 0;
        const aLenDcl = Math.min(50, Math.max(30, Math.abs(accelParallel) * 35));
        const aEndX = aDclStartX + (isUp ? aLenDcl : -aLenDcl) * Math.cos(inclineRad);
        const aEndY = aDclStartY - (isUp ? aLenDcl : -aLenDcl) * Math.sin(inclineRad);

        drawVectorArrow(ctx, aDclStartX, aDclStartY, aEndX, aEndY, '#10b981', `a = ${Math.abs(accelParallel).toFixed(2)} m/s²`, {
          lineWidth: 2.8,
          labelPosition: 'above',
          labelOffset: 10,
        });
      } else {
        ctx.save();
        ctx.font = 'bold 9.5px "JetBrains Mono", ui-monospace, monospace';
        const badgeDcl = 'MRU: a = 0';
        const bm = ctx.measureText(badgeDcl);
        const bw = bm.width + 12;
        const bh = 18;
        ctx.fillStyle = isDark ? 'rgba(6, 78, 59, 0.92)' : 'rgba(236, 253, 245, 0.96)';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(aDclStartX - bw / 2, aDclStartY - bh / 2, bw, bh, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#6ee7b7' : '#047857';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeDcl, aDclStartX, aDclStartY);
        ctx.restore();
      }

      // E) Tarjeta con Balance de Ecuaciones Canónicas de Newton en DCL (Abajo a la izquierda)
      const eqCardW = Math.min(270, width - 24);
      const eqCardH = 72;
      const eqCardX = 14;
      const eqCardY = height - eqCardH - 14;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(eqCardX, eqCardY, eqCardW, eqCardH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.textAlign = 'left';
      ctx.fillText('ECUACIONES DE NEWTON (DCL)', eqCardX + 10, eqCardY + 16);

      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.fillText(`ΣF_x': F_x' - P_x' = ${F_paralela.toFixed(0)} - ${Math.abs(P_paralela).toFixed(0)} = ${netForceParallel.toFixed(0)} N = m·a`, eqCardX + 10, eqCardY + 34);
      ctx.fillText(`ΣF_y': R_N + F_y' - P_y' = 0  ⇒  R_N = ${normalRN.toFixed(0)} N`, eqCardX + 10, eqCardY + 52);
      ctx.restore();

      ctx.restore();
    }

    // =========================================================================
    // HUD TELEMETRÍA ESTACIONARIO (Zona despejada superior derecha)
    // =========================================================================
    if (showHud) {
      const hudW = Math.min(270, width - 24);
      const hudH = 142;
      let hudX = width - hudW - 16;
      if (width < 640) {
        hudX = Math.max(12, width - hudW - 12);
      }
      const hudY = 16;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.textAlign = 'left';
      ctx.fillText('TELEMETRÍA · RAMPA Y FUERZA OBLICUA', hudX + 12, hudY + 20);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText("Fuerza Paralela F_x':", hudX + 12, hudY + 38);
      ctx.fillStyle = '#7c3aed';
      ctx.fillText(`+${F_paralela.toFixed(1)} N (Sube)`, hudX + 145, hudY + 38);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText("Peso Paralelo P_x':", hudX + 12, hudY + 56);
      ctx.fillStyle = '#dc2626';
      ctx.fillText(`${P_paralela.toFixed(1)} N (Baja)`, hudX + 145, hudY + 56);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Reacción del Plano R_N:', hudX + 12, hudY + 74);
      ctx.fillStyle = '#2563eb';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText(`${normalRN.toFixed(0)} N`, hudX + 145, hudY + 74);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Aceleración a:', hudX + 12, hudY + 92);
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText(`${Math.abs(accelParallel).toFixed(2)} m/s² ${accelParallel > 0 ? '↑' : accelParallel < 0 ? '↓' : ''}`, hudX + 145, hudY + 92);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Velocidad Actual v(t):', hudX + 12, hudY + 112);
      ctx.fillStyle = '#06b6d4';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(`${Math.abs(currentVel).toFixed(2)} m/s ${currentVel < 0 ? '↓ (Bajando)' : '↑ (Subiendo)'}`, hudX + 145, hudY + 112);

      ctx.restore();
    }
  }, [forcePull, normalRN, accelParallel, currentVel, currentDisp, simTime, F_paralela, F_perpendicular, P_paralela, P_perpendicular, netForceParallel, inclineRad, weightP, showHud, viewMode, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Conmutador de Vistas: Montaje Físico 1:1 vs DCL Canónico Ejes X'-Y' */}
        <div className="absolute top-3 left-3 z-10 flex items-center p-0.5 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 backdrop-blur-xs shadow-xs">
          <button
            onClick={() => setViewMode('real')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              viewMode === 'real'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400'
            }`}
          >
            <span>Montaje Físico 1:1</span>
          </button>
          <button
            onClick={() => setViewMode('dcl')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              viewMode === 'dcl'
                ? 'bg-purple-600 text-white font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>DCL Canónico Ejes X'-Y'</span>
          </button>
        </div>

        {/* Botón Flotante HUD */}
        <button
          onClick={() => setShowHud(!showHud)}
          className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-white/90 dark:bg-slate-900/90 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-xs border border-slate-200 dark:border-slate-700 backdrop-blur-xs transition-all cursor-pointer"
          title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
        >
          {showHud ? <EyeOff className="w-3.5 h-3.5 text-slate-500" /> : <Eye className="w-3.5 h-3.5 text-blue-500" />}
          <span>{showHud ? 'Ocultar HUD' : 'Ver HUD'}</span>
        </button>
      </div>

      {/* Controles de Presets Canónicos y Slider */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Presets Canónicos */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => {
              setForcePull(500);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              forcePull === 500
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            F = 500 N (a = 2/3 m/s² ↑)
          </button>
          <button
            onClick={() => {
              setForcePull(450);
              handleReset();
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              forcePull === 450
                ? 'bg-purple-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            F´ = 450 N (MRU a = 0)
          </button>
          <button
            onClick={() => {
              setForcePull(0);
              handleReset();
            }}
            className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              forcePull === 0
                ? 'bg-red-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            F = 0 (Caída Libre Rampa)
          </button>
        </div>

        {/* Slider Continuo y Acciones */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <input
              type="range"
              min="0"
              max="700"
              step="5"
              value={forcePull}
              onChange={(e) => {
                setForcePull(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-24 sm:w-32 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {forcePull.toFixed(0)} N
            </span>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
              showHud
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
                : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
