import React, { useRef, useEffect, useState } from 'react';
import { ManWheelbarrowSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Layers, Footprints, Eye, EyeOff } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface ManWheelbarrowCanvasProps {
  config?: ManWheelbarrowSimulationConfig;
}

export const ManWheelbarrowCanvas: React.FC<ManWheelbarrowCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const manMass = config?.manMass ?? 70; // 70 kg
  const cartMass = config?.cartMass ?? 30; // 30 kg
  const forcePush = config?.forcePush ?? 120; // 120 N
  const totalMass = manMass + cartMass; // 100 kg

  // Estados interactivos
  const [systemMode, setSystemMode] = useState<'conjunto' | 'carretilla' | 'hombre'>('conjunto');
  const [hasGroundFriction, setHasGroundFriction] = useState<boolean>(config?.frictionGround ?? true);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);
  const [animTime, setAnimTime] = useState<number>(0);

  // Dinámica física:
  // Con agarre en el suelo (f_suelo = 220 N):
  // Carretilla: a_C = (F_push - f_rod) / m_cart = (120 - 10) / 30 = 3.67 m/s^2 (o aceleran juntos a = (220-10)/100 = 2.1 m/s^2)
  // En hielo (sin agarre f_suelo = 0):
  // El hombre acelera hacia ATRÁS: a_H = -F_push / m_H = -120 / 70 = -1.71 m/s^2
  // La carretilla acelera hacia ADELANTE: a_C = F_push / m_C = 120 / 30 = +4.0 m/s^2
  const fGround = hasGroundFriction ? 220 : 0;
  const fRolling = 10; // N resistencia rodadura

  const accelCart = hasGroundFriction
    ? (fGround - fRolling) / totalMass // aceleran en conjunto
    : (forcePush - fRolling) / cartMass; // carretilla aislada hacia adelante

  const accelMan = hasGroundFriction
    ? (fGround - fRolling) / totalMass // acelera en conjunto
    : -forcePush / manMass; // patina hacia atrás sobre el hielo!

  // Loop de animación
  useEffect(() => {
    let animId: number;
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

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Dibujado del Canvas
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

    // Fondo
    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    // Suelo
    const groundY = height - 90;
    drawSurfaceWithHatching(ctx, 30, groundY, width - 30, isDark);

    // Indicador visual de tipo de suelo
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillStyle = hasGroundFriction
      ? (isDark ? '#34d399' : '#059669')
      : (isDark ? '#38bdf8' : '#0284c7');
    ctx.fillText(
      hasGroundFriction ? 'SUELO CON AGARRE (Fricción Estática Activa)' : 'PISTA DE HIELO (Rozamiento Nulo: f = 0)',
      50,
      groundY + 30
    );

    // Posición dinámica con escala
    const scalePx = 18; // px por metro
    const manDispX = 0.5 * accelMan * animTime * animTime * scalePx;
    const cartDispX = 0.5 * accelCart * animTime * animTime * scalePx;

    const baseCenterX = width * 0.45;
    const manX = baseCenterX - 45 + manDispX;
    const cartX = baseCenterX + 60 + cartDispX;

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
        ctx.fillText('¡f_suelo = 0! (Sin fuerza impulsora)', manX - 10, groundY + 20);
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
      // Bounding box punteado del sistema
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = isDark ? '#a855f7' : '#9333ea';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(manX - 45, groundY - 120, cartX - manX + 105, 125);

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.fillText('SISTEMA CONJUNTO { Hombre + Carretilla } — Fuerzas Internas se Anulan: F_H->C + F_C->H = 0', manX - 40, groundY - 125);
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
      const hudX = 20;
      const hudY = 16;
      const hudW = 260;
      const hudH = 120;

      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(hudX, hudY, hudW, hudH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.textAlign = 'left';
      ctx.fillText('TELEMETRÍA · 3RA LEY DE NEWTON', hudX + 12, hudY + 20);

      ctx.font = '10px ui-monospace, monospace';
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText(`Fuerza Empuje Manos:`, hudX + 12, hudY + 40);
      ctx.fillStyle = '#7c3aed';
      ctx.fillText(`+${forcePush} N (sobre carretilla)`, hudX + 160, hudY + 40);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText(`Reacción en Manos:`, hudX + 12, hudY + 58);
      ctx.fillStyle = '#ea580c';
      ctx.fillText(`-${forcePush} N (sobre hombre)`, hudX + 160, hudY + 58);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText(`Fricción del Suelo:`, hudX + 12, hudY + 76);
      ctx.fillStyle = hasGroundFriction ? '#059669' : '#dc2626';
      ctx.fillText(hasGroundFriction ? `+${fGround} N` : `0 N (Hielo)`, hudX + 160, hudY + 76);

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.fillText(`Aceleración Resultante:`, hudX + 12, hudY + 98);
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(
        hasGroundFriction
          ? `${accelMan.toFixed(2)} m/s² (Conjunto)`
          : `H: ${accelMan.toFixed(2)} | C: +${accelCart.toFixed(2)}`,
        hudX + 155,
        hudY + 98
      );

      ctx.restore();
    }
  }, [systemMode, hasGroundFriction, animTime, manMass, cartMass, forcePush, accelCart, accelMan, showHud]);

  const handleReset = () => {
    setIsPlaying(false);
    setAnimTime(0);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative w-full h-[480px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432]">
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
