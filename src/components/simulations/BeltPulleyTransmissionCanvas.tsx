import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BeltPulleyTransmissionSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Cog, Sparkles } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface BeltPulleyTransmissionCanvasProps {
  config?: BeltPulleyTransmissionSimulationConfig;
}

export const BeltPulleyTransmissionCanvas: React.FC<BeltPulleyTransmissionCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const r1Cm = config?.r1Cm ?? 10; // 10 cm
  const r2Cm = config?.r2Cm ?? 2; // 2 cm
  const rpm1 = config?.rpm1 ?? 60; // 60 rpm

  // Parámetros canónicos de la cátedra
  const f1 = rpm1 / 60; // 1 rev/s
  const omega1 = 2 * Math.PI * f1; // 2pi rad/s ≈ 6.283 rad/s
  const f2 = f1 * (r1Cm / r2Cm); // 5 rev/s = 300 rpm
  const omega2 = 2 * Math.PI * f2; // 10pi rad/s ≈ 31.416 rad/s
  const vA_cm_s = omega1 * r1Cm; // 20pi cm/s ≈ 62.83 cm/s
  const vA_m_s = vA_cm_s / 100; // 0.6283 m/s

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'scenario' | 'comparison-graph'>('scenario');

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
        if (next >= 10) return 0; // loop cada 10 s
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

    // Fondo técnico espacial
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, isDark ? '#09111e' : '#f8fafc');
    bgGrad.addColorStop(1, isDark ? '#0f172a' : '#f8fafc');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Centros y radios en pantalla (adaptados al ancho)
    const isCompact = width < 440;
    const cy = height / 2;
    const scaleFactor = Math.min(1, Math.max(0.58, width / 460));
    const R1_px = Math.round(90 * scaleFactor);
    const R2_px = Math.max(11, Math.round(18 * scaleFactor));
    const cx1 = Math.max(R1_px + 14, width * (isCompact ? 0.28 : 0.32));
    const cx2 = Math.min(width - R2_px - (isCompact ? 34 : 40), width * 0.75);
    const distCenters = Math.max(R1_px + R2_px + 12, cx2 - cx1);

    // Tangentes externas a dos circunferencias de radios distintos
    // sin(gamma) = (R1 - R2) / distCenters
    const gamma = Math.asin(Math.max(-1, Math.min(1, (R1_px - R2_px) / distCenters)));
    // Puntos de contacto en polea 1:
    // Superior: ángulo = -pi/2 + gamma
    // Inferior: ángulo = pi/2 - gamma
    const p1TopX = cx1 + R1_px * Math.cos(-Math.PI / 2 + gamma);
    const p1TopY = cy + R1_px * Math.sin(-Math.PI / 2 + gamma);
    const p1BotX = cx1 + R1_px * Math.cos(Math.PI / 2 - gamma);
    const p1BotY = cy + R1_px * Math.sin(Math.PI / 2 - gamma);

    // Puntos de contacto en polea 2:
    const p2TopX = cx2 + R2_px * Math.cos(-Math.PI / 2 + gamma);
    const p2TopY = cy + R2_px * Math.sin(-Math.PI / 2 + gamma);
    const p2BotX = cx2 + R2_px * Math.cos(Math.PI / 2 - gamma);
    const p2BotY = cy + R2_px * Math.sin(Math.PI / 2 - gamma);

    // 1. Dibujar Correa de Transmisión (Tensa y continua)
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    // Tramo recto superior
    ctx.moveTo(p1TopX, p1TopY);
    ctx.lineTo(p2TopX, p2TopY);
    // Arco en polea 2
    ctx.arc(cx2, cy, R2_px, -Math.PI / 2 + gamma, Math.PI / 2 - gamma, false);
    // Tramo recto inferior
    ctx.lineTo(p1BotX, p1BotY);
    // Arco en polea 1
    ctx.arc(cx1, cy, R1_px, Math.PI / 2 - gamma, -Math.PI / 2 + gamma + 2 * Math.PI, false);
    ctx.stroke();

    // Núcleo brillante de la correa
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Marcas animadas en la correa para visualizar movimiento uniforme
    const beltPerimeter = 2 * Math.sqrt(distCenters * distCenters - (R1_px - R2_px) * (R1_px - R2_px)) +
      R1_px * (Math.PI + 2 * gamma) + R2_px * (Math.PI - 2 * gamma);
    const beltShift = (vA_cm_s * 10 * t) % 30; // animación de textura
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 18]);
    ctx.lineDashOffset = -beltShift;
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Polea 1 (Grande, r1 = 10 cm)
    const p1Grad = ctx.createRadialGradient(cx1, cy, 10, cx1, cy, R1_px);
    p1Grad.addColorStop(0, '#1e293b');
    p1Grad.addColorStop(0.7, isDark ? '#0f172a' : '#f8fafc');
    p1Grad.addColorStop(1, '#334155');
    ctx.fillStyle = p1Grad;
    ctx.beginPath();
    ctx.arc(cx1, cy, R1_px, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Rayos rotativos en Polea 1 (gira a omega1 = 2pi rad/s = 1 rev/s)
    const angle1 = omega1 * t;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const spokeAngle = angle1 + (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx1, cy);
      ctx.lineTo(cx1 + R1_px * 0.85 * Math.cos(spokeAngle), cy + R1_px * 0.85 * Math.sin(spokeAngle));
      ctx.stroke();
    }

    // Eje de la Polea 1
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx1, cy, 7, 0, 2 * Math.PI);
    ctx.fill();

    // Rótulo Polea 1
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = isCompact ? 'bold 10.5px monospace' : 'bold 12px monospace';
    ctx.textAlign = 'center';
    const p1Title = 'Polea 1 (Motriz)';
    const p1TitleTw = ctx.measureText(p1Title).width;
    ctx.fillText(
      p1Title,
      Math.max(p1TitleTw / 2 + 8, Math.min(width - p1TitleTw / 2 - 8, cx1)),
      Math.max(16, cy - R1_px - 24)
    );
    ctx.font = isCompact ? '9px monospace' : '10px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    const p1Sub = isCompact ? 'r₁ = 10 cm • 60 rpm' : 'r₁ = 10 cm • 60 rpm (1 rev/s)';
    const p1SubTw = ctx.measureText(p1Sub).width;
    ctx.fillText(
      p1Sub,
      Math.max(p1SubTw / 2 + 8, Math.min(width - p1SubTw / 2 - 8, cx1)),
      Math.max(28, cy - R1_px - 10)
    );

    // 3. Polea 2 (Pequeña, r2 = 2 cm)
    const p2Grad = ctx.createRadialGradient(cx2, cy, 3, cx2, cy, R2_px);
    p2Grad.addColorStop(0, '#1e293b');
    p2Grad.addColorStop(0.8, isDark ? '#0f172a' : '#f8fafc');
    p2Grad.addColorStop(1, '#f59e0b');
    ctx.fillStyle = p2Grad;
    ctx.beginPath();
    ctx.arc(cx2, cy, R2_px, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Rayos en Polea 2 (gira 5 veces más rápido: omega2 = 10pi rad/s = 5 rev/s)
    const angle2 = omega2 * t;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      const spokeAngle = angle2 + (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx2, cy);
      ctx.lineTo(cx2 + R2_px * 0.85 * Math.cos(spokeAngle), cy + R2_px * 0.85 * Math.sin(spokeAngle));
      ctx.stroke();
    }

    // Eje Polea 2
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx2, cy, 4, 0, 2 * Math.PI);
    ctx.fill();

    // Rótulo Polea 2
    ctx.fillStyle = isDark ? '#f59e0b' : '#b45309';
    ctx.font = isCompact ? 'bold 10.5px monospace' : 'bold 12px monospace';
    ctx.textAlign = 'center';
    const p2Title = 'Polea 2 (Conducida)';
    const p2TitleTw = ctx.measureText(p2Title).width;
    ctx.fillText(
      p2Title,
      Math.max(p2TitleTw / 2 + 8, Math.min(width - p2TitleTw / 2 - 8, cx2)),
      Math.max(16, cy - R1_px - 24)
    );
    ctx.font = isCompact ? '9px monospace' : '10px monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    const p2Sub = isCompact ? 'r₂ = 2 cm • 300 rpm' : 'r₂ = 2 cm • 300 rpm (5 rev/s)';
    const p2SubTw = ctx.measureText(p2Sub).width;
    ctx.fillText(
      p2Sub,
      Math.max(p2SubTw / 2 + 8, Math.min(width - p2SubTw / 2 - 8, cx2)),
      Math.max(28, cy - R1_px - 10)
    );

    // 4. Punto A sobre la correa (tramo recto inferior, que avanza hacia la polea 1 mientras el superior va hacia la 2)
    const pAx = p2BotX + 0.35 * (p1BotX - p2BotX);
    const pAy = p2BotY + 0.35 * (p1BotY - p2BotY);
    const segLen = Math.hypot(p1BotX - p2BotX, p1BotY - p2BotY);
    const uX = (p1BotX - p2BotX) / segLen;
    const uY = (p1BotY - p2BotY) / segLen;

    // Halo y punto A
    const aGlow = ctx.createRadialGradient(pAx, pAy, 2, pAx, pAy, 10);
    aGlow.addColorStop(0, '#10b981');
    aGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = aGlow;
    ctx.beginPath();
    ctx.arc(pAx, pAy, 10, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pAx, pAy, 4, 0, 2 * Math.PI);
    ctx.fill();

    // Vector velocidad vA: a lo largo de la correa
    const vLen = 42;
    const vHeadX = pAx + vLen * uX;
    const vHeadY = pAy + vLen * uY;
    ctx.strokeStyle = '#10b981';
    ctx.fillStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pAx, pAy);
    ctx.lineTo(vHeadX, vHeadY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(vHeadX, vHeadY);
    ctx.lineTo(vHeadX - 8 * uX - 4 * uY, vHeadY - 8 * uY + 4 * uX);
    ctx.lineTo(vHeadX - 8 * uX + 4 * uY, vHeadY - 8 * uY - 4 * uX);
    ctx.closePath();
    ctx.fill();

    // Rótulo Punto A y vA
    ctx.fillStyle = isDark ? '#10b981' : '#047857';
    ctx.font = isCompact ? 'bold 10px monospace' : 'bold 11px monospace';
    ctx.textAlign = 'center';
    const pALbl = 'Punto A (correa)';
    const pATw = ctx.measureText(pALbl).width;
    ctx.fillText(pALbl, Math.max(pATw / 2 + 8, Math.min(width - pATw / 2 - 8, pAx)), Math.min(height - 26, pAy + 24));
    const vALbl = 'vA = 62,8 cm/s';
    const vATw = ctx.measureText(vALbl).width;
    ctx.fillText(vALbl, Math.max(vATw / 2 + 8, Math.min(width - vATw / 2 - 8, vHeadX)), Math.min(height - 10, vHeadY + 38));

    // Flechas indicadoras en tramos rectos de la correa (para mostrar v constante en la correa)
    const midTopX = (p1TopX + p2TopX) / 2;
    const midTopY = (p1TopY + p2TopY) / 2;
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = isCompact ? 'bold 9px monospace' : 'bold 10px monospace';
    ctx.textAlign = 'center';
    const beltLbl = isCompact ? '→ v correa = 62,8 cm/s' : '→ v correa = 62,8 cm/s (uniforme)';
    const beltTw = ctx.measureText(beltLbl).width;
    ctx.fillText(
      beltLbl,
      Math.max(beltTw / 2 + 8, Math.min(width - beltTw / 2 - 8, midTopX)),
      midTopY - 20
    );
  }, [t, omega1, omega2, vA_cm_s, activeTab, isDark, resizeTick]);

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
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-400 border border-sky-500/20">
              <Cog className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              Simulación 1:1 — Transmisión por Poleas y Correa
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Transmisión tangencial sin deslizamiento: v1 = v2 = vA • Relación de radios 5:1
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex items-center p-1 rounded-xl bg-slate-50/95 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Mecanismo 1:1
          </button>
          <button
            onClick={() => setActiveTab('comparison-graph')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'comparison-graph'
                ? 'bg-sky-500 text-slate-950 font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            Comparación ω y v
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
              f₁: {f1 * 60} rpm (1 rev/s)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-amber-500/40 font-mono text-xs text-amber-700 dark:text-amber-400">
              f₂: {f2 * 60} rpm (5 rev/s)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-500/40 font-mono text-xs text-emerald-700 dark:text-emerald-400">
              v<sub>A</sub>: {vA_cm_s.toFixed(1)} cm/s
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
              title: 'Velocidad Angular y Rapidez Tangencial: Polea 1 vs Polea 2',
              xLabel: 'Tiempo t (s)',
              yLabel: 'Magnitud Cinemática',
              tMin: 0,
              tMax: 5,
              yMin: 0,
              yMax: 35,
              curves: [
                {
                  id: 'omega2-curve',
                  name: 'ω2 = 31,4 rad/s (Polea pequeña)',
                  color: '#f59e0b',
                  fn: () => omega2,
                  katexFormula: '\\omega_2 = 10\\pi\\text{ rad/s} = 31{,}42\\text{ s}^{-1}',
                },
                {
                  id: 'omega1-curve',
                  name: 'ω1 = 6,28 rad/s (Polea grande)',
                  color: '#38bdf8',
                  fn: () => omega1,
                  katexFormula: '\\omega_1 = 2\\pi\\text{ rad/s} = 6{,}28\\text{ s}^{-1}',
                },
              ],
              keyPoints: [
                { t: 1, val: omega2, label: 'ω2 = 31.4 rad/s (300 rpm)', color: '#f59e0b' },
                { t: 1, val: omega1, label: 'ω1 = 6.28 rad/s (60 rpm)', color: '#38bdf8' },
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
              className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold transition-all shadow-md flex items-center gap-1.5 text-xs"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pausar' : 'Girar Poleas'}</span>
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
              title="Saltar a 1 Revolución Completa de Polea Motriz (t = 1,00 s)"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Saltar a 1 Revolución (t = 1 s)</span>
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
                    ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/40'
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
            <span className="text-sky-700 dark:text-sky-400 font-bold">t = {t.toFixed(2)} s</span>
            <span>t = 10,00 s</span>
          </div>
          <input
            type="range"
            min={0}
            max={10}
            step={0.02}
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="w-full accent-sky-500 cursor-pointer h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          />
        </div>
      </div>

      {/* Telemetría Canónica */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Frecuencia Polea 1 (f1)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-400">
            60 rpm
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 1 rev/s (ω1 = 2π rad/s)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Frecuencia Polea 2 (f2)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-amber-700 dark:text-amber-400">
            300 rpm
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 5 rev/s (ω2 = 10π rad/s)
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Velocidad Punto A (|vA|)
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 dark:text-emerald-400">
            62,8 cm/s
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            = 20π cm/s = 0,628 m/s
          </span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60">
          <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider block">
            Relación de Transmisión
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-sky-700 dark:text-sky-300">
            r1 / r2 = 5:1
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-0.5">
            Multiplicador de giro ×5
          </span>
        </div>
      </div>
    </div>
  );
};
