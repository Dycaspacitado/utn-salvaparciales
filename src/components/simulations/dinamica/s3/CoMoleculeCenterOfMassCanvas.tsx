import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { drawTechnicalGrid } from '../VectorUtils';
import type { CoMoleculeCenterOfMassSimulationConfig } from '@/types/dinamica_s3_sims';

interface Props {
  config?: CoMoleculeCenterOfMassSimulationConfig;
}

export const CoMoleculeCenterOfMassCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const mC = config?.massCarbonG ?? 12;
  const mO = config?.massOxygenG ?? 16;
  const defaultDist = config?.bondLengthCmExp ?? 1.2;

  const [bondFactor, setBondFactor] = useState<number>(defaultDist);
  const [originAtom, setOriginAtom] = useState<'O' | 'C'>('O');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [phase, setPhase] = useState<number>(0);

  // Distance from Oxygen center to CM: x_CM = (m_C * d) / (m_O + m_C)
  const distFromO = (mC * bondFactor) / (mO + mC);
  const distFromC = bondFactor - distFromO;
  const activeDist = originAtom === 'O' ? distFromO : distFromC;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPhase((p) => (p + dt * 1.4) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 360;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, width, height, width < 500 ? 24 : 32, isDark);

    const isCompact = width < 520;
    const cy = height * 0.48;
    const padX = isCompact ? 54 : 110;
    const spanPx = Math.max(150, width - padX * 2) * (bondFactor / 2.0);
    const leftX = (width - spanPx) / 2;
    const rightX = leftX + spanPx;

    // Vibrational oscillation around equilibrium if playing
    const vib = isPlaying ? Math.sin(phase * 3) * 4 : 0;
    const oxX = originAtom === 'O' ? leftX - vib * (mC / (mO + mC)) : rightX + vib * (mC / (mO + mC));
    const cX = originAtom === 'O' ? rightX + vib * (mO / (mO + mC)) : leftX - vib * (mO / (mO + mC));
    const cmX = (mO * oxX + mC * cX) / (mO + mC);

    // Subtle rotation tilt around CM when playing
    const tilt = isPlaying ? Math.sin(phase) * 0.14 : 0;
    const rotPt = (px: number, py: number) => {
      const dx = px - cmX;
      const dy = py - cy;
      return {
        x: cmX + dx * Math.cos(tilt) - dy * Math.sin(tilt),
        y: cy + dx * Math.sin(tilt) + dy * Math.cos(tilt),
      };
    };

    const pO = rotPt(oxX, cy);
    const pC = rotPt(cX, cy);

    // Title
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Molécula de Monóxido de Carbono (CO)', width / 2, 24);

    // Bond axis & cylinder
    ctx.save();
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pO.x, pO.y);
    ctx.lineTo(pC.x, pC.y);
    ctx.stroke();

    ctx.strokeStyle = isDark ? '#64748b' : '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(pO.x, pO.y);
    ctx.lineTo(pC.x, pC.y);
    ctx.stroke();
    ctx.restore();

    const rO = isCompact ? 26 : 34;
    const rC = isCompact ? 21 : 27;

    // Draw Oxygen atom (red/rose)
    const gradO = ctx.createRadialGradient(pO.x - rO * 0.3, pO.y - rO * 0.3, 4, pO.x, pO.y, rO);
    gradO.addColorStop(0, '#fb7185');
    gradO.addColorStop(1, '#be123c');
    ctx.fillStyle = gradO;
    ctx.beginPath();
    ctx.arc(pO.x, pO.y, rO, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#fda4af' : '#881337';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${isCompact ? 12 : 14}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('O', pO.x, pO.y - 4);
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillText(`${mO} g`, pO.x, pO.y + 10);

    // Draw Carbon atom (slate/sky)
    const gradC = ctx.createRadialGradient(pC.x - rC * 0.3, pC.y - rC * 0.3, 4, pC.x, pC.y, rC);
    gradC.addColorStop(0, '#60a5fa');
    gradC.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = gradC;
    ctx.beginPath();
    ctx.arc(pC.x, pC.y, rC, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#93c5fd' : '#1e3a8a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${isCompact ? 12 : 14}px sans-serif`;
    ctx.fillText('C', pC.x, pC.y - 4);
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillText(`${mC} g`, pC.x, pC.y + 10);

    // CM fulcrum marker
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(cmX, cy - 58);
    ctx.lineTo(cmX, cy + 62);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cmX, cy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fde68a' : '#b45309';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('CM', cmX, cy - 64);
    ctx.restore();

    // Dimension lines below
    const dimY1 = cy + 72;
    const dimY2 = cy + 102;
    const origX = originAtom === 'O' ? pO.x : pC.x;
    const otherX = originAtom === 'O' ? pC.x : pO.x;

    ctx.save();
    // Distance from origin to CM
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(origX, dimY1);
    ctx.lineTo(cmX, dimY1);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#7dd3fc' : '#0369a1';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      `xCM = ${activeDist.toFixed(3)}·10⁻⁸ cm`,
      (origX + cmX) / 2,
      dimY1 - 7
    );

    // Total bond distance
    ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(Math.min(origX, otherX), dimY2);
    ctx.lineTo(Math.max(origX, otherX), dimY2);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = '11px ui-monospace, monospace';
    ctx.fillText(
      `d = ${bondFactor.toFixed(2)}·10⁻⁸ cm`,
      (origX + otherX) / 2,
      dimY2 + 16
    );
    ctx.restore();
  }, [isDark, resizeTick, bondFactor, originAtom, phase, isPlaying, mC, mO, activeDist]);

  return (
    <div data-sim-container="true" className="flex flex-col gap-3 w-full">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs"
      >
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Desde Oxígeno (O)</span>
          <span className="font-mono font-bold text-sky-600 dark:text-sky-400">
            {distFromO.toFixed(3)} · 10⁻⁸ cm
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Desde Carbono (C)</span>
          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {distFromC.toFixed(3)} · 10⁻⁸ cm
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Masa Total Molar</span>
          <span className="font-mono font-bold text-slate-800 dark:text-neutral-100">
            {mO + mC} g/mol
          </span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-neutral-400 block">Redondeo Guía</span>
          <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
            0,5 · 10⁻⁸ cm
          </span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setPhase(0);
              setBondFactor(defaultDist);
              setOriginAtom('O');
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="flex items-center gap-2 text-slate-700 dark:text-neutral-300">
            <span>Separación d:</span>
            <input
              type="range"
              min={0.8}
              max={2.0}
              step={0.1}
              value={bondFactor}
              onChange={(e) => setBondFactor(parseFloat(e.target.value))}
              className="w-24 accent-amber-500"
            />
            <span className="font-mono font-bold">{bondFactor.toFixed(1)}·10⁻⁸</span>
          </label>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-neutral-800 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setOriginAtom('O')}
              className={`px-2 py-1 rounded text-xs font-semibold ${
                originAtom === 'O'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-600 dark:text-neutral-300'
              }`}
            >
              Origen en O
            </button>
            <button
              type="button"
              onClick={() => setOriginAtom('C')}
              className={`px-2 py-1 rounded text-xs font-semibold ${
                originAtom === 'C'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-600 dark:text-neutral-300'
              }`}
            >
              Origen en C
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
