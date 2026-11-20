import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { GearRackMechanismSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Cog, Sparkles } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface GearRackMechanismCanvasProps {
  config?: GearRackMechanismSimulationConfig;
}

export const GearRackMechanismCanvas: React.FC<GearRackMechanismCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const r1Cm = config?.r1Cm ?? 3; // 3 cm
  const r2Cm = config?.r2Cm ?? 15; // 15 cm
  const rps1 = config?.rps1 ?? 50; // 50 rps

  // Valores canónicos oficiales de cátedra
  const omega1 = 2 * Math.PI * rps1; // 100pi rad/s ≈ 314.16 rad/s
  const omega2 = omega1 * (r1Cm / r2Cm); // 20pi rad/s ≈ 62.83 rad/s
  const v_m_s = (omega1 * (r1Cm / 100)); // 3pi m/s ≈ 9.4248 m/s

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'scenario' | 'velocity-graph'>('scenario');

  // Loop de animación
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * playbackSpeed;
        if (next >= 4) return 0; // ciclo continuo de 4 s
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed]);

  // Dibujado del Canvas 1:1
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'scenario') return;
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

    ctx.clearRect(0, 0, width, height);

    // Fondo técnico
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#09111e' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Escala geométrica visual responsiva (relación 1:5 mantenida)
    const isCompact = width < 440;
    const gearScale = Math.min(1, Math.max(0.58, (width - 36) / 360), Math.max(0.65, height / 380));
    const R1_px = Math.max(14, Math.round(26 * gearScale));
    const R2_px = Math.max(70, Math.round(130 * gearScale));

    // Posiciones centradas dentro del ancho disponible
    const cyGears = height * 0.45;
    const totalGearSpan = 2 * R1_px + 2 * R2_px;
    const cx1 = Math.max(R1_px + 16, Math.round((width - totalGearSpan) / 2 + R1_px));
    const cx2 = cx1 + R1_px + R2_px; // Contacto tangencial exacto

    // Altura de la cremallera: tangente inferior al Engranaje 2
    const rackY = cyGears + R2_px;

    // Ángulos de rotación instantáneos
    // Engranaje 1 gira en sentido horario: angle1 = -(omega1 visual) * t
    // Engranaje 2 gira en sentido antihorario: angle2 = +(omega2 visual) * t
    // Para animación fluida en pantalla usamos una escala de velocidad angular visual proporcional
    const visualSpeedScale = 0.05; // para que los dientes se aprecien con nitidez
    const angle1 = -(omega1 * visualSpeedScale) * t;
    const angle2 = (omega2 * visualSpeedScale) * t;

    // Función auxiliar para dibujar engranaje con dientes reales
    const drawGear = (
      cx: number,
      cy: number,
      rPitch: number,
      numTeeth: number,
      rotationAngle: number,
      colorStroke: string,
      colorFill: string,
      label: string,
      sublabel: string,
      placeBelow = false
    ) => {
      const toothDepth = 6;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotationAngle);

      ctx.beginPath();
      for (let i = 0; i < numTeeth; i++) {
        const a0 = (i * 2 * Math.PI) / numTeeth;
        const a1 = a0 + Math.PI / numTeeth * 0.35;
        const a2 = a0 + Math.PI / numTeeth * 0.65;
        const a3 = a0 + (2 * Math.PI) / numTeeth;

        const rOuter = rPitch + toothDepth;
        const rInner = rPitch - toothDepth;

        if (i === 0) {
          ctx.moveTo(rInner * Math.cos(a0), rInner * Math.sin(a0));
        } else {
          ctx.lineTo(rInner * Math.cos(a0), rInner * Math.sin(a0));
        }
        ctx.lineTo(rOuter * Math.cos(a1), rOuter * Math.sin(a1));
        ctx.lineTo(rOuter * Math.cos(a2), rOuter * Math.sin(a2));
        ctx.lineTo(rInner * Math.cos(a3), rInner * Math.sin(a3));
      }
      ctx.closePath();

      ctx.fillStyle = colorFill;
      ctx.fill();
      ctx.strokeStyle = colorStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Círculo central y rayos
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        const spokeA = (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(rPitch * 0.7 * Math.cos(spokeA), rPitch * 0.7 * Math.sin(spokeA));
        ctx.stroke();
      }

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, 2 * Math.PI);
      ctx.fill();

      ctx.restore();

      // Rótulos estáticos fuera de la rotación (si va abajo en móvil, alinear izquierda para no rozar Engranaje 2)
      ctx.fillStyle = colorStroke;
      ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
      const titleY = placeBelow ? cy + rPitch + 20 : Math.max(16, cy - rPitch - 22);
      const subY = placeBelow ? cy + rPitch + 33 : Math.max(28, cy - rPitch - 9);
      if (placeBelow && isCompact) {
        ctx.textAlign = 'left';
        ctx.fillText(label, 8, titleY);
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = '8.5px monospace';
        ctx.fillText(sublabel, 8, subY);
      } else {
        ctx.textAlign = 'center';
        const lblTw = ctx.measureText(label).width;
        const lblX = Math.max(lblTw / 2 + 8, Math.min(width - lblTw / 2 - 8, cx));
        ctx.fillText(label, lblX, titleY);
        ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
        ctx.font = isCompact ? '9px monospace' : '10px monospace';
        const subTw = ctx.measureText(sublabel).width;
        const subX = Math.max(subTw / 2 + 8, Math.min(width - subTw / 2 - 8, cx));
        ctx.fillText(sublabel, subX, subY);
      }
    };

    // 1. Engranaje 1 (Piñón: r1 = 3 cm, 12 dientes) — rótulo debajo en espacio libre
    drawGear(
      cx1,
      cyGears,
      R1_px,
      12,
      angle1,
      isDark ? '#38bdf8' : '#0284c7',
      isDark ? '#0f1d33' : '#e0f2fe',
      'Engranaje 1',
      isCompact ? 'r₁=3cm • 50rps' : 'r₁ = 3 cm • 50 rps',
      true
    );

    // 2. Engranaje 2 (Rueda: r2 = 15 cm, 60 dientes)
    drawGear(
      cx2,
      cyGears,
      R2_px,
      60,
      angle2,
      isDark ? '#f59e0b' : '#b45309',
      isDark ? '#1c1917' : '#fef3c7',
      'Engranaje 2',
      isCompact ? 'r₂ = 15cm • ω₂ = 62,8 s⁻¹' : 'r₂ = 15 cm • ω₂ = 62,8 s⁻¹'
    );

    // Punto de contacto tangencial entre 1 y 2 (etiqueta en cielo izquierdo, despejada de dientes)
    const contactX = cx1 + R1_px;
    ctx.fillStyle = isDark ? '#10b981' : '#047857';
    ctx.beginPath();
    ctx.arc(contactX, cyGears, 3.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('v₁ = v₂', Math.max(24, cx1 - 4), cyGears - R1_px - 10);

    // 3. Cremallera Dentada Horizontal en rackY
    const rackHeight = 24;
    const toothPitch = (2 * Math.PI * R2_px) / 60; // paso de los dientes
    const rackShift = -(v_m_s * visualSpeedScale * 25 * t) % toothPitch;

    // Cuerpo de la cremallera
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(20, rackY, width - 40, rackHeight);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, rackY, width - 40, rackHeight);

    // Dientes de la cremallera en la cara superior
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 20 + rackShift - toothPitch; x < width - 20; x += toothPitch) {
      ctx.moveTo(x, rackY);
      ctx.lineTo(x + toothPitch * 0.35, rackY - 5);
      ctx.lineTo(x + toothPitch * 0.65, rackY - 5);
      ctx.lineTo(x + toothPitch, rackY);
    }
    ctx.fill();
    ctx.stroke();

    // Flecha de desplazamiento lineal de la cremallera
    const arrowStartX = width * 0.45;
    const arrowEndX = arrowStartX - 70;
    const arrowY = rackY + rackHeight + 18;

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(arrowStartX, arrowY);
    ctx.lineTo(arrowEndX, arrowY);
    ctx.stroke();

    // Punta de flecha
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.moveTo(arrowEndX, arrowY);
    ctx.lineTo(arrowEndX + 10, arrowY - 5);
    ctx.lineTo(arrowEndX + 10, arrowY + 5);
    ctx.closePath();
    ctx.fill();

    // Rótulo cremallera (clampeado al ancho)
    ctx.fillStyle = isDark ? '#10b981' : '#047857';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 12px monospace';
    ctx.textAlign = 'center';
    const rackLbl = isCompact ? 'Cremallera: |v| = 9,42 m/s' : 'Cremallera: |v| = 9,42 m/s (3π m/s)';
    const rackTw = ctx.measureText(rackLbl).width;
    const rackMidX = (arrowStartX + arrowEndX) / 2;
    ctx.fillText(rackLbl, Math.max(rackTw / 2 + 8, Math.min(width - rackTw / 2 - 8, rackMidX)), arrowY - 8);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = isCompact ? '9px monospace' : '10px monospace';
    const rackSub = 'Desplazamiento horizontal uniforme';
    const rackSubTw = ctx.measureText(rackSub).width;
    ctx.fillText(
      rackSub,
      Math.max(rackSubTw / 2 + 8, Math.min(width - rackSubTw / 2 - 8, rackMidX)),
      Math.min(height - 8, arrowY + 16)
    );
  }, [t, omega1, omega2, v_m_s, activeTab, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setT(0);
  };
  return (
    <div className="w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 text-slate-900 dark:text-slate-100 shadow-xl space-y-5">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
              <Cog className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Engranajes y Mecanismo Cremallera
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Piñón (50 rps) acoplado a rueda (r=15 cm) • Conversión rotacional a traslación lineal de cremallera
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Mecanismo 1:1
          </button>
          <button
            onClick={() => setActiveTab('velocity-graph')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'velocity-graph'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Gráficos Cinemáticos
          </button>
        </div>
      </div>

      {/* Visualización */}
      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Badges de telemetría fuera del lienzo */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700/60 font-mono text-xs text-sky-700 dark:text-sky-400">
              n₁: {rps1} rps (314,2 rad/s)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-500/40 font-mono text-xs text-amber-700 dark:text-amber-400">
              ω₂: {omega2.toFixed(2)} s⁻¹ (20π)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-500/40 font-mono text-xs text-emerald-700 dark:text-emerald-400">
              v<sub>cremallera</sub>: {v_m_s.toFixed(2)} m/s (3π)
            </span>
          </div>

          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
        </div>
      ) : (
        <div className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <KinematicGraphPlot
            config={{
              title: 'Velocidad Angular ω2 y Velocidad Lineal de Cremallera',
              xLabel: 'Tiempo t (s)',
              yLabel: 'Magnitud (s⁻¹ o m/s)',
              tMin: 0,
              tMax: 4,
              yMin: 0,
              yMax: 70,
              curves: [
                {
                  id: 'omega2-const',
                  name: 'ω2 = 62,8 s⁻¹ (Engranaje 2)',
                  color: '#f59e0b',
                  fn: () => omega2,
                  katexFormula: '\\omega_2 = 20\\pi\\text{ s}^{-1} \\approx 62{,}83\\text{ s}^{-1}',
                },
                {
                  id: 'v-rack',
                  name: 'v = 9,42 m/s (Cremallera)',
                  color: '#10b981',
                  fn: () => v_m_s,
                  katexFormula: 'v = 3\\pi\\text{ m/s} \\approx 9{,}42\\text{ m/s}',
                },
              ],
              keyPoints: [
                { t: 2, val: omega2, label: 'ω2 = 62.8 s⁻¹', color: '#f59e0b' },
                { t: 2, val: v_m_s, label: 'v = 9.42 m/s', color: '#10b981' },
              ],
            }}
          />
        </div>
      )}

      {/* Controles y Scrubber */}
      <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Accionar Engranajes'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1 text-xs"
              title="Reiniciar"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setT(1.0);
              }}
              className="p-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-700 dark:text-amber-300 border border-amber-500/40 transition-all flex items-center gap-1.5 text-xs font-semibold"
              title="Saltar a Avance de Cremallera tras 1 s (x = 9,42 m)"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Saltar a Avance 1 s (9,42 m)</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-600 dark:text-slate-400">Velocidad:</span>
            {[0.5, 1, 2].map((spd) => (
              <button
                key={spd}
                onClick={() => setPlaybackSpeed(spd)}
                className={`px-2 py-1 rounded-lg font-mono transition-all ${
                  playbackSpeed === spd
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>

        {/* Scrubber temporal */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-mono">
            <span>t = 0,00 s</span>
            <span className="text-amber-700 dark:text-amber-400 font-bold">
              t = {t.toFixed(2)} s (Avance cremallera: {(v_m_s * t).toFixed(1)} m)
            </span>
            <span>t = 4,00 s</span>
          </div>
          <input
            type="range"
            min={0}
            max={4}
            step={0.01}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Telemetría Canónica */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Engranaje 1 (Motriz)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            50 rps
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            ω1 = 100π rad/s (314,2 s⁻¹)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Engranaje 2 (ω2)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            62,8 s⁻¹
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 20π rad/s (10 rps)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Cremallera (|v|)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            9,42 m/s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 3π m/s (tangencial)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Relación de Radios
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-300">
            r2 / r1 = 5:1
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Reductora de giro
          </span>
        </div>
      </div>
    </div>
  );
};
