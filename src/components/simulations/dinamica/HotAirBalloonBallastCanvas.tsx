import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HotAirBalloonBallastSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, ArrowUpCircle, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface HotAirBalloonBallastCanvasProps {
  config?: HotAirBalloonBallastSimulationConfig;
}

export const HotAirBalloonBallastCanvas: React.FC<HotAirBalloonBallastCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const totalWeightN = config?.totalWeightN ?? 1000; // 1000 N
  const targetAcc = config?.acceleration ?? 2.0; // 2 m/s^2
  const g = 10; // m/s^2 (la guía adopta |g| = 10 en todos los casos)

  // Deducción canónica oficial:
  // Descenso: Q - E = (Q/g)*a => E = Q*(g - a)/g
  // Ascenso: E - (Q - q) = ((Q - q)/g)*a => q = 2*Q*a / (g + a)
  const E_buoyancy = (totalWeightN * (g - targetAcc)) / g; // 800 N
  const q_ballast = (2 * totalWeightN * targetAcc) / (g + targetAcc); // 333.33 N
  const reducedWeightN = totalWeightN - q_ballast; // 666.67 N

  // Estados interactivos
  const [hasDroppedBallast, setHasDroppedBallast] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [posY, setPosY] = useState<number>(180); // px desde el tope
  const [velY, setVelY] = useState<number>(2.0); // m/s (positivo hacia abajo al inicio)
  const [fallingBagY, setFallingBagY] = useState<number | null>(null);

  // Loop de simulación continua
  useEffect(() => {
    let animId: number;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (isPlaying) {
        // Dinámica actual:
        // Si no soltó lastre: acelera hacia abajo a = +targetAcc
        // Si soltó lastre: acelera hacia arriba a = -targetAcc
        const currentAccY = hasDroppedBallast ? -targetAcc : targetAcc;

        setVelY((prevV) => prevV + currentAccY * dt);
        setPosY((prevY) => {
          const nextY = prevY + velY * dt * 25; // escala 25 px/m
          return Math.max(90, Math.min(300, nextY));
        });

        // Animación de la bolsa de lastre cayendo
        if (fallingBagY !== null) {
          setFallingBagY((prev) => (prev !== null && prev < 450 ? prev + 180 * dt : null));
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, hasDroppedBallast, velY, fallingBagY, targetAcc]);

  // Dibujado
  useEffect(() => {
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

    // Fondo cielo con nubes técnicas
    ctx.fillStyle = isDark ? '#0b1329' : '#f0f9ff';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    // Escala de altitud a la derecha
    const rulerX = width - 40;
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(rulerX, 20);
    ctx.lineTo(rulerX, height - 20);
    ctx.stroke();

    for (let y = 30; y < height - 20; y += 40) {
      ctx.beginPath();
      ctx.moveTo(rulerX - 6, y);
      ctx.lineTo(rulerX, y);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.font = '8px ui-monospace, monospace';
      ctx.fillText(`${Math.round((height - y) / 10)}m`, rulerX + 4, y + 3);
    }

    // =========================================================================
    // DIBUJO DEL GLOBO AEROSTÁTICO
    // =========================================================================
    const balloonX = width * 0.44;
    const balloonY = posY;

    // 1. Envoltura del Globo (Envelope)
    ctx.save();
    const envR = 48;
    const envCenterY = balloonY - 30;

    // Gradiente aerostático
    const grad = ctx.createLinearGradient(balloonX - envR, envCenterY, balloonX + envR, envCenterY);
    grad.addColorStop(0, '#f97316'); // Naranja
    grad.addColorStop(0.5, '#eab308'); // Amarillo
    grad.addColorStop(1, '#ef4444'); // Rojo

    ctx.fillStyle = grad;
    ctx.strokeStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.arc(balloonX, envCenterY - 10, envR, Math.PI * 0.8, Math.PI * 2.2);
    ctx.lineTo(balloonX + 16, envCenterY + 45);
    ctx.lineTo(balloonX - 16, envCenterY + 45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rayas decorativas del globo
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(balloonX, envCenterY - 5, envR * 0.5, envR * 0.95, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Llama del quemador
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(balloonX, envCenterY + 48, 6, 0, Math.PI * 2);
    ctx.fill();

    // Cuerdas de sujeción
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(balloonX - 14, envCenterY + 45);
    ctx.lineTo(balloonX - 12, envCenterY + 70);
    ctx.moveTo(balloonX + 14, envCenterY + 45);
    ctx.lineTo(balloonX + 12, envCenterY + 70);
    ctx.stroke();

    // 2. Barquilla (Cesta de mimbre)
    const basketX = balloonX - 16;
    const basketY = envCenterY + 70;
    const basketW = 32;
    const basketH = 22;

    ctx.fillStyle = isDark ? '#78350f' : '#92400e';
    ctx.strokeStyle = isDark ? '#fde68a' : '#451a03';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(basketX, basketY, basketW, basketH, 3);
    ctx.fill();
    ctx.stroke();

    // 3. Bolsas de Lastre de Arena colgadas
    if (!hasDroppedBallast) {
      // 3 bolsas atadas
      [-10, 0, 10].forEach((offset) => {
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(balloonX + offset, basketY + basketH + 6, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 8px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Lastre q', balloonX, basketY + basketH + 18);
    }

    // Bolsa de lastre en caída libre animada
    if (fallingBagY !== null) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(balloonX, fallingBagY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 9px ui-monospace, monospace';
      ctx.fillText('Lastre arrojado ↓', balloonX + 35, fallingBagY + 3);
    }

    ctx.restore();

    // =========================================================================
    // DIBUJO DE VECTORES DE FUERZA Y ACELERACIÓN
    // =========================================================================
    const centerFy = balloonY + 30;

    // 1. Vector Empuje E (Hacia ARRIBA)
    drawVectorArrow(ctx, balloonX - 35, centerFy, balloonX - 35, centerFy - 75, '#0284c7', 'E (Empuje)', {
      lineWidth: 3.5,
      subLabel: `${E_buoyancy.toFixed(0)} N (Constante)`,
      labelPosition: 'above',
    });

    // 2. Vector Peso Total Q (Hacia ABAJO)
    const currentWeight = hasDroppedBallast ? reducedWeightN : totalWeightN;
    const weightVectorLen = hasDroppedBallast ? 58 : 90;
    drawVectorArrow(ctx, balloonX + 35, centerFy, balloonX + 35, centerFy + weightVectorLen, '#dc2626', hasDroppedBallast ? "Q' (Q - q)" : 'Q (Peso Total)', {
      lineWidth: 3.5,
      subLabel: `${currentWeight.toFixed(0)} N`,
      labelPosition: 'below',
    });

    // 3. Vector Aceleración Resultante
    const accLen = 45;
    if (hasDroppedBallast) {
      // Ascenso
      drawVectorArrow(ctx, balloonX, centerFy - 85, balloonX, centerFy - 85 - accLen, '#10b981', 'a_ascenso ↑', {
        lineWidth: 3,
        subLabel: `${targetAcc.toFixed(1)} m/s²`,
        labelPosition: 'above',
      });
    } else {
      // Descenso
      drawVectorArrow(ctx, balloonX, centerFy + 75, balloonX, centerFy + 75 + accLen, '#10b981', 'a_descenso ↓', {
        lineWidth: 3,
        subLabel: `${targetAcc.toFixed(1)} m/s²`,
        labelPosition: 'below',
      });
    }

    // =========================================================================
    // HUD TELEMETRÍA ESTACIONARIO
    // =========================================================================
    if (showHud) {
      const hudW = Math.min(260, width - 24);
      const hudH = 135;
      let hudX = width > 700 ? width - hudW - 55 : 18;
      if (width < 640) {
        hudX = Math.max(12, width - hudW - 12);
      }
      const hudY = 16;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.95)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.textAlign = 'left';
      ctx.fillText('TELEMETRÍA · GLOBO AEROSTÁTICO', hudX + 12, hudY + 20);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Estado del Móvil:', hudX + 12, hudY + 38);
      ctx.fillStyle = hasDroppedBallast ? '#10b981' : '#f59e0b';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText(hasDroppedBallast ? 'ASCENSO ACELERADO ↑' : 'DESCENSO ACELERADO ↓', hudX + 130, hudY + 38);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Empuje Arquímedes E:', hudX + 12, hudY + 56);
      ctx.fillStyle = '#0284c7';
      ctx.fillText(`${E_buoyancy.toFixed(1)} N`, hudX + 155, hudY + 56);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Peso Actual Q:', hudX + 12, hudY + 74);
      ctx.fillStyle = '#dc2626';
      ctx.fillText(`${currentWeight.toFixed(1)} N`, hudX + 155, hudY + 74);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Lastre Requerido q:', hudX + 12, hudY + 92);
      ctx.fillStyle = '#d97706';
      ctx.fillText(`${q_ballast.toFixed(1)} N (2Qa/(g+a))`, hudX + 155, hudY + 92);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Velocidad Vertical v_y:', hudX + 12, hudY + 112);
      ctx.fillStyle = '#06b6d4';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(`${Math.abs(velY).toFixed(2)} m/s ${velY < 0 ? '↑' : '↓'}`, hudX + 155, hudY + 112);

      ctx.restore();
    }
  }, [posY, velY, hasDroppedBallast, fallingBagY, totalWeightN, reducedWeightN, E_buoyancy, q_ballast, targetAcc, showHud, isDark, resizeTick]);

  const handleDropBallast = () => {
    if (!hasDroppedBallast) {
      setHasDroppedBallast(true);
      setFallingBagY(posY + 95);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setHasDroppedBallast(false);
    setPosY(180);
    setVelY(2.0);
    setFallingBagY(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <button
          onClick={() => setShowHud(!showHud)}
          className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-white/90 dark:bg-slate-900/90 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-xs border border-slate-200 dark:border-slate-700 backdrop-blur-xs transition-all cursor-pointer"
          title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
        >
          {showHud ? <EyeOff className="w-3.5 h-3.5 text-slate-500" /> : <Eye className="w-3.5 h-3.5 text-blue-500" />}
          <span>{showHud ? 'Ocultar HUD' : 'Ver HUD'}</span>
        </button>
      </div>

      {/* Barra de Controles y Botón de Soltar Lastre */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Botón de Acción Principal: Soltar Lastre */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDropBallast}
            disabled={hasDroppedBallast}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all ${
              !hasDroppedBallast
                ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md active:scale-95'
                : 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 cursor-not-allowed'
            }`}
          >
            <ArrowUpCircle className="w-4 h-4" />
            {hasDroppedBallast ? '✓ Lastre q Soltado' : 'Soltar Lastre q = 2Qa/(g+a)'}
          </button>
        </div>

        {/* Reproducción, HUD Toggle y Reset */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowHud(!showHud)}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-lg transition-all border ${
              showHud
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold'
                : 'bg-white dark:bg-[#2c2a27] border-slate-200 dark:border-[#373432] text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Telemetría {showHud ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Iniciar Vuelo'}
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all"
            title="Reiniciar"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
