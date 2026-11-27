import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { SpringInitialAccelerationSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Play, Pause, Activity } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface SpringInitialAccelerationCanvasProps {
  config?: SpringInitialAccelerationSimulationConfig;
}

export const SpringInitialAccelerationCanvas: React.FC<SpringInitialAccelerationCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros interactivos
  const [massKg, setMassKg] = useState<number>(config?.massKg ?? 12); // 12 kg
  const [accelMs2, setAccelMs2] = useState<number>(config?.accelMs2 ?? 8); // 8 m/s^2
  const [springKNm, setSpringKNm] = useState<number>(config?.springKNm ?? 480); // 480 N/m

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [animTime, setAnimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Fórmulas físicas del instante inicial y dinámica armónica
  // Fe = m * a = 12 kg * 8 m/s^2 = 96 N
  const requiredForceN = massKg * accelMs2; // 96 N
  // Δx = Fe / k = 96 N / 480 N/m = 0.20 m = 20 cm
  const initialStretchM = springKNm > 0 ? requiredForceN / springKNm : 0; // 0.2 m
  const initialStretchCm = initialStretchM * 100; // 20 cm

  // Frecuencia angular natural omega = sqrt(k / m)
  const omega = massKg > 0 ? Math.sqrt(springKNm / massKg) : 0; // sqrt(480 / 12) = sqrt(40) ~ 6.32 rad/s

  // Animación del movimiento oscilatorio con requestAnimationFrame
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTimestamp = performance.now();
      const step = (now: number) => {
        const dt = (now - lastTimestamp) / 1000;
        lastTimestamp = now;
        setAnimTime((prev) => prev + dt);
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setAnimTime(0);
    setMassKg(config?.massKg ?? 12);
    setAccelMs2(config?.accelMs2 ?? 8);
    setSpringKNm(config?.springKNm ?? 480);
  };

  // Posición instantánea respecto al equilibrio (en metros)
  // x(t) = A * cos(omega * t)
  const currentStretchM = isPlaying ? initialStretchM * Math.cos(omega * animTime) : initialStretchM;
  const currentStretchCm = currentStretchM * 100;
  // Aceleración instantánea a(t) = -omega^2 * x(t) = - (k/m) * x(t)
  const currentAccelMs2 = massKg > 0 ? (-springKNm / massKg) * currentStretchM : 0;
  const currentForceN = -springKNm * currentStretchM;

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

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);
    const isCompact = width < 520;

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 - PARED, RESORTE ESTIRADO, BLOQUE Y CARRIL CINEMÁTICO
      // =======================================================================
      const wallX = isCompact ? 20 : width * 0.12;
      const groundY = height * 0.65;
      const centerY = groundY - 32;

      // Escala gráfica: 0.20 m = 130 px  =>  1 m = 650 px  =>  1 cm = 6.5 px
      const pxPerM = isCompact ? 220 : 650;
      const naturalLengthPx = isCompact ? 76 : 150;
      const eqXPx = wallX + naturalLengthPx; // posición de x = 0 (equilibrio sin deformar)
      const currentStretchPx = currentStretchM * pxPerM;
      const blockXPx = eqXPx + currentStretchPx;

      // 1. Superficie horizontal lisa de apoyo
      drawSurfaceWithHatching(ctx, wallX - 10, groundY, width - (isCompact ? 14 : 40), isDark, isCompact ? 'Mesa Sin Rozamiento (μ = 0)' : 'Mesa Horizontal Sin Rozamiento (μ = 0)');

      // 2. Pared vertical rígida a la izquierda
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wallX, groundY - 110);
      ctx.lineTo(wallX, groundY);
      ctx.stroke();

      // Rayado de fijación
      for (let y = groundY - 110; y <= groundY; y += 12) {
        ctx.beginPath();
        ctx.moveTo(wallX, y);
        ctx.lineTo(wallX - 10, y + 10);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Línea vertical de referencia: Posición de equilibrio x0 = 0 (L0)
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(eqXPx, centerY - 95);
      ctx.lineTo(eqXPx, groundY + 15);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('x = 0 (L₀ sin deformar)', eqXPx, groundY + 28);

      // 4. Resorte helicoidal (de wallX a blockXPx)
      const springLengthPx = blockXPx - wallX;
      const coils = 12;
      const coilRad = 18;
      const step = springLengthPx / (coils * 2);

      ctx.save();
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(wallX, centerY);
      ctx.lineTo(wallX + step / 2, centerY);
      for (let i = 0; i < coils * 2; i++) {
        const x = wallX + step / 2 + i * step;
        const yOff = i % 2 === 0 ? -coilRad : coilRad;
        ctx.lineTo(x, centerY + yOff);
      }
      ctx.lineTo(blockXPx, centerY);
      ctx.stroke();
      ctx.restore();

      // 5. Bloque de masa m = 12 kg
      const blockW = 64;
      const blockH = 50;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : '#bae6fd';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(blockXPx, groundY - blockH, blockW, blockH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`m = ${massKg} kg`, blockXPx + blockW / 2, groundY - blockH / 2 - 2);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText('Bloque', blockXPx + blockW / 2, groundY - blockH / 2 + 12);
      ctx.restore();

      // 6. Cota de elongación Δx
      if (Math.abs(currentStretchPx) > 5) {
        ctx.save();
        const dimY = centerY - 52;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(eqXPx, dimY);
        ctx.lineTo(blockXPx, dimY);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(eqXPx + 4, dimY - 3);
        ctx.lineTo(eqXPx, dimY);
        ctx.lineTo(eqXPx + 4, dimY + 3);
        ctx.moveTo(blockXPx - 4, dimY - 3);
        ctx.lineTo(blockXPx, dimY);
        ctx.lineTo(blockXPx - 4, dimY + 3);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`Δx = ${currentStretchCm.toFixed(1)} cm`, (eqXPx + blockXPx) / 2, dimY - 6);
        ctx.restore();
      }

      // 7. Vector Fuerza Elástica sobre el bloque (hacia la izquierda si estirado)
      if (Math.abs(currentForceN) > 1) {
        const forceVecLen = Math.min(90, Math.max(20, Math.abs(currentForceN) * 0.8));
        const forceDir = currentForceN > 0 ? 1 : -1;
        drawVectorArrow(
          ctx,
          blockXPx,
          centerY,
          blockXPx + forceDir * forceVecLen,
          centerY,
          '#0284c7',
          `F_e = ${Math.abs(currentForceN).toFixed(1)} N`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }

      // 8. CARRIL CINEMÁTICO DEDICADO SUPERIOR (REGLA DE ORO #5: DESACOPLADO DEL CUERPO)
      const trackY = height * 0.22;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(wallX, trackY);
      ctx.lineTo(width - 40, trackY);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('CARRIL CINEMÁTICO SUPERIOR (DESACOPLADO)', wallX, trackY - 18);

      // Vector Aceleración Instantánea a en el carril superior
      if (Math.abs(currentAccelMs2) > 0.1) {
        const accelVecLen = Math.min(100, Math.max(25, Math.abs(currentAccelMs2) * 10));
        const accelDir = currentAccelMs2 > 0 ? 1 : -1;
        const accelStartX = blockXPx + blockW / 2;
        drawVectorArrow(
          ctx,
          accelStartX,
          trackY,
          accelStartX + accelDir * accelVecLen,
          trackY,
          '#10b981',
          `a = ${Math.abs(currentAccelMs2).toFixed(2)} m/s²`,
          { labelPosition: 'end', labelOffset: 16 }
        );
      }
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DEL BLOQUE AISLADO CON EJES CANÓNICOS (CERO SUPERPOSICIÓN)
      // =======================================================================
      const dclCenterX = width * 0.48;
      const dclCenterY = height * 0.52;
      const bW = 80;
      const bH = 64;

      // 1. Ejes Canónicos Cartesianos
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);

      // Eje X
      ctx.beginPath();
      ctx.moveTo(dclCenterX - (isCompact ? 115 : 200), dclCenterY);
      ctx.lineTo(dclCenterX + (isCompact ? 115 : 200), dclCenterY);
      ctx.stroke();

      // Eje Y
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - (isCompact ? 115 : 130));
      ctx.lineTo(dclCenterX, dclCenterY + (isCompact ? 115 : 130));
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isCompact ? '+X' : '+X (Hacia la Derecha)', dclCenterX + (isCompact ? 105 : 160), dclCenterY - 10);
      ctx.fillText('+Y (Normal)', dclCenterX, dclCenterY - (isCompact ? 122 : 140));
      ctx.restore();

      // 2. Bloque aislado
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : '#e0f2fe';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(dclCenterX - bW / 2, dclCenterY - bH / 2, bW, bH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`MASA m`, dclCenterX, dclCenterY - 4);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText(`${massKg} kg`, dclCenterX, dclCenterY + 10);
      ctx.restore();

      // 3. Fuerzas Verticales: Peso P y Normal N
      const weightN = massKg * 10;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY + bH / 2,
        dclCenterX,
        dclCenterY + bH / 2 + 80,
        '#ef4444',
        `P = ${weightN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY - bH / 2,
        dclCenterX,
        dclCenterY - bH / 2 - 80,
        '#64748b',
        `N = ${weightN} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 4. Fuerza Horizontal: Fuerza Elástica Fe hacia la izquierda (-X)
      drawVectorArrow(
        ctx,
        dclCenterX - bW / 2,
        dclCenterY,
        dclCenterX - bW / 2 - (isCompact ? 55 : 100),
        dclCenterY,
        '#0284c7',
        isCompact ? `Fe = ${requiredForceN} N` : `F_e = ${requiredForceN} N (Hacia el origen)`,
        { labelPosition: isCompact ? 'above' : 'end', labelOffset: isCompact ? 10 : 16 }
      );

      // 5. CARRIL CINEMÁTICO EXTERIOR PARA ACELERACIÓN (REGLA DE ORO #5)
      const accelTrackY = height * 0.14;
      const trackBoxW = isCompact ? width - 24 : 360;
      const trackBoxX = isCompact ? 12 : dclCenterX - 180;
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.08)' : '#f0fdf4';
      ctx.strokeStyle = isDark ? '#059669' : '#10b981';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.strokeRect(trackBoxX, accelTrackY - 14, trackBoxW, 42);
      ctx.fillRect(trackBoxX, accelTrackY - 14, trackBoxW, 42);

      drawVectorArrow(
        ctx,
        dclCenterX,
        accelTrackY + 6,
        dclCenterX - (isCompact ? 50 : 100),
        accelTrackY + 6,
        '#10b981',
        isCompact ? `a₀ = ${accelMs2} m/s²` : `a_inicial = ${accelMs2} m/s² (Carril Cinemático Exterior)`,
        { labelPosition: isCompact ? 'right' : 'end', labelOffset: isCompact ? 12 : 14 }
      );
      ctx.restore();

      // Cuadro de balance Newton
      ctx.save();
      const newtonW = isCompact ? width - 24 : 260;
      const newtonX = isCompact ? 22 : width * 0.12;
      const newtonY = height * 0.82;
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : '#f8fafc';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(newtonX - 10, newtonY - 14, newtonW, 60, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Segunda Ley de Newton en Eje X:', newtonX, newtonY);
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = isCompact ? '8.5px "JetBrains Mono", monospace' : '9.5px "JetBrains Mono", monospace';
      ctx.fillText(isCompact ? 'ΣFx = Fe = 12·8 = 96 N' : 'ΣFx = m · a  =>  Fe = 12 kg · 8 m/s² = 96 N', newtonX, newtonY + 16);
      ctx.fillText(isCompact ? 'Δx = 96 / 480 = 0.20 m = 20 cm' : 'Δx = Fe / k = 96 N / 480 N/m = 0.20 m = 20 cm', newtonX, newtonY + 30);
      ctx.restore();
    }
  }, [massKg, accelMs2, springKNm, isPlaying, animTime, viewMode, currentStretchM, currentStretchCm, currentAccelMs2, currentForceN, requiredForceN, isDark, resizeTick]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Contenedor Canvas */}
      <div data-audit-card="sim-controls" className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
          <div className="flex rounded-xl bg-white/90 dark:bg-[#181614]/90 p-0.5 border border-slate-200 dark:border-[#373432] shadow-sm backdrop-blur-xs">
            <button
              onClick={() => setViewMode('real')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'real'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Montaje 1:1
            </button>
            <button
              onClick={() => setViewMode('dcl')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                viewMode === 'dcl'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              DCL Bloque Aislado
            </button>
          </div>

          <button
            onClick={() => setShowHud(!showHud)}
            className="p-1.5 rounded-xl bg-white/90 dark:bg-[#181614]/90 border border-slate-200 dark:border-[#373432] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-100 dark:hover:bg-[#2c2a27] transition-all shadow-sm backdrop-blur-xs cursor-pointer"
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Telemetría Problema 35 */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Dinámica Inicial del Resorte</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                Fe = m · a
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Masa m:</span>
                <span className="font-bold text-slate-700 dark:text-[#e7e1de]">{massKg} kg</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Rigidez k:</span>
                <span className="font-bold text-sky-600 dark:text-sky-400">{springKNm} N/m</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Aceleración Inicial a:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{accelMs2} m/s²</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Fuerza Inicial Fe:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">{requiredForceN} N</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-[#2c2a27]">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block">Alargamiento Inicial Requerido Δx:</span>
                <span className="text-base font-extrabold text-rose-600 dark:text-rose-400">
                  {initialStretchCm.toFixed(2)} cm
                </span>
                <span className="text-[10px] text-slate-500 ml-1.5">({initialStretchM.toFixed(3)} m)</span>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              Δx = 96 N / 480 N/m = 0.20 m = 20 cm (Cotejo oficial pág. 42)
            </div>
          </div>
        )}

      {/* Controles y Sliders Dinámicos */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Slider Aceleración Inicial a (2 a 14 m/s^2) */}
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Aceleración a:</span>
            <input
              type="range"
              min="2"
              max="14"
              step="1"
              value={accelMs2}
              onChange={(e) => setAccelMs2(parseFloat(e.target.value))}
              className="w-24 sm:w-32 accent-emerald-600"
            />
            <span className="text-xs font-mono font-bold w-14 text-slate-700 dark:text-[#e7e1de]">
              {accelMs2} m/s²
            </span>
          </div>

          {/* Slider Masa m (4 a 24 kg) */}
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Masa m:</span>
            <input
              type="range"
              min="4"
              max="24"
              step="2"
              value={massKg}
              onChange={(e) => setMassKg(parseFloat(e.target.value))}
              className="w-24 sm:w-32 accent-blue-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {massKg} kg
            </span>
          </div>

          {/* Botón Play / Pausa Oscilación Armónica */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              isPlaying
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 border border-amber-300 dark:border-amber-700'
                : 'bg-blue-100 text-blue-900 dark:bg-blue-950/60 dark:text-blue-200 border border-blue-300 dark:border-blue-700'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pausar Oscilación' : 'Soltar desde Reposo'}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer text-xs font-mono"
            title="Restablecer a valores originales"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Original (m=12kg, a=8m/s²)
          </button>
        </div>
      </div>
    </div>
  );
};
