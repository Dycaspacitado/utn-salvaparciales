import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { RigidCrossInertiaSimulationConfig } from '@/types/dinamica_rigido_s1_sims';
import { drawTechnicalGrid } from '../../dinamica/VectorUtils';

interface Props {
  config?: RigidCrossInertiaSimulationConfig;
}

export const RigidCrossInertiaCanvas: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const defaultAngle = config?.angleDeg ?? 37;
  const [selectedAxis, setSelectedAxis] = useState<'AB' | 'CD'>('CD');
  const [angleDeg, setAngleDeg] = useState<number>(defaultAngle);
  const [spinAngle, setSpinAngle] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setAngleDeg(defaultAngle);
    setSelectedAxis('CD');
    setSpinAngle(0);
    setIsPlaying(false);
  }, [defaultAngle]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setSpinAngle((prev) => (prev + dt * 1.9) % (Math.PI * 2));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  // Cálculos exactos usando terna 37° cuando corresponde
  const rad = (angleDeg * Math.PI) / 180;
  const sinA = angleDeg === 37 ? 0.6 : Math.sin(rad);
  const cosA = angleDeg === 37 ? 0.8 : Math.cos(rad);
  const coeffAB = 6.0; // (2 + 4) m a²
  const rhoAB = Math.sqrt(coeffAB / 10); // √0.6 ≈ 0.775
  const coeffCD = 4 * sinA * sinA + 6 * cosA * cosA; // 5.28 en 37°
  const rhoCD = Math.sqrt(coeffCD / 10); // 0.727

  const activeCoeff = selectedAxis === 'AB' ? coeffAB : coeffCD;
  const activeRho = selectedAxis === 'AB' ? rhoAB : rhoCD;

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
    const sceneW = isCompact ? w : w * 0.62;
    const cx = sceneW * 0.5;
    const cy = isCompact ? h * 0.55 : h * 0.52;
    const armPx = isCompact ? Math.min(w * 0.27, h * 0.24) : Math.min(sceneW * 0.30, h * 0.30);

    // Eje AB (vertical) y eje CD (inclinado angleDeg respecto de AB)
    ctx.save();
    const axisLen = armPx + 42;
    // Eje AB
    ctx.strokeStyle = selectedAxis === 'AB' ? '#f59e0b' : isDark ? 'rgba(148,163,184,0.38)' : 'rgba(100,116,139,0.4)';
    ctx.lineWidth = selectedAxis === 'AB' ? 2.4 : 1.4;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy - axisLen);
    ctx.lineTo(cx, cy + axisLen);
    ctx.stroke();

    // Eje CD
    const cdDx = Math.sin(rad);
    const cdDy = -Math.cos(rad);
    ctx.strokeStyle = selectedAxis === 'CD' ? '#38bdf8' : isDark ? 'rgba(148,163,184,0.38)' : 'rgba(100,116,139,0.4)';
    ctx.lineWidth = selectedAxis === 'CD' ? 2.4 : 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - cdDx * axisLen, cy - cdDy * axisLen);
    ctx.lineTo(cx + cdDx * axisLen, cy + cdDy * axisLen);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arco ángulo 37° entre AB y CD
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, -Math.PI / 2, -Math.PI / 2 + rad);
    ctx.stroke();
    ctx.fillStyle = '#a855f7';
    ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${angleDeg}°`, cx + 10, cy - 46);

    // Rótulos ejes
    ctx.fillStyle = selectedAxis === 'AB' ? '#f59e0b' : isDark ? '#94a3b8' : '#475569';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', cx, cy - axisLen - 10);
    ctx.fillText('B', cx, cy + axisLen + 14);

    ctx.fillStyle = selectedAxis === 'CD' ? '#38bdf8' : isDark ? '#94a3b8' : '#475569';
    ctx.fillText('C', cx + cdDx * (axisLen + 12), cy + cdDy * (axisLen + 12));
    ctx.fillText('D', cx - cdDx * (axisLen + 12), cy - cdDy * (axisLen + 12));

    // Proyección 3D sutil del giro de la cruz alrededor del eje seleccionado
    const cosSpin = Math.cos(spinAngle);
    const nodes = [
      { id: 'm₁ = m', mult: 1, vx: 0, vy: -armPx, lx: -34, ly: -12 },
      { id: 'm₂ = 2m', mult: 2, vx: armPx, vy: 0, lx: 38, ly: -14 },
      { id: 'm₃ = 3m', mult: 3, vx: 0, vy: armPx, lx: -38, ly: 14 },
      { id: 'm₄ = 4m', mult: 4, vx: -armPx, vy: 0, lx: -42, ly: -14 },
    ];

    // Eje unitario en pantalla para proyección de giro
    const ux = selectedAxis === 'AB' ? 0 : cdDx;
    const uy = selectedAxis === 'AB' ? -1 : cdDy;

    const projectNode = (vx: number, vy: number) => {
      const dot = vx * ux + vy * uy;
      const px = dot * ux;
      const py = dot * uy;
      const rx = vx - px;
      const ry = vy - py;
      return {
        x: cx + px + rx * cosSpin,
        y: cy + py + ry * cosSpin,
        perpDistPx: Math.hypot(rx, ry),
      };
    };

    const p1 = projectNode(0, -armPx);
    const p2 = projectNode(armPx, 0);
    const p3 = projectNode(0, armPx);
    const p4 = projectNode(-armPx, 0);

    // Brazos de la cruz rígida
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.moveTo(p4.x, p4.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();

    // Distancias perpendiculares al eje activo (cuando está en reposo)
    if (Math.abs(cosSpin) > 0.85) {
      const pts = [p1, p2, p3, p4];
      const raw = [
        { vx: 0, vy: -armPx },
        { vx: armPx, vy: 0 },
        { vx: 0, vy: armPx },
        { vx: -armPx, vy: 0 },
      ];
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([3, 3]);
      pts.forEach((p, idx) => {
        const dot = raw[idx].vx * ux + raw[idx].vy * uy;
        const projX = cx + dot * ux;
        const projY = cy + dot * uy;
        if (Math.hypot(p.x - projX, p.y - projY) > 6) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(projX, projY);
          ctx.stroke();
        }
      });
      ctx.setLineDash([]);
    }

    // Dibujar las 4 masas con radio proporcional a ³√m
    const projList = [p1, p2, p3, p4];
    nodes.forEach((n, idx) => {
      const p = projList[idx];
      const r = 6 + n.mult * 2.1;
      ctx.fillStyle = n.mult % 2 === 0 ? '#38bdf8' : '#fbbf24';
      ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.id, p.x + n.lx, p.y + n.ly);
    });

    // Centro O
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (!isCompact) {
      const panelX = sceneW + 8;
      const panelW = w - panelX - 14;
      const panelY = 18;
      const panelH = h - 36;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.93)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, panelY, panelW, panelH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Cruz Rígida — Eje ${selectedAxis}`, panelX + 14, panelY + 26);

      const rows = [
        { title: 'Masa total (M)', val: '10 m', color: isDark ? '#cbd5e1' : '#334155' },
        { title: 'I respecto de AB', val: `${coeffAB.toFixed(2)} m·a²`, color: '#f59e0b' },
        { title: 'Radio de giro ρ(AB)', val: `${rhoAB.toFixed(3)} a`, color: '#f59e0b' },
        { title: `I respecto de CD (${angleDeg}°)`, val: `${coeffCD.toFixed(2)} m·a²`, color: '#38bdf8' },
        { title: 'Radio de giro ρ(CD)', val: `${rhoCD.toFixed(3)} a`, color: '#38bdf8' },
        { title: 'Brazos m₁,m₃ / m₂,m₄', val: `${sinA.toFixed(2)}a / ${cosA.toFixed(2)}a`, color: '#a855f7' },
      ];
      rows.forEach((row, idx) => {
        const y = panelY + 62 + idx * 60;
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace';
        ctx.fillText(row.title, panelX + 14, y);
        ctx.fillStyle = row.color;
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(row.val, panelX + 14, y + 20);
      });
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(12, 10, w - 24, 34, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        `Eje ${selectedAxis}: I=${activeCoeff.toFixed(2)}ma² | ρ=${activeRho.toFixed(3)}a`,
        w / 2,
        27
      );
      ctx.restore();
    }
  }, [isDark, resizeTick, selectedAxis, angleDeg, rad, spinAngle, coeffAB, rhoAB, coeffCD, rhoCD, sinA, cosA, activeCoeff, activeRho]);

  return (
    <div
      data-sim-container="true"
      className="w-full rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 sm:p-4 flex flex-col gap-3"
    >
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-lg overflow-hidden border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#0d1117]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div
        data-audit-card="sim-telemetry"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800 font-mono text-xs"
      >
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(AB)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{coeffAB.toFixed(2)} m·a²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ρ(AB)</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{rhoAB.toFixed(3)} a</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">I(CD)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{coeffCD.toFixed(2)} m·a²</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 dark:text-neutral-400 block">ρ(CD)</span>
          <span className="font-bold text-sky-600 dark:text-sky-400">{rhoCD.toFixed(3)} a</span>
        </div>
      </div>

      <div
        data-audit-card="sim-controls"
        className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-neutral-950/60 border border-slate-200 dark:border-neutral-800"
      >
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar' : 'Rotar eje'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedAxis('AB');
              setSpinAngle(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              selectedAxis === 'AB'
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Eje AB
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedAxis('CD');
              setSpinAngle(0);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              selectedAxis === 'CD'
                ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-500/40'
                : 'bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200 border-transparent'
            }`}
          >
            Eje CD
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setAngleDeg(defaultAngle);
              setSelectedAxis('CD');
              setSpinAngle(0);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/70 dark:bg-neutral-800 text-slate-700 dark:text-neutral-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-neutral-300">
          <span>θ={angleDeg}°</span>
          <input
            type="range"
            min={0}
            max={90}
            step={1}
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-24 accent-purple-500"
          />
        </label>
      </div>
    </div>
  );
};
