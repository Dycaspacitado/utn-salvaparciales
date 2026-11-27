import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Layers, Activity } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { PendulumThreePointsSimulationConfig } from '@/types/dinamica_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../VectorUtils';

interface Props {
  config?: PendulumThreePointsSimulationConfig;
}

type PresetPoint = 'A' | 'C' | 'B';

export const PendulumThreePointsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const m = config?.massKg ?? 0.5;
  const L = config?.lengthM ?? 1;
  const angleCDeg = config?.angleCDeg ?? 53;
  const g = config?.gravity ?? 10;

  // theta: ángulo respecto de la vertical OB hacia la izquierda (90° = A, 53° = C, 0° = B)
  const [thetaDeg, setThetaDeg] = useState<number>(90);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showDcl, setShowDcl] = useState<boolean>(true);
  const [activePreset, setActivePreset] = useState<PresetPoint | 'custom'>('A');

  const omegaRef = useRef<number>(0);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    let curTheta = (thetaDeg * Math.PI) / 180;
    let curOmega = omegaRef.current;

    const tick = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      // Sub-stepping RK2/Euler simpléctico para precisión energética
      const steps = 6;
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        const alpha = -(g / L) * Math.sin(curTheta);
        curOmega += alpha * h;
        curTheta += curOmega * h;
        if (curTheta > Math.PI / 2) {
          curTheta = Math.PI / 2;
          curOmega = 0;
        } else if (curTheta < -Math.PI / 2) {
          curTheta = -Math.PI / 2;
          curOmega = 0;
        }
      }
      omegaRef.current = curOmega;
      setThetaDeg((curTheta * 180) / Math.PI);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, g, L]);

  const selectPreset = (pt: PresetPoint) => {
    setIsPlaying(false);
    setActivePreset(pt);
    if (pt === 'A') {
      setThetaDeg(90);
      omegaRef.current = 0;
    } else if (pt === 'C') {
      setThetaDeg(angleCDeg);
      const vC = Math.sqrt(2 * g * L * Math.cos((angleCDeg * Math.PI) / 180));
      omegaRef.current = -vC / L;
    } else {
      setThetaDeg(0);
      const vB = Math.sqrt(2 * g * L);
      omegaRef.current = -vB / L;
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActivePreset('A');
    setThetaDeg(90);
    omegaRef.current = 0;
  };

  // Magnitudes instantáneas exactas por conservación desde A (theta0 = 90°)
  const thetaRad = (thetaDeg * Math.PI) / 180;
  const absThetaRad = Math.abs(thetaRad);
  const cosT = Math.max(0, Math.cos(absThetaRad));
  const sinT = Math.sin(absThetaRad);
  const v = Math.sqrt(Math.max(0, 2 * g * L * cosT));
  const T = 3 * m * g * cosT;
  const ac = (v * v) / L; // = 2 g cosT
  const at = g * sinT;
  const aMag = Math.hypot(ac, at);
  const phiDeg = ac > 1e-6 ? (Math.atan2(at, ac) * 180) / Math.PI : 90;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (W <= 0 || H <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, W, H, 32, isDark);

    const compact = W < 460;
    const pivotX = compact ? W * 0.62 : W * 0.56;
    const pivotY = H * 0.22;
    const rPx = Math.min(H * 0.62, W * (compact ? 0.44 : 0.36));

    // Soporte fijo O
    ctx.save();
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pivotX - 28, pivotY - 10);
    ctx.lineTo(pivotX + 28, pivotY - 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pivotX - 10, pivotY - 10);
    ctx.lineTo(pivotX, pivotY);
    ctx.lineTo(pivotX + 10, pivotY - 10);
    ctx.stroke();

    // Arco completo A -> B -> derecha
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, rPx, 0, Math.PI);
    ctx.stroke();

    // Vertical OB punteada y horizontal OA punteada
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX, pivotY + rPx);
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX - rPx, pivotY);
    ctx.stroke();

    // Radio OC (53°)
    const cRad = (angleCDeg * Math.PI) / 180;
    const cX = pivotX - rPx * Math.sin(cRad);
    const cY = pivotY + rPx * Math.cos(cRad);
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.45)' : 'rgba(2,132,199,0.45)';
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(cX, cY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arco ángulo 53°
    ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 34, Math.PI / 2, Math.PI / 2 + cRad);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('53°', pivotX - 18, pivotY + 48);

    // Etiquetas fijas O, A, C, B
    const drawMarker = (x: number, y: number, lbl: string, ox: number, oy: number) => {
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.fillText(lbl, x + ox, y + oy);
    };

    drawMarker(pivotX, pivotY, 'O', 14, -14);
    drawMarker(pivotX - rPx, pivotY, 'A', -14, -8);
    drawMarker(cX, cY, 'C', -16, 12);
    drawMarker(pivotX, pivotY + rPx, 'B', 14, 14);

    // Posición actual de la lenteja
    const bobX = pivotX - rPx * Math.sin(thetaRad);
    const bobY = pivotY + rPx * Math.cos(thetaRad);

    // Cuerda
    ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(bobX, bobY);
    ctx.stroke();

    // Lenteja
    ctx.fillStyle = isDark ? '#1e293b' : '#fef3c7';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bobX, bobY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#78350f';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m', bobX, bobY);
    ctx.restore();

    // Vectores
    if (showDcl) {
      const fScale = 4.2;
      // Peso P = 5 N hacia abajo
      drawVectorArrow(ctx, bobX, bobY, bobX, bobY + m * g * fScale, '#ef4444', `P = ${(m * g).toFixed(1)} N`, {
        labelPosition: 'below',
        labelOffset: 14,
      });

      // Tensión T hacia O
      if (T > 0.2) {
        const ux = (pivotX - bobX) / rPx;
        const uy = (pivotY - bobY) / rPx;
        const tLen = Math.min(rPx * 0.72, T * fScale);
        drawVectorArrow(ctx, bobX, bobY, bobX + ux * tLen, bobY + uy * tLen, '#10b981', `T = ${T.toFixed(1)} N`, {
          labelPosition: 'left',
          labelOffset: 12,
        });
      }

      // Velocidad tangencial
      if (v > 0.15) {
        const dir = omegaRef.current <= 0 ? 1 : -1;
        const tx = Math.cos(thetaRad) * dir;
        const ty = Math.sin(thetaRad) * dir;
        const vLen = Math.min(64, v * 13);
        drawVectorArrow(ctx, bobX, bobY, bobX + tx * vLen, bobY + ty * vLen, '#38bdf8', `v = ${v.toFixed(2)} m/s`, {
          labelPosition: 'end',
          labelOffset: 14,
        });
      }

      // Aceleración resultante a
      const ux = (pivotX - bobX) / rPx;
      const uy = (pivotY - bobY) / rPx;
      // Tangencial hacia abajo del arco
      const signT = thetaRad >= 0 ? 1 : -1;
      const tDownX = Math.cos(thetaRad) * signT;
      const tDownY = Math.sin(thetaRad) * signT;
      const axVec = ac * ux + at * tDownX;
      const ayVec = ac * uy + at * tDownY;
      const aLen = Math.min(68, aMag * 3.1);
      if (aMag > 0.1) {
        drawVectorArrow(
          ctx,
          bobX,
          bobY,
          bobX + (axVec / aMag) * aLen,
          bobY + (ayVec / aMag) * aLen,
          '#c084fc',
          `a = ${aMag.toFixed(1)} m/s²`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }
    }
  }, [thetaDeg, isDark, resizeTick, showDcl, angleCDeg, m, g, L, T, v, ac, at, aMag]);

  return (
    <div data-sim-container="true" className="space-y-3">
      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {(['A', 'C', 'B'] as PresetPoint[]).map((pt) => (
            <button
              key={pt}
              type="button"
              onClick={() => selectPreset(pt)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                activePreset === pt
                  ? 'bg-[#0066cc] text-white'
                  : 'bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#30363d]'
              }`}
            >
              Punto {pt} ({pt === 'A' ? '90°' : pt === 'C' ? '53°' : '0°'})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowDcl(!showDcl)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-sky-500" />
            {showDcl ? 'Ocultar Vectores' : 'Mostrar Vectores'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isPlaying && Math.abs(thetaDeg) < 0.5 && Math.abs(omegaRef.current) < 0.05) {
                setThetaDeg(90);
              }
              setActivePreset('custom');
              setIsPlaying(!isPlaying);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 cursor-pointer"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] font-mono text-xs space-y-2"
      >
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-1">
          <span className="font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" /> Péndulo Ideal (m = {m} kg, l = {L} m)
          </span>
          <span className="text-slate-500 dark:text-slate-400">θ = {Math.abs(thetaDeg).toFixed(1)}°</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Velocidad v</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{v.toFixed(2)} m/s</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Tensión T</span>
            <span className="font-bold text-rose-600 dark:text-rose-400">{T.toFixed(2)} N</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[11px]">a_c / a_t</span>
            <span className="font-bold text-purple-600 dark:text-purple-400">
              {ac.toFixed(1)} / {at.toFixed(1)} m/s²
            </span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block text-[11px]">|a| y ángulo</span>
            <span className="font-bold text-amber-600 dark:text-amber-400">
              {aMag.toFixed(1)} m/s² ({phiDeg.toFixed(1)}°)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
