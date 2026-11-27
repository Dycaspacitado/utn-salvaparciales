import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclineContactBlocksAscentSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, Clock, TrendingUp } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclineContactBlocksAscentCanvasProps {
  config?: InclineContactBlocksAscentSimulationConfig;
}

export const InclineContactBlocksAscentCanvas: React.FC<InclineContactBlocksAscentCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);
  const [showGraph, setShowGraph] = useState<boolean>(true);

  // Parámetros físicos canónicos
  const ma = config?.maKg ?? 2;
  const mb = config?.mbKg ?? 3;
  const mTotal = ma + mb; // 5 kg
  const angleDeg = config?.angleDeg ?? 30;
  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = 0.5;
  const cosTheta = Math.sqrt(3) / 2; // ~0.866
  const g = 10;
  const force = config?.forceN ?? 47;

  // Rozamientos y componentes
  const pax = ma * g * sinTheta; // 10 N
  const pay = ma * g * cosTheta; // 10 * sqrt(3) ~= 17.32 N
  const na = pay;
  const muA = config?.muA ?? 0.3;
  const fra = muA * na; // 0.3 * 10 * sqrt(3) = 3 * sqrt(3) ~= 5.196 N

  const pbx = mb * g * sinTheta; // 15 N
  const pby = mb * g * cosTheta; // 15 * sqrt(3) ~= 25.98 N
  const nb = pby;
  const muB = config?.muB ?? 0.2;
  const frb = muB * nb; // 0.2 * 15 * sqrt(3) = 3 * sqrt(3) ~= 5.196 N

  // Aceleración: a = (47 - 25 - 10.392) / 5 = 11.608 / 5 = 2.3216 ~= 2.32 m/s²
  const accel = (force - (pax + pbx) - (fra + frb)) / mTotal; // ~2.32 m/s²
  // Fuerza de contacto: Fab = Pbx + frb + mb * a = 15 + 5.196 + 3 * 2.3216 = 20.196 + 6.965 = 27.16 ~= 27 N
  const contactForce = pbx + frb + mb * accel; // 27 N

  const maxSimTime = 2.5;
  // x(t) = 0.5 * a * t² = 1.16 * t²
  const currentDist = 0.5 * accel * simTime * simTime;
  const currentSpeed = accel * simTime;

  // Animation Loop
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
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
  }, [isPlaying, maxSimTime]);

  const handleReset = () => {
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

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    drawTechnicalGrid(ctx, w, h, 32, isDark);

    if (viewMode === 'real') {
      // Montaje Físico 1:1
      const rampBaseX = w * 0.08;
      const rampBaseY = h * 0.82;
      const rampW = Math.min(w * 0.65, 420);
      const rampH = rampW * Math.tan(thetaRad);
      const rampTopX = rampBaseX + rampW;
      const rampTopY = rampBaseY - rampH;
      const rampHypot = Math.hypot(rampW, rampH);

      // Cuña del plano inclinado a 30°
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

      // Ángulo 30°
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rampBaseX, rampBaseY, 36, -thetaRad, 0);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('30°', rampBaseX + 44, rampBaseY - 8);

      // Posición de los bloques en contacto subiendo
      const pixScale = 45;
      const sBase = 80;
      const sCurrent = sBase + currentDist * pixScale;

      const blockW_A = 44;
      const blockH_A = 34;
      const blockW_B = 54;
      const blockH_B = 40;

      // Centro del bloque A
      const aCenterX = rampBaseX + sCurrent * Math.cos(thetaRad);
      const aCenterY = rampBaseY - sCurrent * Math.sin(thetaRad);

      // Centro del bloque B (inmediatamente pegado rampa arriba)
      const distCenters = blockW_A / 2 + blockW_B / 2;
      const bCenterX = rampBaseX + (sCurrent + distCenters) * Math.cos(thetaRad);
      const bCenterY = rampBaseY - (sCurrent + distCenters) * Math.sin(thetaRad);

      // Dibujar Bloque A rotado
      ctx.save();
      ctx.translate(aCenterX, aCenterY);
      ctx.rotate(-thetaRad);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-blockW_A / 2, -blockH_A, blockW_A, blockH_A);
      ctx.strokeRect(-blockW_A / 2, -blockH_A, blockW_A, blockH_A);

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('A (2kg)', 0, -blockH_A / 2 + 4);
      ctx.restore();

      // Dibujar Bloque B rotado
      ctx.save();
      ctx.translate(bCenterX, bCenterY);
      ctx.rotate(-thetaRad);

      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(147, 51, 234, 0.2)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-blockW_B / 2, -blockH_B, blockW_B, blockH_B);
      ctx.strokeRect(-blockW_B / 2, -blockH_B, blockW_B, blockH_B);

      ctx.fillStyle = isDark ? '#f3e8ff' : '#6b21a8';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('B (3kg)', 0, -blockH_B / 2 + 4);
      ctx.restore();

      // Fuerza externa F = 47 N empujando a A por detrás
      const fStartX = aCenterX - (blockW_A / 2 + 50) * Math.cos(thetaRad) - (blockH_A / 2) * Math.sin(thetaRad);
      const fStartY = aCenterY + (blockW_A / 2 + 50) * Math.sin(thetaRad) - (blockH_A / 2) * Math.cos(thetaRad);
      const fTargetX = aCenterX - (blockW_A / 2) * Math.cos(thetaRad) - (blockH_A / 2) * Math.sin(thetaRad);
      const fTargetY = aCenterY + (blockW_A / 2) * Math.sin(thetaRad) - (blockH_A / 2) * Math.cos(thetaRad);
      drawVectorArrow(ctx, fStartX, fStartY, fTargetX, fTargetY, '#38bdf8', 'F = 47 N', {
        labelPosition: 'above',
        labelOffset: 12,
        lineWidth: 3.5,
      });

      // Carril Cinemático Exterior de Aceleración y Velocidad
      const trackOffsetY = 58;
      const aVecStartX = aCenterX - trackOffsetY * Math.sin(thetaRad);
      const aVecStartY = aCenterY - trackOffsetY * Math.cos(thetaRad);
      const aVecEndX = aVecStartX + 55 * Math.cos(thetaRad);
      const aVecEndY = aVecStartY - 55 * Math.sin(thetaRad);

      drawVectorArrow(ctx, aVecStartX, aVecStartY, aVecEndX, aVecEndY, '#a855f7', `a = 2,32 m/s² (↑)`, {
        labelPosition: 'end',
        labelOffset: 16,
        lineWidth: 3,
      });

      ctx.restore();

      // Mini gráfico interactivo x(t) en la esquina superior derecha
      if (showGraph) {
        const gw = 190;
        const gh = 110;
        const gx = w - gw - 16;
        const gy = 16;

        ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = 'bold 10px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('x(t) = 1,16 · t²', gx + 10, gy + 16);

        // Ejes miniatura
        const originX = gx + 25;
        const originY = gy + gh - 22;
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX + 150, originY); // t
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX, originY - 65); // x
        ctx.stroke();

        // Curva parabólica
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let pt = 0; pt <= maxSimTime; pt += 0.1) {
          const px = originX + (pt / maxSimTime) * 140;
          const valX = 1.16 * pt * pt;
          const maxVal = 1.16 * maxSimTime * maxSimTime;
          const py = originY - (valX / maxVal) * 60;
          if (pt === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Punto actual
        const curPx = originX + (simTime / maxSimTime) * 140;
        const curPy = originY - (currentDist / (1.16 * maxSimTime * maxSimTime)) * 60;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(curPx, curPy, 4, 0, Math.PI * 2);
        ctx.fill();
      }

    } else {
      // MODO 2: DCL DESACOPLADO CON SEPARACIÓN DE BLOQUES Y PAR DE CONTACTO FAB = -FBA
      const dclAY = h * 0.48;
      const dclAX = w * 0.32;
      const dclBX = w * 0.72;
      const dclBY = h * 0.48;

      const fSc = 2.2;

      // DCL Bloque A
      ctx.save();
      ctx.translate(dclAX, dclAY);
      ctx.rotate(-thetaRad);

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

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(2, 132, 199, 0.15)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-24, -24, 48, 48);
      ctx.strokeRect(-24, -24, 48, 48);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Bloque A (2kg)', 0, -32);

      // Fuerza externa F = 47 N hacia +x
      drawVectorArrow(ctx, 0, 0, force * fSc, 0, '#38bdf8', 'F = 47 N', { labelPosition: 'end', labelOffset: 14 });

      // Contacto F_BA hacia -x (acción del bloque B sobre A)
      drawVectorArrow(ctx, 0, -8, -contactForce * fSc, -8, '#ec4899', `F_BA = 27 N`, { labelPosition: 'end', labelOffset: 14 });

      // Componente Pax hacia -x
      drawVectorArrow(ctx, 0, 8, -pax * fSc, 8, '#ef4444', `P_Ax = 10 N`, { labelPosition: 'end', labelOffset: 14 });

      // Rozamiento fra hacia -x
      drawVectorArrow(ctx, 0, 16, -fra * fSc, 16, '#f59e0b', `f_rA = 5,2 N`, { labelPosition: 'end', labelOffset: 14 });

      // Normal y Pay
      drawVectorArrow(ctx, 0, 0, 0, -na * 1.5, '#06b6d4', `N_A = 17,3 N`, { labelPosition: 'end', labelOffset: 14 });
      drawVectorArrow(ctx, 0, 0, 0, pay * 1.5, '#f87171', `P_Ay = 17,3 N`, { labelPosition: 'end', labelOffset: 14 });

      ctx.restore();

      // DCL Bloque B
      ctx.save();
      ctx.translate(dclBX, dclBY);
      ctx.rotate(-thetaRad);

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

      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : 'rgba(147, 51, 234, 0.15)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-26, -26, 52, 52);
      ctx.strokeRect(-26, -26, 52, 52);

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Bloque B (3kg)', 0, -34);

      // Contacto F_AB hacia +x (acción de A empujando a B)
      drawVectorArrow(ctx, 0, 0, contactForce * fSc, 0, '#ec4899', `F_AB = 27 N`, { labelPosition: 'end', labelOffset: 14 });

      // Pbx hacia -x
      drawVectorArrow(ctx, 0, 8, -pbx * fSc, 8, '#ef4444', `P_Bx = 15 N`, { labelPosition: 'end', labelOffset: 14 });

      // Rozamiento frb hacia -x
      drawVectorArrow(ctx, 0, 16, -frb * fSc, 16, '#f59e0b', `f_rB = 5,2 N`, { labelPosition: 'end', labelOffset: 14 });

      // Normal y Pby
      drawVectorArrow(ctx, 0, 0, 0, -nb * 1.5, '#06b6d4', `N_B = 26,0 N`, { labelPosition: 'end', labelOffset: 14 });
      drawVectorArrow(ctx, 0, 0, 0, pby * 1.5, '#f87171', `P_By = 26,0 N`, { labelPosition: 'end', labelOffset: 14 });

      ctx.restore();

      // Indicador de par acción-reacción
      ctx.fillStyle = '#ec4899';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PAR ACCIÓN Y REACCIÓN: F(AB) = -F(BA) = 27 N', w / 2, h * 0.88);
    }
  }, [viewMode, simTime, currentDist, currentSpeed, accel, contactForce, pax, pay, na, fra, pbx, pby, nb, frb, force, thetaRad, showGraph, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      {/* Barra superior de control */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex items-center gap-3">
          <Clock className="w-4 h-4 text-sky-500" />
          <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            t = {simTime.toFixed(2)} s | x(t) = {currentDist.toFixed(2)} m
          </span>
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

          {/* Toggle Gráfico */}
          <button
            onClick={() => setShowGraph(!showGraph)}
            className={`p-1.5 rounded-xl border text-xs font-mono transition ${
              showGraph
                ? 'bg-sky-500 border-sky-400 text-white'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-600 dark:text-slate-300'
            }`}
            title="Alternar Mini Gráfico x(t)"
          >
            <TrendingUp className="w-4 h-4" />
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
            className={`p-1.5 rounded-xl border text-xs font-mono transition ${
              isPlaying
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

      {/* Scrubber de tiempo */}
      <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Clock className="w-3.5 h-3.5 text-sky-500 shrink-0" />
        <span className="text-slate-600 dark:text-slate-400">Cronómetro t:</span>
        <input
          type="range"
          min="0"
          max={maxSimTime}
          step="0.05"
          value={simTime}
          onChange={(e) => {
            setIsPlaying(false);
            setSimTime(parseFloat(e.target.value));
          }}
          className="flex-1 accent-sky-500 cursor-pointer"
        />
        <span className="font-bold text-slate-800 dark:text-slate-200 min-w-16 text-right">
          {simTime.toFixed(2)} s / {maxSimTime.toFixed(2)} s
        </span>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Flotante */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
              <span className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Dinámica en Contacto
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">Problema 54</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">a) Ecuación horaria:</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">x(t) = 1,16 · t²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Desplazamiento actual:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400">{currentDist.toFixed(2)} m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Velocidad actual:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">{currentSpeed.toFixed(2)} m/s</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Aceleración común a:</span>
              <span className="font-bold text-purple-700 dark:text-purple-400">{accel.toFixed(2)} m/s²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">b) Fuerza de contacto F_AB:</span>
              <span className="font-bold text-pink-400">{contactForce.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Rozamientos f_rA / f_rB:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">5,2 N / 5,2 N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza aplicada F:</span>
              <span className="font-bold text-sky-700 dark:text-sky-400">47 N</span>
            </div>
          </div>
        )}
    </div>
  );
};
