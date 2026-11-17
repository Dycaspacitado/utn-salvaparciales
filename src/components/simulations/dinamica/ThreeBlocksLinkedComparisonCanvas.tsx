import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ThreeBlocksLinkedComparisonSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Play, Pause, Activity, GitCompare } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface ThreeBlocksLinkedComparisonCanvasProps {
  config?: ThreeBlocksLinkedComparisonSimulationConfig;
}

export const ThreeBlocksLinkedComparisonCanvas: React.FC<ThreeBlocksLinkedComparisonCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Masas oficiales (Problema 41 UTN FRBA)
  const m1G = config?.m1G ?? 800; // 800 g = 0.8 kg
  const m2G = config?.m2G ?? 200; // 200 g = 0.2 kg
  const m3G = config?.m3G ?? 200; // 200 g = 0.2 kg

  const m1 = m1G / 1000; // 0.8 kg
  const m2 = m2G / 1000; // 0.2 kg
  const m3 = m3G / 1000; // 0.2 kg
  const g = 10; // m/s²

  // Estado interactivo
  const [activeFigure, setActiveFigure] = useState<'I' | 'II'>(config?.activeFigure ?? 'I');
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Variables de animación
  const [pos, setPos] = useState<number>(0);
  const [vel, setVel] = useState<number>(0);

  // Cálculos analíticos de cátedra
  // FIGURA I: m3 sobre m1, m2 colgado. v = cte => a = 0.
  // P2 = 2 N => T = 2 N. N1 = (m1 + m3)*g = 10 N => fr1 = 2 N => mu_d = 2 / 10 = 0.20.
  // fr entre m3 y m1 = 0 N porque a = 0.
  const p1 = m1 * g; // 8 N
  const p2 = m2 * g; // 2 N
  const p3 = m3 * g; // 2 N

  const muD = 0.2; // deducido en a)
  const n1Fig1 = (m1 + m3) * g; // 10 N
  const frFig1 = 2; // N
  const tFig1 = 2; // N
  const aFig1 = 0; // m/s²

  // FIGURA II: m1 solo en mesa, m2 y m3 en serie colgados
  // N1' = m1*g = 8 N => fr1' = muD * 8 = 1.6 N
  // P_colgante = (m2 + m3)*g = 4 N
  // m_total = 0.8 + 0.2 + 0.2 = 1.2 kg
  // a = (4 - 1.6) / 1.2 = 2.4 / 1.2 = 2.0 m/s²
  // TA = 1.6 + 0.8 * 2 = 3.2 N
  // TB = 2 - 0.2 * 2 = 1.6 N
  const n1Fig2 = m1 * g; // 8 N
  const frFig2 = muD * n1Fig2; // 1.6 N
  const aFig2 = (p2 + p3 - frFig2) / (m1 + m2 + m3); // 2.0 m/s²
  const tAFig2 = frFig2 + m1 * aFig2; // 3.2 N
  const tBFig2 = p3 - m3 * aFig2; // 1.6 N

  // Aceleración activa según figura
  const currentA = activeFigure === 'I' ? aFig1 : aFig2;
  const currentV = activeFigure === 'I' ? 1.5 : vel; // En Fig I velocidad constante simbólica

  // Ciclo de animación
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (activeFigure === 'I') {
          // MRU
          setPos((prev) => {
            const next = prev + 1.2 * dt * 50;
            return next > 220 ? 0 : next;
          });
        } else {
          // MRUV con a = 2.0 m/s²
          setVel((prevV) => prevV + currentA * dt);
          setPos((prevX) => {
            const nextX = prevX + (vel + 0.5 * currentA * dt) * dt * 35;
            if (nextX > 220) {
              setVel(0);
              return 0;
            }
            return nextX;
          });
        }

        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, activeFigure, currentA, vel]);

  const handleReset = () => {
    setIsPlaying(false);
    setPos(0);
    setVel(0);
  };

  const handleToggleFigure = (fig: 'I' | 'II') => {
    setActiveFigure(fig);
    setPos(0);
    setVel(0);
    setIsPlaying(false);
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

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO MONTAJE 1:1 REAL
      // =======================================================================
      const tableY = height * 0.44;
      const tableStartX = 24;
      const tableCornerX = width * 0.62;
      const pulleyR = 16;
      const pulleyCenterX = tableCornerX;
      const pulleyCenterY = tableY;

      // 1. Mesa y apoyo
      drawSurfaceWithHatching(
        ctx,
        tableStartX,
        tableY,
        tableCornerX,
        isDark,
        activeFigure === 'I'
          ? 'Mesa Horizontal con Fricción (μ_d = 0,20)'
          : 'Mesa Horizontal (μ_d = 0,20 · Bloque 1 solo)'
      );

      // Pata o soporte de la mesa
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(tableCornerX, tableY);
      ctx.lineTo(tableCornerX, height - 20);
      ctx.stroke();
      ctx.restore();

      // 2. Polea ideal en la esquina
      ctx.save();
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyR, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.stroke();

      // Centro de la polea
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();
      ctx.restore();

      // 3. Bloques sobre la mesa
      const baseBlock1X = tableStartX + 40 + pos;
      const b1W = 86;
      const b1H = 50;
      const b1Y = tableY - b1H;

      // Dibujar Bloque 1 (m1 = 800 g)
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 165, 233, 0.18)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(baseBlock1X, b1Y, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁ = 800 g', baseBlock1X + b1W / 2, b1Y + b1H / 2);

      // Si es FIGURA I: m3 está montado SOBRE m1
      if (activeFigure === 'I') {
        const b3W = 60;
        const b3H = 34;
        const b3X = baseBlock1X + (b1W - b3W) / 2;
        const b3Y = b1Y - b3H;

        ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(168, 85, 247, 0.18)';
        ctx.strokeStyle = '#9333ea';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(b3X, b3Y, b3W, b3H, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#f3e8ff' : '#7e22ce';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText('m₃ = 200 g', b3X + b3W / 2, b3Y + b3H / 2);

        // Indicador de f_13 = 0
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#a855f7';
        ctx.fillText('f₁₃ = 0 (v=cte)', b3X + b3W / 2, b3Y - 10);
      }
      ctx.restore();

      // Cuerda horizontal: desde extremo derecho de m1 hasta polea
      const ropeAttachX = baseBlock1X + b1W;
      const ropeAttachY = b1Y + b1H / 2;
      const ropeTangentX = pulleyCenterX;
      const ropeTangentY = pulleyCenterY - pulleyR;

      ctx.save();
      ctx.strokeStyle = isDark ? '#f1f5f9' : '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ropeAttachX, ropeAttachY);
      ctx.lineTo(ropeTangentX, ropeTangentY);
      // Arco sobre la polea
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyR, -Math.PI / 2, 0);
      ctx.stroke();
      ctx.restore();

      // 4. Bloques colgantes
      const hangX = pulleyCenterX + pulleyR;
      const ropeHangStartY = pulleyCenterY;

      if (activeFigure === 'I') {
        // En Figura I: sólo cuelga m2
        const b2W = 54;
        const b2H = 46;
        const b2HangY = ropeHangStartY + 70 + (pos * 0.7);

        // Cuerda vertical
        ctx.save();
        ctx.strokeStyle = isDark ? '#f1f5f9' : '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(hangX, ropeHangStartY);
        ctx.lineTo(hangX, b2HangY);
        ctx.stroke();
        ctx.restore();

        // Bloque m2
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(34, 197, 94, 0.24)' : 'rgba(34, 197, 94, 0.18)';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(hangX - b2W / 2, b2HangY, b2W, b2H, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#dcfce7' : '#15803d';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₂', hangX, b2HangY + b2H / 2 - 6);
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText('200 g', hangX, b2HangY + b2H / 2 + 8);
        ctx.restore();
      } else {
        // En Figura II: cuelga m2 Y DEBAJO DE ÉL cuelga m3 en serie
        const b2W = 52;
        const b2H = 40;
        const b2HangY = ropeHangStartY + 50 + (pos * 0.7);

        // Cuerda A (superior)
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(hangX, ropeHangStartY);
        ctx.lineTo(hangX, b2HangY);
        ctx.stroke();

        // Rótulo cuerda A
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('T_A = 3,2 N', hangX + 6, ropeHangStartY + 25);
        ctx.restore();

        // Bloque m2
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(34, 197, 94, 0.24)' : 'rgba(34, 197, 94, 0.18)';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(hangX - b2W / 2, b2HangY, b2W, b2H, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#dcfce7' : '#15803d';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₂ = 200g', hangX, b2HangY + b2H / 2);
        ctx.restore();

        // Cuerda B (entre m2 y m3)
        const b3W = 52;
        const b3H = 40;
        const b3HangY = b2HangY + b2H + 45;

        ctx.save();
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(hangX, b2HangY + b2H);
        ctx.lineTo(hangX, b3HangY);
        ctx.stroke();

        // Rótulo cuerda B
        ctx.fillStyle = '#a855f7';
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('T_B = 1,6 N', hangX + 6, b2HangY + b2H + 22);
        ctx.restore();

        // Bloque m3
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(168, 85, 247, 0.18)';
        ctx.strokeStyle = '#9333ea';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(hangX - b3W / 2, b3HangY, b3W, b3H, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#f3e8ff' : '#7e22ce';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₃ = 200g', hangX, b3HangY + b3H / 2);
        ctx.restore();
      }

      // 5. Carril Cinemático Exterior Dedicado (REGLA DE ORO #5)
      // Fuera de los cuerpos para no competir con el DCL
      const trackY = tableY - 95;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(tableStartX + 20, trackY);
      ctx.lineTo(tableCornerX - 20, trackY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CARRIL CINEMÁTICO DEDICADO', tableStartX + 20, trackY - 16);

      if (activeFigure === 'I') {
        // Velocidad constante (a = 0)
        drawVectorArrow(
          ctx,
          tableStartX + 120,
          trackY,
          tableStartX + 190,
          trackY,
          '#10b981',
          'v = cte (a = 0)',
          { labelPosition: 'below', labelOffset: 12 }
        );
      } else {
        // Aceleración constante a = 2.0 m/s²
        drawVectorArrow(
          ctx,
          tableStartX + 80,
          trackY,
          tableStartX + 170,
          trackY,
          '#ef4444',
          'a = 2,0 m/s²',
          { labelPosition: 'below', labelOffset: 12 }
        );
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO DCL: DIAGRAMAS DE CUERPO LIBRE DESACOPLADOS (REGLA DE ORO #5)
      // Cero superposición, etiquetas periféricas con labelPosition: 'end' y labelOffset: 16
      // =======================================================================
      if (activeFigure === 'I') {
        // TRES CUERPOS AISLADOS FIGURA I
        // Box 1: Bloque 3 (arriba de 1)
        // Box 2: Bloque 1 (en mesa)
        // Box 3: Bloque 2 (colgado)
        const col1X = width * 0.22;
        const col2X = width * 0.53;
        const col3X = width * 0.82;

        const cyBlock3 = height * 0.30;
        const cyBlock1 = height * 0.68;
        const cyBlock2 = height * 0.48;

        // DCL Bloque 3: m3 (f13 = 0, N13 = P3 = 2 N)
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : 'rgba(168, 85, 247, 0.15)';
        ctx.strokeStyle = '#9333ea';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(col1X - 25, cyBlock3 - 20, 50, 40);
        ctx.fillRect(col1X - 25, cyBlock3 - 20, 50, 40);
        ctx.fillStyle = isDark ? '#f3e8ff' : '#7e22ce';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₃ (200g)', col1X, cyBlock3);

        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.fillText('DCL CUERPO 3 (a = 0)', col1X, cyBlock3 - 106);

        // Fuerzas en m3
        // Normal N13 (de 1 sobre 3) hacia arriba = 2 N
        drawVectorArrow(ctx, col1X, cyBlock3 - 20, col1X, cyBlock3 - 62, '#10b981', 'N₁₃ = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Peso P3 hacia abajo = 2 N
        drawVectorArrow(ctx, col1X, cyBlock3 + 20, col1X, cyBlock3 + 62, '#ef4444', 'P₃ = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Nota f13 = 0
        ctx.fillStyle = '#a855f7';
        ctx.font = '9.5px "JetBrains Mono", monospace';
        ctx.fillText('f₁₃ = 0 (Sin aceleración)', col1X, cyBlock3 + 76);
        ctx.restore();

        // DCL Bloque 1: m1 (800g)
        // Soporta N_mesa = 10 N arriba, P1 = 8 N abajo, N31 = 2 N abajo
        // T = 2 N a la derecha, fr = 2 N a la izquierda
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(14, 165, 233, 0.15)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(col2X - 35, cyBlock1 - 25, 70, 50);
        ctx.fillRect(col2X - 35, cyBlock1 - 25, 70, 50);
        ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₁ (800g)', col2X, cyBlock1);

        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.fillText('DCL CUERPO 1 (Mesa)', col2X, cyBlock1 - 122);

        // Normal de la mesa hacia arriba = 10 N
        drawVectorArrow(ctx, col2X, cyBlock1 - 25, col2X, cyBlock1 - 85, '#10b981', 'N_mesa = 10 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Peso P1 hacia abajo = 8 N (desde origen descentrado para no superponer)
        drawVectorArrow(ctx, col2X - 12, cyBlock1 + 25, col2X - 12, cyBlock1 + 75, '#ef4444', 'P₁ = 8 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Fuerza de contacto N31 (par de acción y reacción con N13) hacia abajo = 2 N
        drawVectorArrow(ctx, col2X + 12, cyBlock1 + 25, col2X + 12, cyBlock1 + 60, '#a855f7', 'N₃₁ = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Tensión T = 2 N a la derecha
        drawVectorArrow(ctx, col2X + 35, cyBlock1, col2X + 85, cyBlock1, '#38bdf8', 'T = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Rozamiento f_r = 2 N a la izquierda
        drawVectorArrow(ctx, col2X - 35, cyBlock1, col2X - 85, cyBlock1, '#f59e0b', 'f_r = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        ctx.restore();

        // DCL Bloque 2: m2 (200g, colgado)
        // T = 2 N hacia arriba, P2 = 2 N hacia abajo
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(34, 197, 94, 0.2)' : 'rgba(34, 197, 94, 0.15)';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(col3X - 25, cyBlock2 - 20, 50, 40);
        ctx.fillRect(col3X - 25, cyBlock2 - 20, 50, 40);
        ctx.fillStyle = isDark ? '#dcfce7' : '#15803d';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₂ (200g)', col3X, cyBlock2);

        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.fillText('DCL CUERPO 2 (Colgado)', col3X, cyBlock2 - 108);

        // Tensión hacia arriba = 2 N
        drawVectorArrow(ctx, col3X, cyBlock2 - 20, col3X, cyBlock2 - 70, '#38bdf8', 'T = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Peso P2 hacia abajo = 2 N
        drawVectorArrow(ctx, col3X, cyBlock2 + 20, col3X, cyBlock2 + 70, '#ef4444', 'P₂ = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        ctx.restore();
      } else {
        // TRES CUERPOS AISLADOS FIGURA II (m3 cuelga de m2, a = 2 m/s²)
        const col1X = width * 0.24;
        const col2X = width * 0.58;
        const col3X = width * 0.86;

        const cyBlock1 = height * 0.48;
        const cyBlock2 = height * 0.36;
        const cyBlock3 = height * 0.72;

        // DCL Bloque 1 (m1 = 800g en mesa solo):
        // N1 = 8 N arriba, P1 = 8 N abajo, TA = 3.2 N derecha, fr1 = 1.6 N izquierda
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(14, 165, 233, 0.15)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(col1X - 32, cyBlock1 - 24, 64, 48);
        ctx.fillRect(col1X - 32, cyBlock1 - 24, 64, 48);
        ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₁ (800g)', col1X, cyBlock1);

        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.fillText('DCL CUERPO 1 (a = 2 m/s²)', col1X, cyBlock1 - 118);

        // Normal N1 = 8 N
        drawVectorArrow(ctx, col1X, cyBlock1 - 24, col1X, cyBlock1 - 80, '#10b981', 'N₁ = 8 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Peso P1 = 8 N
        drawVectorArrow(ctx, col1X, cyBlock1 + 24, col1X, cyBlock1 + 80, '#ef4444', 'P₁ = 8 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Tensión TA = 3.2 N
        drawVectorArrow(ctx, col1X + 32, cyBlock1, col1X + 96, cyBlock1, '#38bdf8', 'T_A = 3,2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
        // Rozamiento fr1 = 1.6 N
        drawVectorArrow(ctx, col1X - 32, cyBlock1, col1X - 74, cyBlock1, '#f59e0b', 'f_r₁ = 1,6 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });

        // Carril cinemático de a1 separado
        drawVectorArrow(
          ctx,
          col1X - 30,
          cyBlock1 + 98,
          col1X + 30,
          cyBlock1 + 98,
          '#ef4444',
          'a = 2 m/s²',
          { labelPosition: 'end', labelOffset: 16 }
        );
        ctx.restore();

        // DCL Bloque 2 (m2 = 200g colgante central):
        // TA = 3.2 N hacia arriba, TB = 1.6 N hacia abajo, P2 = 2 N hacia abajo
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(34, 197, 94, 0.2)' : 'rgba(34, 197, 94, 0.15)';
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(col2X - 28, cyBlock2 - 20, 56, 40);
        ctx.fillRect(col2X - 28, cyBlock2 - 20, 56, 40);
        ctx.fillStyle = isDark ? '#dcfce7' : '#15803d';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₂ (200g)', col2X, cyBlock2);

        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.fillText('DCL CUERPO 2 (Intermedio)', col2X, cyBlock2 - 116);

        // TA arriba = 3.2 N
        drawVectorArrow(ctx, col2X, cyBlock2 - 20, col2X, cyBlock2 - 75, '#38bdf8', 'T_A = 3,2 N', {
          labelPosition: 'end',
          labelOffset: 14,
        });
        // P2 abajo = 2 N (etiqueta izquierda)
        drawVectorArrow(ctx, col2X - 10, cyBlock2 + 20, col2X - 10, cyBlock2 + 66, '#ef4444', 'P₂ = 2 N', {
          labelPosition: 'left',
          labelOffset: 10,
        });
        // TB abajo = 1.6 N (etiqueta derecha)
        drawVectorArrow(ctx, col2X + 10, cyBlock2 + 20, col2X + 10, cyBlock2 + 58, '#a855f7', 'T_B = 1,6 N', {
          labelPosition: 'right',
          labelOffset: 10,
        });

        // Carril cinemático vertical exterior para m2
        drawVectorArrow(
          ctx,
          col2X + 44,
          cyBlock2 - 15,
          col2X + 44,
          cyBlock2 + 25,
          '#ef4444',
          'a ↓',
          { labelPosition: 'end', labelOffset: 12 }
        );
        ctx.restore();

        // DCL Bloque 3 (m3 = 200g colgante inferior):
        // TB = 1.6 N arriba, P3 = 2 N abajo
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : 'rgba(168, 85, 247, 0.15)';
        ctx.strokeStyle = '#9333ea';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(col3X - 28, cyBlock3 - 20, 56, 40);
        ctx.fillRect(col3X - 28, cyBlock3 - 20, 56, 40);
        ctx.fillStyle = isDark ? '#f3e8ff' : '#7e22ce';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('m₃ (200g)', col3X, cyBlock3);

        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.fillText('DCL CUERPO 3 (Inferior)', col3X, cyBlock3 - 102);

        // TB arriba = 1.6 N
        drawVectorArrow(ctx, col3X, cyBlock3 - 20, col3X, cyBlock3 - 62, '#a855f7', 'T_B = 1,6 N', {
          labelPosition: 'end',
          labelOffset: 14,
        });
        // P3 abajo = 2 N
        drawVectorArrow(ctx, col3X, cyBlock3 + 20, col3X, cyBlock3 + 75, '#ef4444', 'P₃ = 2 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });

        // Carril cinemático vertical exterior para m3
        drawVectorArrow(
          ctx,
          col3X + 44,
          cyBlock3 - 15,
          col3X + 44,
          cyBlock3 + 25,
          '#ef4444',
          'a ↓',
          { labelPosition: 'end', labelOffset: 12 }
        );
        ctx.restore();
      }
    }
  }, [activeFigure, viewMode, pos, vel, isPlaying, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Barra de control superior con botones de figura, modo de vista y reproducción */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        {/* Selector Figura I vs Figura II */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleToggleFigure('I')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFigure === 'I'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d]'
            }`}
          >
            Figura I (v = cte, a = 0)
          </button>
          <button
            type="button"
            onClick={() => handleToggleFigure('II')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFigure === 'II'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d]'
            }`}
          >
            Figura II (m₃ colgado en serie)
          </button>
        </div>

        {/* Conmutador de vista y controles */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            {viewMode === 'real' ? 'Ver DCL Desacoplado' : 'Ver Montaje 1:1'}
          </button>
          <button
            type="button"
            onClick={() => setShowHud(!showHud)}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title={showHud ? 'Ocultar HUD' : 'Mostrar HUD'}
          >
            {showHud ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-500" /> : <Play className="w-3.5 h-3.5 text-emerald-500" />}
            {isPlaying ? 'Pausar' : 'Simular'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1 rounded-lg bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#30363d] border border-slate-200 dark:border-[#30363d] transition-all cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Canvas con altura garantizada estricta */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Telemetría HUD Flotante */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
              <span className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Telemetría Problema 41
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase">
                {activeFigure === 'I' ? 'Figura I' : 'Figura II'}
              </span>
            </div>

            {activeFigure === 'I' ? (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Estado Cinemático:</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">MRU (v = cte)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Aceleración a:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">0,0 m/s²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Normal mesa N₁:</span>
                  <span className="font-bold text-sky-700 dark:text-sky-400">10,0 N (m₁+m₃)g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Tensión Cuerda T:</span>
                  <span className="font-bold text-sky-700 dark:text-sky-400">2,0 N (P₂)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Fricción entre 1 y 3:</span>
                  <span className="font-bold text-purple-700 dark:text-purple-300">f₁₃ = 0 N</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
                  <span className="text-amber-700 dark:text-amber-300 font-bold">Coeficiente μ_d:</span>
                  <span className="font-bold text-amber-700 dark:text-amber-300">0,20 (2N / 10N)</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Estado Cinemático:</span>
                  <span className="font-bold text-orange-400">MRUV Acelerado</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Normal mesa N₁:</span>
                  <span className="font-bold text-sky-700 dark:text-sky-400">8,0 N (m₁ solo)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Rozamiento mesa f_r₁:</span>
                  <span className="font-bold text-amber-700 dark:text-amber-300">1,6 N (0,2 × 8N)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Peso Colgante P₂₃:</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">4,0 N (m₂+m₃)g</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
                  <span className="text-emerald-700 dark:text-emerald-300 font-bold">Aceleración a:</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-300">2,00 m/s²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sky-700 dark:text-sky-300 font-bold">Tensión T_A (sup):</span>
                  <span className="font-bold text-sky-700 dark:text-sky-300">3,20 N</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-700 dark:text-purple-300 font-bold">Tensión T_B (inf):</span>
                  <span className="font-bold text-purple-700 dark:text-purple-300">1,60 N</span>
                </div>
              </>
            )}
          </div>
        )}
    </div>
  );
};
