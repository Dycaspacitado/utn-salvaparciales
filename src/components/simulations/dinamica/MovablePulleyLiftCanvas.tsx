import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MovablePulleyLiftSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Sliders, Eye, EyeOff, Layers, ArrowUpCircle } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface MovablePulleyLiftCanvasProps {
  config?: MovablePulleyLiftSimulationConfig;
}

type CaseKey = 'a' | 'b' | 'c' | 'd' | 'e';

const CASES_DATA: Record<CaseKey, { f: number; label: string; desc: string }> = {
  a: { f: 240, label: 'a) F = 240 N', desc: 'T = 120 N ⇒ Ambos en reposo (a₁=0, a₂=0)' },
  b: { f: 400, label: 'b) F = 400 N', desc: 'T = 200 N ⇒ Ambos en reposo (a₁=0, a₂=0)' },
  c: { f: 720, label: 'c) F = 720 N', desc: 'T = 360 N ⇒ m₁ en suelo, m₂ despega (a₂=5 m/s²)' },
  d: { f: 912, label: 'd) F = 912 N', desc: 'T = 456 N ⇒ Ambos despegan (a₁=1,4 m/s², a₂=9 m/s²)' },
  e: { f: 1200, label: 'e) F = 1200 N', desc: 'T = 600 N ⇒ Ambos despegan (a₁=5 m/s², a₂=15 m/s²)' },
};

export const MovablePulleyLiftCanvas: React.FC<MovablePulleyLiftCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m1 = config?.m1Kg ?? 40; // 40 kg
  const m2 = config?.m2Kg ?? 24; // 24 kg
  const g = 10; // 10 m/s^2

  const [activeCase, setActiveCase] = useState<CaseKey>(config?.presetCase ?? 'c');
  const [forceF, setForceF] = useState<number>(CASES_DATA[activeCase].f);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Dinámica física:
  // Polea móvil sin masa: F - 2T = 0 => T = F / 2
  const tension = forceF / 2;
  const p1 = m1 * g; // 400 N
  const p2 = m2 * g; // 240 N

  // Aceleraciones y normales
  const a1 = tension > p1 ? (tension - p1) / m1 : 0;
  const n1 = tension <= p1 ? p1 - tension : 0;
  const is1Airborne = tension > p1;

  const a2 = tension > p2 ? (tension - p2) / m2 : 0;
  const n2 = tension <= p2 ? p2 - tension : 0;
  const is2Airborne = tension > p2;

  // Cinemática
  const maxSimTime = 1.5;
  const disp1 = 0.5 * a1 * simTime * simTime;
  const disp2 = 0.5 * a2 * simTime * simTime;

  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= maxSimTime) {
            setIsPlaying(false);
            return maxSimTime;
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
  }, [isPlaying, maxSimTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleSelectCase = (k: CaseKey) => {
    setActiveCase(k);
    setForceF(CASES_DATA[k].f);
    handleReset();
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
      // MODO 1: MONTAJE FÍSICO 1:1 CON POLEA MÓVIL Y SUELO
      // =======================================================================
      const groundY = height - 60;
      drawSurfaceWithHatching(ctx, 40, groundY, width - 40, isDark, 'Suelo Horizontal Rígido');

      // Geometría del sistema
      const pulleyRadius = 32;
      const pulleyCenterX = width * 0.5;

      // Desplazamiento visual en píxeles (escala: 1 m = 18 px)
      const pxScale = 14;
      const disp1Px = Math.min(100, disp1 * pxScale);
      const disp2Px = Math.min(100, disp2 * pxScale);
      // La polea se mueve hacia arriba según la cinemática media de las cuerdas
      const dispPulleyPx = (disp1Px + disp2Px) / 2;

      const basePulleyY = groundY - 220;
      const currPulleyY = basePulleyY - dispPulleyPx;

      const ropeLeftX = pulleyCenterX - pulleyRadius;
      const ropeRightX = pulleyCenterX + pulleyRadius;

      // Bloques
      const b1W = 56;
      const b1H = 50;
      const b2W = 50;
      const b2H = 44;

      const b1X = ropeLeftX - b1W / 2;
      const b1Y = groundY - b1H - disp1Px;

      const b2X = ropeRightX - b2W / 2;
      const b2Y = groundY - b2H - disp2Px;

      // Cuerda continua sobre la polea
      ctx.save();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, currPulleyY, pulleyRadius, Math.PI, 0, false);
      ctx.moveTo(ropeLeftX, currPulleyY);
      ctx.lineTo(ropeLeftX, b1Y);
      ctx.moveTo(ropeRightX, currPulleyY);
      ctx.lineTo(ropeRightX, b2Y);
      ctx.stroke();

      // Polea móvil
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, currPulleyY, pulleyRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Garganta y perno
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, currPulleyY, pulleyRadius - 6, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#0f172a' : '#1e293b';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, currPulleyY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Horquilla y argolla superior para aplicar la fuerza F
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX, currPulleyY);
      ctx.lineTo(pulleyCenterX, currPulleyY - pulleyRadius - 15);
      ctx.stroke();
      ctx.restore();

      // Vector Fuerza F aplicado hacia arriba sobre la horquilla
      const fVecLen = Math.min(85, forceF * 0.065);
      drawVectorArrow(
        ctx,
        pulleyCenterX,
        currPulleyY - pulleyRadius - 15,
        pulleyCenterX,
        currPulleyY - pulleyRadius - 15 - fVecLen,
        '#f59e0b',
        `F = ${forceF.toFixed(0)} N`,
        { labelPosition: 'above', labelOffset: 14 }
      );

      // Dibujar Bloque 1 (m1 = 40 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#1e3a5f' : '#dbeafe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(b1X, b1Y, b1W, b1H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₁', ropeLeftX, b1Y + b1H * 0.38);
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillText(`${m1} kg`, ropeLeftX, b1Y + b1H * 0.72);
      ctx.restore();

      // Dibujar Bloque 2 (m2 = 24 kg)
      ctx.save();
      ctx.fillStyle = isDark ? '#4c1d24' : '#fee2e2';
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(b2X, b2Y, b2W, b2H, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#ffe4e6' : '#be123c';
      ctx.font = 'bold 11.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m₂', ropeRightX, b2Y + b2H * 0.38);
      ctx.font = '9.5px ui-monospace, monospace';
      ctx.fillText(`${m2} kg`, ropeRightX, b2Y + b2H * 0.72);
      ctx.restore();

      // =======================================================================
      // FUERZAS EN MONTAJE 1:1 CON ANCLAJE PERIFÉRICO (Regla de Oro #5)
      // =======================================================================
      const fScale = 0.08;

      // Sobre Bloque 1:
      // Tensión T hacia arriba
      drawVectorArrow(
        ctx,
        ropeLeftX,
        b1Y,
        ropeLeftX,
        b1Y - tension * fScale,
        '#0284c7',
        `T = ${tension.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );
      // Peso P1 hacia abajo
      drawVectorArrow(
        ctx,
        ropeLeftX,
        b1Y + b1H,
        ropeLeftX,
        b1Y + b1H + p1 * fScale,
        '#ef4444',
        `P₁ = ${p1.toFixed(0)} N`,
        { labelPosition: 'left', labelOffset: 16 }
      );
      // Normal N1 (si está apoyado)
      if (n1 > 0) {
        drawVectorArrow(
          ctx,
          ropeLeftX + 16,
          groundY,
          ropeLeftX + 16,
          groundY - n1 * fScale,
          '#10b981',
          `N₁ = ${n1.toFixed(0)} N`,
          { labelPosition: 'right', labelOffset: 14 }
        );
      }

      // Sobre Bloque 2:
      // Tensión T hacia arriba
      drawVectorArrow(
        ctx,
        ropeRightX,
        b2Y,
        ropeRightX,
        b2Y - tension * fScale,
        '#0284c7',
        `T = ${tension.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );
      // Peso P2 hacia abajo
      drawVectorArrow(
        ctx,
        ropeRightX,
        b2Y + b2H,
        ropeRightX,
        b2Y + b2H + p2 * fScale,
        '#ef4444',
        `P₂ = ${p2.toFixed(0)} N`,
        { labelPosition: 'right', labelOffset: 16 }
      );
      // Normal N2 (si está apoyado)
      if (n2 > 0) {
        drawVectorArrow(
          ctx,
          ropeRightX - 16,
          groundY,
          ropeRightX - 16,
          groundY - n2 * fScale,
          '#10b981',
          `N₂ = ${n2.toFixed(0)} N`,
          { labelPosition: 'left', labelOffset: 14 }
        );
      }

      // =======================================================================
      // CARRILES CINEMÁTICOS AISLADOS EXTERIORES (Regla de Oro #5)
      // =======================================================================
      // Carril m1 (extremo izquierdo)
      const tr1X = ropeLeftX - b1W / 2 - 40;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(tr1X, b1Y - 30);
      ctx.lineTo(tr1X, groundY + 10);
      ctx.stroke();
      ctx.restore();

      if (a1 > 0.05) {
        drawVectorArrow(
          ctx,
          tr1X,
          b1Y + b1H / 2,
          tr1X,
          b1Y + b1H / 2 - a1 * 6,
          '#eab308',
          `a₁ = ${a1.toFixed(1)} m/s² ↑`,
          { labelPosition: 'left', labelOffset: 14 }
        );
      } else {
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.textAlign = width < 440 ? 'left' : 'right';
        ctx.fillText(width < 440 ? 'a₁ = 0' : 'a₁ = 0 (en suelo)', width < 440 ? 12 : tr1X - 6, groundY - 14);
      }

      // Carril m2 (extremo derecho)
      const tr2X = ropeRightX + b2W / 2 + 40;
      ctx.save();
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(tr2X, b2Y - 30);
      ctx.lineTo(tr2X, groundY + 10);
      ctx.stroke();
      ctx.restore();

      if (a2 > 0.05) {
        drawVectorArrow(
          ctx,
          tr2X,
          b2Y + b2H / 2,
          tr2X,
          b2Y + b2H / 2 - a2 * 4.5,
          '#eab308',
          `a₂ = ${a2.toFixed(1)} m/s² ↑`,
          { labelPosition: 'right', labelOffset: 14 }
        );
      } else {
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.textAlign = width < 440 ? 'right' : 'left';
        ctx.fillText(width < 440 ? 'a₂ = 0' : 'a₂ = 0 (en suelo)', width < 440 ? width - 12 : tr2X + 6, groundY - 14);
      }
    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS / POLEA MÓVIL Y BLOQUES (RESPONSIVO 280..810)
      // =======================================================================
      const dclY = height * 0.48;
      const gap = width < 400 ? 6 : 12;
      const panelW = Math.min(165, Math.floor((width - gap * 4) / 3));
      const dclPX = gap + panelW / 2;
      const dcl1X = width / 2;
      const dcl2X = width - gap - panelW / 2;
      const panelTop = Math.max(46, dclY - 175);
      const panelH = Math.min(370, height - panelTop - 16);
      const forceScale = panelW < 110 ? 0.065 : 0.09;
      const isCompact = panelW < 120;

      // -------------------------------------------------------------
      // PANEL 1: DCL POLEA MÓVIL
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclPX - panelW / 2, panelTop, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 9.5 : 11}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'POLEA MÓVIL' : 'DCL POLEA MÓVIL', dclPX, panelTop + 22);
      ctx.font = `${isCompact ? 8.5 : 10}px ui-monospace, monospace`;
      ctx.fillText('mp=0 ⇒ F=2T', dclPX, panelTop + 38);

      // Círculo de la polea
      ctx.fillStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(dclPX, dclY, isCompact ? 14 : 18, 0, Math.PI * 2);
      ctx.fill();

      // Fuerza F hacia arriba (etiqueta 'end' centrada dentro del panel)
      drawVectorArrow(
        ctx,
        dclPX,
        dclY - (isCompact ? 14 : 18),
        dclPX,
        dclY - (isCompact ? 56 : 78),
        '#f59e0b',
        `F=${forceF}N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      // Dos tensiones T hacia abajo dentro del panel
      drawVectorArrow(
        ctx,
        dclPX - 10,
        dclY + 12,
        dclPX - 10,
        dclY + (isCompact ? 46 : 52),
        '#0284c7',
        'T',
        { labelPosition: 'left', labelOffset: 6 }
      );
      drawVectorArrow(
        ctx,
        dclPX + 10,
        dclY + 12,
        dclPX + 10,
        dclY + (isCompact ? 46 : 52),
        '#0284c7',
        'T',
        { labelPosition: 'right', labelOffset: 6 }
      );
      ctx.restore();

      // -------------------------------------------------------------
      // PANEL 2: DCL CUERPO 1 (40 kg)
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(dcl1X - panelW / 2, panelTop, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 9.5 : 11}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'CUERPO 1' : 'DCL CUERPO 1', dcl1X, panelTop + 22);
      ctx.font = `${isCompact ? 8.5 : 10}px ui-monospace, monospace`;
      ctx.fillText(isCompact ? `m₁=${m1} P₁=${p1}N` : `m₁ = ${m1} kg (P₁ = ${p1} N)`, dcl1X, panelTop + 38);

      // Bloque 1
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(dcl1X - 14, dclY - 14, 28, 28);

      // Fuerzas m1 contenidas dentro del panel (T arriba centrado en 'end', N arriba izquierda o end, P abajo centrado)
      drawVectorArrow(
        ctx,
        dcl1X + 4,
        dclY - 14,
        dcl1X + 4,
        dclY - 14 - Math.max(18, tension * forceScale),
        '#0284c7',
        `T=${tension.toFixed(0)}N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl1X,
        dclY + 14,
        dcl1X,
        dclY + 14 + Math.max(22, p1 * forceScale),
        '#ef4444',
        `P₁=${p1}N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      if (n1 > 0) {
        drawVectorArrow(
          ctx,
          dcl1X - 8,
          dclY - 14,
          dcl1X - 8,
          dclY - 14 - Math.max(14, n1 * forceScale * 0.7),
          '#10b981',
          `N₁=${n1.toFixed(0)}N`,
          { labelPosition: 'left', labelOffset: 6 }
        );
      }
      // Carril cinemático exclusivo en la banda inferior del panel (nunca cruza al panel vecino)
      const band1Y = panelTop + panelH - 26;
      if (a1 > 0.05) {
        ctx.fillStyle = '#eab308';
        ctx.font = `bold ${isCompact ? 8.5 : 9.5}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`a₁ = ${a1.toFixed(1)} m/s² ↑`, dcl1X, band1Y);
      } else {
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = `bold ${isCompact ? 8.5 : 9.5}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(isCompact ? 'a₁ = 0' : 'a₁ = 0 (en suelo)', dcl1X, band1Y);
      }
      ctx.restore();

      // -------------------------------------------------------------
      // PANEL 3: DCL CUERPO 2 (24 kg)
      // -------------------------------------------------------------
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(dcl2X - panelW / 2, panelTop, panelW, panelH, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = `bold ${isCompact ? 9.5 : 11}px ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? 'CUERPO 2' : 'DCL CUERPO 2', dcl2X, panelTop + 22);
      ctx.font = `${isCompact ? 8.5 : 10}px ui-monospace, monospace`;
      ctx.fillText(isCompact ? `m₂=${m2} P₂=${p2}N` : `m₂ = ${m2} kg (P₂ = ${p2} N)`, dcl2X, panelTop + 38);

      // Bloque 2
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(dcl2X - 14, dclY - 14, 28, 28);

      // Fuerzas m2 dentro del panel
      drawVectorArrow(
        ctx,
        dcl2X + 4,
        dclY - 14,
        dcl2X + 4,
        dclY - 14 - Math.max(18, tension * forceScale),
        '#0284c7',
        `T=${tension.toFixed(0)}N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      drawVectorArrow(
        ctx,
        dcl2X,
        dclY + 14,
        dcl2X,
        dclY + 14 + Math.max(22, p2 * forceScale),
        '#ef4444',
        `P₂=${p2}N`,
        { labelPosition: 'end', labelOffset: 10 }
      );
      if (n2 > 0) {
        drawVectorArrow(
          ctx,
          dcl2X - 8,
          dclY - 14,
          dcl2X - 8,
          dclY - 14 - Math.max(14, n2 * forceScale * 0.7),
          '#10b981',
          `N₂=${n2.toFixed(0)}N`,
          { labelPosition: 'left', labelOffset: 6 }
        );
      }
      // Carril cinemático exclusivo en la banda inferior del panel (100% contenido en PANEL 3)
      const band2Y = panelTop + panelH - 26;
      if (a2 > 0.05) {
        ctx.fillStyle = '#eab308';
        ctx.font = `bold ${isCompact ? 8.5 : 9.5}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(`a₂ = ${a2.toFixed(1)} m/s² ↑`, dcl2X, band2Y);
      } else {
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = `bold ${isCompact ? 8.5 : 9.5}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(isCompact ? 'a₂ = 0' : 'a₂ = 0 (en suelo)', dcl2X, band2Y);
      }
      ctx.restore();
    }
  }, [viewMode, m1, m2, forceF, tension, p1, p2, a1, a2, n1, n2, disp1, disp2, simTime, isDark, resizeTick]);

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

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-slate-900 shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría Dinámica debajo del lienzo (cero obstrucción de DCL o montaje) */}
      {showHud && (
        <div className="p-3 rounded-2xl bg-white dark:bg-[#181614] border border-slate-200 dark:border-[#373432] shadow-sm space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-[#2c2a27] pb-1.5">
            <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300 uppercase">
              Polea Móvil Traccionada
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
              T = F / 2
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Fuerza F:</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{forceF} N</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Tensión T = F/2:</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">{tension.toFixed(1)} N</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">m₁ (40 kg, P=400N):</span>
              <span className={`font-bold ${is1Airborne ? 'text-amber-600 dark:text-amber-400' : 'text-slate-600 dark:text-slate-300'}`}>
                {is1Airborne ? `Despega (a₁=${a1.toFixed(1)} m/s²)` : `En Suelo (N₁=${n1.toFixed(0)} N)`}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">m₂ (24 kg, P=240N):</span>
              <span className={`font-bold ${is2Airborne ? 'text-rose-600 dark:text-rose-400' : 'text-slate-600 dark:text-slate-300'}`}>
                {is2Airborne ? `Despega (a₂=${a2.toFixed(1)} m/s²)` : `En Suelo (N₂=${n2.toFixed(0)} N)`}
              </span>
            </div>
          </div>

          <div className="pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[10px] font-mono text-slate-600 dark:text-slate-400">
            {CASES_DATA[activeCase].desc}
          </div>
        </div>
      )}

      {/* Selector de los 5 Casos Oficiales y Controles */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Pastillas de los 5 Casos Oficiales */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono text-slate-500 mr-1 flex items-center gap-1">
            <ArrowUpCircle className="w-3.5 h-3.5 text-blue-500" /> Casos Guía:
          </span>
          {(['a', 'b', 'c', 'd', 'e'] as CaseKey[]).map((k) => (
            <button
              key={k}
              onClick={() => handleSelectCase(k)}
              className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all cursor-pointer ${
                activeCase === k
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
              }`}
            >
              {CASES_DATA[k].label}
            </button>
          ))}
        </div>

        {/* Toolbar de Play/Reset y Slider libre */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-[#373432]">
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Ajuste fino F:</span>
            <input
              type="range"
              min="100"
              max="1500"
              step="10"
              value={forceF}
              onChange={(e) => {
                setForceF(parseFloat(e.target.value));
                handleReset();
              }}
              className="w-28 sm:w-36 accent-amber-600"
            />
            <span className="text-xs font-mono font-bold w-14 text-slate-700 dark:text-[#e7e1de]">
              {forceF} N
            </span>
          </div>

          <div className="flex items-center gap-2">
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
    </div>
  );
};
