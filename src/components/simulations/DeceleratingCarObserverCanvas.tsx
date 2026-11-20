import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { DeceleratingCarObserverSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, FastForward, Flag, Eye, LineChart } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface DeceleratingCarObserverCanvasProps {
  config?: DeceleratingCarObserverSimulationConfig;
}

export const DeceleratingCarObserverCanvas: React.FC<DeceleratingCarObserverCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const v0 = config?.initialSpeed || 100; // 100 m/s
  const a = -(config?.deceleration || 10); // -10 m/s²
  const xObs = config?.observerPosition || 480; // 480 m

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'scenario' | 'graph'>('scenario');

  // Funciones cinemáticas
  const getX = (time: number) => Math.max(0, v0 * time + 0.5 * a * time * time);
  const getV = (time: number) => v0 + a * time;

  const currentX = getX(t);
  const currentV = getV(t);

  // Animación continua (solo activa durante Play)
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * 1.5; // Escala de tiempo razonable
        if (next >= 14) {
          setIsPlaying(false);
          return 14;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Dibujo en el canvas
  useEffect(() => {
    if (activeTab !== 'scenario') return;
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

    const width = rect.width;
    const height = rect.height;

    // Limpieza explícita de fotograma completo
    ctx.fillStyle = isDark ? '#040711' : '#f1f5f9';
    ctx.fillRect(0, 0, width, height);

    // Bandas verticales: cielo superior y asfalto inferior
    const roadY = Math.round(height * 0.42);
    const roadHeight = height - roadY;
    const skyGrad = ctx.createLinearGradient(0, 0, 0, roadY);
    skyGrad.addColorStop(0, isDark ? '#040711' : '#e0f2fe');
    skyGrad.addColorStop(1, isDark ? '#091326' : '#f8fafc');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, roadY);

    // Carretera de asfalto (alto contraste en ambos temas)
    ctx.fillStyle = isDark ? '#0f172a' : '#334155';
    ctx.fillRect(0, roadY, width, roadHeight);

    // Borde superior de la calzada
    ctx.strokeStyle = isDark ? '#334155' : '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, roadY);
    ctx.lineTo(width, roadY);
    ctx.stroke();

    // Mapeo horizontal: X de 0 a 530 metros (margen suficiente para chasis y flecha en t=0)
    const paddingX = width < 400 ? 32 : 44;
    const maxTrackX = 530;
    const availableWidth = Math.max(40, width - paddingX * 2);
    const toPx = (m: number) => paddingX + (m / maxTrackX) * availableWidth;

    // Posición vertical del automóvil y de la línea discontinua del carril
    const carY = roadY + Math.round(roadHeight * 0.44);
    const laneY = carY + 30;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.lineWidth = 2;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.moveTo(paddingX - 10, laneY);
    ctx.lineTo(width - paddingX + 10, laneY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Regla métrica inferior dedicada (separada de auto, vectores y vértice)
    const rulerY = height - 62;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(paddingX, rulerY);
    ctx.lineTo(width - paddingX, rulerY);
    ctx.stroke();

    // Mojones kilométricos con control estricto de intervalos ocupados (0 solapes en 280px+)
    const usedTickRanges: Array<[number, number]> = [];
    const rangeFree = (left: number, right: number) =>
      !usedTickRanges.some(([l, r]) => !(right + 6 <= l || left - 6 >= r));

    const drawTickPost = (m: number, color: string) => {
      const px = toPx(m);
      ctx.fillStyle = color;
      ctx.fillRect(px - 1.5, rulerY - 7, 3, 12);
    };

    // Dibujar todos los postes
    [0, 100, 200, 300, 400, 480, 500].forEach((m) => {
      const c = m === 480 ? '#38bdf8' : m === 500 ? '#fb7185' : '#94a3b8';
      drawTickPost(m, c);
    });

    // Priorizar 480m y 500m antes que los intermedios para evitar choques en 375px
    const px480 = toPx(480);
    ctx.font = 'bold 10px monospace';
    const tw480 = ctx.measureText('480m').width;
    const x480Right = Math.max(tw480 + 6, px480 - 4);
    ctx.fillStyle = '#38bdf8';
    ctx.textAlign = 'right';
    ctx.fillText('480m', x480Right, rulerY + 17);
    usedTickRanges.push([x480Right - tw480, x480Right]);

    const px500 = toPx(500);
    const tw500 = ctx.measureText('500m').width;
    const x500Left = Math.min(width - tw500 - 6, px500 + 4);
    ctx.fillStyle = '#fda4af';
    ctx.textAlign = 'left';
    ctx.fillText('500m', x500Left, rulerY + 17);
    usedTickRanges.push([x500Left, x500Left + tw500]);

    ctx.font = '9px monospace';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    [0, 100, 200, 300, 400].forEach((m) => {
      const px = toPx(m);
      const lbl = `${m}m`;
      const tw = ctx.measureText(lbl).width;
      const left = px - tw / 2;
      const right = px + tw / 2;
      if (left >= 6 && right <= width - 6 && rangeFree(left, right)) {
        ctx.fillText(lbl, px, rulerY + 17);
        usedTickRanges.push([left, right]);
      }
    });

    // Observador en x = 480 m (Banquina superior, dentro del cielo)
    const obsPx = toPx(xObs);
    const obsY = roadY - 2;
    drawHumanObserver(ctx, obsPx, obsY, currentX > xObs ? 1 : -1);

    // Cartel del Observador medido y clampeado sobre el cielo
    const obsLabel = 'Observador (480 m)';
    ctx.font = width < 400 ? 'bold 9px Inter, sans-serif' : 'bold 9.5px Inter, sans-serif';
    const obsPillW = Math.ceil(ctx.measureText(obsLabel).width) + 18;
    const obsPillH = 22;
    const obsPillX = Math.max(8, Math.min(width - obsPillW - 8, obsPx - obsPillW / 2));
    const obsPillY = Math.max(12, roadY - 76);

    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.96)';
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(obsPillX, obsPillY, obsPillW, obsPillH, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(obsLabel, obsPillX + obsPillW / 2, obsPillY + obsPillH / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';

    // Meta / Punto de Retorno en x = 500 m + pastilla dentro del canvas
    const turnPx = toPx(500);
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
    ctx.lineWidth = 1.75;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(turnPx, roadY);
    ctx.lineTo(turnPx, rulerY);
    ctx.stroke();
    ctx.setLineDash([]);

    const vPillText = 'Vértice: x = 500 m (v = 0)';
    ctx.font = 'bold 9.5px Inter, sans-serif';
    const vPillW = Math.ceil(ctx.measureText(vPillText).width) + 18;
    const vPillH = 22;
    const vPillX = Math.max(8, Math.min(width - vPillW - 8, turnPx - vPillW + 12));
    const vPillY = height - 28;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.70)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(vPillX, vPillY, vPillW, vPillH, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fda4af';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(vPillText, vPillX + vPillW / 2, vPillY + vPillH / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';

    // Automóvil en la posición actual
    const carPx = toPx(currentX);
    const isMovingForward = currentV >= 0;
    drawRealisticSportsCar(ctx, carPx, carY, isMovingForward, currentV, t);

    // Carril dedicado de Aceleración (rojo, arriba de la velocidad, siempre hacia la izquierda)
    const accelLen = width < 400 ? 22 : 35;
    const aArrowY = roadY + 34;
    const aEndX = Math.max(10, carPx - accelLen);
    ctx.strokeStyle = '#f87171';
    ctx.fillStyle = '#f87171';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(carPx, aArrowY);
    ctx.lineTo(aEndX, aArrowY);
    ctx.stroke();
    drawArrowHead(ctx, carPx, aArrowY, aEndX, aArrowY, '#f87171');

    const aLabel = 'a = -10 m/s²';
    ctx.font = width < 400 ? 'bold 9.5px monospace' : 'bold 10px monospace';
    const aTw = ctx.measureText(aLabel).width;
    const aMidX = (carPx + aEndX) / 2;
    const aLabelX = Math.max(aTw / 2 + 8, Math.min(width - aTw / 2 - 8, aMidX));
    ctx.textAlign = 'center';
    ctx.fillText(aLabel, aLabelX, aArrowY - 12);

    // Carril dedicado de Velocidad (verde, cambia de sentido, encima de la cabina del auto)
    if (Math.abs(currentV) > 0.5) {
      const vDir = currentV > 0 ? 1 : -1;
      const vMaxPx = width < 400 ? 44 : 60;
      const vLen = Math.min(vMaxPx, Math.abs(currentV) * 0.65) * vDir;
      const vArrowY = roadY + 68;
      const vEndX = Math.max(10, Math.min(width - 10, carPx + vLen));

      ctx.strokeStyle = '#34d399';
      ctx.fillStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(carPx, vArrowY);
      ctx.lineTo(vEndX, vArrowY);
      ctx.stroke();
      drawArrowHead(ctx, carPx, vArrowY, vEndX, vArrowY, '#34d399');

      const vLabel = `v = ${currentV.toFixed(1)} m/s`;
      ctx.font = width < 400 ? 'bold 9.5px monospace' : 'bold 10px monospace';
      const vTw = ctx.measureText(vLabel).width;
      const vMidX = (carPx + vEndX) / 2;
      const vLabelX = Math.max(vTw / 2 + 8, Math.min(width - vTw / 2 - 8, vMidX));
      ctx.textAlign = 'center';
      ctx.fillText(vLabel, vLabelX, vArrowY - 12);
    }
  }, [t, currentX, currentV, activeTab, isDark, resizeTick]);

  const drawHumanObserver = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    facing: number
  ) => {
    ctx.save();
    // Cabeza
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(x, y - 24, 5, 0, Math.PI * 2);
    ctx.fill();

    // Tronco
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y - 19);
    ctx.lineTo(x, y - 8);
    ctx.stroke();

    // Piernas
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x - 3, y);
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 3, y);
    ctx.stroke();

    // Línea de visión punteada hacia la pista
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(x, y - 24);
    ctx.lineTo(x + facing * 25, y + 15);
    ctx.stroke();
    ctx.restore();
  };

  const drawRealisticSportsCar = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    forward: boolean,
    speed: number,
    time: number
  ) => {
    ctx.save();
    const carLen = 50;
    const carH = 18;

    // Haz de faros hacia adelante o atrás
    if (forward && speed > 2) {
      const coneGrad = ctx.createLinearGradient(x + carLen / 2, y, x + carLen / 2 + 80, y);
      coneGrad.addColorStop(0, 'rgba(254, 240, 138, 0.4)');
      coneGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(x + carLen / 2, y + 2);
      ctx.lineTo(x + carLen / 2 + 80, y - 8);
      ctx.lineTo(x + carLen / 2 + 80, y + 14);
      ctx.closePath();
      ctx.fill();
    } else if (!forward && speed < -2) {
      // Luces de marcha atrás (blancas / rojas hacia la izquierda)
      const revGrad = ctx.createLinearGradient(x - carLen / 2, y, x - carLen / 2 - 60, y);
      revGrad.addColorStop(0, 'rgba(244, 63, 94, 0.5)');
      revGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
      ctx.fillStyle = revGrad;
      ctx.beginPath();
      ctx.moveTo(x - carLen / 2, y + 2);
      ctx.lineTo(x - carLen / 2 - 60, y - 8);
      ctx.lineTo(x - carLen / 2 - 60, y + 14);
      ctx.closePath();
      ctx.fill();
    }

    // Chasis aerodinámico
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.roundRect(x - carLen / 2, y, carLen, carH, [4, 8, 3, 3]);
    ctx.fill();

    // Cabina / Parabrisas
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(x - 14, y);
    ctx.lineTo(x - 6, y - 10);
    ctx.lineTo(x + 12, y - 10);
    ctx.lineTo(x + 18, y);
    ctx.closePath();
    ctx.fill();

    // Cristales
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 1);
    ctx.lineTo(x - 3, y - 8);
    ctx.lineTo(x + 10, y - 8);
    ctx.lineTo(x + 15, y - 1);
    ctx.closePath();
    ctx.fill();

    // Ruedas con rotación real proporcional a la velocidad
    const wheelR = 6;
    const wheelAngle = (speed * time * 2) / wheelR;
    drawWheel(ctx, x - 16, y + carH, wheelR, wheelAngle);
    drawWheel(ctx, x + 16, y + carH, wheelR, wheelAngle);

    ctx.restore();
  };

  const drawWheel = (
    ctx: CanvasRenderingContext2D,
    wx: number,
    wy: number,
    r: number,
    angle: number
  ) => {
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(angle);

    // Neumático de caucho
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Llanta de aleación con rayos
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos((i * Math.PI) / 2) * (r - 1), Math.sin((i * Math.PI) / 2) * (r - 1));
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawArrowHead = (
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: string
  ) => {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - 8 * Math.cos(angle - Math.PI / 6), toY - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - 8 * Math.cos(angle + Math.PI / 6), toY - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  };
  return (
    <div className="w-full bg-white dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
      {/* Header con tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Móvil con Desaceleración y Doble Pasaje ante Observador
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            v₀ = 100 m/s, a = -10 m/s² | Observador en x = 480 m
          </p>
        </div>

        {/* Selector de Pestañas */}
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setActiveTab('scenario')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'scenario'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              🛣️ Escenario 1:1
            </button>
            <button
              onClick={() => setActiveTab('graph')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'graph'
                  ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/30 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              📈 Gráfica x(t)
            </button>
          </div>

          <button
            onClick={() => {
              setT(0);
              setIsPlaying(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Contenido según la pestaña */}
      {activeTab === 'scenario' ? (
        <div className="space-y-4">
          {/* Canvas High-DPI */}
          <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050a14]">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Telemetría debajo del lienzo (cero superposición y contraste en Claro/Oscuro) */}
          <div
            data-audit-card="sim-telemetry"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 text-xs font-mono"
          >
            <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
              <div className="text-[11px] text-amber-700 dark:text-amber-400">Tiempo transcurrido</div>
              <div className="text-slate-900 dark:text-white font-extrabold text-sm">{t.toFixed(2)} s</div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
              <div className="text-[11px] text-sky-700 dark:text-cyan-400">Posición x(t)</div>
              <div className="text-sky-800 dark:text-cyan-300 font-bold text-sm">{currentX.toFixed(1)} m</div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3 py-2">
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400">Velocidad v(t)</div>
              <div className="text-emerald-800 dark:text-emerald-300 font-bold text-sm">{currentV.toFixed(1)} m/s</div>
            </div>
            <div className="sm:col-span-3 pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px]">
              {t < 8 ? (
                <span className="text-slate-700 dark:text-slate-300">Aproximándose al observador hacia la derecha</span>
              ) : t >= 7.9 && t <= 8.2 ? (
                <span className="text-sky-800 dark:text-cyan-300 font-bold">🚩 1er Pasaje por x = 480 m (t = 8 s)</span>
              ) : t < 10 ? (
                <span className="text-amber-800 dark:text-amber-300 font-bold">Frenando hacia el vértice</span>
              ) : t >= 9.8 && t <= 10.2 ? (
                <span className="text-rose-800 dark:text-rose-400 font-bold">🛑 Detención instantánea en x = 500 m (v = 0)</span>
              ) : t < 12 ? (
                <span className="text-amber-800 dark:text-amber-300 font-bold">Acelerando en reversa hacia el observador</span>
              ) : t >= 11.8 && t <= 12.2 ? (
                <span className="text-sky-800 dark:text-cyan-300 font-bold">🚩 2do Pasaje por x = 480 m (t = 12 s, Δt = 4 s)</span>
              ) : (
                <span className="text-slate-700 dark:text-slate-300">Continuando hacia la izquierda</span>
              )}
            </div>
          </div>

          {/* Barra de tiempo y controles de reproducción */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md ${
                  isPlaying
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                    : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
              </button>

              <div className="flex-1 flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="14"
                  step="0.05"
                  value={t}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setT(parseFloat(e.target.value));
                  }}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="font-mono text-xs text-sky-700 dark:text-cyan-400 font-bold w-12 text-right">
                  {t.toFixed(1)}s
                </span>
              </div>
            </div>

            {/* Botones de salto a eventos clave */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800/80">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Saltar a Puntos Notables:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    setT(0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-medium transition-colors"
                >
                  t = 0s (v₀ = 100 m/s)
                </button>
                <button
                  onClick={() => {
                    setT(8.0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-cyan-950/60 hover:bg-sky-100 dark:hover:bg-cyan-900 border border-sky-300 dark:border-cyan-500/40 text-sky-800 dark:text-cyan-300 text-xs font-bold transition-colors"
                >
                  🚩 1er Pasaje (8s, 480m)
                </button>
                <button
                  onClick={() => {
                    setT(10.0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900 border border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-300 text-xs font-bold transition-colors"
                >
                  🛑 Vértice (10s, 500m)
                </button>
                <button
                  onClick={() => {
                    setT(12.0);
                    setIsPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-cyan-950/60 hover:bg-sky-100 dark:hover:bg-cyan-900 border border-sky-300 dark:border-cyan-500/40 text-sky-800 dark:text-cyan-300 text-xs font-bold transition-colors"
                >
                  🚩 2do Pasaje (12s, 480m)
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Gráfica x(t) interactiva */
        <div className="my-2">
          <KinematicGraphPlot
            config={{
              title: 'Gráfico Cartesiano de Posición x(t) y Secante del Observador',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 14,
              yMin: 0,
              yMax: 550,
              curves: [
                {
                  id: 'trajectory',
                  name: 'Trayectoria del Móvil x(t) = 100t - 5t²',
                  color: '#38bdf8',
                  katexFormula: 'x(t) = 100t - 5t^2',
                  fn: (time: number) => 100 * time - 5 * time * time,
                },
                {
                  id: 'observer',
                  name: 'Posición Fija del Observador x = 480 m',
                  color: '#fbbf24',
                  katexFormula: 'x_{\\text{obs}} = 480\\text{ m}',
                  dashed: true,
                  fn: () => 480,
                },
              ],
              keyPoints: [
                {
                  t: 8,
                  val: 480,
                  label: '1er Pasaje (8s, 480m)',
                  color: '#38bdf8',
                },
                {
                  t: 10,
                  val: 500,
                  label: 'Vértice (10s, 500m)',
                  color: '#f43f5e',
                },
                {
                  t: 12,
                  val: 480,
                  label: '2do Pasaje (12s, 480m)',
                  color: '#34d399',
                },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
