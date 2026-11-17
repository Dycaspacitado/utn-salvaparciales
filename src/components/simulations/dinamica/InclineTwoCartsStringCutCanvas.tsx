import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclineTwoCartsStringCutSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Scissors, AlertTriangle, ShieldCheck } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclineTwoCartsStringCutCanvasProps {
  config?: InclineTwoCartsStringCutSimulationConfig;
}

type StageType = 'rest' | 'pulled' | 'cut';

export const InclineTwoCartsStringCutCanvas: React.FC<InclineTwoCartsStringCutCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [stage, setStage] = useState<StageType>(config?.stage ?? 'pulled');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Parámetros físicos
  const m1 = config?.m1Kg ?? 6; // Carro 1 en rampa
  const m2 = config?.m2Kg ?? 14; // Carro 2 en plano horizontal
  const muC = config?.muC ?? 0.5;
  const angleDeg = config?.angleDeg ?? 37;
  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = 0.6;
  const cosTheta = 0.8;
  const g = 10;
  const f1 = config?.f1N ?? 10;
  const f2 = config?.f2N ?? 80;

  // Carro 1:
  const p1 = m1 * g; // 60 N
  const p1x = p1 * sinTheta; // 36 N
  const p1y = p1 * cosTheta; // 48 N
  const n1 = p1y; // 48 N
  const fc1 = muC * n1; // 24 N
  const muEMin = p1x / n1; // 36 / 48 = 0.75

  // Carro 2:
  const p2 = m2 * g; // 140 N
  const n2 = p2; // 140 N

  // Dinámica por etapa:
  // Etapa 1 (fig. 1 - Reposo): T = 0, fr = 36 N, a = 0
  // Etapa 2 (fig. 2 - Vinculado tirado): a = 0.5 m/s², T = 73 N, fr = 24 N rampa abajo
  // Etapa 3 (Corte de cuerda):
  //   Carro 2: acelera a la izq con a2 = F2 / m2 = 80 / 14 = 5.71 m/s²
  //   Carro 1: sube frenando con a1_brake = (P1x + F1 + fc1) / m1 = (36 + 10 + 24) / 6 = 11.66 m/s²
  //            luego desciende con a1_down = (P1x + F1 - fc1) / m1 = (36 + 10 - 24) / 6 = 3.66 m/s²

  // Cinemática en animación
  // Suponemos una velocidad inicial de corte de v0 = 1.0 m/s si venía de pulled
  const vCut0 = 1.0;
  // Tiempo que tarda carro 1 en frenar: tStop = vCut0 / a1_brake = 1.0 / 11.666 = 0.0857 s
  const a1Brake = 70 / 6; // 11.666 m/s²
  const a1Down = 22 / 6; // 3.666 m/s²
  const a2Cut = 80 / 14; // 5.714 m/s²
  const tStop1 = vCut0 / a1Brake;
  const dStop1 = (vCut0 * vCut0) / (2 * a1Brake);

  let currentDist1 = 0;
  let currentDist2 = 0;
  let currentSpeed1 = 0;
  let currentSpeed2 = 0;

  if (stage === 'rest') {
    currentDist1 = 0;
    currentDist2 = 0;
    currentSpeed1 = 0;
    currentSpeed2 = 0;
  } else if (stage === 'pulled') {
    const a = 0.5;
    currentDist1 = 0.5 * a * simTime * simTime; // subiendo por la rampa
    currentDist2 = 0.5 * a * simTime * simTime; // moviéndose a la izquierda
    currentSpeed1 = a * simTime;
    currentSpeed2 = a * simTime;
  } else if (stage === 'cut') {
    // Carro 2 acelera hacia la izquierda
    currentDist2 = vCut0 * simTime + 0.5 * a2Cut * simTime * simTime;
    currentSpeed2 = vCut0 + a2Cut * simTime;

    // Carro 1
    if (simTime <= tStop1) {
      currentDist1 = vCut0 * simTime - 0.5 * a1Brake * simTime * simTime;
      currentSpeed1 = vCut0 - a1Brake * simTime;
    } else {
      const dtAfter = simTime - tStop1;
      currentDist1 = dStop1 - 0.5 * a1Down * dtAfter * dtAfter;
      currentSpeed1 = -a1Down * dtAfter;
    }
  }

  // Animation Loop
  useEffect(() => {
    let animId: number;
    if (isPlaying && stage !== 'rest') {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.04, (now - lastTime) / 1000);
        lastTime = now;
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= 3.5) {
            setIsPlaying(false);
            return 3.5;
          }
          return next;
        });
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, stage]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleStageChange = (s: StageType) => {
    setStage(s);
    setIsPlaying(false);
    setSimTime(0);
  };

  // Canvas render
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

    const w = rect.width;
    const h = rect.height;

    // Fondo
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    drawTechnicalGrid(ctx, w, h, 32, isDark);

    if (viewMode === 'real') {
      // Geometría del montaje: Plataforma horizontal superior que conecta con rampa descendente
      const tableLeftX = w * 0.08;
      const tableTopY = h * 0.38;
      const rampCornerX = w * 0.52;
      const rampBottomX = w * 0.92;
      const rampBottomY = tableTopY + (rampBottomX - rampCornerX) * Math.tan(thetaRad);

      // Suelo / Cuña
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(226, 232, 240, 0.85)';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(tableLeftX, tableTopY);
      ctx.lineTo(rampCornerX, tableTopY);
      ctx.lineTo(rampBottomX, rampBottomY);
      ctx.lineTo(rampBottomX, rampBottomY + 30);
      ctx.lineTo(tableLeftX, rampBottomY + 30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hatching
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      for (let x = tableLeftX; x <= rampBottomX; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, rampBottomY + 30);
        ctx.lineTo(x - 8, rampBottomY + 38);
        ctx.stroke();
      }

      // Polea en la esquina de unión
      const pulleyR = 12;
      const pulleyX = rampCornerX;
      const pulleyY = tableTopY - 2;

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.strokeStyle = isDark ? '#f8fafc' : '#1e293b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Carro 2 en plataforma horizontal
      const c2W = 50;
      const c2H = 28;
      const pixScale = 38;
      const c2BaseX = rampCornerX - 110;
      const c2CurrentX = Math.max(tableLeftX + 30, c2BaseX - currentDist2 * pixScale);
      const c2CenterY = tableTopY - c2H / 2 - 6;

      // Ruedas Carro 2
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(c2CurrentX - 16, tableTopY - 4, 4, 0, Math.PI * 2);
      ctx.arc(c2CurrentX + 16, tableTopY - 4, 4, 0, Math.PI * 2);
      ctx.fill();

      // Cuerpo Carro 2
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(c2CurrentX - c2W / 2, c2CenterY - c2H / 2, c2W, c2H);
      ctx.strokeRect(c2CurrentX - c2W / 2, c2CenterY - c2H / 2, c2W, c2H);

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('2 (14kg)', c2CurrentX, c2CenterY + 4);

      // Carro 1 en rampa inclinada
      const c1W = 48;
      const c1H = 26;
      const rampHypot = Math.hypot(rampBottomX - rampCornerX, rampBottomY - tableTopY);
      const c1BaseRampS = rampHypot * 0.55;
      // currentDist1 > 0 significa que sube por la rampa hacia la polea
      const c1ActualRampS = Math.max(50, Math.min(rampHypot - 40, c1BaseRampS - currentDist1 * pixScale));
      const c1CenterX = rampCornerX + c1ActualRampS * Math.cos(thetaRad);
      const c1CenterY = tableTopY + c1ActualRampS * Math.sin(thetaRad);

      // Cuerda
      if (stage !== 'cut') {
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.2;
        // Segmento horizontal
        ctx.beginPath();
        ctx.moveTo(c2CurrentX + c2W / 2, c2CenterY);
        ctx.lineTo(pulleyX, tableTopY - pulleyR);
        ctx.stroke();

        // Segmento inclinado
        const c1EdgeX = c1CenterX - (c1W / 2) * Math.cos(thetaRad) - (c1H / 2 + 6) * Math.sin(thetaRad);
        const c1EdgeY = c1CenterY - (c1W / 2) * Math.sin(thetaRad) + (c1H / 2 + 6) * Math.cos(thetaRad);
        ctx.beginPath();
        ctx.moveTo(pulleyX + pulleyR * Math.cos(thetaRad), tableTopY + pulleyR * Math.sin(thetaRad));
        ctx.lineTo(c1CenterX - (c1W / 2) * Math.cos(thetaRad), c1CenterY - (c1W / 2) * Math.sin(thetaRad) - 6);
        ctx.stroke();
      } else {
        // Cuerda rota (cortada)
        ctx.strokeStyle = '#ef4444';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(c2CurrentX + c2W / 2, c2CenterY);
        ctx.lineTo(c2CurrentX + c2W / 2 + 25, c2CenterY);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(pulleyX - 15, tableTopY - pulleyR);
        ctx.lineTo(pulleyX, tableTopY - pulleyR);
        ctx.stroke();
        ctx.setLineDash([]);

        // Rótulo de corte
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.fillText('¡CORTADA!', (c2CurrentX + pulleyX) / 2, tableTopY - 24);
      }

      // Dibujar Carro 1 rotado a 37°
      ctx.save();
      ctx.translate(c1CenterX, c1CenterY);
      ctx.rotate(thetaRad);

      // Ruedas Carro 1
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(-15, -4, 4, 0, Math.PI * 2);
      ctx.arc(15, -4, 4, 0, Math.PI * 2);
      ctx.fill();

      // Cuerpo Carro 1
      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(147, 51, 234, 0.2)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-c1W / 2, -c1H - 6, c1W, c1H);
      ctx.strokeRect(-c1W / 2, -c1H - 6, c1W, c1H);

      ctx.fillStyle = isDark ? '#f3e8ff' : '#6b21a8';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('1 (6kg)', 0, -c1H / 2 - 2);

      ctx.restore();

      // Fuerzas externas aplicadas en etapas 'pulled' y 'cut'
      if (stage === 'pulled' || stage === 'cut') {
        // F2 = 80 N aplicada a Carro 2 hacia la izquierda
        drawVectorArrow(ctx, c2CurrentX - c2W / 2, c2CenterY, c2CurrentX - c2W / 2 - 45, c2CenterY, '#3b82f6', 'F₂ = 80 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });

        // F1 = 10 N aplicada a Carro 1 rampa abajo (hacia el fondo a la derecha)
        const f1EndX = c1CenterX + (c1W / 2 + 35) * Math.cos(thetaRad);
        const f1EndY = c1CenterY + (c1W / 2 + 35) * Math.sin(thetaRad);
        drawVectorArrow(ctx, c1CenterX + (c1W / 2) * Math.cos(thetaRad), c1CenterY + (c1W / 2) * Math.sin(thetaRad), f1EndX, f1EndY, '#f59e0b', 'F₁ = 10 N', {
          labelPosition: 'end',
          labelOffset: 16,
        });
      }

      // Carriles Cinemáticos Exteriores
      if (stage === 'pulled') {
        // Aceleración común a = 0.5 m/s²
        drawVectorArrow(ctx, c2CurrentX, c2CenterY - 36, c2CurrentX - 35, c2CenterY - 36, '#a855f7', 'a = 0,5 m/s²', {
          labelPosition: 'above',
          labelOffset: 12,
        });
      } else if (stage === 'cut') {
        // Carro 2 acelera con a2 = 5.71 m/s² a la izq
        drawVectorArrow(ctx, c2CurrentX, c2CenterY - 36, c2CurrentX - 60, c2CenterY - 36, '#a855f7', '|a₂| = 5,71 m/s²', {
          labelPosition: 'above',
          labelOffset: 12,
        });

        // Carro 1 acelera rampa abajo
        const c1AccelLabel = currentSpeed1 > 0 ? '|a₁| = 11,66 m/s² (frena)' : '|a₁| = 3,66 m/s² (baja)';
        const c1AccEndX = c1CenterX + 45 * Math.cos(thetaRad);
        const c1AccEndY = c1CenterY + 45 * Math.sin(thetaRad);
        drawVectorArrow(ctx, c1CenterX + 10 * Math.cos(thetaRad) + 30 * Math.sin(thetaRad), c1CenterY + 10 * Math.sin(thetaRad) - 30 * Math.cos(thetaRad), c1AccEndX + 30 * Math.sin(thetaRad), c1AccEndY - 30 * Math.cos(thetaRad), '#ec4899', c1AccelLabel, {
          labelPosition: 'end',
          labelOffset: 14,
        });
      }

      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DESACOPLADO
      // =======================================================================
      // Carrito 2 aislado (ejes horizontales y verticales)
      const dcl2X = w * 0.28;
      const dcl2Y = h * 0.48;

      ctx.save();
      ctx.translate(dcl2X, dcl2Y);

      // Ejes guía
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-100, 0);
      ctx.lineTo(100, 0);
      ctx.moveTo(0, -90);
      ctx.lineTo(0, 90);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bloque 2
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(2, 132, 199, 0.15)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-28, -24, 56, 48);
      ctx.strokeRect(-28, -24, 56, 48);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Carro 2 (14kg)', 0, -32);

      const fScale = 1.0;
      // Normal N2 y Peso P2
      drawVectorArrow(ctx, 0, 0, 0, -n2 * 0.4, '#06b6d4', 'N₂ = 140 N', { labelPosition: 'end', labelOffset: 14 });
      drawVectorArrow(ctx, 0, 0, 0, p2 * 0.4, '#ef4444', 'P₂ = 140 N', { labelPosition: 'end', labelOffset: 14 });

      if (stage === 'rest') {
        ctx.fillStyle = '#10b981';
        ctx.font = '11px ui-monospace, monospace';
        ctx.fillText('T = 0 N (Sin fuerzas horizontales)', 0, 48);
      } else if (stage === 'pulled') {
        drawVectorArrow(ctx, 0, 0, -f2 * fScale, 0, '#3b82f6', 'F₂ = 80 N', { labelPosition: 'end', labelOffset: 14 });
        drawVectorArrow(ctx, 0, 0, 73 * fScale, 0, '#10b981', 'T = 73 N', { labelPosition: 'end', labelOffset: 14 });
      } else if (stage === 'cut') {
        drawVectorArrow(ctx, 0, 0, -f2 * fScale, 0, '#3b82f6', 'F₂ = 80 N', { labelPosition: 'end', labelOffset: 14 });
        ctx.fillStyle = '#ef4444';
        ctx.font = '11px ui-monospace, monospace';
        ctx.fillText('T = 0 N (Cuerda cortada)', 40, 20);
      }
      ctx.restore();

      // Carrito 1 aislado (ejes inclinados a 37°)
      const dcl1X = w * 0.72;
      const dcl1Y = h * 0.48;

      ctx.save();
      ctx.translate(dcl1X, dcl1Y);
      ctx.rotate(-thetaRad);

      // Ejes guía
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-110, 0);
      ctx.lineTo(110, 0);
      ctx.moveTo(0, -90);
      ctx.lineTo(0, 90);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bloque 1
      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : 'rgba(147, 51, 234, 0.15)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-26, -22, 52, 44);
      ctx.strokeRect(-26, -22, 52, 44);

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Carro 1 (6kg)', 0, -30);

      // Normal N1 y P1y
      drawVectorArrow(ctx, 0, 0, 0, -n1 * fScale, '#06b6d4', 'N₁ = 48 N', { labelPosition: 'end', labelOffset: 14 });
      drawVectorArrow(ctx, 0, 0, 0, p1y * fScale, '#f87171', 'P₁ᵧ = 48 N', { labelPosition: 'end', labelOffset: 14 });

      // Componente P1x hacia abajo (-x)
      drawVectorArrow(ctx, 0, 0, -p1x * fScale, 0, '#ef4444', 'P₁ₓ = 36 N', { labelPosition: 'end', labelOffset: 14 });

      if (stage === 'rest') {
        // En reposo T = 0, rozamiento equilibra P1x: fr = 36 N hacia +x (hacia arriba)
        drawVectorArrow(ctx, 0, 0, 36 * fScale, 0, '#f59e0b', 'f_r = 36 N', { labelPosition: 'end', labelOffset: 14 });
      } else if (stage === 'pulled') {
        // T = 73 N hacia +x (hacia arriba)
        drawVectorArrow(ctx, 0, 0, 73 * fScale, 0, '#10b981', 'T = 73 N', { labelPosition: 'end', labelOffset: 14 });
        // F1 = 10 N hacia -x (hacia abajo)
        drawVectorArrow(ctx, 0, 8, -f1 * fScale * 2, 8, '#3b82f6', 'F₁ = 10 N', { labelPosition: 'end', labelOffset: 14 });
        // fc = 24 N hacia -x (hacia abajo)
        drawVectorArrow(ctx, 0, -8, -fc1 * fScale, -8, '#f59e0b', 'f_c = 24 N', { labelPosition: 'end', labelOffset: 14 });
      } else if (stage === 'cut') {
        // T = 0
        drawVectorArrow(ctx, 0, 8, -f1 * fScale * 2, 8, '#3b82f6', 'F₁ = 10 N', { labelPosition: 'end', labelOffset: 14 });
        if (currentSpeed1 > 0) {
          // Mientras sube, rozamiento hacia abajo
          drawVectorArrow(ctx, 0, -8, -fc1 * fScale, -8, '#f59e0b', 'f_c = 24 N (↓)', { labelPosition: 'end', labelOffset: 14 });
        } else {
          // Cuando desciende, rozamiento hacia arriba
          drawVectorArrow(ctx, 0, -8, fc1 * fScale, -8, '#f59e0b', 'f_c = 24 N (↑)', { labelPosition: 'end', labelOffset: 14 });
        }
      }

      ctx.restore();
    }
  }, [viewMode, stage, simTime, currentDist1, currentDist2, currentSpeed1, currentSpeed2, thetaRad, p1x, p1y, n1, fc1, n2, p2, f1, f2, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      {/* Barra superior de control */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mr-1">ETAPAS:</span>
          <button
            onClick={() => handleStageChange('rest')}
            className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition border ${
              stage === 'rest'
                ? 'bg-sky-500 border-sky-400 text-white shadow-md shadow-sky-500/20'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            1. Reposo (Fig. 1)
          </button>
          <button
            onClick={() => handleStageChange('pulled')}
            className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition border ${
              stage === 'pulled'
                ? 'bg-sky-500 border-sky-400 text-white shadow-md shadow-sky-500/20'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            2. Fuerzas F₁, F₂ (Fig. 2)
          </button>
          <button
            onClick={() => handleStageChange('cut')}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-mono font-bold transition border ${
              stage === 'cut'
                ? 'bg-rose-600 border-rose-500 text-white shadow-md shadow-rose-600/20'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 hover:bg-rose-100'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            3. Corte de Cuerda
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* Conmutador Multi-Vista */}
          <button
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold transition ${
              viewMode === 'dcl'
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'real' ? 'Ver DCL Desacoplado' : 'Ver Montaje 1:1'}
          </button>

          {/* Toggle HUD */}
          <button
            onClick={() => setShowHud(!showHud)}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <Eye className="w-4 h-4 text-sky-500" /> : <EyeOff className="w-4 h-4" />}
          </button>

          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={stage === 'rest'}
            className={`p-1.5 rounded-xl border text-xs font-mono transition ${
              stage === 'rest'
                ? 'opacity-40 cursor-not-allowed bg-slate-200 dark:bg-slate-800 text-slate-400'
                : isPlaying
                ? 'bg-amber-500 border-amber-600 text-white'
                : 'bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-500'
            }`}
            title={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Reset */}
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            title="Reiniciar"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info didáctica del estado */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        {stage === 'rest' && (
          <span className="text-slate-700 dark:text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-500 inline mr-1" />
            <strong>Fig. 1 (Reposo):</strong> Sin fuerzas externas ⟹ T = 0 N, rozamiento equilibra el peso propio: f_r = 36 N. Coeficiente mínimo μ_e = 36/48 = 0,75.
          </span>
        )}
        {stage === 'pulled' && (
          <span className="text-slate-700 dark:text-slate-300">
            <Activity className="w-4 h-4 text-sky-500 inline mr-1" />
            <strong>Fig. 2 (Fuerzas F₁ y F₂):</strong> F₂ = 80 N vence a F₁ + P₁ₓ + f_c (70 N) ⟹ Aceleración común a = 0,5 m/s² hacia la izquierda.
          </span>
        )}
        {stage === 'cut' && (
          <span className="text-rose-700 dark:text-rose-300">
            <AlertTriangle className="w-4 h-4 text-rose-500 inline mr-1" />
            <strong>Corte de Cuerda:</strong> Carro 2 acelera a la izq con |a₂| = 5,71 m/s². Carro 1 sube frenando con |a₁| = 11,66 m/s² y luego desciende con |a₁| = 3,66 m/s².
          </span>
        )}
      </div>

      {/* Canvas con altura estricta */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-slate-900 shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Telemetría debajo del lienzo (cero superposición sobre carritos o aceleración) */}
      {showHud && (
        <div className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs space-y-2 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1.5">
            <span className="font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" /> Telemetría (Problema 52)
            </span>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">{stage}</span>
          </div>

          {stage === 'rest' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Tensión cuerda T</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">0 N</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Rozamiento estático f_r</span>
                <span className="font-bold text-amber-600 dark:text-amber-300">36 N</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">μ_e mínimo requerido</span>
                <span className="font-bold text-sky-600 dark:text-sky-300">0,75</span>
              </div>
            </div>
          )}

          {stage === 'pulled' && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Aceleración común a</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">0,50 m/s² (←)</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Tensión de enlace T</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-300">73 N</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Fuerza F₂ (Carro 2)</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">80 N</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Fuerza F₁ (Carro 1)</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">10 N</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Rozamiento cinético f_c</span>
                <span className="font-bold text-rose-600 dark:text-rose-300">24 N</span>
              </div>
            </div>
          )}

          {stage === 'cut' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Aceleración Carro 2</span>
                <span className="font-bold text-purple-600 dark:text-purple-400">|a₂| = 5,71 m/s² (←)</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Carro 1 (Frenado subida)</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">|a₁| = 11,66 m/s² (↓)</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 block text-[10px]">Carro 1 (Descenso libre)</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">|a₁| = 3,66 m/s² (↓)</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
