import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SpringCombinationSystemsSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff, Layers, Sliders, GitMerge, GitCommit, Split } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface SpringCombinationSystemsCanvasProps {
  config?: SpringCombinationSystemsSimulationConfig;
}

type ConfigType = 'a' | 'b' | 'c';

export const SpringCombinationSystemsCanvas: React.FC<SpringCombinationSystemsCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [activeConfig, setActiveConfig] = useState<ConfigType>(config?.activeConfig ?? 'a');
  const [k1, setK1] = useState<number>(config?.k1 ?? 30); // 30 N/m
  const [k2, setK2] = useState<number>(config?.k2 ?? 60); // 60 N/m
  const massKg = 2.0; // 2 kg
  const weightP = massKg * 10; // 20 N

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);

  // Cálculo de constante equivalente ke según configuración:
  // a) Paralelo vertical: ke = k1 + k2
  // b) Serie vertical: ke = (k1 * k2) / (k1 + k2)
  // c) Opuestos horizontal: ke = k1 + k2
  let ke = k1 + k2;
  if (activeConfig === 'b') {
    ke = (k1 * k2) / (k1 + k2);
  } else {
    ke = k1 + k2;
  }

  // Frecuencia angular de oscilación armónica:
  // omega = sqrt(ke / m)
  const omega = Math.sqrt(ke / massKg);
  // Amplitud de oscilación armónica suave
  const amplitudeM = 0.04; // 4 cm
  const currentOscillation = isPlaying ? amplitudeM * Math.cos(omega * simTime) : amplitudeM;

  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setSimTime((prev) => prev + dt);
      }

      if (active) animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [isPlaying]);

  const handleReset = () => {
    setSimTime(0);
    setIsPlaying(false);
  };

  // Función auxiliar para dibujar un resorte helicoidal en canvas
  const drawSpring = (
    ctx: CanvasRenderingContext2D,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    numCoils: number,
    radius: number,
    strokeColor: string
  ) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 5) return;

    const angle = Math.atan2(dy, dx);
    const perpAngle = angle + Math.PI / 2;

    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(x1, y1);

    const leadIn = Math.min(12, len * 0.1);
    const leadOut = leadIn;
    const activeLen = len - leadIn - leadOut;

    const pStartLeadX = x1 + Math.cos(angle) * leadIn;
    const pStartLeadY = y1 + Math.sin(angle) * leadIn;
    ctx.lineTo(pStartLeadX, pStartLeadY);

    const steps = numCoils * 2;
    const stepLen = activeLen / steps;

    for (let i = 1; i < steps; i++) {
      const curDist = leadIn + i * stepLen;
      const baseX = x1 + Math.cos(angle) * curDist;
      const baseY = y1 + Math.sin(angle) * curDist;
      const side = i % 2 === 1 ? radius : -radius;
      const px = baseX + Math.cos(perpAngle) * side;
      const py = baseY + Math.sin(perpAngle) * side;
      ctx.lineTo(px, py);
    }

    const pEndLeadX = x1 + Math.cos(angle) * (len - leadOut);
    const pEndLeadY = y1 + Math.sin(angle) * (len - leadOut);
    ctx.lineTo(pEndLeadX, pEndLeadY);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.restore();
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

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MONTAJE FÍSICO 1:1 SEGÚN LA CONFIGURACIÓN SELECCIONADA
      // =======================================================================
      if (activeConfig === 'a') {
        // ---------------------------------------------------------------------
        // CASO a: RESORTES EN PARALELO VERTICALES (TECHO COMÚN, BARRA RÍGIDA)
        // ---------------------------------------------------------------------
        const ceilingY = 55;
        const centerX = width * 0.5;
        const springSpacing = 85;

        drawSurfaceWithHatching(ctx, centerX - 140, ceilingY, centerX + 140, isDark, 'Techo Rígido Superior');

        const x1 = centerX - springSpacing;
        const x2 = centerX + springSpacing;

        // Desplazamiento dinámico (estático + oscilación)
        const staticDisp = (weightP / ke) * 350; // px
        const oscDisp = currentOscillation * 500; // px
        const baseBarY = ceilingY + 160 + staticDisp + oscDisp;

        // Resorte 1 (izquierda)
        drawSpring(ctx, x1, ceilingY, x1, baseBarY, 12, 16, isDark ? '#38bdf8' : '#0284c7');
        // Resorte 2 (derecha)
        drawSpring(ctx, x2, ceilingY, x2, baseBarY, 12, 16, isDark ? '#f59e0b' : '#d97706');

        // Barra transversal rígida horizontal
        const barW = springSpacing * 2 + 40;
        const barH = 10;
        ctx.fillStyle = isDark ? '#475569' : '#94a3b8';
        ctx.strokeStyle = isDark ? '#64748b' : '#475569';
        ctx.lineWidth = 2;
        ctx.roundRect(centerX - barW / 2, baseBarY, barW, barH, 3);
        ctx.fill();
        ctx.stroke();

        // Anclajes de los resortes a la barra
        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.beginPath();
        ctx.arc(x1, baseBarY, 4, 0, Math.PI * 2);
        ctx.arc(x2, baseBarY, 4, 0, Math.PI * 2);
        ctx.arc(x1, ceilingY, 4, 0, Math.PI * 2);
        ctx.arc(x2, ceilingY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Tirante central y bloque de carga P
        const hookLen = 25;
        ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX, baseBarY + barH);
        ctx.lineTo(centerX, baseBarY + barH + hookLen);
        ctx.stroke();

        const blockW = 46;
        const blockH = 40;
        const blockY = baseBarY + barH + hookLen;
        ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.25)' : '#fee2e2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.roundRect(centerX - blockW / 2, blockY, blockW, blockH, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('P', centerX, blockY + blockH / 2 + 4);

        // Rótulos de resortes
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.fillText(`k₁ = ${k1} N/m`, x1 - 38, ceilingY + 80);
        ctx.fillStyle = isDark ? '#f59e0b' : '#d97706';
        ctx.fillText(`k₂ = ${k2} N/m`, x2 + 38, ceilingY + 80);

        // Vector fuerza peso P
        drawVectorArrow(ctx, centerX, blockY + blockH, centerX, blockY + blockH + 45, '#ef4444', `P = ${weightP} N`, {
          labelPosition: 'below',
          labelOffset: 14,
        });

      } else if (activeConfig === 'b') {
        // ---------------------------------------------------------------------
        // CASO b: RESORTES EN SERIE VERTICALES (ENCADENADOS)
        // ---------------------------------------------------------------------
        const ceilingY = 50;
        const centerX = width * 0.5;

        drawSurfaceWithHatching(ctx, centerX - 80, ceilingY, centerX + 80, isDark, 'Techo Rígido Superior');

        // Deformaciones parciales en serie:
        // Ambos resortes experimentan la fuerza F = P
        // Δx1 = P / k1, Δx2 = P / k2
        const disp1 = (weightP / k1) * 200 + currentOscillation * 250;
        const disp2 = (weightP / k2) * 200 + currentOscillation * 250;

        const baseLen1 = 80;
        const nodeY = ceilingY + baseLen1 + disp1;

        const baseLen2 = 80;
        const massAttachY = nodeY + baseLen2 + disp2;

        // Resorte 1 (superior)
        drawSpring(ctx, centerX, ceilingY, centerX, nodeY, 10, 16, isDark ? '#38bdf8' : '#0284c7');

        // Nudo de unión intermediario
        ctx.fillStyle = '#10b981';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, nodeY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#a7f3d0' : '#065f46';
        ctx.textAlign = 'left';
        ctx.fillText('Nudo de unión', centerX + 12, nodeY + 3);

        // Resorte 2 (inferior)
        drawSpring(ctx, centerX, nodeY, centerX, massAttachY, 10, 16, isDark ? '#f59e0b' : '#d97706');

        // Bloque de carga P
        const blockW = 46;
        const blockH = 40;
        ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.25)' : '#fee2e2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.roundRect(centerX - blockW / 2, massAttachY, blockW, blockH, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('P', centerX, massAttachY + blockH / 2 + 4);

        // Rótulos de resortes
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.fillText(`k₁ = ${k1} N/m`, centerX + 34, ceilingY + baseLen1 / 2);
        ctx.fillStyle = isDark ? '#f59e0b' : '#d97706';
        ctx.fillText(`k₂ = ${k2} N/m`, centerX + 34, nodeY + baseLen2 / 2);

        // Vector fuerza peso P
        drawVectorArrow(
          ctx,
          centerX,
          massAttachY + blockH,
          centerX,
          massAttachY + blockH + 45,
          '#ef4444',
          `P = ${weightP} N`,
          { labelPosition: 'below', labelOffset: 14 }
        );

      } else {
        // ---------------------------------------------------------------------
        // CASO c: BLOQUE ENTRE DOS RESORTES OPUESTOS EN PLANO HORIZONTAL
        // ---------------------------------------------------------------------
        const tableY = height * 0.58;
        const leftWallX = 70;
        const rightWallX = width - 70;
        const centerX = (leftWallX + rightWallX) / 2;

        // Mesa horizontal de apoyo
        drawSurfaceWithHatching(ctx, leftWallX, tableY, rightWallX, isDark, 'Mesa Horizontal Sin Fricción');

        // Pared vertical izquierda
        ctx.save();
        ctx.strokeStyle = isDark ? '#52525b' : '#94a3b8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(leftWallX, tableY - 90);
        ctx.lineTo(leftWallX, tableY);
        ctx.stroke();
        for (let y = tableY - 90; y <= tableY; y += 12) {
          ctx.beginPath();
          ctx.moveTo(leftWallX, y);
          ctx.lineTo(leftWallX - 8, y + 8);
          ctx.stroke();
        }

        // Pared vertical derecha
        ctx.beginPath();
        ctx.moveTo(rightWallX, tableY - 90);
        ctx.lineTo(rightWallX, tableY);
        ctx.stroke();
        for (let y = tableY - 90; y <= tableY; y += 12) {
          ctx.beginPath();
          ctx.moveTo(rightWallX, y);
          ctx.lineTo(rightWallX + 8, y + 8);
          ctx.stroke();
        }
        ctx.restore();

        // Posición del bloque P con oscilación armónica horizontal
        const blockW = 54;
        const blockH = 44;
        const oscPx = currentOscillation * 650; // px
        const blockCenterX = centerX + oscPx;
        const blockY = tableY - blockH;

        const springCenterY = tableY - blockH / 2;

        // Resorte 1 (de pared izquierda a cara izquierda del bloque)
        drawSpring(
          ctx,
          leftWallX,
          springCenterY,
          blockCenterX - blockW / 2,
          springCenterY,
          12,
          16,
          isDark ? '#38bdf8' : '#0284c7'
        );

        // Resorte 2 (de cara derecha del bloque a pared derecha)
        drawSpring(
          ctx,
          blockCenterX + blockW / 2,
          springCenterY,
          rightWallX,
          springCenterY,
          12,
          16,
          isDark ? '#f59e0b' : '#d97706'
        );

        // Bloque P
        ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.25)' : '#fee2e2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(blockCenterX - blockW / 2, blockY, blockW, blockH, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('P', blockCenterX, blockY + blockH / 2 + 4);

        // Carril cinemático de desplazamiento y fuerzas restauradoras
        const f1 = k1 * Math.abs(currentOscillation);
        const f2 = k2 * Math.abs(currentOscillation);

        if (Math.abs(oscPx) > 3) {
          // Si el bloque se desplazó hacia la derecha (oscPx > 0):
          // Ambos resortes empujan/tiran hacia la izquierda!
          const arrowDir = oscPx > 0 ? -1 : 1;
          drawVectorArrow(
            ctx,
            blockCenterX,
            blockY - 25,
            blockCenterX + arrowDir * 50,
            blockY - 25,
            '#ef4444',
            `F_neta = ${(f1 + f2).toFixed(1)} N (Restauradora)`,
            { labelPosition: 'above', labelOffset: 14 }
          );
        }

        // Rótulos de resortes
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
        ctx.fillText(`k₁ = ${k1} N/m`, (leftWallX + blockCenterX - blockW / 2) / 2, springCenterY - 26);
        ctx.fillStyle = isDark ? '#f59e0b' : '#d97706';
        ctx.fillText(`k₂ = ${k2} N/m`, (blockCenterX + blockW / 2 + rightWallX) / 2, springCenterY - 26);
      }

    } else {
      // =======================================================================
      // MODO 2: DCL DE CUERPOS AISLADOS (CERO SUPERPOSICIÓN)
      // =======================================================================
      const centerY = height * 0.48;

      if (activeConfig === 'a') {
        // DCL CASO a: PARALELO
        const cX = width * 0.5;
        const bW = 80;
        const bH = 46;

        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.roundRect(cX - bW / 2, centerY - bH / 2, bW, bH, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BARRA + PESO P', cX, centerY + 4);

        // Dos fuerzas elásticas hacia arriba (cada resorte se estira el mismo Δx)
        drawVectorArrow(ctx, cX - 25, centerY - bH / 2, cX - 25, centerY - bH / 2 - 55, '#38bdf8', `F₁ = k₁ · Δx`, {
          labelPosition: 'above',
          labelOffset: 16,
        });
        drawVectorArrow(ctx, cX + 25, centerY - bH / 2, cX + 25, centerY - bH / 2 - 55, '#f59e0b', `F₂ = k₂ · Δx`, {
          labelPosition: 'above',
          labelOffset: 16,
        });

        // Peso total hacia abajo
        drawVectorArrow(ctx, cX, centerY + bH / 2, cX, centerY + bH / 2 + 60, '#ef4444', `P = (k₁ + k₂) · Δx`, {
          labelPosition: 'below',
          labelOffset: 16,
        });
        ctx.restore();

      } else if (activeConfig === 'b') {
        // DCL CASO b: SERIE (Resorte 1, Nudo, Resorte 2, Bloque)
        const colWidth = width / 3;

        // 1. DCL Resorte 1
        const c1X = colWidth * 0.7;
        const rW = 70;
        const rH = 40;
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : '#e0f2fe';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        ctx.roundRect(c1X - rW / 2, centerY - rH / 2, rW, rH, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('RESORTE 1 (k₁)', c1X, centerY + 3);

        drawVectorArrow(ctx, c1X, centerY - rH / 2, c1X, centerY - rH / 2 - 45, '#10b981', `F_techo = P`, {
          labelPosition: 'above',
          labelOffset: 16,
        });
        drawVectorArrow(ctx, c1X, centerY + rH / 2, c1X, centerY + rH / 2 + 45, '#38bdf8', `F_nudo = P`, {
          labelPosition: 'below',
          labelOffset: 16,
        });
        ctx.restore();

        // 2. DCL Resorte 2
        const c2X = colWidth * 1.65;
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.2)' : '#fef3c7';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.roundRect(c2X - rW / 2, centerY - rH / 2, rW, rH, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#fde047' : '#b45309';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('RESORTE 2 (k₂)', c2X, centerY + 3);

        drawVectorArrow(ctx, c2X, centerY - rH / 2, c2X, centerY - rH / 2 - 45, '#f59e0b', `F_nudo = P`, {
          labelPosition: 'above',
          labelOffset: 16,
        });
        drawVectorArrow(ctx, c2X, centerY + rH / 2, c2X, centerY + rH / 2 + 45, '#ef4444', `F_carga = P`, {
          labelPosition: 'below',
          labelOffset: 16,
        });
        ctx.restore();

        // 3. DCL Carga P
        const c3X = colWidth * 2.55;
        const bW = 60;
        const bH = 42;
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.roundRect(c3X - bW / 2, centerY - bH / 2, bW, bH, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BLOQUE P', c3X, centerY + 3);

        drawVectorArrow(ctx, c3X, centerY - bH / 2, c3X, centerY - bH / 2 - 45, '#f59e0b', `F₂ = P`, {
          labelPosition: 'above',
          labelOffset: 16,
        });
        drawVectorArrow(ctx, c3X, centerY + bH / 2, c3X, centerY + bH / 2 + 45, '#ef4444', `P = M·g`, {
          labelPosition: 'below',
          labelOffset: 16,
        });
        ctx.restore();

      } else {
        // DCL CASO c: OPUESTOS
        const cX = width * 0.5;
        const bW = 80;
        const bH = 50;

        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.roundRect(cX - bW / 2, centerY - bH / 2, bW, bH, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BLOQUE P', cX, centerY + 4);

        // Ambas fuerzas elásticas apuntan en el mismo sentido cuando se desplaza x
        // Si desplazamos x > 0 a la derecha:
        // F1 (tracción) hacia la izquierda: k1 * x
        // F2 (compresión) hacia la izquierda: k2 * x
        drawVectorArrow(ctx, cX - bW / 2, centerY - 10, cX - bW / 2 - 50, centerY - 10, '#38bdf8', `F₁ = k₁ · x (tira)`, {
          labelPosition: 'left',
          labelOffset: 16,
        });
        drawVectorArrow(ctx, cX + bW / 2, centerY + 10, cX + bW / 2 - 60, centerY + 10, '#f59e0b', `F₂ = k₂ · x (empuja)`, {
          labelPosition: 'right',
          labelOffset: 16,
        });

        // Vertical: Normal y Peso en equilibrio
        drawVectorArrow(ctx, cX, centerY - bH / 2, cX, centerY - bH / 2 - 40, '#10b981', `N = P`, {
          labelPosition: 'above',
          labelOffset: 14,
        });
        drawVectorArrow(ctx, cX, centerY + bH / 2, cX, centerY + bH / 2 + 40, '#ef4444', `P = M·g`, {
          labelPosition: 'below',
          labelOffset: 14,
        });
        ctx.restore();
      }
    }
  }, [viewMode, activeConfig, k1, k2, ke, currentOscillation, weightP, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Contenedor Canvas */}
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <div className="flex rounded-xl bg-white/90 dark:bg-[#181614]/90 p-0.5 border border-slate-200 dark:border-[#373432] shadow-sm backdrop-blur-xs">
            <button
              onClick={() => setViewMode('real')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'real'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Montaje 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'dcl'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              DCL Cuerpos Aislados
            </button>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className="p-1.5 rounded-xl bg-white/90 dark:bg-[#181614]/90 border border-slate-200 dark:border-[#373432] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27] transition-all shadow-sm backdrop-blur-xs cursor-pointer"
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Constante Equivalente */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                {activeConfig === 'a'
                  ? 'Caso a: Paralelo'
                  : activeConfig === 'b'
                  ? 'Caso b: Serie'
                  : 'Caso c: Opuestos'}
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                {activeConfig === 'b' ? 'ke = k₁k₂/(k₁+k₂)' : 'ke = k₁ + k₂'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Resorte k₁:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{k1} N/m</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Resorte k₂:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{k2} N/m</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Constante Equivalente ke:</span>
                <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                  {ke.toFixed(2)} N/m
                </span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              {activeConfig === 'a' && 'Misma elongación Δx ⇒ ke = k₁ + k₂'}
              {activeConfig === 'b' && 'Misma fuerza P ⇒ 1/ke = 1/k₁ + 1/k₂'}
              {activeConfig === 'c' && 'Ambos resortes tiran/empujan en fase ⇒ ke = k₁ + k₂'}
            </div>
          </div>
        )}

      {/* Selector de las 3 Figuras Oficiales y Controles */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Pastillas de Selección de Configuración a, b, c */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono text-slate-500 mr-1 flex items-center gap-1">
            Figuras Oficiales:
          </span>
          <button
            onClick={() => setActiveConfig('a')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              activeConfig === 'a'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            <GitMerge className="w-3.5 h-3.5" />
            a) Paralelo (ke = k₁ + k₂)
          </button>
          <button
            onClick={() => setActiveConfig('b')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              activeConfig === 'b'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            <GitCommit className="w-3.5 h-3.5" />
            b) Serie (ke = k₁k₂/(k₁+k₂))
          </button>
          <button
            onClick={() => setActiveConfig('c')}
            className={`flex items-center gap-1 px-3 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
              activeConfig === 'c'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            <Split className="w-3.5 h-3.5" />
            c) Opuestos (ke = k₁ + k₂)
          </button>
        </div>

        {/* Toolbar de Parámetros y Animación */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-[#373432]">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-mono text-slate-500">k₁:</span>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={k1}
                onChange={(e) => setK1(parseFloat(e.target.value))}
                className="w-20 accent-sky-600"
              />
              <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">{k1} N/m</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-slate-500">k₂:</span>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={k2}
                onChange={(e) => setK2(parseFloat(e.target.value))}
                className="w-20 accent-amber-600"
              />
              <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">{k2} N/m</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pausa' : 'Oscilar'}
            </button>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
              title="Reiniciar Oscilación"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
