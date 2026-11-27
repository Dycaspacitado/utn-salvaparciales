import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RectangularLaminaMotionSimulationConfig } from '@/types/cinematica_rigido_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc } from './rigidoS2Helpers';

interface Props {
  config?: RectangularLaminaMotionSimulationConfig;
}

export const RectangularLaminaMotionCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const aCm = config?.sideACm ?? 3;
  const bCm = config?.sideBCm ?? 4;
  const alphaDeg = config?.alphaDeg ?? 37;
  const betaDeg = config?.betaDeg ?? 53;
  const defaultVA = config?.vACmS ?? 10;
  const defaultRpm = config?.freqRpm ?? 30;

  const [vACmS, setVACmS] = useState<number>(defaultVA);
  const [rpm, setRpm] = useState<number>(defaultRpm);
  const [showDecomp, setShowDecomp] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [phase, setPhase] = useState<number>(0);

  const PI = 3.14; // Canon UTN P10
  const omega = (2 * PI * rpm) / 60; // 3.14 s^-1 antihorario (+k)
  const cosBeta = betaDeg === 53 ? 0.6 : Math.cos((betaDeg * Math.PI) / 180);
  const sinBeta = betaDeg === 53 ? 0.8 : Math.sin((betaDeg * Math.PI) / 180);

  const vAx = vACmS * cosBeta; // 6 cm/s
  const vAy = -vACmS * sinBeta; // -8 cm/s
  const vRotBx = -omega * aCm; // -9.42 cm/s
  const vRotBy = omega * bCm; // +12.56 cm/s
  const vBx = vAx + vRotBx; // -3.42 cm/s
  const vBy = vAy + vRotBy; // +4.56 cm/s
  const vBMag = Math.hypot(vBx, vBy);

  const diagLen = Math.hypot(bCm, aCm); // 5 cm
  // Como α + β = 90°, vA es perpendicular al segmento AB: el CIR yace sobre la recta AB a distancia dA = vA / ω desde A
  const dACir = vACmS / omega; // 10 / 3.14 = 3.1847 -> 3.18 cm
  const cirFrac = diagLen > 0 ? dACir / diagLen : 0.637;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((p) => (p + dt * 0.8) % 2);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setPhase(0);
    setVACmS(defaultVA);
    setRpm(defaultRpm);
    setShowDecomp(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w <= 0 || h <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, w, h, 32, isDark);
    const isCompact = w < 620;

    // Sistema de coordenadas (A ligeramente desplazado del origen para representar el dibujo de la guía)
    const scale = isCompact ? Math.min(44, w / 8.5) : Math.min(58, h / 8.0);
    const originX = isCompact ? w * 0.14 : w * 0.18;
    const originY = isCompact ? h * 0.68 : h * 0.72;

    // Ejes x, y del plano
    ctx.save();
    ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
    ctx.fillStyle = isDark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(originX - 18, originY);
    ctx.lineTo(w - 28, originY);
    ctx.moveTo(originX, originY + 28);
    ctx.lineTo(originX, 42);
    ctx.stroke();

    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('x', w - 18, originY - 10);
    ctx.textAlign = 'left';
    ctx.fillText('y', originX + 10, 48);
    ctx.restore();

    // Posición base de A en el plano (despegada de los ejes como en la figura)
    const ax0 = originX + scale * 0.55;
    const ay0 = originY - scale * 0.65;
    const cirX0 = ax0 + cirFrac * bCm * scale;
    const cirY0 = ay0 - cirFrac * aCm * scale;

    // Pequeña rotación instantánea alrededor del CIR cuando está en Play
    const dTheta = isPlaying ? Math.sin(phase * Math.PI) * 0.14 : 0; // CCW = ángulo canvas negativo
    const rotPt = (px: number, py: number) => {
      const dx = px - cirX0;
      const dy = py - cirY0;
      const c = Math.cos(-dTheta);
      const s = Math.sin(-dTheta);
      return { x: cirX0 + dx * c - dy * s, y: cirY0 + dx * s + dy * c };
    };

    const pA = rotPt(ax0, ay0);
    const pD = rotPt(ax0 + bCm * scale, ay0); // esquina inferior derecha
    const pB = rotPt(ax0 + bCm * scale, ay0 - aCm * scale);
    const pC = rotPt(ax0, ay0 - aCm * scale); // esquina superior izquierda

    // Lámina rectangular como polígono
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(14, 165, 233, 0.10)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pD.x, pD.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.lineTo(pC.x, pC.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Diagonal punteada AB
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Extensión punteada horizontal desde A para mostrar ángulo β debajo del borde
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pA.x + 56, pA.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arcos α = 37° y β = 53°
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(pA.x, pA.y, 28, -dTheta - (alphaDeg * Math.PI) / 180, -dTheta);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`α=${alphaDeg}°`, pA.x + 32, pA.y - 10);

    ctx.strokeStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(pA.x, pA.y, 24, -dTheta, -dTheta + (betaDeg * Math.PI) / 180);
    ctx.stroke();
    ctx.fillStyle = '#10b981';
    ctx.fillText(`β=${betaDeg}°`, pA.x + 27, pA.y + 15);

    // Cotas a y b fuera de la lámina
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`b = ${bCm} cm`, (pC.x + pB.x) / 2, pC.y - 12);
    ctx.textAlign = 'left';
    ctx.fillText(`a = ${aCm} cm`, pD.x + 10, (pD.y + pB.y) / 2);
    ctx.restore();

    // Indicador ω antihorario (saliente ⊙) arriba de la lámina
    const wIconX = (pC.x + pB.x) / 2;
    const wIconY = pC.y - 38;
    drawRotationArc(ctx, wIconX, wIconY, 13, false, -Math.PI * 0.15, Math.PI * 1.1, '#f59e0b');
    ctx.save();
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`ω = ${omega.toFixed(2).replace('.', ',')} s⁻¹ (⊙)`, wIconX + 20, wIconY);
    ctx.restore();

    // Puntos A, B y CIR
    drawPointDot(ctx, pA.x, pA.y, '#10b981', 'A', -12, -8, isDark, 'right');
    drawPointDot(ctx, pB.x, pB.y, '#38bdf8', 'B', 10, -8, isDark, 'left');
    drawCirMarker(ctx, cirX0, cirY0, `CIR (${dACir.toFixed(2).replace('.', ',')} cm)`, 12, 14, isDark);

    // Vectores de velocidad vA y vB
    const vScale = isCompact ? 5.6 : 7.4;
    const vAxPx = vAx * vScale;
    const vAyPx = -vAy * vScale; // +y hacia arriba en física -> -y en canvas
    drawVectorArrow(ctx, pA.x, pA.y, pA.x + vAxPx, pA.y + vAyPx, '#10b981', `v_A = ${vACmS} cm/s`, {
      labelPosition: 'left',
      labelOffset: 10,
    });

    const vBxPx = vBx * vScale;
    const vByPx = -vBy * vScale;
    drawVectorArrow(ctx, pB.x, pB.y, pB.x + vBxPx, pB.y + vByPx, '#38bdf8', `v_B (${vBMag.toFixed(2).replace('.', ',')} cm/s)`, {
      labelPosition: 'end',
      labelOffset: 12,
    });

    if (showDecomp) {
      // Triángulo vectorial en B: vA + (ω × r_B/A) = vB
      drawVectorArrow(ctx, pB.x, pB.y, pB.x + vAxPx, pB.y + vAyPx, '#94a3b8', 'v_A', {
        dashed: true,
        labelPosition: 'right',
        labelOffset: 8,
      });
      drawVectorArrow(
        ctx,
        pB.x + vAxPx,
        pB.y + vAyPx,
        pB.x + vBxPx,
        pB.y + vByPx,
        '#f59e0b',
        'ω × r_{B/A}',
        {
          dashed: true,
          labelPosition: 'left',
          labelOffset: 10,
        }
      );
    }

    // Título superior
    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 10.5 : 12.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(
      isCompact
        ? `Lámina ${bCm}×${aCm} cm (CIR en AB)`
        : `Lámina ${bCm}×${aCm} cm en plano xy (CIR sobre segmento AB)`,
      14,
      22
    );
    ctx.restore();
  }, [isDark, resizeTick, aCm, bCm, alphaDeg, betaDeg, vACmS, rpm, omega, vAx, vAy, vBx, vBy, vBMag, dACir, cirFrac, showDecomp, isPlaying, phase]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad vB (componentes)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {vBx.toFixed(2).replace('.', ',')} i + {vBy.toFixed(2).replace('.', ',')} j cm/s
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Módulo |vB| y |vA|</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {vBMag.toFixed(2).replace('.', ',')} / {vACmS.toFixed(1).replace('.', ',')} cm/s
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición del CIR (desde A)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {dACir.toFixed(2).replace('.', ',')} cm sobre AB
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad angular ω</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            +{omega.toFixed(2).replace('.', ',')} k s⁻¹ (⊙)
          </span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            onClick={() => setShowDecomp((s) => !s)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {showDecomp ? 'Ocultar vA + ω×r' : 'Ver vA + ω×r'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono min-w-0">
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>|vA|={vACmS} cm/s</span>
            <input
              type="range"
              min={5}
              max={15}
              step={1}
              value={vACmS}
              onChange={(e) => setVACmS(Number(e.target.value))}
              className="w-20 accent-emerald-500"
            />
          </label>
          <label className="flex items-center gap-1.5 text-slate-600 dark:text-neutral-300">
            <span>f={rpm} rpm</span>
            <input
              type="range"
              min={20}
              max={60}
              step={5}
              value={rpm}
              onChange={(e) => setRpm(Number(e.target.value))}
              className="w-20 accent-amber-500"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
