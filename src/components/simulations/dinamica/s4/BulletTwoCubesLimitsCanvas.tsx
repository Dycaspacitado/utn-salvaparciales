import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { BulletTwoCubesLimitsSimulationConfig } from '@/types/dinamica_s4_sims';

interface Props {
  config?: BulletTwoCubesLimitsSimulationConfig;
}

export const BulletTwoCubesLimitsCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Valores ilustrativos normalizados para visualizar los 3 regímenes físicos con M=1 kg, m=0.05 kg, l=1 m, F=10 N
  const M = config?.cubeMassKg ?? 1;
  const m = config?.bulletMassKg ?? 0.05;
  const l = config?.cubeEdgeM ?? 1;
  const F = config?.resistiveForceN ?? 10;

  const v1 = Math.sqrt((F * l * (2 * M + m)) / (M * m)); // límite inferior exacto
  const v2 = Math.sqrt((F * l * (4 * M + 3 * m)) / (M * m)); // límite superior exacto

  const [regime, setRegime] = useState<'under' | 'valid' | 'over'>('valid');
  const [progress, setProgress] = useState<number>(0); // 0..1
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    let animId = 0;
    let lastStamp: number | null = null;
    const tick = (stamp: number) => {
      if (lastStamp !== null) {
        const dt = (stamp - lastStamp) / 1000;
        setProgress((prev) => {
          const next = prev + dt * 0.35;
          if (next >= 1) {
            setIsPlaying(false);
            return 1;
          }
          return next;
        });
      }
      lastStamp = stamp;
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth || 800;
    const h = canvas.clientHeight || 360;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isCompact = w < 480;
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const floorY = Math.round(h * 0.66);
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(16, floorY);
    ctx.lineTo(w - 16, floorY);
    ctx.stroke();

    const cubeSize = isCompact ? 56 : 74;
    const startX = Math.round(w * 0.28);

    // Desplazamientos según régimen
    const phase1 = Math.min(1, Math.max(0, (progress - 0.2) / 0.4));
    const phase2 = Math.min(1, Math.max(0, (progress - 0.6) / 0.4));

    const c1Shift = phase1 * (isCompact ? 22 : 34);
    const c2Shift =
      regime === 'under'
        ? phase1 * (isCompact ? 22 : 34)
        : c1Shift + phase2 * (isCompact ? 34 : 56);

    const c1X = startX + c1Shift;
    const c2X = startX + cubeSize + c2Shift;

    const drawCube = (x: number, label: string, color: string) => {
      ctx.fillStyle = color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x, floorY - cubeSize, cubeSize, cubeSize, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + cubeSize / 2, floorY - cubeSize / 2 - 14);
    };

    drawCube(c1X, 'M (1)', isDark ? '#1e40af' : '#2563eb');
    drawCube(c2X, 'M (2)', isDark ? '#0f766e' : '#0d9488');

    // Cota arista l
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(c1X, floorY + 14);
    ctx.lineTo(c1X + cubeSize, floorY + 14);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('l', c1X + cubeSize / 2, floorY + 30);

    // Línea central y bala
    const lineY = floorY - cubeSize / 2;
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(245,158,11,0.5)';
    ctx.beginPath();
    ctx.moveTo(20, lineY);
    ctx.lineTo(w - 20, lineY);
    ctx.stroke();
    ctx.restore();

    let bulletX = 28;
    if (progress < 0.2) {
      bulletX = 28 + (progress / 0.2) * (c1X - 28);
    } else if (regime === 'under') {
      bulletX = c1X + phase1 * (cubeSize * 0.65);
    } else if (progress < 0.6) {
      bulletX = c1X + phase1 * cubeSize;
    } else if (regime === 'valid') {
      bulletX = c2X + phase2 * (cubeSize * 0.72);
    } else {
      bulletX = c2X + cubeSize + phase2 * 64;
    }

    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(bulletX, lineY, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('bala m, F cte', bulletX, lineY - 16);

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11 : 13}px ui-sans-serif, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      regime === 'under'
        ? 'v0 < v1: queda atascada en el 1° cubo (ambos juntos con 2M)'
        : regime === 'valid'
        ? 'v1 < v0 < v2: atraviesa cubo 1 (2M) y queda en cubo 2 (M)'
        : 'v0 > v2: atraviesa ambos cubos y emerge por el extremo',
      14,
      12
    );
  }, [progress, regime, isDark, resizeTick]);

  return (
    <div data-sim-container="true" className="w-full flex flex-col gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono"
      >
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Límite inferior v1</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">√(Fl(2M+m)/(Mm))</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Límite exacto v2</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">√(Fl(4M+3m)/(Mm))</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Límite guía (m≪M)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">v2 ≈ √2 · v1</span>
        </div>
        <div>
          <span className="text-slate-500 dark:text-slate-400 block">Razón v2/v1 (ej. m/M={m / M})</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">{(v2 / v1).toFixed(3)}</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Reproducir'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setProgress(0);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          {([
            ['under', 'v0 < v1'],
            ['valid', 'v1 < v0 < v2'],
            ['over', 'v0 > v2'],
          ] as const).map(([key, lbl]) => (
            <button
              key={key}
              onClick={() => {
                setIsPlaying(false);
                setRegime(key);
                setProgress(0);
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${
                regime === key ? 'bg-sky-600 text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[140px]">
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={progress}
            onChange={(e) => {
              setIsPlaying(false);
              setProgress(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
