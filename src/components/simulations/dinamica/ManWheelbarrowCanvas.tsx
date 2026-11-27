import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { ManWheelbarrowSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Layers, Footprints, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface ManWheelbarrowCanvasProps {
  config?: ManWheelbarrowSimulationConfig;
}

export const ManWheelbarrowCanvas: React.FC<ManWheelbarrowCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const manMass = config?.manMass ?? 70; // 70 kg
  const cartMass = config?.cartMass ?? 30; // 30 kg
  const forcePush = config?.forcePush ?? 66; // 66 N (ejemplo ilustrativo: la guía no da datos)

  // Estados interactivos
  const [systemMode, setSystemMode] = useState<'conjunto' | 'carretilla' | 'hombre'>('conjunto');
  const [hasGroundFriction, setHasGroundFriction] = useState<boolean>(config?.frictionGround ?? true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [animTime, setAnimTime] = useState<number>(0);

  // Dinámica física (valores de ejemplo, sin rodadura):
  // Con agarre: f_suelo = 220 N => a = 220 / 100 = 2.2 m/s²
  //   Carretilla: a = 66 / 30 = 2.2 m/s²; Hombre: a = (220 - 66) / 70 = 2.2 m/s²
  // En hielo (f_suelo = 0):
  //   Carretilla: a = 66 / 30 = 2.2 m/s²; Hombre: a = -66 / 70 = -0.94 m/s² (hacia atrás)
  const fGround = hasGroundFriction ? 220 : 0;
  const accelCart = forcePush / cartMass;
  const accelMan = (fGround - forcePush) / manMass;

  // Loop de animación
  useEffect(() => {
    if (!isPlaying) return;
    let active = true;
    let animId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (isPlaying) {
        setAnimTime((prev) => {
          const next = prev + dt;
          if (next >= 4.0) {
            setIsPlaying(false);
            return 4.0;
          }
          return next;
        });
      }

      if (active) animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      active = false;
      cancelAnimationFrame(animId);
    };
  }, [isPlaying]);

  // Dibujado del Canvas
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

    const isCompact = width < 620;
    // Suelo
    const groundY = height - (isCompact ? 62 : 90);
    drawSurfaceWithHatching(ctx, isCompact ? 14 : 30, groundY, isCompact ? width - 14 : width - 30, isDark);

    // Indicador visual de tipo de suelo
    ctx.font = isCompact ? 'bold 9.5px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = hasGroundFriction
      ? (isDark ? '#34d399' : '#059669')
      : (isDark ? '#38bdf8' : '#0284c7');
    ctx.fillText(
      hasGroundFriction
        ? (isCompact ? 'SUELO CON AGARRE (Fricción Activa)' : 'SUELO CON AGARRE (Fricción Estática Activa)')
        : (isCompact ? 'HIELO (Rozamiento nulo: f = 0)' : 'PISTA DE HIELO (Rozamiento Nulo: f = 0)'),
      isCompact ? 16 : 50,
      groundY + (isCompact ? 26 : 30)
    );

    // Posición dinámica con escala
    const scalePx = isCompact ? 9 : 18; // px por metro
    const manDispX = 0.5 * accelMan * animTime * animTime * scalePx;
    const cartDispX = 0.5 * accelCart * animTime * animTime * scalePx;

    const baseCenterX = isCompact ? width * 0.42 : width * 0.45;
    const manX = Math.max(46, Math.min(width - 110, baseCenterX - (isCompact ? 28 : 45) + manDispX));
    const cartX = Math.max(manX + (isCompact ? 55 : 105), Math.min(width - 60, baseCenterX + (isCompact ? 38 : 60) + cartDispX));

    // =========================================================================
    // DIBUJO DE CUERPOS
    // =========================================================================

    // 1. CARRETILLA
    const drawCart = () => {
      ctx.save();
      const wheelR = 14;
      const wheelX = cartX + 40;
      const wheelY = groundY - wheelR;

      // Rueda
      ctx.fillStyle = isDark ? '#475569' : '#64748b';
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#1e293b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(wheelX, wheelY, wheelR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tolva / Cajón
      ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
      ctx.strokeStyle = '#f59e0b'; // Ámbar
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cartX - 10, groundY - 45);
      ctx.lineTo(cartX + 45, groundY - 45);
      ctx.lineTo(cartX + 35, groundY - 18);
      ctx.lineTo(cartX - 5, groundY - 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Carga dentro de carretilla
      ctx.fillStyle = isDark ? '#b45309' : '#d97706';
      ctx.beginPath();
      ctx.ellipse(cartX + 18, groundY - 42, 22, 10, 0, Math.PI, 0);
      ctx.fill();

      // Mangos / Brazos hacia el hombre
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cartX + 15, groundY - 25);
      ctx.lineTo(cartX - 25, groundY - 38);
      ctx.stroke();

      // Rótulo
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Carretilla (${cartMass} kg)`, cartX + 15, groundY - 60);

      ctx.restore();
    };

    // 2. HOMBRE
    const drawMan = () => {
      ctx.save();
      const headX = manX - 15;
      const headY = groundY - 78;
      const torsoX = manX - 10;

      // Cabeza
      ctx.fillStyle = isDark ? '#fcd34d' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(headX, headY, 10, 0, Math.PI * 2);
      ctx.fill();

      // Torso inclinado empujando
      ctx.strokeStyle = isDark ? '#60a5fa' : '#2563eb';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(headX, headY + 10);
      ctx.lineTo(torsoX, groundY - 35);
      ctx.stroke();

      // Brazos extendidos hacia los mangos de la carretilla
      ctx.strokeStyle = isDark ? '#93c5fd' : '#1d4ed8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(headX + 2, headY + 18);
      ctx.lineTo(cartX - 25, groundY - 38);
      ctx.stroke();

      // Piernas
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3.5;
      // Pierna delantera
      ctx.beginPath();
      ctx.moveTo(torsoX, groundY - 35);
      ctx.lineTo(manX + 5, groundY - 18);
      ctx.lineTo(manX + 10, groundY);
      ctx.stroke();
      // Pierna trasera
      ctx.beginPath();
      ctx.moveTo(torsoX, groundY - 35);
      ctx.lineTo(manX - 25, groundY - 18);
      ctx.lineTo(manX - 30, groundY);
      ctx.stroke();

      // Rótulo
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Hombre (${manMass} kg)`, manX - 15, groundY - 95);

      ctx.restore();
    };

    drawMan();
    drawCart();

    // =========================================================================
    // DIBUJO DE VECTORES SEGÚN SUBSISTEMA SELECCIONADO
    // =========================================================================
    const contactPointX = cartX - 25;
    const contactPointY = groundY - 38;

    if (systemMode === 'carretilla') {
      // DCL CARRETILLA
      // F_empuje que el hombre le hace hacia adelante
      drawVectorArrow(ctx, contactPointX, contactPointY, contactPointX + 70, contactPointY, '#7c3aed', 'F_H->C (Empuje)', {
        lineWidth: 3,
        subLabel: `${forcePush} N`,
        labelPosition: 'above',
      });
      // Peso Carretilla
      drawVectorArrow(ctx, cartX + 18, groundY - 30, cartX + 18, groundY + 30, '#dc2626', 'P_C', {
        lineWidth: 2.5,
        subLabel: `${cartMass * 10} N`,
        labelPosition: 'below',
      });
      // Normal Carretilla
      drawVectorArrow(ctx, cartX + 40, groundY, cartX + 40, groundY - 50, '#2563eb', 'N_C', {
        lineWidth: 2.5,
        subLabel: `${cartMass * 10} N`,
        labelPosition: 'above',
      });
      // Vector Aceleración Carretilla
      drawVectorArrow(ctx, cartX + 20, groundY - 75, cartX + 20 + accelCart * 15, groundY - 75, '#10b981', 'a_C', {
        lineWidth: 2.5,
        subLabel: `${accelCart.toFixed(2)} m/s²`,
        labelPosition: 'above',
      });
    } else if (systemMode === 'hombre') {
      // DCL HOMBRE
      // Reacción de la carretilla sobre las manos (hacia atrás)
      drawVectorArrow(ctx, contactPointX, contactPointY, contactPointX - 70, contactPointY, '#ea580c', 'F_C->H (Reacción)', {
        lineWidth: 3,
        subLabel: `${forcePush} N (Opuesta)`,
        labelPosition: 'above',
      });
      // Fricción del suelo sobre el calzado (hacia adelante)
      if (hasGroundFriction) {
        drawVectorArrow(ctx, manX - 10, groundY, manX + 70, groundY, '#059669', 'f_suelo->H (Agarre)', {
          lineWidth: 3,
          subLabel: `${fGround} N`,
          labelPosition: 'below',
        });
      } else {
        // En hielo: cartel de aviso
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('¡f(suelo) = 0! (Sin fuerza impulsora)', manX - 10, groundY + 20);
      }
      // Vector Aceleración Hombre
      const aSign = accelMan >= 0 ? 1 : -1;
      drawVectorArrow(ctx, manX - 15, groundY - 110, manX - 15 + accelMan * 18, groundY - 110, '#10b981', 'a_H', {
        lineWidth: 2.5,
        subLabel: `${accelMan.toFixed(2)} m/s² ${aSign < 0 ? '(Retroceso)' : ''}`,
        labelPosition: 'above',
      });
    } else {
      // SISTEMA CONJUNTO {H + C}
      // Bounding box punteado del sistema (ctx.rect para no ser desplazado como tarjeta de etiqueta)
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = isDark ? '#a855f7' : '#9333ea';
      ctx.lineWidth = 1.8;
      const sysBoxX = Math.max(8, manX - (isCompact ? 64 : 72));
      const sysBoxRight = Math.min(width - 8, cartX + (isCompact ? 78 : 88));
      const sysBoxW = Math.max(140, sysBoxRight - sysBoxX);
      ctx.beginPath();
      ctx.rect(sysBoxX, groundY - 122, sysBoxW, 127);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = isCompact ? 'bold 9px ui-monospace, monospace' : 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      const sysLabel = isCompact
        ? 'CONJUNTO {H + C}: F(internas) = 0'
        : 'SISTEMA CONJUNTO { Hombre + Carretilla } — Fuerzas Internas se Anulan: F(H→C) + F(C→H) = 0';
      const fallbackLabel = 'SISTEMA {H + C}: F(H→C) + F(C→H) = 0';
      const chosenSysLabel = ctx.measureText(sysLabel).width <= width - sysBoxX - 12 ? sysLabel : fallbackLabel;
      ctx.fillText(chosenSysLabel, sysBoxX + 4, groundY - 128);
      ctx.restore();

      // Única fuerza externa horizontal motriz
      if (hasGroundFriction) {
        drawVectorArrow(ctx, manX - 10, groundY, manX + 80, groundY, '#059669', 'Fuerza Externa Neta: f_suelo', {
          lineWidth: 3.5,
          subLabel: `${fGround} N (Empuja al conjunto)`,
          labelPosition: 'below',
        });
      }

      // Aceleración del Centro de Masas
      drawVectorArrow(ctx, baseCenterX, groundY - 70, baseCenterX + accelMan * 25, groundY - 70, '#10b981', 'a_CM', {
        lineWidth: 3,
        subLabel: `${accelMan.toFixed(2)} m/s²`,
        labelPosition: 'above',
      });
    }

    // =========================================================================
    // HUD TELEMETRÍA ESTACIONARIO (Esquina Superior Izquierda)
    // =========================================================================
    if (showHud) {
      const hudX = isCompact ? 12 : 20;
      const hudY = isCompact ? 10 : 16;
      const hudW = isCompact ? Math.min(265, width - 24) : 260;
      const hudH = isCompact ? 106 : 120;
      const valX = hudX + hudW - 12;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = isCompact ? 'bold 10px ui-monospace, monospace' : 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.textAlign = 'left';
      ctx.fillText(isCompact ? 'TELEMETRÍA · CARRETILLA' : 'TELEMETRÍA · EJEMPLO ILUSTRATIVO', hudX + 12, hudY + 19);

      ctx.font = isCompact ? '9.5px ui-monospace, monospace' : '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Empuje Manos:', hudX + 12, hudY + (isCompact ? 37 : 40));
      ctx.fillStyle = '#7c3aed';
      ctx.textAlign = 'right';
      ctx.fillText(`+${forcePush} N (carretilla)`, valX, hudY + (isCompact ? 37 : 40));

      ctx.textAlign = 'left';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Reacción Manos:', hudX + 12, hudY + (isCompact ? 54 : 58));
      ctx.fillStyle = '#ea580c';
      ctx.textAlign = 'right';
      ctx.fillText(`-${forcePush} N (hombre)`, valX, hudY + (isCompact ? 54 : 58));

      ctx.textAlign = 'left';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Fricción Suelo:', hudX + 12, hudY + (isCompact ? 71 : 76));
      ctx.fillStyle = hasGroundFriction ? '#059669' : '#dc2626';
      ctx.textAlign = 'right';
      ctx.fillText(hasGroundFriction ? `+${fGround} N` : '0 N (Hielo)', valX, hudY + (isCompact ? 71 : 76));

      ctx.textAlign = 'left';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText('Aceleración:', hudX + 12, hudY + (isCompact ? 90 : 98));
      ctx.fillStyle = '#10b981';
      ctx.font = isCompact ? 'bold 10px ui-monospace, monospace' : 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(
        hasGroundFriction
          ? `${accelMan.toFixed(2)} m/s² (Conjunto)`
          : `H:${accelMan.toFixed(2)} | C:+${accelCart.toFixed(2)}`,
        valX,
        hudY + (isCompact ? 90 : 98)
      );

      ctx.restore();
    }
  }, [systemMode, hasGroundFriction, animTime, manMass, cartMass, forcePush, accelCart, accelMan, showHud, isDark, resizeTick]);

  const handleReset = () => {
    setIsPlaying(false);
    setAnimTime(0);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Barra de Controles y Conmutadores de Subsistemas */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        {/* Selector de Perspectiva de Subsistema */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-[#a08e7a] flex items-center gap-1 mr-1">
            <Layers className="w-3.5 h-3.5" /> DCL:
          </span>
          <button
            onClick={() => setSystemMode('conjunto')}
            className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all ${
              systemMode === 'conjunto'
                ? 'bg-purple-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Sistema Conjunto
          </button>
          <button
            onClick={() => setSystemMode('carretilla')}
            className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all ${
              systemMode === 'carretilla'
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Carretilla Aislada
          </button>
          <button
            onClick={() => setSystemMode('hombre')}
            className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all ${
              systemMode === 'hombre'
                ? 'bg-amber-600 text-white font-bold shadow-xs'
                : 'bg-white dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-100'
            }`}
          >
            Hombre Aislado
          </button>
        </div>

        {/* Toggle de Fricción del Suelo y Controles */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => {
              setHasGroundFriction(!hasGroundFriction);
              handleReset();
            }}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-lg border transition-all ${
              hasGroundFriction
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold'
                : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-600 dark:text-cyan-400 font-bold'
            }`}
          >
            <Footprints className="w-3.5 h-3.5" />
            {hasGroundFriction ? 'Suelo con Agarre (Fricción)' : 'Piso de Hielo (Sin Fricción)'}
          </button>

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

          {/* Reproducción y Reset */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-mono font-bold hover:bg-blue-700 transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausa' : 'Simular'}
          </button>
          <button
            onClick={handleReset}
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
