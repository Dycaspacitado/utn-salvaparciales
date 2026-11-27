import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { PiecewiseForceMotionSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, Activity, LineChart, MoveRight } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface PiecewiseForceMotionCanvasProps {
  config?: PiecewiseForceMotionSimulationConfig;
}

export const PiecewiseForceMotionCanvas: React.FC<PiecewiseForceMotionCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const massKg = config?.massKg ?? 5; // 5 kg
  const t1 = 10; // s
  const t2 = 20; // s
  const tFinal = 40; // s
  const v1 = 0.1; // m/s (10 cm/s)

  // Cinemática por tramos:
  // Tramo 1 (0..10): a1 = 0.01 m/s^2, F1 = 0.05 N, dx1 = 0.5 m (50 cm)
  const a1 = v1 / t1; // 0.01 m/s^2
  const f1 = massKg * a1; // 0.05 N
  const dx1 = 0.5 * a1 * t1 * t1; // 0.5 m

  // Tramo 2 (10..20): a2 = 0, F2 = 0, dx2 = v1 * 10 = 1.0 m (100 cm)
  const dx2 = v1 * (t2 - t1); // 1.0 m

  // Tramo 3 (20..40): F3 = -f1 / 2 = -0.025 N, a3 = -0.005 m/s^2, dt3 = 20 s, dx3 = 1.0 m (100 cm)
  const f3 = -f1 / 2; // -0.025 N
  const a3 = f3 / massKg; // -0.005 m/s^2
  const dx3 = 1.0; // m

  const totalDistM = dx1 + dx2 + dx3; // 2.5 m (250 cm)

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'track-fbd' | 'graph-v' | 'graph-f'>('track-fbd');

  // Calcular cinemática instantánea
  let currentVel = 0;
  let currentPos = 0;
  let currentForce = 0;
  let currentAcc = 0;
  let currentSection = 1;

  if (time <= t1) {
    currentSection = 1;
    currentAcc = a1;
    currentForce = f1;
    currentVel = a1 * time;
    currentPos = 0.5 * a1 * time * time;
  } else if (time <= t2) {
    currentSection = 2;
    currentAcc = 0;
    currentForce = 0;
    currentVel = v1;
    currentPos = dx1 + v1 * (time - t1);
  } else {
    currentSection = 3;
    currentAcc = a3;
    currentForce = f3;
    const dt3 = time - t2;
    currentVel = Math.max(0, v1 + a3 * dt3);
    currentPos = dx1 + dx2 + v1 * dt3 + 0.5 * a3 * dt3 * dt3;
  }

  // Animación loop
  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setTime((prev) => {
          const next = prev + dt * 2; // 2x para fluidez pedagógica en 40s
          if (next >= tFinal) {
            setIsPlaying(false);
            return tFinal;
          }
          return next;
        });
      }

      if (active) animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, tFinal]);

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

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 30, isDark);

    const isCompact = width < 620;

    // =========================================================================
    // MODO 1: PISTA FÍSICA Y DCL POR TRAMOS
    // =========================================================================
    if (viewMode === 'track-fbd') {
      // =========================================================================
      // 1. HUD FIJO DE TELEMETRÍA (Esquina superior izquierda - Estacionario)
      // =========================================================================
      const hudX = isCompact ? 12 : 20;
      const hudY = isCompact ? 10 : 18;
      const hudW = isCompact ? Math.min(205, width - 24) : 210;
      const hudH = isCompact ? 98 : 115;
      const valX = hudX + hudW - 12;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.92)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#30363d' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.textAlign = 'left';
      ctx.fillText(`TELEMETRÍA TRAMO ${currentSection} (t=${time.toFixed(1)}s)`, hudX + 12, hudY + 18);

      ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hudX + 10, hudY + 25);
      ctx.lineTo(hudX + hudW - 10, hudY + 25);
      ctx.stroke();

      ctx.font = isCompact ? '10px ui-monospace, monospace' : '11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Velocidad v(t):', hudX + 12, hudY + (isCompact ? 41 : 44));
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.fillStyle = '#06b6d4';
      ctx.textAlign = 'right';
      ctx.fillText(`${(currentVel * 100).toFixed(1)} cm/s`, valX, hudY + (isCompact ? 41 : 44));

      ctx.textAlign = 'left';
      ctx.font = isCompact ? '10px ui-monospace, monospace' : '11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Fuerza F(act):', hudX + 12, hudY + (isCompact ? 58 : 64));
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.fillStyle = currentForce > 0 ? '#2563eb' : currentForce < 0 ? '#ef4444' : '#10b981';
      ctx.textAlign = 'right';
      ctx.fillText(
        currentForce === 0 ? '0.000 N (MRU)' : `${currentForce > 0 ? '+' : ''}${currentForce.toFixed(3)} N`,
        valX,
        hudY + (isCompact ? 58 : 64)
      );

      ctx.textAlign = 'left';
      ctx.font = isCompact ? '10px ui-monospace, monospace' : '11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Posición x(t):', hudX + 12, hudY + (isCompact ? 75 : 84));
      ctx.font = isCompact ? 'bold 11px ui-monospace, monospace' : 'bold 12px ui-monospace, monospace';
      ctx.fillStyle = '#8b5cf6';
      ctx.textAlign = 'right';
      ctx.fillText(`${(currentPos * 100).toFixed(1)} cm`, valX, hudY + (isCompact ? 75 : 84));

      ctx.textAlign = 'left';
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText('Aceleración a:', hudX + 12, hudY + (isCompact ? 91 : 103));
      ctx.font = isCompact ? 'bold 10.5px ui-monospace, monospace' : 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = currentAcc > 0 ? '#2563eb' : currentAcc < 0 ? '#ef4444' : '#10b981';
      ctx.textAlign = 'right';
      ctx.fillText(
        `${currentAcc > 0 ? '+' : ''}${(currentAcc * 100).toFixed(2)} cm/s²`,
        valX,
        hudY + (isCompact ? 91 : 103)
      );
      ctx.restore();

      // =========================================================================
      // 2. PISTA FÍSICA Y TRAMOS
      // =========================================================================
      const fbdWidth = isCompact ? width - 16 : (width < 760 ? 225 : 260);
      const marginX = isCompact ? 32 : 40;
      const trackWidth = isCompact ? Math.max(140, width - marginX * 2) : width - marginX - fbdWidth - 35;
      const groundY = isCompact ? Math.round(height * 0.37) : height * 0.72;

      // 3 secciones de la pista marcadas visualmente
      const pxPerMeter = trackWidth / totalDistM;
      const xSec0 = marginX;
      const xSec1 = marginX + dx1 * pxPerMeter; // 50 cm
      const xSec2 = marginX + (dx1 + dx2) * pxPerMeter; // 150 cm
      const xSec3 = marginX + totalDistM * pxPerMeter; // 250 cm

      // Fondo coloreado sutil por tramo
      ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.08)' : 'rgba(239, 246, 255, 0.8)';
      ctx.fillRect(xSec0, groundY - 56, xSec1 - xSec0, 56);

      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.08)' : 'rgba(240, 253, 244, 0.8)';
      ctx.fillRect(xSec1, groundY - 56, xSec2 - xSec1, 56);

      ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.08)' : 'rgba(254, 242, 242, 0.8)';
      ctx.fillRect(xSec2, groundY - 56, xSec3 - xSec2, 56);

      drawSurfaceWithHatching(ctx, isCompact ? 12 : marginX - 15, groundY, isCompact ? width - 12 : xSec3 + 25, isDark, '');

      // Marcas métricas en cm
      ctx.font = isCompact ? '9px ui-monospace, monospace' : '10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';

      const pickFit = (candidates: string[], maxW: number) => {
        for (const c of candidates) {
          if (ctx.measureText(c).width <= maxW) return c;
        }
        return candidates[candidates.length - 1];
      };

      const marks = isCompact
        ? [
            { m: 0, label: '0' },
            { m: 0.5, label: '50cm' },
            { m: 1.5, label: '150cm' },
            { m: 2.5, label: '250cm' },
          ]
        : (xSec1 - xSec0) < 110
          ? [
              { m: 0, label: '0 cm' },
              { m: 0.5, label: '50 cm' },
              { m: 1.5, label: '150 cm' },
              { m: 2.5, label: '250 cm' },
            ]
          : [
              { m: 0, label: '0 cm (t=0)' },
              { m: 0.5, label: '50 cm (t=10s)' },
              { m: 1.5, label: '150 cm (t=20s)' },
              { m: 2.5, label: '250 cm (t=40s)' },
            ];
      marks.forEach((mk) => {
        const px = marginX + mk.m * pxPerMeter;
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(px, groundY);
        ctx.lineTo(px, groundY + 7);
        ctx.stroke();
        ctx.fillText(mk.label, px, groundY + 19);
      });

      if (!isCompact) {
        ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
        ctx.font = '9.5px ui-monospace, monospace';
        ctx.textAlign = 'left';
        const sub = 'Superficie horizontal lisa · Sin rozamiento (μ = 0) · 3 regímenes de fuerza';
        if (ctx.measureText(sub).width <= trackWidth + 10) {
          ctx.fillText(sub, marginX, groundY + 36);
        }
      }

      // Rótulos de tramos (ajustados al ancho real de cada tramo para evitar desbordes)
      ctx.font = isCompact ? 'bold 8.5px ui-monospace, monospace' : 'bold 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#2563eb';
      ctx.fillText(
        pickFit(['Tramo 1: F1 = 0.05 N', 'T1: 0.05 N', 'F₁'], xSec1 - xSec0 - 6),
        (xSec0 + xSec1) / 2,
        groundY - 43
      );
      ctx.fillStyle = '#10b981';
      ctx.fillText(
        pickFit(['Tramo 2: F = 0 (MRU)', 'T2: MRU', 'MRU'], xSec2 - xSec1 - 6),
        (xSec1 + xSec2) / 2,
        groundY - 43
      );
      ctx.fillStyle = '#ef4444';
      ctx.fillText(
        pickFit(['Tramo 3: F3 = -0.025 N', 'T3: -0.025 N', 'F₃'], xSec3 - xSec2 - 6),
        (xSec2 + xSec3) / 2,
        groundY - 43
      );

      // =========================================================================
      // 3. BLOQUE MÓVIL (Con vectores anclados y sin desvío en el aire)
      // =========================================================================
      const blockW = 48;
      const blockH = 34;
      const blockX = marginX + currentPos * pxPerMeter - blockW / 2;
      const blockY = groundY - blockH;

      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(blockX, blockY, blockW, blockH, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('5 kg', blockX + blockW / 2, blockY + blockH / 2 + 3);

      // Vector velocidad en el bloque (si v > 0)
      if (currentVel > 0.005) {
        const vArrowLen = (currentVel / v1) * 35;
        drawVectorArrow(
          ctx,
          blockX + blockW / 2,
          blockY - 6,
          blockX + blockW / 2 + vArrowLen,
          blockY - 6,
          '#06b6d4',
          'v',
          { labelPosition: 'above', showBgPill: true }
        );
      }

      // Vector de fuerza aplicada activa en el bloque
      if (Math.abs(currentForce) > 0.001) {
        if (currentForce > 0) {
          drawVectorArrow(
            ctx,
            blockX + blockW,
            blockY + blockH / 2,
            blockX + blockW + 42,
            blockY + blockH / 2,
            '#2563eb',
            'F1',
            { labelPosition: 'above', showBgPill: true }
          );
        } else {
          drawVectorArrow(
            ctx,
            blockX,
            blockY + blockH / 2,
            blockX - 38,
            blockY + blockH / 2,
            '#ef4444',
            'F3',
            { labelPosition: 'above', showBgPill: true }
          );
        }
      } else {
        // Fuerza nula (MRU)
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('F = 0 (Inercia)', blockX + blockW / 2, blockY - 14);
      }

      // =======================================================================
      // 4. DCL ACTIVO POR TRAMO (Diseño espacioso y sin solapamientos)
      // =======================================================================
      const fbdBoxW = isCompact ? width - 16 : Math.min(250, Math.max(190, Math.round(width * 0.3)));
      const fbdX = isCompact ? width / 2 : width - fbdBoxW / 2 - 15;
      const fbdTopY = isCompact ? Math.round(height * 0.47) : 15;
      const fbdBoxH = isCompact ? height - fbdTopY - 8 : height - 30;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.95)' : 'rgba(255, 255, 255, 0.98)';
      ctx.strokeStyle = isDark ? '#30363d' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(fbdX - fbdBoxW / 2, fbdTopY, fbdBoxW, fbdBoxH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.textAlign = 'center';
      ctx.fillText(`DCL TRAMO ${currentSection}`, fbdX, fbdTopY + (isCompact ? 18 : 22));

      ctx.font = '9px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      const secRange = currentSection === 1 ? 't ∈ [0, 10] s' : currentSection === 2 ? 't ∈ [10, 20] s' : 't ∈ [20, 40] s';
      ctx.fillText(`(${secRange})`, fbdX, fbdTopY + (isCompact ? 31 : 36));

      // -----------------------------------------------------------------------
      // TARJETA DE ECUACIONES EN PARTE INFERIOR DEL DCL
      // -----------------------------------------------------------------------
      const eqCardH = isCompact ? 96 : 126;
      const eqCardW = fbdBoxW - (isCompact ? 14 : 16);
      const eqCardX = fbdX - eqCardW / 2;
      const eqCardY = fbdTopY + fbdBoxH - eqCardH - (isCompact ? 8 : 12);

      // Origen de fuerzas centrado en el amplio espacio superior disponible
      const originY = Math.round((fbdTopY + (isCompact ? 36 : 48) + eqCardY) / 2);
      const axHW = isCompact ? 64 : 95;
      const axHH = isCompact ? 48 : 80;

      // Ejes cartesianos auxiliares amplios y elegantes
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(fbdX - axHW, originY);
      ctx.lineTo(fbdX + axHW, originY);
      ctx.moveTo(fbdX, originY - axHH);
      ctx.lineTo(fbdX, originY + axHH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.fillText('+y', fbdX, originY - axHH - 4);
      ctx.fillText('+x', fbdX + axHW + 7, originY + 3);

      // Partícula de masa prominente
      ctx.beginPath();
      ctx.arc(fbdX, originY, isCompact ? 6 : 8, 0, Math.PI * 2);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#1d4ed8';
      ctx.stroke();

      // Normal y Peso siempre equilibrados
      const npLen = isCompact ? 42 : 72;
      const fxLen = isCompact ? 46 : 76;
      const npLabelPos = currentSection === 1 ? 'left' : 'right';
      drawVectorArrow(ctx, fbdX, originY, fbdX, originY - npLen, '#10b981', 'N = 50 N', {
        labelPosition: npLabelPos,
        showBgPill: true,
        lineWidth: 3,
        arrowHeadSize: isCompact ? 9 : 11,
      });
      drawVectorArrow(ctx, fbdX, originY, fbdX, originY + npLen, '#f59e0b', 'P = 50 N', {
        labelPosition: npLabelPos,
        showBgPill: true,
        lineWidth: 3,
        arrowHeadSize: isCompact ? 9 : 11,
      });

      // Fuerza horizontal activa (Etiqueta ARRIBA de la flecha)
      if (currentSection === 1) {
        drawVectorArrow(ctx, fbdX, originY, fbdX + fxLen, originY, '#2563eb', 'F₁ = +0.05 N', {
          labelPosition: 'above',
          showBgPill: true,
          lineWidth: 3,
          arrowHeadSize: isCompact ? 9 : 11,
        });
      } else if (currentSection === 3) {
        drawVectorArrow(ctx, fbdX, originY, fbdX - fxLen, originY, '#ef4444', 'F₃ = -0.025 N', {
          labelPosition: 'above',
          showBgPill: true,
          lineWidth: 3,
          arrowHeadSize: isCompact ? 9 : 11,
        });
      }

      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.65)' : 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(eqCardX, eqCardY, eqCardW, eqCardH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'left';
      const leftPad = eqCardX + 12;
      let currTextY = eqCardY + 18;

      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText('ECUACIONES DE CÁTEDRA:', leftPad, currTextY);

      currTextY += 17;
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('ΣFy = N - P = 0', leftPad, currTextY);

      currTextY += 17;
      if (currentSection === 1) {
        ctx.fillStyle = '#2563eb';
        ctx.fillText('ΣFx = F1 = m · a1', leftPad, currTextY);
        currTextY += 16;
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.fillText('a1 = 0.01 m/s²', leftPad, currTextY);
      } else if (currentSection === 2) {
        ctx.fillStyle = '#10b981';
        ctx.fillText('ΣFx = 0  => a = 0 (MRU)', leftPad, currTextY);
        currTextY += 16;
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.fillText('v = cte = 10 cm/s', leftPad, currTextY);
      } else {
        ctx.fillStyle = '#ef4444';
        ctx.fillText('ΣFx = F3 = m · a3', leftPad, currTextY);
        currTextY += 16;
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.fillText('a3 = -0.005 m/s²', leftPad, currTextY);
      }

      currTextY += 20;
      ctx.fillStyle = '#8b5cf6';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText(`Δx(tramo): ${currentSection === 1 ? '50 cm' : currentSection === 2 ? '100 cm' : '100 cm'}`, leftPad, currTextY);

      ctx.restore();
    }

    // =========================================================================
    // MODO 2: GRÁFICO v(t) - VELOCIDAD VS TIEMPO
    // =========================================================================
    if (viewMode === 'graph-v') {
      const gX = 70;
      const gY = height - 50;
      const gW = width - 120;
      const gH = height - 100;

      // Ejes
      ctx.strokeStyle = isDark ? '#64748b' : '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gX, gY - gH);
      ctx.lineTo(gX, gY);
      ctx.lineTo(gX + gW, gY);
      ctx.stroke();

      // Flechas de ejes
      drawVectorArrow(ctx, gX, gY, gX, gY - gH - 10, isDark ? '#94a3b8' : '#475569', 'v (cm/s)', {
        labelPosition: 'above',
      });
      drawVectorArrow(ctx, gX, gY, gX + gW + 15, gY, isDark ? '#94a3b8' : '#475569', 't (s)', {
        labelPosition: 'right',
      });

      // Marcas temporales 0, 10, 20, 40s
      const scaleT = gW / 45;
      const scaleV = (gH - 20) / 12; // cm/s

      [0, 10, 20, 30, 40].forEach((sec) => {
        const px = gX + sec * scaleT;
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(px, gY);
        ctx.lineTo(px, gY + 6);
        ctx.stroke();
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = '10px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${sec}s`, px, gY + 18);
      });

      // Marcas de velocidad: 0, 5, 10 cm/s
      [0, 5, 10].forEach((vCm) => {
        const py = gY - vCm * scaleV;
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(gX - 6, py);
        ctx.lineTo(gX, py);
        ctx.stroke();
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = '10px ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${vCm}`, gX - 8, py + 3);
      });

      // Trazar Curva v(t) canónica
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      // Tramo 1: (0,0) a (10, 10 cm/s)
      ctx.moveTo(gX, gY);
      ctx.lineTo(gX + 10 * scaleT, gY - 10 * scaleV);
      // Tramo 2: (10, 10) a (20, 10)
      ctx.lineTo(gX + 20 * scaleT, gY - 10 * scaleV);
      // Tramo 3: (20, 10) a (40, 0)
      ctx.lineTo(gX + 40 * scaleT, gY);
      ctx.stroke();

      // Punto actual en el tiempo t
      const ptX = gX + time * scaleT;
      const ptY = gY - currentVel * 100 * scaleV;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(ptX, ptY, 6, 0, Math.PI * 2);
      ctx.fill();

      // Línea vertical de tiempo
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(ptX, gY);
      ctx.lineTo(ptX, ptY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // =========================================================================
    // MODO 3: GRÁFICO F(t) - FUERZA VS TIEMPO
    // =========================================================================
    if (viewMode === 'graph-f') {
      const isCompact = width < 620;
      const gX = isCompact ? 58 : 75;
      const gY = height * 0.55; // origen central para permitir valores negativos
      const gW = isCompact ? width - 94 : width - 130;
      const gH = height * 0.35;

      ctx.strokeStyle = isDark ? '#64748b' : '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gX, gY - gH);
      ctx.lineTo(gX, gY + gH);
      ctx.moveTo(gX, gY);
      ctx.lineTo(gX + gW, gY);
      ctx.stroke();

      drawVectorArrow(ctx, gX, gY, gX, gY - gH - 10, isDark ? '#94a3b8' : '#475569', 'F (N)', {
        labelPosition: 'above',
      });
      drawVectorArrow(ctx, gX, gY, gX + gW + 15, gY, isDark ? '#94a3b8' : '#475569', 't (s)', {
        labelPosition: 'right',
      });

      const scaleT = gW / 45;
      const scaleF = gH / 0.06; // 0.06 N como valor máximo

      // Trazar escalón de F(t)
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;

      // Tramo 1: 0..10 s -> F = +0.05 N
      ctx.beginPath();
      ctx.moveTo(gX, gY - 0.05 * scaleF);
      ctx.lineTo(gX + 10 * scaleT, gY - 0.05 * scaleF);
      ctx.stroke();

      // Discontinuidad a F = 0
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(gX + 10 * scaleT, gY - 0.05 * scaleF);
      ctx.lineTo(gX + 10 * scaleT, gY);
      ctx.stroke();

      // Tramo 2: 10..20 s -> F = 0
      ctx.strokeStyle = '#10b981';
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(gX + 10 * scaleT, gY);
      ctx.lineTo(gX + 20 * scaleT, gY);
      ctx.stroke();

      // Discontinuidad a F = -0.025
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(gX + 20 * scaleT, gY);
      ctx.lineTo(gX + 20 * scaleT, gY - f3 * scaleF);
      ctx.stroke();

      // Tramo 3: 20..40 s -> F = -0.025 N
      ctx.strokeStyle = '#ef4444';
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(gX + 20 * scaleT, gY - f3 * scaleF);
      ctx.lineTo(gX + 40 * scaleT, gY - f3 * scaleF);
      ctx.stroke();

      // Rótulos numéricos en el eje Y
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.textAlign = 'right';
      ctx.fillText('+0.05 N', gX - 8, gY - 0.05 * scaleF + 3);
      ctx.fillText('0 N', gX - 8, gY + 3);
      ctx.fillText('-0.025 N', gX - 8, gY - f3 * scaleF + 3);

      // Punto actual
      const ptX = gX + time * scaleT;
      const ptY = gY - currentForce * scaleF;
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.arc(ptX, ptY, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [time, currentPos, currentVel, currentForce, currentSection, viewMode, isDark, resizeTick]);

  return (
    <div className="space-y-4">
      {/* Selector de vistas */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
        <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-neutral-400">
          Modo de Visualización:
        </span>
        <div className="inline-flex flex-wrap rounded-xl p-1 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xs">
          <button
            onClick={() => setViewMode('track-fbd')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'track-fbd'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
            }`}
          >
            <MoveRight className="w-3.5 h-3.5" />
            <span>Pista Física & DCL</span>
          </button>
          <button
            onClick={() => setViewMode('graph-v')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'graph-v'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Gráfico v = v(t)</span>
          </button>
          <button
            onClick={() => setViewMode('graph-f')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'graph-f'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            <span>Gráfico F = F(t)</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner bg-slate-900">
        <canvas ref={canvasRef} className="w-full h-[540px] sm:h-[600px] lg:h-[640px] block" />
      </div>

      {/* Telemetría Oficial de Cátedra */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Tiempo t</div>
          <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {time.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">s</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Tramo Activo</div>
          <div className="text-sm font-bold text-blue-600 dark:text-blue-400">
            Tramo {currentSection}
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Posición x(t)</div>
          <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">
            {(currentPos * 100).toFixed(1)} <span className="text-[10px] font-normal text-slate-400">cm</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Velocidad v(t)</div>
          <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {(currentVel * 100).toFixed(1)} <span className="text-[10px] font-normal text-slate-400">cm/s</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Fuerza F(t)</div>
          <div className="text-sm font-bold text-rose-600 dark:text-rose-400">
            {currentForce.toFixed(3)} <span className="text-[10px] font-normal text-slate-400">N</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Distancia Total</div>
          <div className="text-sm font-bold text-amber-600 dark:text-amber-400">
            {(totalDistM * 100).toFixed(0)} <span className="text-[10px] font-normal text-slate-400">cm</span>
          </div>
        </div>
      </div>

      {/* Controles de salto y reproducción */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0f172a] hover:bg-neutral-800 text-white dark:bg-amber-500 dark:text-neutral-950 dark:hover:bg-amber-400 transition-colors shadow-xs"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pausar' : 'Iniciar'}</span>
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
            title="Reiniciar"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(10);
            }}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800"
          >
            Tramo 1 (10s · 50cm)
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(20);
            }}
            className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-800"
          >
            Tramo 2 (20s · 150cm)
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(40);
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-xs hover:bg-emerald-700"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Reposo (40s · 250cm)</span>
          </button>
        </div>

        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={tFinal}
            step={0.2}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-blue-600 dark:accent-amber-400 cursor-pointer"
          />
          <span className="text-xs font-mono text-slate-500 w-12 text-right">
            {time.toFixed(1)}s
          </span>
        </div>
      </div>
    </div>
  );
};
