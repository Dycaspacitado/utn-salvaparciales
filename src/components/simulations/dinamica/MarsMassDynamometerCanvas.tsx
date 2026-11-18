import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { MarsMassDynamometerSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Globe2, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface MarsMassDynamometerCanvasProps {
  config?: MarsMassDynamometerSimulationConfig;
}

export const MarsMassDynamometerCanvas: React.FC<MarsMassDynamometerCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const massKg = config?.massKg ?? 1; // 1 kg patrón
  const [selectedPlanet, setSelectedPlanet] = useState<'earth' | 'mars' | 'moon'>(config?.planet ?? 'mars');
  const [forceH, setForceH] = useState<number>(10); // 10 N fuerza horizontal de prueba
  const [isPlayingH, setIsPlayingH] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [timeH, setTimeH] = useState<number>(0);

  // Parámetros gravitacionales por planeta
  const planetData = {
    earth: { name: 'Tierra', symbolSub: 'T', g: 10, color: '#3b82f6', ratio: 1.0, dynReadingKgf: 1.0, weightN: 10 },
    mars: { name: 'Marte', symbolSub: 'M', g: 3.71, color: '#ef4444', ratio: 0.371, dynReadingKgf: 0.37, weightN: 3.71 },
    moon: { name: 'Luna', symbolSub: 'L', g: 1.67, color: '#94a3b8', ratio: 1 / 6, dynReadingKgf: 0.17, weightN: 1.67 },
  };

  const currentPlanet = planetData[selectedPlanet];

  // Aceleración horizontal en banco de prueba 2: a = F / m (¡INVARIANTE en todos los planetas!)
  const accelH = forceH / massKg;

  // Animación del carro horizontal
  useEffect(() => {
    let animId: number;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlayingH) {
        setTimeH((prev) => {
          const next = prev + dt;
          if (next >= 2.5) {
            setIsPlayingH(false);
            return 2.5;
          }
          return next;
        });
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlayingH]);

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

    // Fondo
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    // =========================================================================
    // BANCO 1 (Izquierda): DINAMÓMETRO DE RESORTE CALIBRADO EN TIERRA
    // =========================================================================
    const bench1X = width * 0.26;
    const topBeamY = showHud ? 76 : 45;

    // Viga superior soporte
    ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
    ctx.fillRect(bench1X - 50, topBeamY, 100, 10);
    drawSurfaceWithHatching(ctx, bench1X - 50, topBeamY, bench1X + 50, isDark);

    // Cilindro exterior del dinamómetro
    const dynBodyTop = topBeamY + 15;
    const dynBodyH = 140;
    const dynBodyW = 34;
    const dynBodyX = bench1X - dynBodyW / 2;

    ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(dynBodyX, dynBodyTop, dynBodyW, dynBodyH, 6);
    ctx.fill();
    ctx.stroke();

    // Gancho superior
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(bench1X, topBeamY + 10);
    ctx.lineTo(bench1X, dynBodyTop);
    ctx.stroke();

    // Marcas de escala calibradas en la Tierra (0, 0.2, 0.4, 0.6, 0.8, 1.0 kgf)
    const scaleStartY = dynBodyTop + 15;
    const maxElongation = 85; // px para 1.0 kgf
    for (let i = 0; i <= 5; i++) {
      const markVal = (i * 0.2).toFixed(1);
      const markY = scaleStartY + (i / 5) * maxElongation;
      ctx.beginPath();
      ctx.moveTo(dynBodyX + 4, markY);
      ctx.lineTo(dynBodyX + (i === 5 ? 14 : 8), markY);
      ctx.strokeStyle = i === 5 ? '#ef4444' : (isDark ? '#94a3b8' : '#64748b');
      ctx.lineWidth = i === 5 ? 2 : 1;
      ctx.stroke();

      ctx.fillStyle = i === 5 ? '#ef4444' : (isDark ? '#cbd5e1' : '#475569');
      ctx.font = '8px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`${markVal}`, dynBodyX + 16, markY + 3);
    }

    // Elongación elástica según la gravedad local del planeta
    const currentElongPx = currentPlanet.ratio * maxElongation;
    const hookY = scaleStartY + currentElongPx;

    // Resorte interno (zigzag)
    ctx.save();
    ctx.strokeStyle = '#eab308'; // Amarillo resorte
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(bench1X, dynBodyTop + 8);
    const coils = 8;
    const dyCoil = (hookY - (dynBodyTop + 8)) / coils;
    for (let c = 1; c <= coils; c++) {
      const cx = bench1X + (c % 2 === 0 ? 6 : -6);
      const cy = dynBodyTop + 8 + (c - 0.5) * dyCoil;
      ctx.lineTo(cx, cy);
    }
    ctx.lineTo(bench1X, hookY);
    ctx.stroke();
    ctx.restore();

    // Cursor / Puntero indicador
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(dynBodyX + dynBodyW - 2, hookY);
    ctx.lineTo(dynBodyX + dynBodyW + 6, hookY - 4);
    ctx.lineTo(dynBodyX + dynBodyW + 6, hookY + 4);
    ctx.closePath();
    ctx.fill();

    // Vástago y pesa patrón (1 kg) siempre colgando debajo del cilindro del dinamómetro
    const massBoxY = dynBodyTop + dynBodyH + 16 + currentElongPx * 0.35;
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(bench1X, hookY);
    ctx.lineTo(bench1X, massBoxY);
    ctx.stroke();

    // Pesa cilíndrica de 1 kg patrón
    const massW = 48;
    const massH = 38;
    ctx.fillStyle = isDark ? '#3b82f6' : '#2563eb';
    ctx.strokeStyle = isDark ? '#93c5fd' : '#1d4ed8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bench1X - massW / 2, massBoxY, massW, massH, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('1 kg', bench1X, massBoxY + 17);
    ctx.font = '8px ui-monospace, monospace';
    ctx.fillText('PATRÓN', bench1X, massBoxY + 29);

    // Vector Peso Local (anclado en el borde inferior de la pesa)
    const pVecLen = Math.max(24, currentPlanet.ratio * 60);
    drawVectorArrow(
      ctx,
      bench1X,
      massBoxY + massH,
      bench1X,
      massBoxY + massH + pVecLen,
      '#dc2626',
      `P_${currentPlanet.symbolSub}`,
      {
        lineWidth: 2.5,
        subLabel: `${currentPlanet.weightN.toFixed(2)} N`,
        labelPosition: 'end',
        labelOffset: 14,
      }
    );

    // Rótulo del dinamómetro debajo del conjunto
    const dynCaptionY = massBoxY + massH + pVecLen + 52;
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Dinamómetro en ${currentPlanet.name}`, bench1X, dynCaptionY);
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillStyle = currentPlanet.color;
    ctx.fillText(`Marca: ${currentPlanet.dynReadingKgf} kgf`, bench1X, dynCaptionY + 17);

    // =========================================================================
    // BANCO 2 (Derecha): PRUEBA HORIZONTAL DE LA SEGUNDA LEY (F = m·a)
    // =========================================================================
    const bench2Left = width * 0.56;
    const bench2Width = width * 0.40;
    const trackY = height - 90;

    // Riel horizontal sin rozamiento
    drawSurfaceWithHatching(ctx, bench2Left, trackY, bench2Left + bench2Width, isDark);

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Prueba de la 2da Ley: F = m · a (Invarianza Inercial)`, bench2Left, trackY - 110);

    // Carro con la misma masa de 1 kg
    const dispPx = Math.min(bench2Width - 65, 0.5 * accelH * timeH * timeH * 16);
    const cartX = bench2Left + 15 + dispPx;
    const cartW = 50;
    const cartH = 30;
    const cartY = trackY - cartH - 8;

    // Ruedas del carro
    ctx.fillStyle = isDark ? '#64748b' : '#334155';
    ctx.beginPath();
    ctx.arc(cartX + 12, trackY - 4, 4, 0, Math.PI * 2);
    ctx.arc(cartX + cartW - 12, trackY - 4, 4, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo del carro
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cartX, cartY, cartW, cartH, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('m = 1 kg', cartX + cartW / 2, cartY + 18);

    // Vector Fuerza Horizontal F = 10 N
    drawVectorArrow(ctx, cartX + cartW, cartY + cartH / 2, cartX + cartW + 45, cartY + cartH / 2, '#7c3aed', 'F', {
      lineWidth: 2.5,
      subLabel: `${forceH} N`,
      labelPosition: 'above',
    });

    // Vector Aceleración
    drawVectorArrow(ctx, cartX + cartW / 2, cartY - 20, cartX + cartW / 2 + accelH * 4, cartY - 20, '#10b981', 'a', {
      lineWidth: 2.5,
      subLabel: `${accelH.toFixed(1)} m/s²`,
      labelPosition: 'above',
    });

    // Banner didáctico abajo a la derecha
    ctx.fillStyle = isDark ? '#34d399' : '#059669';
    ctx.font = 'bold 10.5px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      `✓ a = F/m = ${accelH} m/s² idéntica en Tierra, Marte o Luna`,
      bench2Left,
      trackY + 30
    );

    // =========================================================================
    // HUD TELEMETRÍA SUPERIOR FIJO
    // =========================================================================
    if (showHud) {
      const hudX = 18;
      const hudY = 14;
      const hudW = 160;
      const hudH = 50;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.90)' : 'rgba(255, 255, 255, 0.92)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 9.5px ui-monospace, monospace';
      ctx.fillStyle = currentPlanet.color;
      ctx.fillText(`ENTORNO: ${currentPlanet.name.toUpperCase()}`, hudX + 10, hudY + 16);
      ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
      ctx.font = '9px ui-monospace, monospace';
      ctx.fillText(`g = ${currentPlanet.g} m/s²`, hudX + 10, hudY + 30);
      ctx.fillText(`m = ${massKg} kg (Invariante)`, hudX + 10, hudY + 42);
      ctx.restore();
    }
  }, [selectedPlanet, currentPlanet, massKg, forceH, accelH, timeH, showHud, isDark, resizeTick]);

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

      {/* Controles de Planeta y Simulación */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Selector de Planeta */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-[#a08e7a] flex items-center gap-1 mr-1">
            <Globe2 className="w-3.5 h-3.5" /> Planeta:
          </span>
          <button
            onClick={() => {
              setSelectedPlanet('earth');
              setTimeH(0);
              setIsPlayingH(false);
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
              selectedPlanet === 'earth'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Tierra (g = 10)
          </button>
          <button
            onClick={() => {
              setSelectedPlanet('mars');
              setTimeH(0);
              setIsPlayingH(false);
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
              selectedPlanet === 'mars'
                ? 'bg-red-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Marte (g = 3.71)
          </button>
          <button
            onClick={() => {
              setSelectedPlanet('moon');
              setTimeH(0);
              setIsPlayingH(false);
            }}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
              selectedPlanet === 'moon'
                ? 'bg-slate-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Luna (g = 1.67)
          </button>
        </div>

        {/* Prueba de F = m·a horizontal y Acciones */}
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
            onClick={() => setIsPlayingH(!isPlayingH)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all"
          >
            {isPlayingH ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlayingH ? 'Pausa' : 'Test F = m·a'}
          </button>
          <button
            onClick={() => {
              setIsPlayingH(false);
              setTimeH(0);
            }}
            className="p-1.5 rounded-lg bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all"
            title="Reiniciar"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
