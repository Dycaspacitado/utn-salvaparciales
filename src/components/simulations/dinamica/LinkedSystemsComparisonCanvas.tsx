import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { LinkedSystemsComparisonSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Eye, EyeOff, Trophy, Layers } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface LinkedSystemsComparisonCanvasProps {
  config?: LinkedSystemsComparisonSimulationConfig;
}

export const LinkedSystemsComparisonCanvas: React.FC<LinkedSystemsComparisonCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const p1 = config?.p1N ?? 20; // 20 N => m1 = 2 kg
  const p2 = config?.p2N ?? 1; // 1 N => m2 = 0.1 kg
  const fExt = config?.fN ?? 1; // 1 N
  const g = 10; // m/s^2

  const m1 = p1 / g; // 2.0 kg
  const m2 = p2 / g; // 0.1 kg

  // Modo: Caso a, Caso b, Caso c, o 'race' (Carrera Comparativa)
  const [activeMode, setActiveMode] = useState<'a' | 'b' | 'c' | 'race'>(config?.activeCase ?? 'a');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cálculos dinámicos de los 3 casos:
  // Caso a: Tirado por F = 1 N directamente
  const a_a = fExt / m1; // 1 / 2 = 0.50 m/s^2
  const t_a = fExt; // 1.0 N

  // Caso b: Tirado por cuerpo suspendido P2 = 1 N
  const a_b = (m2 * g) / (m1 + m2); // 1 / 2.1 ≈ 0.476 m/s^2
  const t_b = m1 * a_b; // 2 * (1 / 2.1) ≈ 0.952 N

  // Caso c: Ambos en mesa horizontal tirados por F = 1 N
  const a_c = fExt / (m1 + m2); // 1 / 2.1 ≈ 0.476 m/s^2
  const t_c = m1 * a_c; // 2 * (1 / 2.1) ≈ 0.952 N

  // Cinemática en tiempo actual
  const maxTime = 4.0;
  const disp_a = 0.5 * a_a * simTime * simTime;
  const disp_b = 0.5 * a_b * simTime * simTime;
  const disp_c = 0.5 * a_c * simTime * simTime;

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
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= maxTime) {
            setIsPlaying(false);
            return maxTime;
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
  }, [isPlaying, maxTime]);

  const handleReset = () => {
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

    const width = rect.width;
    const height = rect.height;

    // Fondo
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    const isCompact = width < 620;

    if (activeMode === 'race') {
      // =======================================================================
      // MODO CARRERA COMPARATIVA SIMULTÁNEA: 3 CARRILES
      // =======================================================================
      const laneH = (height - 44) / 3;
      const trackStartX = isCompact ? 20 : 140;
      const trackEndX = width - (isCompact ? 20 : 60);
      const scaleTrack = isCompact ? 22 : 45; // px / metro

      const lanes = [
        {
          id: 'a',
          label: 'Caso a: Tirado con F = 1 N',
          sub: 'a = 0,50 m/s² | T = 1,00 N',
          color: '#3b82f6',
          disp: disp_a,
          accel: a_a,
        },
        {
          id: 'b',
          label: 'Caso b: Colgado P₂ = 1 N',
          sub: 'a = 0,48 m/s² | T = 0,95 N',
          color: '#10b981',
          disp: disp_b,
          accel: a_b,
        },
        {
          id: 'c',
          label: 'Caso c: Ambos en Mesa F = 1 N',
          sub: 'a = 0,48 m/s² | T = 0,95 N',
          color: '#f59e0b',
          disp: disp_c,
          accel: a_c,
        },
      ];

      lanes.forEach((lane, idx) => {
        const laneY = 20 + idx * laneH;
        const groundY = laneY + laneH - 20;

        // Pista de carrera
        drawSurfaceWithHatching(ctx, isCompact ? 12 : trackStartX - 20, groundY, trackEndX, isDark);

        // Línea de Meta (Finish Line)
        const finishX = trackEndX - (isCompact ? 14 : 30);
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(finishX, laneY + (isCompact ? 42 : 10));
        ctx.lineTo(finishX, groundY);
        ctx.stroke();
        ctx.restore();

        // Rótulo de la pista
        ctx.fillStyle = lane.color;
        ctx.font = isCompact ? 'bold 10px ui-monospace, monospace' : 'bold 11px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(lane.label, 14, laneY + 18);

        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = '9.5px ui-monospace, monospace';
        ctx.fillText(lane.sub, 14, laneY + 33);

        // Bloque corredor
        const blockW = isCompact ? 38 : 44;
        const blockH = isCompact ? 24 : 28;
        const currentX = Math.min(finishX - blockW, trackStartX + lane.disp * scaleTrack);

        ctx.fillStyle = lane.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(currentX, groundY - blockH, blockW, blockH, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('2 kg', currentX + blockW / 2, groundY - blockH / 2 + 3);

        // Flecha de Aceleración en su carril cinemático superior
        drawVectorArrow(
          ctx,
          currentX + blockW / 2,
          groundY - blockH - 12,
          currentX + blockW / 2 + lane.accel * 35,
          groundY - blockH - 12,
          '#eab308',
          `a=${lane.accel.toFixed(2)}`,
          { labelPosition: 'above', labelOffset: 8, showBgPill: false }
        );
      });

      // Indicador de resultado
      if (simTime >= 2.5) {
        const banW = Math.min(340, width - 20);
        ctx.save();
        ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(width / 2 - banW / 2, height - 36, banW, 28, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#60a5fa' : '#2563eb';
        ctx.font = isCompact ? 'bold 9px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          isCompact ? '¡Caso a gana! Acelera 2 kg vs 2,1 kg' : '¡Caso a se adelanta! Acelera solo 2 kg (Casos b y c aceleran 2,1 kg)',
          width / 2,
          height - 18
        );
        ctx.restore();
      }
    } else {
      // =======================================================================
      // MODO CASO INDIVIDUAL CON DCL Y ESQUEMA FÍSICO 1:1
      // =======================================================================
      const groundY = isCompact ? Math.round(height * 0.29) : height * 0.48;
      const tableLeft = isCompact ? 14 : 50;
      const tableRight = isCompact ? width - 48 : width * 0.78 - 145; // la polea y lo que cuelga quedan a la izquierda del panel DCL
      const disp = activeMode === 'a' ? disp_a : activeMode === 'b' ? disp_b : disp_c;
      const currAccel = activeMode === 'a' ? a_a : activeMode === 'b' ? a_b : a_c;
      const currTension = activeMode === 'a' ? t_a : activeMode === 'b' ? t_b : t_c;

      // 1. Mesa horizontal
      drawSurfaceWithHatching(ctx, tableLeft, groundY, tableRight, isDark, 'Mesa Lisa (μ = 0)');

      const blockW1 = isCompact ? 54 : 64;
      const blockH1 = isCompact ? 34 : 40;
      const scalePx = isCompact ? 18 : 35;
      const m1X = isCompact
        ? Math.min(tableRight - (activeMode === 'c' ? 116 : 74), 24 + disp * scalePx)
        : Math.min(tableRight - 100, 100 + disp * scalePx);
      const m1Y = groundY - blockH1;

      // Dibujar bloque m1 (2 kg)
      ctx.fillStyle = '#0284c7';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(m1X, m1Y, blockW1, blockH1, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m₁ = 2 kg', m1X + blockW1 / 2, m1Y + blockH1 / 2 + 4);

      if (activeMode === 'a') {
        // CASO A: cuerda que pasa por la polea; de su extremo se tira hacia abajo con F = 1 N
        const pulleyR = isCompact ? 10 : 12;
        const pulleyX = tableRight;
        const pulleyY = groundY - pulleyR;

        // Polea
        ctx.fillStyle = isDark ? '#475569' : '#cbd5e1';
        ctx.beginPath();
        ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cuerda
        const ropeEndY = groundY + (isCompact ? 20 : 30) + disp * scalePx;
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(m1X + blockW1, m1Y + blockH1 / 2);
        ctx.lineTo(pulleyX, groundY - 2 * pulleyR);
        ctx.arc(pulleyX, pulleyY, pulleyR, -Math.PI / 2, 0);
        ctx.lineTo(pulleyX + pulleyR, ropeEndY);
        ctx.stroke();

        // Fuerza aplicada F hacia abajo
        drawVectorArrow(
          ctx,
          pulleyX + pulleyR,
          ropeEndY,
          pulleyX + pulleyR,
          ropeEndY + (isCompact ? 34 : 50),
          '#6366f1',
          'F = 1,00 N',
          { labelPosition: isCompact ? 'left' : 'end', labelOffset: isCompact ? 10 : 14 }
        );
      } else if (activeMode === 'b') {
        // CASO B: Cuerda que pasa por polea en esquina con m2 colgado
        const pulleyR = isCompact ? 10 : 12;
        const pulleyX = tableRight;
        const pulleyY = groundY - pulleyR;

        // Polea
        ctx.fillStyle = isDark ? '#475569' : '#cbd5e1';
        ctx.beginPath();
        ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cuerda
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(m1X + blockW1, m1Y + blockH1 / 2);
        ctx.lineTo(pulleyX, groundY - 2 * pulleyR);
        ctx.arc(pulleyX, pulleyY, pulleyR, -Math.PI / 2, 0);
        ctx.stroke();

        // Bloque colgante m2 (0.1 kg)
        const m2W = isCompact ? 32 : 36;
        const m2H = isCompact ? 22 : 26;
        const m2CurrY = groundY + (isCompact ? 20 : 30) + disp * scalePx;
        ctx.beginPath();
        ctx.moveTo(pulleyX + pulleyR, pulleyY);
        ctx.lineTo(pulleyX + pulleyR, m2CurrY);
        ctx.stroke();

        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(pulleyX + pulleyR - m2W / 2, m2CurrY, m2W, m2H, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.fillText('0,1kg', pulleyX + pulleyR, m2CurrY + m2H / 2 + 3);

        // Peso P2 hacia abajo
        drawVectorArrow(
          ctx,
          pulleyX + pulleyR,
          m2CurrY + m2H,
          pulleyX + pulleyR,
          m2CurrY + m2H + (isCompact ? 30 : 40),
          '#ef4444',
          'P₂ = 1 N',
          { labelPosition: isCompact ? 'left' : 'end', labelOffset: isCompact ? 10 : 14 }
        );
      } else if (activeMode === 'c') {
        // CASO C: Ambos cuerpos apoyados en mesa unidos por cuerda
        const m2W = isCompact ? 36 : 40;
        const m2H = isCompact ? 24 : 28;
        const ropeLen = isCompact ? 26 : 50;
        const m2X = m1X + blockW1 + ropeLen;
        const m2Y = groundY - m2H;

        // Cuerda interna
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(m1X + blockW1, m1Y + blockH1 / 2);
        ctx.lineTo(m2X, m2Y + m2H / 2);
        ctx.stroke();

        // Bloque m2
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.roundRect(m2X, m2Y, m2W, m2H, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.fillText('0,1kg', m2X + m2W / 2, m2Y + m2H / 2 + 3);

        // Fuerza F tirando de m2
        drawVectorArrow(
          ctx,
          m2X + m2W,
          m2Y + m2H / 2,
          m2X + m2W + (isCompact ? 40 : 60),
          m2Y + m2H / 2,
          '#6366f1',
          'F = 1,00 N',
          { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 12 : 16 }
        );
      }

      // Carril cinemático de aceleración para m1
      drawVectorArrow(
        ctx,
        m1X + blockW1 / 2,
        m1Y - (isCompact ? 18 : 24),
        m1X + blockW1 / 2 + currAccel * (isCompact ? 45 : 55),
        m1Y - (isCompact ? 18 : 24),
        '#eab308',
        `a = ${currAccel.toFixed(2)} m/s²`,
        { labelPosition: 'above', labelOffset: 14 }
      );

      // =======================================================================
      // DCL DEDICADO EN LA PARTE DERECHA / INFERIOR (Cero colisión)
      // =======================================================================
      const dclBoxW = isCompact ? width - 24 : 190;
      const dclBoxH = isCompact ? height - (groundY + 115) : 270;
      const dclBoxX = isCompact ? width / 2 : width * 0.78;
      const dclBoxY = isCompact ? groundY + 105 + dclBoxH / 2 : height * 0.52;

      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(dclBoxX - dclBoxW / 2, dclBoxY - dclBoxH / 2, dclBoxW, dclBoxH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        `DCL CUERPO 1 (${activeMode.toUpperCase()})`,
        dclBoxX,
        isCompact ? dclBoxY - dclBoxH / 2 + 20 : dclBoxY - 150
      );

      const dclOriginY = isCompact ? dclBoxY - 4 : dclBoxY - 10;

      // Partícula en DCL
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(dclBoxX, dclOriginY, isCompact ? 8 : 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Vectores en DCL
      const dclVertLen = isCompact ? 42 : 55;
      const dclHorizLen = currTension * (isCompact ? 42 : 50);
      drawVectorArrow(ctx, dclBoxX, dclOriginY, dclBoxX + dclHorizLen, dclOriginY, '#6366f1', `T = ${currTension.toFixed(2)} N`, {
        labelPosition: isCompact ? 'above' : 'end',
        labelOffset: isCompact ? 12 : 14,
      });
      drawVectorArrow(ctx, dclBoxX, dclOriginY, dclBoxX, dclOriginY - dclVertLen, '#10b981', 'N₁ = 20 N', {
        labelPosition: isCompact ? 'left' : 'end',
        labelOffset: isCompact ? 10 : 14,
      });
      drawVectorArrow(ctx, dclBoxX, dclOriginY, dclBoxX, dclOriginY + dclVertLen, '#ef4444', 'P₁ = 20 N', {
        labelPosition: isCompact ? 'left' : 'end',
        labelOffset: isCompact ? 10 : 14,
      });

      // Ecuación canónica
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.fillText(`Σ Fx = T = m₁ · a`, dclBoxX, isCompact ? dclBoxY + dclBoxH / 2 - 30 : dclBoxY + 80);
      ctx.fillText(`a = ${currAccel.toFixed(2)} m/s²`, dclBoxX, isCompact ? dclBoxY + dclBoxH / 2 - 14 : dclBoxY + 98);
      ctx.restore();
    }
  }, [activeMode, disp_a, disp_b, disp_c, a_a, a_b, a_c, t_a, t_b, t_c, simTime, isDark, resizeTick]);

  return (
    <div className="w-full space-y-3">
      {/* Selector de Casos y Modo Carrera */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-slate-100 dark:bg-[#181614] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-1.5 bg-white dark:bg-[#23201d] p-1 rounded-xl border border-slate-200 dark:border-[#373432] flex-wrap">
          <button
            onClick={() => {
              setActiveMode('a');
              handleReset();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeMode === 'a'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            Caso a: Fuerza F = 1 N
          </button>
          <button
            onClick={() => {
              setActiveMode('b');
              handleReset();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeMode === 'b'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            Caso b: Colgado P₂ = 1 N
          </button>
          <button
            onClick={() => {
              setActiveMode('c');
              handleReset();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeMode === 'c'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            Caso c: Ambos en Mesa
          </button>
          <button
            onClick={() => {
              setActiveMode('race');
              handleReset();
            }}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              activeMode === 'race'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            Carrera Comparativa
          </button>
        </div>

        <button
          onClick={() => setShowHud(!showHud)}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border cursor-pointer ${
            showHud
              ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
              : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500'
          }`}
        >
          {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Canvas Container: ALTURA FIJA GARANTIZADA w-full h-[540px] sm:h-[600px] lg:h-[640px] */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Comparativa */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                {activeMode === 'race' ? 'Telemetría Carrera Comparativa' : `Telemetría Caso ${activeMode.toUpperCase()}`}
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                P₁=20N (2kg) | P₂=1N (0,1kg)
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
              <div className="p-1.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
                <span className="text-[9.5px] text-blue-600 dark:text-blue-400 font-bold block">Caso a (Fuerza)</span>
                <span className="text-[10px] text-slate-500 block">a = {a_a.toFixed(2)} m/s²</span>
                <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100">T = {t_a.toFixed(2)} N</span>
              </div>
              <div className="p-1.5 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40">
                <span className="text-[9.5px] text-emerald-600 dark:text-emerald-400 font-bold block">Caso b (Colgado)</span>
                <span className="text-[10px] text-slate-500 block">a = {a_b.toFixed(2)} m/s²</span>
                <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100">T = {t_b.toFixed(2)} N</span>
              </div>
              <div className="p-1.5 rounded-lg bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40">
                <span className="text-[9.5px] text-amber-600 dark:text-amber-400 font-bold block">Caso c (En mesa)</span>
                <span className="text-[10px] text-slate-500 block">a = {a_c.toFixed(2)} m/s²</span>
                <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100">T = {t_c.toFixed(2)} N</span>
              </div>
            </div>

            <div className="text-[9.5px] text-slate-500 font-mono pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
              En Caso a: m_total = 2 kg. En Casos b y c: m_total = 2,1 kg ⇒ a = 1 / 2,1 ≈ 0,48 m/s² y T = 0,95 N.
            </div>
          </div>
        )}

      {/* Controles de Simulación */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">Tiempo:</span>
          <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-100">
            {simTime.toFixed(2)} s / {maxTime.toFixed(1)} s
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
  );
};
