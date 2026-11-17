import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclineTwoBoxesFrictionCasesSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Clock, ShieldCheck } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclineTwoBoxesFrictionCasesCanvasProps {
  config?: InclineTwoBoxesFrictionCasesSimulationConfig;
}

type CaseKey = 'a' | 'b' | 'c' | 'd';

export const InclineTwoBoxesFrictionCasesCanvas: React.FC<InclineTwoBoxesFrictionCasesCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [activeCase, setActiveCase] = useState<CaseKey>(config?.activeCase ?? 'a');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Parámetros físicos base
  const angleDeg = config?.angleDeg ?? 37;
  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = 0.6;
  const cosTheta = 0.8;
  const g = 10;
  const muE = config?.muE ?? 0.3;
  const muC = config?.muC ?? 0.2;

  // Parámetros según el caso seleccionado
  // a) m1 = 4 kg, m2 = 2 kg
  // b) m1 = 6 kg, m2 = 2 kg
  // c) m1 = 4 kg, m2 = 3 kg
  // d) m1 = 4 kg, m2 = 3.36 kg (2 + 1.36 kg)
  let m1 = 4;
  let m2 = 2;
  let caseLabel = 'a) Caso Base: Reposo';
  let caseDesc = 'm₁ = 4 kg, m₂ = 2 kg. Tendencia motriz (4 N) ≤ fe,max (9,6 N).';

  if (activeCase === 'b') {
    m1 = 6;
    m2 = 2;
    caseLabel = 'b) Caja 1 recargada (+2 kg)';
    caseDesc = 'm₁ = 6 kg, m₂ = 2 kg. Tendencia (16 N) > fe,max (14,4 N) ⟹ Acelera rampa abajo.';
  } else if (activeCase === 'c') {
    m1 = 4;
    m2 = 3;
    caseLabel = 'c) Caja 2 recargada (+1 kg)';
    caseDesc = 'm₁ = 4 kg, m₂ = 3 kg. Tendencia rampa arriba (6 N) ≤ fe,max (9,6 N) ⟹ Reposo.';
  } else if (activeCase === 'd') {
    m1 = 4;
    m2 = 3.36; // 2 + 1.36
    caseLabel = 'd) Masa crítica m\' = 1,36 kg en caja 2';
    caseDesc = 'm₁ = 4 kg, m₂ = 3,36 kg. Supera fe,max (9,6 N) ⟹ Acelera rampa arriba / caja 2 desciende.';
  }

  // Dinámica analítica exacta
  const p1 = m1 * g;
  const p1x = p1 * sinTheta;
  const p1y = p1 * cosTheta;
  const normal1 = p1y;
  const feMax = muE * normal1;
  const p2 = m2 * g;

  let accel = 0;
  let tension = 0;
  let friction = 0;
  let motionDir: 'none' | 'down-left' | 'up-right' = 'none';

  if (activeCase === 'a') {
    // P1x = 24 N, P2 = 20 N => tendencia hacia abajo de la rampa = 4 N <= feMax (9.6 N)
    accel = 0;
    tension = 20;
    friction = 4; // hacia arriba de la rampa
    motionDir = 'none';
  } else if (activeCase === 'b') {
    // P1x = 36 N, P2 = 20 N => tendencia = 16 N > 14.4 N => se mueve hacia abajo rampa
    const fc = muC * normal1; // 0.2 * 48 = 9.6 N
    friction = fc;
    accel = 0.8; // (36 - 20 - 9.6)/(6+2) = 6.4 / 8 = 0.8 m/s²
    tension = 21.6; // 20 + 2 * 0.8 = 21.6 N
    motionDir = 'down-left';
  } else if (activeCase === 'c') {
    // P1x = 24 N, P2 = 30 N => tendencia rampa arriba = 6 N <= feMax (9.6 N)
    accel = 0;
    tension = 30;
    friction = 6; // rampa abajo
    motionDir = 'none';
  } else if (activeCase === 'd') {
    // m' = 1.36 kg agregado a m2 => m2 = 3.36 kg
    const fc = muC * normal1; // 0.2 * 32 = 6.4 N
    friction = fc;
    accel = 0.435; // (33.6 - 24 - 6.4) / (4 + 3.36) = 3.2 / 7.36 = 0.43478 m/s²
    tension = 32.14;
    motionDir = 'up-right';
  }

  const maxSimTime = 3.0;
  const currentDist = 0.5 * accel * simTime * simTime;
  const currentSpeed = accel * simTime;

  // Bucle de animación
  useEffect(() => {
    let animId: number;
    if (isPlaying && accel > 0) {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.04, (now - lastTime) / 1000);
        lastTime = now;
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= maxSimTime) {
            setIsPlaying(false);
            return maxSimTime;
          }
          return next;
        });
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, accel, maxSimTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleCaseChange = (c: CaseKey) => {
    setActiveCase(c);
    setIsPlaying(false);
    setSimTime(0);
  };

  // Renderizado en Canvas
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

    // Fondo técnico
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    drawTechnicalGrid(ctx, w, h, 32, isDark);

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 REAL
      // =======================================================================
      const rampBaseX = w * 0.08;
      const rampBaseY = h * 0.76;
      const rampWidth = Math.min(w * 0.58, 360);
      const rampHeight = rampWidth * Math.tan(thetaRad);
      const rampTopX = rampBaseX + rampWidth;
      const rampTopY = rampBaseY - rampHeight;
      const rampHypot = Math.hypot(rampWidth, rampHeight);

      // 1. Rampa
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(226, 232, 240, 0.85)';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(rampBaseX, rampBaseY);
      ctx.lineTo(rampTopX, rampTopY);
      ctx.lineTo(rampTopX, rampBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Suelo rayado
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      for (let x = rampBaseX; x <= w * 0.95; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, rampBaseY);
        ctx.lineTo(x - 8, rampBaseY + 8);
        ctx.stroke();
      }

      // Ángulo 37°
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rampBaseX, rampBaseY, 34, -thetaRad, 0);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('37°', rampBaseX + 40, rampBaseY - 8);

      // 2. Polea en la cúspide
      const pulleyR = 14;
      const pulleyCenterX = rampTopX;
      const pulleyCenterY = rampTopY - 4;
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.strokeStyle = isDark ? '#f8fafc' : '#1e293b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, pulleyR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.beginPath();
      ctx.arc(pulleyCenterX, pulleyCenterY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 3. Posición de Caja 1 en la rampa
      // Desplazamiento dinámico escalado en píxeles
      const scalePixPerM = 40;
      let sDisp = 0;
      if (motionDir === 'down-left') {
        sDisp = -currentDist * scalePixPerM; // hacia abajo de la rampa
      } else if (motionDir === 'up-right') {
        sDisp = currentDist * scalePixPerM; // hacia arriba de la rampa
      }

      const baseRampDist = rampHypot * 0.55;
      const actualRampDist = Math.max(70, Math.min(rampHypot - 50, baseRampDist + sDisp));
      const box1CenterX = rampBaseX + actualRampDist * Math.cos(thetaRad);
      const box1CenterY = rampBaseY - actualRampDist * Math.sin(thetaRad);

      const bW = 46;
      const bH = 34;

      // Cuerda de caja 1 a polea
      const boxEdgeRampX = box1CenterX + (bW / 2) * Math.cos(thetaRad) - (bH / 2) * Math.sin(thetaRad);
      const boxEdgeRampY = box1CenterY - (bW / 2) * Math.sin(thetaRad) - (bH / 2) * Math.cos(thetaRad);

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(boxEdgeRampX, boxEdgeRampY);
      ctx.lineTo(pulleyCenterX - pulleyR * Math.sin(thetaRad), pulleyCenterY - pulleyR * Math.cos(thetaRad));
      ctx.stroke();

      // 4. Dibujar Caja 1 orientada a 37°
      ctx.save();
      ctx.translate(box1CenterX, box1CenterY);
      ctx.rotate(-thetaRad);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-bW / 2, -bH, bW, bH);
      ctx.strokeRect(-bW / 2, -bH, bW, bH);

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m₁=${m1}kg`, 0, -bH / 2 + 4);
      ctx.restore();

      // 5. Posición de Caja 2 colgada
      const ropeHangDrop = motionDir === 'down-left' ? -sDisp : sDisp;
      const baseHangY = pulleyCenterY + 80;
      const box2CenterY = baseHangY + ropeHangDrop;
      const box2CenterX = pulleyCenterX + pulleyR;
      const b2W = 42;
      const b2H = 42;

      // Cuerda vertical a caja 2
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX + pulleyR, pulleyCenterY);
      ctx.lineTo(box2CenterX, box2CenterY - b2H / 2);
      ctx.stroke();

      // Caja 2
      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(147, 51, 234, 0.2)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(box2CenterX - b2W / 2, box2CenterY - b2H / 2, b2W, b2H);
      ctx.strokeRect(box2CenterX - b2W / 2, box2CenterY - b2H / 2, b2W, b2H);

      ctx.fillStyle = isDark ? '#f3e8ff' : '#6b21a8';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m₂=${m2}kg`, box2CenterX, box2CenterY + 4);

      // 6. Carriles Cinemáticos Exteriores Ontológicamente Separados
      if (accel > 0) {
        // Carril exterior para Caja 1 (sobre la rampa a 40px por encima)
        const trackOffsetY = 55;
        const trackStartX = box1CenterX - 50 * Math.cos(thetaRad);
        const trackStartY = box1CenterY - 50 * Math.sin(thetaRad) - trackOffsetY;
        const trackEndX = box1CenterX + 50 * Math.cos(thetaRad);
        const trackEndY = box1CenterY + 50 * Math.sin(thetaRad) - trackOffsetY;

        // Flecha de aceleración
        if (motionDir === 'down-left') {
          drawVectorArrow(
            ctx,
            box1CenterX - 10 * Math.cos(thetaRad) - trackOffsetY * Math.sin(thetaRad),
            box1CenterY + 10 * Math.sin(thetaRad) - trackOffsetY * Math.cos(thetaRad),
            box1CenterX - 60 * Math.cos(thetaRad) - trackOffsetY * Math.sin(thetaRad),
            box1CenterY + 60 * Math.sin(thetaRad) - trackOffsetY * Math.cos(thetaRad),
            '#a855f7',
            `a = ${accel.toFixed(2)} m/s²`,
            { labelPosition: 'end', labelOffset: 16, lineWidth: 3 }
          );
        } else if (motionDir === 'up-right') {
          drawVectorArrow(
            ctx,
            box1CenterX + 10 * Math.cos(thetaRad) - trackOffsetY * Math.sin(thetaRad),
            box1CenterY - 10 * Math.sin(thetaRad) - trackOffsetY * Math.cos(thetaRad),
            box1CenterX + 60 * Math.cos(thetaRad) - trackOffsetY * Math.sin(thetaRad),
            box1CenterY - 60 * Math.sin(thetaRad) - trackOffsetY * Math.cos(thetaRad),
            '#a855f7',
            `a = ${accel.toFixed(3)} m/s²`,
            { labelPosition: 'end', labelOffset: 16, lineWidth: 3 }
          );
        }

        // Flecha de aceleración para Caja 2 (a la derecha)
        const c2TrackX = box2CenterX + 45;
        if (motionDir === 'down-left') {
          // Caja 2 asciende
          drawVectorArrow(
            ctx,
            c2TrackX,
            box2CenterY + 20,
            c2TrackX,
            box2CenterY - 35,
            '#a855f7',
            `a↑`,
            { labelPosition: 'end', labelOffset: 14, lineWidth: 3 }
          );
        } else if (motionDir === 'up-right') {
          // Caja 2 desciende
          drawVectorArrow(
            ctx,
            c2TrackX,
            box2CenterY - 20,
            c2TrackX,
            box2CenterY + 35,
            '#a855f7',
            `a↓`,
            { labelPosition: 'end', labelOffset: 14, lineWidth: 3 }
          );
        }
      } else {
        // Indicador de equilibrio estático
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 12px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('EQUILIBRIO ESTÁTICO (a = 0)', rampTopX - 60, rampBaseY + 28);
      }
      ctx.restore();

    } else {
      // =======================================================================
      // MODO 2: DCL CUERPOS AISLADOS / EJES CANÓNICOS DESACOPLADOS
      // =======================================================================
      // Caja 1 a la izquierda con ejes rotados a 37°
      const dcl1X = w * 0.32;
      const dcl1Y = h * 0.48;

      ctx.save();
      // Ejes coordenados rotados (x // rampa, y perp rampa)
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
      ctx.moveTo(0, -110);
      ctx.lineTo(0, 110);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bloque aislado
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(2, 132, 199, 0.15)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-28, -28, 56, 56);
      ctx.strokeRect(-28, -28, 56, 56);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Caja 1 (${m1}kg)`, 0, -36);

      // Fuerzas sobre Caja 1 en el sistema de ejes del plano:
      // Tensión T (hacia +x, hacia la cúspide)
      const tScale = 2.2;
      drawVectorArrow(ctx, 0, 0, tension * tScale, 0, '#10b981', `T = ${tension.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Componente P1x (hacia -x, rampa abajo)
      drawVectorArrow(ctx, 0, 0, -p1x * tScale, 0, '#ef4444', `P₁ₓ = ${p1x.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Fuerza Normal N1 (hacia -y en la rotación, alejándose del plano)
      drawVectorArrow(ctx, 0, 0, 0, -normal1 * tScale, '#06b6d4', `N₁ = ${normal1.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Componente P1y (hacia +y en la rotación, hacia el plano)
      drawVectorArrow(ctx, 0, 0, 0, p1y * tScale, '#f87171', `P₁ᵧ = ${p1y.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Rozamiento fr:
      // Si activo a: fr = 4 N hacia +x (hacia arriba)
      // Si activo b: fr = 9.6 N hacia +x (hacia arriba)
      // Si activo c: fr = 6 N hacia -x (hacia abajo)
      // Si activo d: fr = 6.4 N hacia -x (hacia abajo)
      const frDir = (activeCase === 'a' || activeCase === 'b') ? 1 : -1;
      const frLabel = `f_r = ${friction.toFixed(1)} N`;
      // Dibujar con ligero offset paralelo para no superponer con T o P1x
      drawVectorArrow(ctx, 0, 10, frDir * friction * tScale, 10, '#f59e0b', frLabel, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      ctx.restore();

      // Caja 2 a la derecha (ejes cartesianos canónicos verticales)
      const dcl2X = w * 0.76;
      const dcl2Y = h * 0.48;

      ctx.save();
      ctx.translate(dcl2X, dcl2Y);

      // Ejes guía
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-70, 0);
      ctx.lineTo(70, 0);
      ctx.moveTo(0, -110);
      ctx.lineTo(0, 110);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bloque aislado
      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : 'rgba(147, 51, 234, 0.15)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-26, -26, 52, 52);
      ctx.strokeRect(-26, -26, 52, 52);

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Caja 2 (${m2}kg)`, 0, -36);

      // Fuerzas sobre Caja 2:
      // Tensión T (hacia arriba)
      drawVectorArrow(ctx, 0, 0, 0, -tension * tScale, '#10b981', `T = ${tension.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      // Peso P2 (hacia abajo)
      drawVectorArrow(ctx, 0, 0, 0, p2 * tScale, '#ef4444', `P₂ = ${p2.toFixed(1)} N`, {
        labelPosition: 'end',
        labelOffset: 16,
      });

      ctx.restore();
      ctx.restore();
    }
  }, [viewMode, activeCase, simTime, accel, tension, friction, m1, m2, thetaRad, p1x, p1y, normal1, p2, motionDir, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      {/* Barra de control superior */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mr-1">CASOS:</span>
          {(['a', 'b', 'c', 'd'] as CaseKey[]).map((cKey) => (
            <button
              key={cKey}
              onClick={() => handleCaseChange(cKey)}
              className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition border ${
                activeCase === cKey
                  ? 'bg-sky-500 border-sky-400 text-white shadow-md shadow-sky-500/20'
                  : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              Inciso {cKey})
            </button>
          ))}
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
            disabled={accel === 0}
            className={`p-1.5 rounded-xl border text-xs font-mono transition ${
              accel === 0
                ? 'opacity-40 cursor-not-allowed bg-slate-200 dark:bg-slate-800 border-transparent text-slate-400'
                : isPlaying
                ? 'bg-amber-500 border-amber-600 text-white'
                : 'bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-500'
            }`}
            title={accel === 0 ? 'Sistema en Reposo' : isPlaying ? 'Pausar' : 'Reproducir'}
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

      {/* Explicación didáctica del caso activo */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-xs text-sky-800 dark:text-sky-300">
        <ShieldCheck className="w-4 h-4 shrink-0 text-sky-500" />
        <span className="font-semibold">{caseLabel}:</span>
        <span>{caseDesc}</span>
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
                <Activity className="w-3.5 h-3.5" /> Estado Dinámico (Prob. 51)
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">{`Inciso ${activeCase}`}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Aceleración a:</span>
              <span className={`font-bold ${accel > 0 ? 'text-purple-700 dark:text-purple-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                {accel > 0 ? `${accel.toFixed(3)} m/s²` : '0 m/s² (Reposo)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Tensión cuerda T:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">{tension.toFixed(2)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza rozamiento f_r:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{friction.toFixed(2)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento estático máx:</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{feMax.toFixed(2)} N</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">m₁ (rampa) / m₂ (colgada):</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">{m1} kg / {m2} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Componente P₁ₓ:</span>
              <span className="font-bold text-red-300">{p1x.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Peso vertical P₂:</span>
              <span className="font-bold text-red-600 dark:text-red-400">{p2.toFixed(1)} N</span>
            </div>
          </div>
        )}
    </div>
  );
};
