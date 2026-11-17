import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { InclineDoubleBlocksFrictionRegimesSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, ShieldCheck, Scale } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface InclineDoubleBlocksFrictionRegimesCanvasProps {
  config?: InclineDoubleBlocksFrictionRegimesSimulationConfig;
}

type RegimeType = 'I' | 'II';

export const InclineDoubleBlocksFrictionRegimesCanvas: React.FC<InclineDoubleBlocksFrictionRegimesCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [regime, setRegime] = useState<RegimeType>(config?.regime ?? 'I');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Parámetros físicos canónicos
  const m1 = config?.m1Kg ?? 40;
  const m2 = config?.m2Kg ?? 10;
  const angleDeg = config?.angleDeg ?? 37;
  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = 0.6;
  const cosTheta = 0.8;
  const g = 10;

  const p1 = m1 * g; // 400 N
  const p1x = p1 * sinTheta; // 240 N
  const p1y = p1 * cosTheta; // 320 N
  const n1 = p1y; // 320 N
  const p2 = m2 * g; // 100 N

  // Análisis por régimen
  // Tendencia motriz neta: P1x - P2 = 240 - 100 = 140 N (rampa abajo)
  let muE = 0.2;
  let muC = 0.1;
  let feMax = 64; // 0.2 * 320
  let isMoving = true;
  let accel = 2.16; // (240 - 100 - 32) / 50 = 108 / 50
  let tension = 121.6; // 100 + 10 * 2.16
  let friction = 32; // fc = 0.1 * 320

  if (regime === 'II') {
    muE = 0.6;
    muC = 0.5;
    feMax = 192; // 0.6 * 320
    isMoving = false;
    accel = 0;
    tension = 100;
    friction = 140; // rozamiento estático que equilibra exactamente P1x - P2
  }

  const maxSimTime = 3.0;
  const currentDist = 0.5 * accel * simTime * simTime;
  const currentSpeed = accel * simTime;

  // Animation Loop
  useEffect(() => {
    let animId: number;
    if (isPlaying && isMoving) {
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
  }, [isPlaying, isMoving, maxSimTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleRegimeChange = (r: RegimeType) => {
    setRegime(r);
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
      const rampBaseY = h * 0.78;
      const rampW = Math.min(w * 0.58, 380);
      const rampH = rampW * Math.tan(thetaRad);
      const rampTopX = rampBaseX + rampW;
      const rampTopY = rampBaseY - rampH;
      const rampHypot = Math.hypot(rampW, rampH);

      // Rampa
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

      // Polea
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

      // Bloque 1 en rampa
      const pixScale = 14;
      const sDisp = -currentDist * pixScale; // baja por la rampa
      const baseRampDist = rampHypot * 0.65;
      const actualRampDist = Math.max(70, Math.min(rampHypot - 50, baseRampDist + sDisp));
      const b1CenterX = rampBaseX + actualRampDist * Math.cos(thetaRad);
      const b1CenterY = rampBaseY - actualRampDist * Math.sin(thetaRad);

      const b1W = 54;
      const b1H = 38;

      // Cuerda de bloque 1 a polea
      const b1EdgeX = b1CenterX + (b1W / 2) * Math.cos(thetaRad) - (b1H / 2) * Math.sin(thetaRad);
      const b1EdgeY = b1CenterY - (b1W / 2) * Math.sin(thetaRad) - (b1H / 2) * Math.cos(thetaRad);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(b1EdgeX, b1EdgeY);
      ctx.lineTo(pulleyCenterX - pulleyR * Math.sin(thetaRad), pulleyCenterY - pulleyR * Math.cos(thetaRad));
      ctx.stroke();

      // Dibujo Bloque 1
      ctx.save();
      ctx.translate(b1CenterX, b1CenterY);
      ctx.rotate(-thetaRad);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-b1W / 2, -b1H, b1W, b1H);
      ctx.strokeRect(-b1W / 2, -b1H, b1W, b1H);

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m₁=${m1}kg`, 0, -b1H / 2 + 4);
      ctx.restore();

      // Bloque 2 colgado (sube cuando bloque 1 baja)
      const b2W = 38;
      const b2H = 38;
      const b2CenterX = pulleyCenterX + pulleyR;
      const baseHangY = pulleyCenterY + 120;
      const b2CenterY = baseHangY - currentDist * pixScale;

      // Cuerda a bloque 2
      ctx.beginPath();
      ctx.moveTo(pulleyCenterX + pulleyR, pulleyCenterY);
      ctx.lineTo(b2CenterX, b2CenterY - b2H / 2);
      ctx.stroke();

      // Dibujo Bloque 2
      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(147, 51, 234, 0.2)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(b2CenterX - b2W / 2, b2CenterY - b2H / 2, b2W, b2H);
      ctx.strokeRect(b2CenterX - b2W / 2, b2CenterY - b2H / 2, b2W, b2H);

      ctx.fillStyle = isDark ? '#f3e8ff' : '#6b21a8';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m₂=${m2}kg`, b2CenterX, b2CenterY + 4);

      // Carril Cinemático Exterior
      if (accel > 0) {
        // Bloque 1 desciende rampa abajo
        const trOff = 50;
        drawVectorArrow(
          ctx,
          b1CenterX - trOff * Math.sin(thetaRad),
          b1CenterY - trOff * Math.cos(thetaRad),
          b1CenterX - 55 * Math.cos(thetaRad) - trOff * Math.sin(thetaRad),
          b1CenterY + 55 * Math.sin(thetaRad) - trOff * Math.cos(thetaRad),
          '#a855f7',
          `a = ${accel.toFixed(2)} m/s² (↓)`,
          { labelPosition: 'end', labelOffset: 16, lineWidth: 3 }
        );

        // Bloque 2 asciende
        drawVectorArrow(
          ctx,
          b2CenterX + 40,
          b2CenterY + 20,
          b2CenterX + 40,
          b2CenterY - 35,
          '#a855f7',
          `a = ${accel.toFixed(2)} m/s² (↑)`,
          { labelPosition: 'end', labelOffset: 14, lineWidth: 3 }
        );
      } else {
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 12px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('EQUILIBRIO ESTÁTICO BLOQUEADO (a = 0)', rampTopX - 60, rampBaseY + 28);
      }

      ctx.restore();
    } else {
      // DCL Desacoplado
      // Bloque 1 (ejes rotados a 37°)
      const dcl1X = w * 0.32;
      const dcl1Y = h * 0.48;

      ctx.save();
      ctx.translate(dcl1X, dcl1Y);
      ctx.rotate(-thetaRad);

      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-120, 0);
      ctx.lineTo(120, 0);
      ctx.moveTo(0, -110);
      ctx.lineTo(0, 110);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(2, 132, 199, 0.15)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-28, -28, 56, 56);
      ctx.strokeRect(-28, -28, 56, 56);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Bloque 1 (${m1}kg)`, 0, -36);

      const fSc = 0.45;
      // Normal y Peso perpendicular
      drawVectorArrow(ctx, 0, 0, 0, -n1 * fSc, '#06b6d4', `N₁ = ${n1} N`, { labelPosition: 'end', labelOffset: 14 });
      drawVectorArrow(ctx, 0, 0, 0, p1y * fSc, '#f87171', `P₁ᵧ = ${p1y} N`, { labelPosition: 'end', labelOffset: 14 });

      // P1x rampa abajo (-x)
      drawVectorArrow(ctx, 0, 0, -p1x * fSc, 0, '#ef4444', `P₁ₓ = ${p1x} N`, { labelPosition: 'end', labelOffset: 14 });

      // Tensión T rampa arriba (+x)
      drawVectorArrow(ctx, 0, 0, tension * fSc, 0, '#10b981', `T = ${tension.toFixed(1)} N`, { labelPosition: 'end', labelOffset: 14 });

      // Rozamiento rampa arriba (+x) con offset para no superponer con T
      drawVectorArrow(ctx, 0, 10, friction * fSc, 10, '#f59e0b', `f_r = ${friction.toFixed(1)} N`, { labelPosition: 'end', labelOffset: 14 });

      ctx.restore();

      // Bloque 2 vertical
      const dcl2X = w * 0.76;
      const dcl2Y = h * 0.48;

      ctx.save();
      ctx.translate(dcl2X, dcl2Y);

      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-60, 0);
      ctx.lineTo(60, 0);
      ctx.moveTo(0, -100);
      ctx.lineTo(0, 100);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : 'rgba(147, 51, 234, 0.15)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-24, -24, 48, 48);
      ctx.strokeRect(-24, -24, 48, 48);

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Bloque 2 (${m2}kg)`, 0, -32);

      // Tensión T hacia arriba
      drawVectorArrow(ctx, 0, 0, 0, -tension * fSc, '#10b981', `T = ${tension.toFixed(1)} N`, { labelPosition: 'end', labelOffset: 14 });

      // Peso P2 hacia abajo
      drawVectorArrow(ctx, 0, 0, 0, p2 * fSc, '#ef4444', `P₂ = ${p2} N`, { labelPosition: 'end', labelOffset: 14 });

      ctx.restore();
    }
  }, [viewMode, regime, simTime, accel, tension, friction, feMax, isMoving, m1, m2, thetaRad, p1x, p1y, n1, p2, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      {/* Barra superior de control */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mr-1">RÉGIMEN:</span>
          <button
            onClick={() => handleRegimeChange('I')}
            className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition border ${
              regime === 'I'
                ? 'bg-sky-500 border-sky-400 text-white shadow-md shadow-sky-500/20'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            I) μ_c=0,1 ; μ_e=0,2 (Dinámico)
          </button>
          <button
            onClick={() => handleRegimeChange('II')}
            className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition border ${
              regime === 'II'
                ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            II) μ_c=0,5 ; μ_e=0,6 (Estático)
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
            disabled={!isMoving}
            className={`p-1.5 rounded-xl border text-xs font-mono transition ${
              !isMoving
                ? 'opacity-40 cursor-not-allowed bg-slate-200 dark:bg-slate-800 text-slate-400'
                : isPlaying
                ? 'bg-amber-500 border-amber-600 text-white'
                : 'bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-500'
            }`}
            title={!isMoving ? 'Sistema Bloqueado' : isPlaying ? 'Pausar' : 'Reproducir'}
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

      {/* Info didáctica del régimen */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Scale className="w-4 h-4 text-amber-500 shrink-0" />
        {regime === 'I' ? (
          <span className="text-slate-700 dark:text-slate-300">
            <strong>Régimen I:</strong> Tendencia (140 N) &gt; f_e,max (64 N) ⟹ Se mueve: <strong>a = 2,16 m/s²</strong>, <strong>T = 121,6 N</strong>, <strong>f_r = 32 N</strong>.
          </span>
        ) : (
          <span className="text-slate-700 dark:text-slate-300">
            <strong>Régimen II:</strong> Tendencia (140 N) ≤ f_e,max (192 N) ⟹ Reposo: <strong>a = 0</strong>, <strong>T = 100 N</strong>, <strong>f_r = 140 N</strong>.
          </span>
        )}
      </div>

      {/* Canvas con altura garantizada */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Flotante */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
              <span className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Dinámica (Problema 53)
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">{`Caso ${regime}`}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">a) Rozamiento f_r:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{friction.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">b) Módulo aceleración a:</span>
              <span className={`font-bold ${accel > 0 ? 'text-purple-700 dark:text-purple-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                {accel > 0 ? `${accel.toFixed(2)} m/s²` : '0 m/s² (Reposo)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">c) Tensión de cuerda T:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300">{tension.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Tendencia motriz (P₁ₓ - P₂):</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">140 N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Límite estático f_e,max:</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{feMax.toFixed(1)} N</span>
            </div>
          </div>
        )}
    </div>
  );
};
