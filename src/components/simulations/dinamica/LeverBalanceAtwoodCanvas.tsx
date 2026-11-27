import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { LeverBalanceAtwoodSimulationConfig } from '@/types/exercise';
import { Play, RotateCcw, Eye, EyeOff, Layers, Scale, Lock, Unlock, Sliders, CheckCircle2 } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface LeverBalanceAtwoodCanvasProps {
  config?: LeverBalanceAtwoodSimulationConfig;
}

export const LeverBalanceAtwoodCanvas: React.FC<LeverBalanceAtwoodCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [m1, setM1] = useState<number>(config?.m1Kg ?? 3); // 3 kg
  const [m2, setM2] = useState<number>(config?.m2Kg ?? 1); // 1 kg
  const g = config?.g ?? 10; // 10 m/s^2

  // Estado de simulación
  const [isLocked, setIsLocked] = useState<boolean>(true); // Traba puesta al inicio
  const [isCompensated, setIsCompensated] = useState<boolean>(false); // Plato compensado quitando ΔP
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);
  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Cálculos dinámicos
  // Estado 1: Traba colocada -> a = 0, T1 = m1*g, T2 = m2*g, Fpolea = (m1+m2)*g
  const staticFpolea = (m1 + m2) * g;
  const initialPlateMass = m1 + m2;
  const initialPlateWeight = initialPlateMass * g;

  // Estado 2: Polea liberada (Atwood clásica en polea ideal)
  // a = (m1 - m2) / (m1 + m2) * g
  const accel = (m1 - m2) / (m1 + m2) * g;
  // Tensión T = 2 * m1 * m2 * g / (m1 + m2)
  const tension = (2 * m1 * m2 * g) / (m1 + m2);
  // Fuerza dinámica ejercida por la polea sobre el brazo izquierdo: 2T
  const dynamicFpolea = 2 * tension;

  // Variación teórica requerida para compensar: ΔP = -(m1 - m2)^2 * g / (m1 + m2)
  const deltaP = -Math.pow(m1 - m2, 2) * g / (m1 + m2);
  const deltaMass = deltaP / g;

  // Peso actual del plato derecho
  const currentPlateWeight = isCompensated ? dynamicFpolea : initialPlateWeight;
  const currentPlateMass = isCompensated ? dynamicFpolea / g : initialPlateMass;

  // Fuerza que tira del brazo izquierdo:
  const leftArmForce = isLocked ? staticFpolea : dynamicFpolea;
  // Fuerza que tira del brazo derecho:
  const rightArmForce = currentPlateWeight;

  // Desbalance neto de fuerza (positivo si el plato derecho es más pesado que el izquierdo)
  const netTorqueForce = rightArmForce - leftArmForce;

  // Inclinación visual de la palanca (en radianes, positiva = brazo derecho baja)
  // Máxima inclinación aprox. 0.12 rad (unos 7 grados)
  const targetTiltAngle = Math.abs(netTorqueForce) < 0.01 ? 0 : Math.sign(netTorqueForce) * Math.min(0.12, Math.abs(netTorqueForce) * 0.012);
  const [currentTilt, setCurrentTilt] = useState<number>(0);

  // Sincroniza inclinación instantáneamente cuando no está reproduciendo
  useEffect(() => {
    if (!isPlaying) {
      setCurrentTilt(targetTiltAngle);
    }
  }, [isPlaying, targetTiltAngle]);

  // Animación del ángulo y movimiento de masas
  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      if (!active) return;
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      // Suavizado hacia el targetTiltAngle
      setCurrentTilt((prev) => {
        const diff = targetTiltAngle - prev;
        return prev + diff * Math.min(1, dt * 5);
      });

      if (!isLocked) {
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= 4.0) {
            setIsPlaying(false);
            return 4.0;
          }
          return next;
        });
      }

      if (active) {
        animId = requestAnimationFrame(loop);
      }
    };

    animId = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, isLocked, targetTiltAngle]);

  const handleToggleLock = () => {
    if (isLocked) {
      setIsLocked(false);
      setIsPlaying(true);
    } else {
      setIsLocked(true);
      setIsPlaying(false);
      setSimTime(0);
    }
  };

  const handleToggleCompensation = () => {
    setIsCompensated((prev) => !prev);
  };

  const handleReset = () => {
    setIsLocked(true);
    setIsCompensated(false);
    setIsPlaying(false);
    setSimTime(0);
    setCurrentTilt(0);
  };

  // Posición relativa de las masas Atwood
  // Desplazamiento máximo acotado para visualización
  const atwoodDisp = Math.min(110, 0.5 * accel * simTime * simTime * 14);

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

    // Fondo técnico canónico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MONTAJE FÍSICO 1:1: BALANZA DE PALANCA CON CUCHILLA Y POLEA ATWOOD
      // =======================================================================
      const pivotX = width * 0.5;
      const pivotY = height * 0.38;
      const armLength = Math.min(width * 0.36, 175);

      // 1. Soporte vertical rígido (Pedestal de la balanza)
      const baseGroundY = height - 45;
      drawSurfaceWithHatching(ctx, pivotX - 90, baseGroundY, pivotX + 90, isDark, 'Mesa de Laboratorio Rígida');

      ctx.save();
      // Columna central del soporte
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.fillRect(pivotX - 10, pivotY, 20, baseGroundY - pivotY);
      ctx.strokeRect(pivotX - 10, pivotY, 20, baseGroundY - pivotY);

      // Cuchilla / Cuña triangular de apoyo (pivote)
      ctx.fillStyle = isDark ? '#f59e0b' : '#d97706';
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY - 4);
      ctx.lineTo(pivotX - 14, pivotY + 16);
      ctx.lineTo(pivotX + 14, pivotY + 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Fiel central graduado (aguja vertical indicadora)
      const needleLength = 48;
      const needleAngle = currentTilt;
      const needleTipX = pivotX + Math.sin(needleAngle) * needleLength;
      const needleTipY = (pivotY - 4) - Math.cos(needleAngle) * needleLength;

      ctx.strokeStyle = isDark ? '#ef4444' : '#dc2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY - 4);
      ctx.lineTo(needleTipX, needleTipY);
      ctx.stroke();

      // Escala de nivelación del fiel (arco o línea)
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY - 4, needleLength, -Math.PI / 2 - 0.25, -Math.PI / 2 + 0.25);
      ctx.stroke();
      // Marca de cero (horizontalidad)
      ctx.beginPath();
      ctx.moveTo(pivotX, (pivotY - 4) - needleLength - 4);
      ctx.lineTo(pivotX, (pivotY - 4) - needleLength + 4);
      ctx.stroke();

      // 2. Brazo de la Balanza (Barra rígida pivotante)
      // Con rotación currentTilt
      const leftEndRawX = -armLength;
      const rightEndRawX = armLength;

      const cosT = Math.cos(currentTilt);
      const sinT = Math.sin(currentTilt);

      // Coordenadas absolutas de los extremos de los brazos:
      const leftAttachX = pivotX + leftEndRawX * cosT;
      const leftAttachY = (pivotY - 4) + leftEndRawX * sinT;

      const rightAttachX = pivotX + rightEndRawX * cosT;
      const rightAttachY = (pivotY - 4) + rightEndRawX * sinT;

      // Dibujar la barra de la balanza
      ctx.lineWidth = 6;
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.beginPath();
      ctx.moveTo(leftAttachX, leftAttachY);
      ctx.lineTo(rightAttachX, rightAttachY);
      ctx.stroke();

      // Anillos de suspensión en los extremos
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.beginPath();
      ctx.arc(leftAttachX, leftAttachY, 4.5, 0, Math.PI * 2);
      ctx.arc(rightAttachX, rightAttachY, 4.5, 0, Math.PI * 2);
      ctx.arc(pivotX, pivotY - 4, 5, 0, Math.PI * 2);
      ctx.fill();

      // =======================================================================
      // BRAZO IZQUIERDO: SUSPENSIÓN DE LA POLEA Y MÁQUINA DE ATWOOD
      // =======================================================================
      const rodLength = 40;
      const pulleyCenterY = leftAttachY + rodLength + 16;
      const pulleyCenterX = leftAttachX;
      const pulleyRadius = 22;

      // Varilla rígida de suspensión de la polea
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = isDark ? '#64748b' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(leftAttachX, leftAttachY);
      ctx.lineTo(pulleyCenterX, pulleyCenterY - pulleyRadius);
      ctx.stroke();

      // Horquilla que sostiene el eje de la polea
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX - 10, pulleyCenterY);
      ctx.lineTo(pulleyCenterX + 10, pulleyCenterY);
      ctx.stroke();

      // Polea
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Eje de la polea
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Indicador de traba si está colocada
      if (isLocked) {
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#b91c1c';
        ctx.lineWidth = 1.5;
        // Perno rojo de traba en la polea
        ctx.beginPath();
        ctx.rect(pulleyCenterX - 16, pulleyCenterY - 4, 32, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TRABA', pulleyCenterX, pulleyCenterY + 3);
      }

      // Ramales de la cuerda Atwood
      const ropeLeftX = pulleyCenterX - pulleyRadius;
      const ropeRightX = pulleyCenterX + pulleyRadius;

      // Posiciones de las masas m1 y m2
      const initialDrop = 70;
      const m1Y = pulleyCenterY + initialDrop + atwoodDisp;
      const m2Y = pulleyCenterY + initialDrop - atwoodDisp;

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      // Ramal izquierdo a m1
      ctx.moveTo(ropeLeftX, pulleyCenterY);
      ctx.lineTo(ropeLeftX, m1Y);
      // Ramal derecho a m2
      ctx.moveTo(ropeRightX, pulleyCenterY);
      ctx.lineTo(ropeRightX, m2Y);
      ctx.stroke();

      // Carga m1 (bloque pesado)
      const b1W = 40;
      const b1H = 34;
      ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.25)' : '#fee2e2';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ropeLeftX - b1W / 2, m1Y, b1W, b1H, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m₁=${m1}kg`, ropeLeftX, m1Y + b1H / 2 + 3);

      // Carga m2 (bloque ligero)
      const b2W = 32;
      const b2H = 28;
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.25)' : '#dbeafe';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(ropeRightX - b2W / 2, m2Y, b2W, b2H, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.fillText(`m₂=${m2}kg`, ropeRightX, m2Y + b2H / 2 + 3);

      // Carriles cinemáticos de aceleración (Regla #5: separados exteriormente)
      if (!isLocked && accel > 0) {
        // Carril m1 (acelera hacia abajo)
        const rail1X = ropeLeftX - b1W / 2 - 18;
        drawVectorArrow(ctx, rail1X, m1Y + 4, rail1X, m1Y + 32, '#ef4444', `a=${accel.toFixed(1)} m/s²`, {
          labelPosition: 'left',
          labelOffset: 12,
        });

        // Carril m2 (acelera hacia arriba)
        const rail2X = ropeRightX + b2W / 2 + 18;
        drawVectorArrow(ctx, rail2X, m2Y + 28, rail2X, m2Y, '#3b82f6', `a=${accel.toFixed(1)} m/s²`, {
          labelPosition: 'right',
          labelOffset: 12,
        });
      }

      // Vector de fuerza sobre el extremo izquierdo de la balanza
      drawVectorArrow(
        ctx,
        leftAttachX,
        leftAttachY,
        leftAttachX,
        leftAttachY + Math.min(50, leftArmForce * 1.2),
        '#f59e0b',
        `F_izq = ${leftArmForce.toFixed(1)} N`,
        { labelPosition: 'left', labelOffset: 14 }
      );

      // =======================================================================
      // BRAZO DERECHO: SUSPENSIÓN DEL PLATO CON MASA EQUILIBRANTE M
      // =======================================================================
      const panHangerLength = 95;
      const panCenterX = rightAttachX;
      const panBaseY = rightAttachY + panHangerLength;
      const panRadius = 36;

      // Tirantes del plato (triángulo de alambres)
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(rightAttachX, rightAttachY);
      ctx.lineTo(panCenterX - panRadius, panBaseY);
      ctx.moveTo(rightAttachX, rightAttachY);
      ctx.lineTo(panCenterX + panRadius, panBaseY);
      ctx.stroke();

      // Platillo horizontal
      ctx.lineWidth = 3;
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.beginPath();
      ctx.moveTo(panCenterX - panRadius - 8, panBaseY);
      ctx.lineTo(panCenterX + panRadius + 8, panBaseY);
      ctx.stroke();

      // Masa equilibrante M sobre el platillo
      const massBlockW = 44;
      const massBlockH = isCompensated ? 26 : 34;
      const massBlockY = panBaseY - massBlockH;

      ctx.fillStyle = isCompensated
        ? (isDark ? 'rgba(34, 197, 94, 0.3)' : '#dcfce7')
        : (isDark ? 'rgba(245, 158, 11, 0.3)' : '#fef3c7');
      ctx.strokeStyle = isCompensated ? '#22c55e' : '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(panCenterX - massBlockW / 2, massBlockY, massBlockW, massBlockH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isCompensated
        ? (isDark ? '#86efac' : '#15803d')
        : (isDark ? '#fde047' : '#b45309');
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`M=${currentPlateMass.toFixed(2)}kg`, panCenterX, massBlockY + massBlockH / 2 + 3);

      // Pesa retirada ΔP si fue compensado
      if (isCompensated) {
        const removedW = 22;
        const removedH = 14;
        const removedX = panCenterX + panRadius + 14;
        const removedY = panBaseY - 14;

        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = '#ef4444';
        ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.15)' : '#fee2e2';
        ctx.strokeRect(removedX, removedY, removedW, removedH);
        ctx.fillRect(removedX, removedY, removedW, removedH);
        ctx.setLineDash([]);

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
        ctx.fillText(`-ΔM=${(-deltaMass).toFixed(2)}kg`, removedX + removedW / 2, removedY - 4);
      }

      // Vector de fuerza sobre el extremo derecho de la balanza
      drawVectorArrow(
        ctx,
        rightAttachX,
        rightAttachY,
        rightAttachX,
        rightAttachY + Math.min(50, rightArmForce * 1.2),
        '#10b981',
        `P_plato = ${rightArmForce.toFixed(1)} N`,
        { labelPosition: 'right', labelOffset: 14 }
      );

      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DE CUERPOS AISLADOS (CERO SUPERPOSICIÓN - REGLA DE ORO #5)
      // =======================================================================
      const colWidth = width / 4;
      const centerY = height * 0.45;

      // -----------------------------------------------------------------------
      // 1. DCL POLEA IDEAL (Columna 1)
      // -----------------------------------------------------------------------
      const c1X = colWidth * 0.6;
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(c1X, centerY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('POLEA IDEAL', c1X, centerY + 4);

      // Fuerza hacia arriba ejercida por la balanza: F_balanza = 2T (o P1+P2 si estática)
      const fUp = isLocked ? staticFpolea : dynamicFpolea;
      drawVectorArrow(ctx, c1X, centerY - 22, c1X, centerY - 22 - 60, '#f59e0b', `F_soporte = ${fUp.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });

      // Fuerzas hacia abajo (las dos tensiones T de cada ramal)
      const tDown = isLocked ? m1 * g : tension;
      const tDown2 = isLocked ? m2 * g : tension;
      drawVectorArrow(ctx, c1X - 16, centerY + 16, c1X - 16, centerY + 16 + 50, '#38bdf8', `T₁=${tDown.toFixed(1)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });
      drawVectorArrow(ctx, c1X + 16, centerY + 16, c1X + 16, centerY + 16 + 50, '#38bdf8', `T₂=${tDown2.toFixed(1)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });
      ctx.restore();

      // -----------------------------------------------------------------------
      // 2. DCL CUERPO m1 (Columna 2)
      // -----------------------------------------------------------------------
      const c2X = colWidth * 1.6;
      const b1W = 48;
      const b1H = 40;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.2)' : '#fee2e2';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.roundRect(c2X - b1W / 2, centerY - b1H / 2, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m₁ (${m1} kg)`, c2X, centerY + 4);

      // Tensión hacia arriba T
      const tVal = isLocked ? m1 * g : tension;
      drawVectorArrow(ctx, c2X, centerY - b1H / 2, c2X, centerY - b1H / 2 - 50, '#38bdf8', `T = ${tVal.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });
      // Peso hacia abajo P1 = m1*g
      drawVectorArrow(ctx, c2X, centerY + b1H / 2, c2X, centerY + b1H / 2 + 55, '#ef4444', `P₁ = ${(m1 * g).toFixed(0)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });

      // Carril cinemático exterior dedicado (Regla #5: A la derecha)
      if (!isLocked) {
        drawVectorArrow(ctx, c2X + b1W / 2 + 20, centerY - 15, c2X + b1W / 2 + 20, centerY + 25, '#ef4444', `a = ${accel.toFixed(1)} m/s²`, {
          labelPosition: 'right',
          labelOffset: 14,
          dashed: true,
        });
      }
      ctx.restore();

      // -----------------------------------------------------------------------
      // 3. DCL CUERPO m2 (Columna 3)
      // -----------------------------------------------------------------------
      const c3X = colWidth * 2.6;
      const b2W = 44;
      const b2H = 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.2)' : '#dbeafe';
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.roundRect(c3X - b2W / 2, centerY - b2H / 2, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m₂ (${m2} kg)`, c3X, centerY + 4);

      // Tensión hacia arriba T
      drawVectorArrow(ctx, c3X, centerY - b2H / 2, c3X, centerY - b2H / 2 - 50, '#38bdf8', `T = ${tVal.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });
      // Peso hacia abajo P2 = m2*g
      drawVectorArrow(ctx, c3X, centerY + b2H / 2, c3X, centerY + b2H / 2 + 35, '#3b82f6', `P₂ = ${(m2 * g).toFixed(0)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });

      // Carril cinemático exterior dedicado (Regla #5: A la izquierda)
      if (!isLocked) {
        drawVectorArrow(ctx, c3X - b2W / 2 - 20, centerY + 25, c3X - b2W / 2 - 20, centerY - 15, '#3b82f6', `a = ${accel.toFixed(1)} m/s²`, {
          labelPosition: 'left',
          labelOffset: 14,
          dashed: true,
        });
      }
      ctx.restore();

      // -----------------------------------------------------------------------
      // 4. DCL PLATO DE LA BALANZA (Columna 4)
      // -----------------------------------------------------------------------
      const c4X = colWidth * 3.5;
      const b4W = 50;
      const b4H = 36;
      ctx.save();
      ctx.fillStyle = isCompensated
        ? (isDark ? 'rgba(34, 197, 94, 0.2)' : '#dcfce7')
        : (isDark ? 'rgba(245, 158, 11, 0.2)' : '#fef3c7');
      ctx.strokeStyle = isCompensated ? '#22c55e' : '#f59e0b';
      ctx.lineWidth = 2;
      ctx.roundRect(c4X - b4W / 2, centerY - b4H / 2, b4W, b4H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Masa M`, c4X, centerY + 4);

      // Tensión del tirante hacia arriba
      drawVectorArrow(ctx, c4X, centerY - b4H / 2, c4X, centerY - b4H / 2 - 50, '#10b981', `T_plato = ${currentPlateWeight.toFixed(1)} N`, {
        labelPosition: 'above',
        labelOffset: 16,
      });
      // Peso del plato hacia abajo
      drawVectorArrow(ctx, c4X, centerY + b4H / 2, c4X, centerY + b4H / 2 + 50, '#10b981', `P_M = ${currentPlateWeight.toFixed(1)} N`, {
        labelPosition: 'below',
        labelOffset: 16,
      });
      ctx.restore();
    }
  }, [viewMode, m1, m2, g, isLocked, isCompensated, currentTilt, atwoodDisp, leftArmForce, rightArmForce, accel, tension, staticFpolea, dynamicFpolea, currentPlateWeight, currentPlateMass, deltaMass, isDark, resizeTick]);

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

        {/* HUD Telemetría Dinámica */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Balanza de Atwood</span>
              <span
                className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                  isLocked
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                    : isCompensated
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                }`}
              >
                {isLocked ? 'ESTÁTICA (TRABADA)' : isCompensated ? 'EQUILIBRADA EN DINÁMICA' : 'DESEQUILIBRADA'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Polea (Izq):</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{leftArmForce.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Plato (Der):</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{rightArmForce.toFixed(1)} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Tensión T cuerda:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">
                  {isLocked ? 'Estática' : `${tension.toFixed(1)} N`}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración a:</span>
                <span className="font-bold text-rose-500">{isLocked ? '0 m/s²' : `${accel.toFixed(2)} m/s²`}</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[10px] font-mono space-y-0.5">
              <div className="flex justify-between text-slate-500">
                <span>Variación ΔP requerida:</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{deltaP.toFixed(2)} N</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Variación ΔM requerida:</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{deltaMass.toFixed(2)} kg</span>
              </div>
            </div>
          </div>
        )}

      {/* Controles Interactivos */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Botones de acción principal */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleToggleLock}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-xs ${
                isLocked
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-amber-600 hover:bg-amber-700 text-white'
              }`}
            >
              {isLocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              {isLocked ? 'Liberar Traba de Polea' : 'Volver a Trabar Polea'}
            </button>

            <button
              onClick={handleToggleCompensation}
              disabled={isLocked}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-xs ${
                isLocked
                  ? 'bg-slate-200 dark:bg-[#2c2a27] text-slate-400 cursor-not-allowed'
                  : isCompensated
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {isCompensated ? <CheckCircle2 className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              {isCompensated ? 'Equilibrio Compensado (-ΔP)' : 'Compensar Equilibrio (Quitar ΔP)'}
            </button>

            <button
              onClick={handleReset}
              className="p-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer"
              title="Reiniciar Balanza"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Ajuste de masas interactivas */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-xs font-mono text-slate-500">m₁:</span>
              <input
                type="range"
                min="1.5"
                max="6"
                step="0.5"
                value={m1}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  if (val > m2) {
                    setM1(val);
                    handleReset();
                  }
                }}
                className="w-20 accent-red-500"
              />
              <span className="text-xs font-mono font-bold w-10 text-slate-700 dark:text-[#e7e1de]">{m1}kg</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-slate-500">m₂:</span>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.5"
                value={m2}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  if (val < m1) {
                    setM2(val);
                    handleReset();
                  }
                }}
                className="w-20 accent-blue-500"
              />
              <span className="text-xs font-mono font-bold w-10 text-slate-700 dark:text-[#e7e1de]">{m2}kg</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
