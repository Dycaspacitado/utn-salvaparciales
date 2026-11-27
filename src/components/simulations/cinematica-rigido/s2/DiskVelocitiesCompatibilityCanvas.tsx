import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Layers } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DiskVelocitiesCompatibilitySimulationConfig } from '@/types/cinematica_rigido_s2_sims';
import { drawTechnicalGrid, drawVectorArrow } from '../../dinamica/VectorUtils';
import { drawCirMarker, drawPointDot, drawRotationArc, drawTextWithSub } from './rigidoS2Helpers';

interface Props {
  config?: DiskVelocitiesCompatibilitySimulationConfig;
}

type DiskCaseId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f';

interface CaseSpec {
  id: DiskCaseId;
  possible: boolean;
  label: string;
  omegaRadS: number; // + CCW, - CW
  cirYCm: number | null; // relativo al centro (positivo +j, negativo -j)
  vCenterCmS: number;
  summary: string;
}

export const DiskVelocitiesCompatibilityCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const v1 = config?.v1CmS ?? 10;
  const v2 = config?.v2CmS ?? 2;
  const R = config?.radiusCm ?? 10;

  const [selectedCase, setSelectedCase] = useState<DiskCaseId>('a');
  const [showConstruction, setShowConstruction] = useState<boolean>(true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [phase, setPhase] = useState<number>(0);

  const cases: Record<DiskCaseId, CaseSpec> = {
    a: {
      id: 'a',
      possible: true,
      label: 'Traslación pura',
      omegaRadS: 0,
      cirYCm: null,
      vCenterCmS: v1,
      summary: 'v₁ arriba (+i) y v₁ abajo (+i): todos los puntos tienen igual velocidad.',
    },
    b: {
      id: 'b',
      possible: true,
      label: 'Rotación pura (r = 0)',
      omegaRadS: -v1 / R, // -1 s^-1 horario
      cirYCm: 0,
      vCenterCmS: 0,
      summary: 'v₁ arriba (+i) y v₁ abajo (-i): CIR en el centro O, |ω| = 1 s⁻¹.',
    },
    c: {
      id: 'c',
      possible: true,
      label: 'CIR en r = +5 cm j',
      omegaRadS: -(2 * v1) / R, // -2 s^-1 horario
      cirYCm: R / 2,
      vCenterCmS: -v1,
      summary: 'v₁ arriba (+i) y v₁ en centro (-i): CIR a +5 cm j, |ω| = 2 s⁻¹.',
    },
    d: {
      id: 'd',
      possible: true,
      label: 'CIR en r = 15 cm (-j)',
      omegaRadS: -(v1 - v2) / (2 * R), // -0.4 s^-1 horario
      cirYCm: -((v1 + v2) / 2) / ((v1 - v2) / (2 * R)), // -15 cm
      vCenterCmS: (v1 + v2) / 2, // 6 cm/s
      summary: 'v₁ arriba (+i) y v₂ abajo (+i): CIR fuera del disco en -15 cm j, |ω| = 0,4 s⁻¹.',
    },
    e: {
      id: 'e',
      possible: false,
      label: 'Movimiento incompatible',
      omegaRadS: 0,
      cirYCm: null,
      vCenterCmS: 0,
      summary: 'v₁ arriba (+i) y v₂ derecha (-j): proyecciones distintas sobre la cuerda (10/√2 ≠ 2/√2).',
    },
    f: {
      id: 'f',
      possible: true,
      label: 'CIR en r = 6,67 cm (-j)',
      omegaRadS: -(v1 + v2) / (2 * R), // -0.6 s^-1 horario
      cirYCm: -((v1 - v2) / 2) / ((v1 + v2) / (2 * R)), // -20/3 = -6.67 cm
      vCenterCmS: (v1 - v2) / 2, // 4 cm/s
      summary: 'v₁ arriba (+i) y v₂ abajo (-i): CIR dentro del disco en -6,67 cm j, |ω| = 0,6 s⁻¹.',
    },
  };

  const spec = cases[selectedCase];

  useEffect(() => {
    setPhase(0);
    setIsPlaying(false);
  }, [selectedCase]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setPhase((p) => (p + dt * 0.9) % 2);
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

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w <= 0 || h <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawTechnicalGrid(ctx, w, h, 32, isDark);
    const isCompact = w < 620;

    // Geometría del disco centrada dejando espacio abajo para y = -1.5R (caso d)
    const cx0 = isCompact ? w * 0.48 : w * 0.36;
    const cy0 = isCompact ? h * 0.43 : h * 0.45;
    const radPx = isCompact ? Math.min(68, w * 0.21) : Math.min(92, h * 0.20);

    // Desplazamiento animado suave (oscilación instantánea en torno a la configuración dada)
    const osc = isPlaying ? Math.sin(phase * Math.PI) * 0.35 : 0;
    const dxCenter = spec.possible ? (spec.vCenterCmS / 10) * 14 * osc : 0;
    const dTheta = spec.possible ? -spec.omegaRadS * 0.22 * osc : 0;
    const cx = cx0 + dxCenter;
    const cy = cy0;

    // Título superior
    ctx.save();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `bold ${isCompact ? 11.5 : 13}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'left';
    ctx.fillText(`Caso ${spec.id}): ${spec.label}`, 16, 24);
    ctx.restore();

    // Eje vertical de referencia por el centro
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - radPx - 28);
    ctx.lineTo(cx, cy + radPx * 1.68);
    ctx.stroke();
    ctx.restore();

    // Disco
    ctx.save();
    ctx.fillStyle = spec.possible
      ? isDark ? 'rgba(56, 189, 248, 0.10)' : 'rgba(14, 165, 233, 0.08)'
      : isDark ? 'rgba(244, 63, 94, 0.10)' : 'rgba(244, 63, 94, 0.08)';
    ctx.strokeStyle = spec.possible
      ? isDark ? '#38bdf8' : '#0284c7'
      : '#f43f5e';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cruz giratoria sutil en el disco para percibir la rotación
    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.30)';
    ctx.lineWidth = 1.2;
    for (let k = 0; k < 4; k++) {
      const a = dTheta + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (radPx - 4) * Math.cos(a), cy + (radPx - 4) * Math.sin(a));
      ctx.stroke();
    }

    // Radio R en cuadrante inferior izquierdo (libre en todos los casos)
    const rAng = (3 * Math.PI) / 4;
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + radPx * Math.cos(rAng), cy + radPx * Math.sin(rAng));
    ctx.stroke();
    ctx.fillStyle = isDark ? '#d8b4fe' : '#7e22ce';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`R=${R} cm`, cx - radPx * 0.42, cy + radPx * 0.25);
    ctx.restore();

    drawPointDot(ctx, cx, cy, isDark ? '#e2e8f0' : '#0f172a', 'O', -12, -10, isDark, 'right');

    // Flechas de velocidad según caso
    const v1Len = isCompact ? 58 : 76;
    const v2Len = Math.max(22, (v2 / v1) * v1Len);

    // Todos los casos tienen v1 arriba a la derecha
    drawVectorArrow(ctx, cx, cy - radPx, cx + v1Len, cy - radPx, '#10b981', `v_1 = ${v1} cm/s`, {
      labelPosition: 'above',
      labelOffset: 10,
    });

    if (selectedCase === 'a') {
      drawVectorArrow(ctx, cx, cy + radPx, cx + v1Len, cy + radPx, '#10b981', `v_1 = ${v1} cm/s`, {
        labelPosition: 'below',
        labelOffset: 10,
      });
    } else if (selectedCase === 'b') {
      drawVectorArrow(ctx, cx, cy + radPx, cx - v1Len, cy + radPx, '#38bdf8', `v_1 = -${v1} cm/s`, {
        labelPosition: 'below',
        labelOffset: 10,
      });
    } else if (selectedCase === 'c') {
      drawVectorArrow(ctx, cx, cy, cx - v1Len, cy, '#38bdf8', `v_1 = -${v1} cm/s`, {
        labelPosition: 'left',
        labelOffset: 10,
      });
    } else if (selectedCase === 'd') {
      drawVectorArrow(ctx, cx, cy + radPx, cx + v2Len, cy + radPx, '#38bdf8', `v_2 = +${v2} cm/s`, {
        labelPosition: 'right',
        labelOffset: 10,
      });
    } else if (selectedCase === 'e') {
      drawVectorArrow(ctx, cx + radPx, cy, cx + radPx, cy + v2Len, '#f43f5e', `v_2 = ${v2} cm/s`, {
        labelPosition: 'right',
        labelOffset: 10,
      });
    } else if (selectedCase === 'f') {
      drawVectorArrow(ctx, cx, cy + radPx, cx - v2Len, cy + radPx, '#38bdf8', `v_2 = -${v2} cm/s`, {
        labelPosition: 'below',
        labelOffset: 10,
      });
    }

    // Construcción geométrica de perfil v(y) / CIR o incompatibilidad (e)
    if (showConstruction) {
      if (selectedCase === 'e') {
        // Cuerda entre (0, +R) y (+R, 0) mostrando proyecciones incompatibles
        const p1x = cx;
        const p1y = cy - radPx;
        const p2x = cx + radPx;
        const p2y = cy;
        ctx.save();
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(p1x, p1y);
        ctx.lineTo(p2x, p2y);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.fillStyle = '#f43f5e';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Proyección cuerda: 7,07 ≠ 1,41 cm/s', cx, cy + radPx + 42);
        ctx.restore();
      } else if (selectedCase === 'a') {
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx + v1Len, cy - radPx);
        ctx.lineTo(cx + v1Len, cy + radPx);
        ctx.stroke();
        ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Perfil uniforme (CIR → ∞)', cx, cy + radPx + 48);
        ctx.restore();
      } else if (spec.cirYCm !== null) {
        const cirY = cy - (spec.cirYCm / R) * radPx;
        // Línea de perfil de velocidades (desde punta superior hasta CIR)
        const vTopX = cx + v1Len;
        const vTopY = cy - radPx;
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(vTopX, vTopY);
        ctx.lineTo(cx, cirY);
        if (selectedCase === 'b' || selectedCase === 'f') {
          const botX = selectedCase === 'b' ? cx - v1Len : cx - v2Len;
          ctx.lineTo(botX, cy + radPx);
        }
        ctx.stroke();
        ctx.restore();

        drawCirMarker(ctx, cx, cirY, `CIR (r = ${spec.cirYCm > 0 ? '+' : ''}${spec.cirYCm.toFixed(2).replace('.', ',')} cm j)`, 14, 0, isDark);

        // Arco de rotación ω
        drawRotationArc(ctx, cx, cy, radPx * 0.45, true, -Math.PI * 0.85, Math.PI * 0.45, '#f59e0b');
      }
    }

    // Panel derecho en escritorio (sin overlapping rects: ejes + resumen claro)
    if (!isCompact) {
      const px = w * 0.64;
      const pw = w - px - 18;
      const py = 50;
      const ph = 188;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.82)' : 'rgba(255, 255, 255, 0.90)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Análisis de Rigidez y CIR', px + 14, py + 22);

      const line1 = `Posible: ${spec.possible ? 'SÍ' : 'NO (Incompatibles)'}`;
      ctx.fillStyle = spec.possible ? '#10b981' : '#f43f5e';
      ctx.fillText(line1, px + 14, py + 50);

      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(`|ω| = ${Math.abs(spec.omegaRadS).toFixed(2).replace('.', ',')} s⁻¹ ${spec.omegaRadS < 0 ? '(horario)' : ''}`, px + 14, py + 78);

      const cirText = !spec.possible
        ? 'CIR: No existe'
        : spec.cirYCm === null
        ? 'CIR: En el infinito (traslación)'
        : spec.cirYCm === 0
        ? 'r = 0 (centro del disco)'
        : `r = ${Math.abs(spec.cirYCm).toFixed(2).replace('.', ',')} cm (${spec.cirYCm > 0 ? '+j' : '-j'})`;
      ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.fillText(cirText, px + 14, py + 106);

      drawTextWithSub(
        ctx,
        'v',
        'O',
        ` = ${spec.possible ? spec.vCenterCmS.toFixed(1).replace('.', ',') + ' cm/s i' : 'Indefinida'}`,
        px + 14,
        py + 136,
        isDark ? '#38bdf8' : '#0284c7',
        11,
        'left'
      );

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('Datos: v1=10, v2=2 cm/s, R=10 cm', px + 14, py + 168);
      ctx.restore();
    }
  }, [isDark, resizeTick, selectedCase, showConstruction, isPlaying, phase, R, v1, v2, spec]);

  return (
    <div data-sim-container="true" className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div data-audit-card="sim-telemetry" className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Compatibilidad</span>
          <span className={`font-bold ${spec.possible ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            {spec.possible ? 'Compatible' : 'Incompatible'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Angular |ω|</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {spec.possible ? `${Math.abs(spec.omegaRadS).toFixed(2).replace('.', ',')} s⁻¹` : 'N/A'}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Posición CIR (r desde O)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">
            {!spec.possible
              ? 'No existe'
              : spec.cirYCm === null
              ? '∞ (Traslación)'
              : spec.cirYCm === 0
              ? 'r = 0'
              : `${Math.abs(spec.cirYCm).toFixed(2).replace('.', ',')} cm (${spec.cirYCm > 0 ? '+j' : '-j'})`}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">Velocidad Centro vO</span>
          <span className="font-bold text-purple-600 dark:text-purple-400">
            {spec.possible ? `${spec.vCenterCmS.toFixed(1).replace('.', ',')} cm/s i` : 'N/A'}
          </span>
        </div>
      </div>

      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          {(['a', 'b', 'c', 'd', 'e', 'f'] as DiskCaseId[]).map((cid) => (
            <button
              key={cid}
              onClick={() => setSelectedCase(cid)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                selectedCase === cid
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700'
              }`}
            >
              Caso {cid})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            disabled={!spec.possible}
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Oscilar'}
          </button>
          <button
            onClick={() => setShowConstruction((s) => !s)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            {showConstruction ? 'Ocultar CIR' : 'Ver CIR'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setPhase(0);
              setShowConstruction(true);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 hover:bg-slate-300/70 dark:hover:bg-neutral-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
