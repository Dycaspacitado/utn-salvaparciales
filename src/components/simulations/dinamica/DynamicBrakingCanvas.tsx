import React, { useRef, useEffect, useState } from 'react';
import { DynamicBrakingSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, Activity, CheckCircle2 } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface DynamicBrakingCanvasProps {
  config?: DynamicBrakingSimulationConfig;
}

export const DynamicBrakingCanvas: React.FC<DynamicBrakingCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const massKg = config?.massKg ?? 50; // 50 kg
  const v0Ms = config?.v0Ms ?? 20; // 20 m/s
  const fFrictionN = config?.forceBrakingN ?? 10; // 10 N opuesta

  // Cinemática: a = -F / m = -10 / 50 = -0.2 m/s^2
  const acceleration = -fFrictionN / massKg;
  // Tiempo de frenado: v_f = 0 = v0 + a*t => t = -v0 / a = 20 / 0.2 = 100 s
  const tStop = -v0Ms / acceleration;
  // Distancia de frenado: d = 1000 m
  const dStop = v0Ms * tStop + 0.5 * acceleration * tStop * tStop;

  const [time, setTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(5); // 5x por defecto para 100s

  const currentVel = Math.max(0, v0Ms + acceleration * time);
  const currentPos = Math.min(dStop, v0Ms * time + 0.5 * acceleration * time * time);
  const kineticEnergy = 0.5 * massKg * currentVel * currentVel;
  const workFriction = -fFrictionN * currentPos;

  // Animación loop
  useEffect(() => {
    let animId: number;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setTime((prev) => {
          const next = prev + dt * speedMultiplier;
          if (next >= tStop) {
            setIsPlaying(false);
            return tStop;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, tStop, speedMultiplier]);

  // Dibujado
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    const isDark = document.documentElement.classList.contains('dark');

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    // =========================================================================
    // 1. HUD FIJO EN POSICIÓN ESTÁTICA (Esquina Superior Izquierda)
    //    Para que los valores de velocidad y fuerza NUNCA se muevan en el aire
    // =========================================================================
    const hudX = 20;
    const hudY = 18;
    const hudW = 210;
    const hudH = 105;

    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.92)' : 'rgba(255, 255, 255, 0.95)';
    ctx.strokeStyle = isDark ? '#30363d' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(hudX, hudY, hudW, hudH, 10);
    ctx.fill();
    ctx.stroke();

    // Título del HUD Fijo
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.textAlign = 'left';
    ctx.fillText('TELEMETRÍA INSTANTÁNEA (SI)', hudX + 12, hudY + 18);

    // Línea separadora
    ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hudX + 10, hudY + 25);
    ctx.lineTo(hudX + hudW - 10, hudY + 25);
    ctx.stroke();

    // Valores fijos
    ctx.font = '11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('Velocidad v(t):', hudX + 12, hudY + 44);
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = '#06b6d4';
    ctx.fillText(`${currentVel.toFixed(1)} m/s`, hudX + 125, hudY + 44);

    ctx.font = '11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('Fuerza Neta ΣFx:', hudX + 12, hudY + 64);
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`-10.0 N`, hudX + 125, hudY + 64);

    ctx.font = '11px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('Aceleración a:', hudX + 12, hudY + 84);
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`${acceleration.toFixed(2)} m/s²`, hudX + 125, hudY + 84);
    ctx.restore();

    // =========================================================================
    // 2. PISTA FÍSICA Y REGLA MÉTRICA LIMPIA
    // =========================================================================
    const fbdWidth = 260;
    const marginX = 35;
    const trackWidth = width - marginX - fbdWidth - 35;
    const groundY = height * 0.72;

    // Superficie horizontal (sin texto que colisione)
    drawSurfaceWithHatching(ctx, marginX - 15, groundY, marginX + trackWidth + 20, isDark, '');

    // Regla métrica: marcas claras cada 200 metros
    const pxPerMeter = trackWidth / dStop;
    ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '10px ui-monospace, monospace';
    ctx.textAlign = 'center';

    [0, 200, 400, 600, 800, 1000].forEach((dist) => {
      const px = marginX + dist * pxPerMeter;
      ctx.beginPath();
      ctx.moveTo(px, groundY);
      ctx.lineTo(px, groundY + 7);
      ctx.stroke();
      ctx.fillText(`${dist}m`, px, groundY + 20);
    });

    // Subtítulo técnico debajo de la regla
    ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.font = '9.5px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Superficie horizontal lisa · Fuerza de frenado constante en sentido opuesto', marginX, groundY + 36);

    // =========================================================================
    // 3. BLOQUE MÓVIL (Con vectores nítidos y sin etiquetas flotando en el vacío)
    // =========================================================================
    const blockW = 54;
    const blockH = 38;
    const blockX = marginX + currentPos * pxPerMeter;
    const blockY = groundY - blockH;

    // Ruedas / base
    ctx.fillStyle = isDark ? '#475569' : '#64748b';
    ctx.beginPath();
    ctx.arc(blockX + 12, groundY - 3, 4, 0, Math.PI * 2);
    ctx.arc(blockX + blockW - 12, groundY - 3, 4, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo del bloque
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(blockX, blockY, blockW, blockH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('50 kg', blockX + blockW / 2, blockY + blockH / 2 + 3);

    // Vector velocidad v (hacia la derecha) - Longitud proporcional
    if (currentVel > 0.2) {
      const vArrowLen = (currentVel / v0Ms) * 60;
      drawVectorArrow(
        ctx,
        blockX + blockW,
        blockY + blockH / 2,
        blockX + blockW + vArrowLen,
        blockY + blockH / 2,
        '#06b6d4',
        'v',
        { labelPosition: 'above', showBgPill: true }
      );
    }

    // Vector Fuerza de Frenado F_freno (hacia la izquierda, constante)
    const fArrowLen = 45;
    drawVectorArrow(
      ctx,
      blockX,
      blockY + blockH / 2,
      blockX - fArrowLen,
      blockY + blockH / 2,
      '#ef4444',
      'F = 10 N',
      { labelPosition: 'above', showBgPill: true }
    );

    // =========================================================================
    // 4. DIAGRAMA DE CUERPO LIBRE (DCL) GRANDE, PROMINENTE Y CENTRADO
    //    Sin espacio gris desperdiciado abajo y con vectores amplios y nítidos
    // =========================================================================
    const fbdX = width - fbdWidth / 2 - 15;
    const fbdBoxW = fbdWidth;
    const fbdBoxH = height - 24;
    const fbdTopY = 12;

    // Caja contenedora de DCL
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.95)' : 'rgba(255, 255, 255, 0.98)';
    ctx.strokeStyle = isDark ? '#30363d' : '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(fbdX - fbdBoxW / 2, fbdTopY, fbdBoxW, fbdBoxH, 12);
    ctx.fill();
    ctx.stroke();

    // Encabezado del DCL
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.textAlign = 'center';
    ctx.fillText('DIAGRAMA DE CUERPO LIBRE', fbdX, fbdTopY + 22);

    ctx.font = '9.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.fillText('(m = 50 kg · Frenado Dinámico)', fbdX, fbdTopY + 37);

    // -------------------------------------------------------------------------
    // TARJETA DE ECUACIONES COMPACTA AL PIE (Ajustada a su contenido exacto)
    // -------------------------------------------------------------------------
    const eqCardH = 126;
    const eqCardY = fbdTopY + fbdBoxH - eqCardH - 12;
    const eqCardW = fbdBoxW - 16;
    const eqCardX = fbdX - eqCardW / 2;

    // Origen del DCL perfectamente centrado en todo el espacio superior disponible
    const originY = Math.round((fbdTopY + 48 + eqCardY) / 2);

    // Ejes cartesianos auxiliares amplios y elegantes
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(fbdX - 100, originY);
    ctx.lineTo(fbdX + 100, originY);
    ctx.moveTo(fbdX, originY - 85);
    ctx.lineTo(fbdX, originY + 85);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.fillText('+y', fbdX, originY - 92);
    ctx.fillText('+x', fbdX + 108, originY + 3);

    // =========================================================================
    // VECTORES DE FUERZA GRANDES Y VISIBLES (Longitud 75px - 80px)
    // =========================================================================
    // Fuerza Normal (Hacia arriba - 75px)
    drawVectorArrow(ctx, fbdX, originY, fbdX, originY - 75, '#10b981', 'N', {
      labelPosition: 'right',
      subLabel: '500 N',
      showBgPill: true,
      lineWidth: 3,
      arrowHeadSize: 11,
    });

    // Fuerza Peso (Hacia abajo - 75px)
    drawVectorArrow(ctx, fbdX, originY, fbdX, originY + 75, '#f59e0b', 'P', {
      labelPosition: 'right',
      subLabel: '500 N',
      showBgPill: true,
      lineWidth: 3,
      arrowHeadSize: 11,
    });

    // Fuerza Opuesta de Frenado (Hacia la izquierda - 80px)
    drawVectorArrow(ctx, fbdX, originY, fbdX - 80, originY, '#ef4444', 'F_op', {
      labelPosition: 'above',
      subLabel: '10 N',
      showBgPill: true,
      lineWidth: 3,
      arrowHeadSize: 11,
    });

    // Partícula puntual central prominente
    ctx.beginPath();
    ctx.arc(fbdX, originY, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#06b6d4';
    ctx.fill();
    ctx.strokeStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Fondo y borde de la tarjeta de ecuaciones al pie
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.65)' : 'rgba(241, 245, 249, 0.9)';
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(eqCardX, eqCardY, eqCardW, eqCardH, 8);
    ctx.fill();
    ctx.stroke();

    // Rótulos de ecuaciones de Newton sin espacio sobrante
    ctx.textAlign = 'left';
    const leftPad = eqCardX + 12;
    let currTextY = eqCardY + 18;

    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillText('LEYES DE NEWTON (DCL):', leftPad, currTextY);

    currTextY += 19;
    ctx.font = '10px ui-monospace, monospace';
    ctx.fillStyle = '#10b981';
    ctx.fillText('• Eje Y (Equilibrio vertical):', leftPad, currTextY);
    currTextY += 15;
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('  N - P = 0  ⇒  N = 500 N', leftPad, currTextY);

    currTextY += 19;
    ctx.fillStyle = '#ef4444';
    ctx.fillText('• Eje X (Fuerza neta / 2da Ley):', leftPad, currTextY);
    currTextY += 15;
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText('  Σ Fx = -F_op = m · a', leftPad, currTextY);
    currTextY += 15;
    ctx.font = 'bold 10.5px ui-monospace, monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('  a = -10N / 50kg = -0.20 m/s²', leftPad, currTextY);

    ctx.restore();
  }, [time, currentPos, currentVel, dStop, v0Ms, massKg, fFrictionN, acceleration]);

  return (
    <div className="space-y-4">
      {/* Controles de velocidad de reproducción y saltos */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-neutral-400">
            Escala Temporal:
          </span>
          <div className="inline-flex rounded-xl p-1 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xs">
            {[1, 5, 10].map((mult) => (
              <button
                key={mult}
                onClick={() => setSpeedMultiplier(mult)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  speedMultiplier === mult
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
                }`}
              >
                {mult}x
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            setIsPlaying(false);
            setTime(tStop);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors"
        >
          <FastForward className="w-3.5 h-3.5" />
          <span>Saltar a Detención Total (1000m · 100s)</span>
        </button>
      </div>

      {/* Canvas con altura generosa para visualización espaciosa */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner bg-slate-900">
        <canvas ref={canvasRef} className="w-full h-[400px] sm:h-[450px] block" />
      </div>

      {/* Telemetría Dinámica en Barra Inferior */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Tiempo t</div>
          <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {time.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">s</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Distancia x(t)</div>
          <div className="text-sm font-bold text-blue-600 dark:text-blue-400">
            {currentPos.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">m</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Velocidad v(t)</div>
          <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">
            {currentVel.toFixed(1)} <span className="text-[10px] font-normal text-slate-400">m/s</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Aceleración a</div>
          <div className="text-sm font-bold text-rose-600 dark:text-rose-400">
            {acceleration.toFixed(2)} <span className="text-[10px] font-normal text-slate-400">m/s²</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Energía Cinética Ec</div>
          <div className="text-sm font-bold text-amber-600 dark:text-amber-400">
            {(kineticEnergy / 1000).toFixed(2)} <span className="text-[10px] font-normal text-slate-400">kJ</span>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
          <div className="text-[10px] text-slate-500 uppercase">Trabajo W_frenado</div>
          <div className="text-sm font-bold text-purple-600 dark:text-purple-400">
            {(workFriction / 1000).toFixed(2)} <span className="text-[10px] font-normal text-slate-400">kJ</span>
          </div>
        </div>
      </div>

      {/* Barra de Controles y Scrubber */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0f172a] hover:bg-neutral-800 text-white dark:bg-amber-500 dark:text-neutral-950 dark:hover:bg-amber-400 transition-colors shadow-xs"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pausar' : 'Iniciar'}</span>
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setTime(0);
            }}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
            title="Reiniciar a t = 0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-w-[200px] flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={tStop}
            step={0.5}
            value={time}
            onChange={(e) => {
              setIsPlaying(false);
              setTime(parseFloat(e.target.value));
            }}
            className="w-full accent-blue-600 dark:accent-amber-400 cursor-pointer"
          />
          <span className="text-xs font-mono text-slate-500 w-14 text-right">
            {time.toFixed(1)}s / 100s
          </span>
        </div>
      </div>
    </div>
  );
};
