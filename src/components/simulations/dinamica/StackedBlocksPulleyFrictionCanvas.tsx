import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { StackedBlocksPulleyFrictionSimulationConfig } from '@/types/exercise';
import { RotateCcw, Play, Pause, Layers, Eye, EyeOff, Activity, ShieldCheck, Box } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface StackedBlocksPulleyFrictionCanvasProps {
  config?: StackedBlocksPulleyFrictionSimulationConfig;
}

type CaseType = 'a' | 'b' | 'c';

export const StackedBlocksPulleyFrictionCanvas: React.FC<StackedBlocksPulleyFrictionCanvasProps> = ({
  config,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [setupCase, setSetupCase] = useState<CaseType>(config?.setupCase ?? 'c');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Parámetros canónicos del Problema 55
  const ma = config?.maKg ?? 4;
  const mb = config?.mbKg ?? 8;
  const muC = config?.muC ?? 0.25;
  const g = 10;

  const pa = ma * g; // 40 N
  const pb = mb * g; // 80 N
  const nab = pa; // 40 N
  const nTable = pa + pb; // 120 N

  const frTable = muC * nTable; // 30 N
  const frInterface = muC * nab; // 10 N

  // Dinámica analítica por caso:
  // a) A descansa sobre B y se mueve con él:
  //    frInterface = 0 N (a=0, sin aceleración relativa)
  //    F = frTable = 30 N
  // b) A en reposo atado a la pared:
  //    frInterface = 10 N, F = frTable + frInterface = 40 N, T = 10 N
  // c) A y B unidos por polea:
  //    T = frInterface = 10 N, F = frTable + frInterface + T = 50 N
  let requiredForce = 30;
  let tension = 0;
  let activeFrInter = 0;
  let caseTitle = 'a) Bloque A descansa sobre B y se mueve junto con él';

  if (setupCase === 'a') {
    requiredForce = 30;
    tension = 0;
    activeFrInter = 0;
    caseTitle = 'a) Bloque A viaja sobre B sin aceleración (F = 30 N)';
  } else if (setupCase === 'b') {
    requiredForce = 40;
    tension = 10;
    activeFrInter = 10;
    caseTitle = 'b) Bloque A atado a la pared derecha en reposo (F = 40 N)';
  } else if (setupCase === 'c') {
    requiredForce = 50;
    tension = 10;
    activeFrInter = 10;
    caseTitle = 'c) Bloques A y B vinculados por polea fija (F = 50 N)';
  }

  // Velocidad de traslación constante v = 0.8 m/s
  const vConst = 0.8;
  const maxSimTime = 3.5;
  const distB = vConst * simTime; // hacia la izquierda
  let distA = 0;
  if (setupCase === 'a') {
    distA = -distB; // viaja a la izquierda junto con B
  } else if (setupCase === 'b') {
    distA = 0; // quieto en reposo
  } else if (setupCase === 'c') {
    distA = distB; // viaja a la derecha opuesto a B
  }

  // Animation Loop
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.04, (now - lastTime) / 1000);
        lastTime = now;
        setSimTime((prev) => {
          const next = prev + dt;
          if (next >= maxSimTime) {
            setIsPlaying(false);
            return maxSimTime;
          }
          return next;
        });
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, maxSimTime]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
  };

  const handleCaseChange = (c: CaseType) => {
    setSetupCase(c);
    setIsPlaying(false);
    setSimTime(0);
  };

  // Canvas render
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

    const w = rect.width;
    const h = rect.height;

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, w, h);
    drawTechnicalGrid(ctx, w, h, 32, isDark);

    if (viewMode === 'real') {
      // MONTAJE FÍSICO 1:1 REAL
      const tableY = h * 0.65;
      const tableLeftX = w * 0.08;
      const tableRightX = w * 0.92;

      // Mesa de soporte horizontal
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(226, 232, 240, 0.85)';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(tableLeftX, tableY);
      ctx.lineTo(tableRightX, tableY);
      ctx.lineTo(tableRightX, tableY + 24);
      ctx.lineTo(tableLeftX, tableY + 24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Suelo rayado
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1;
      for (let x = tableLeftX; x <= tableRightX; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, tableY + 24);
        ctx.lineTo(x - 8, tableY + 32);
        ctx.stroke();
      }

      // Pared fija a la derecha si es caso b o c
      const wallX = w * 0.82;
      const wallTopY = tableY - 140;
      if (setupCase === 'b' || setupCase === 'c') {
        ctx.strokeStyle = isDark ? '#64748b' : '#475569';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(wallX, tableY);
        ctx.lineTo(wallX, wallTopY);
        ctx.stroke();

        // Rayado de pared fija
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
        for (let y = wallTopY; y <= tableY; y += 14) {
          ctx.beginPath();
          ctx.moveTo(wallX, y);
          ctx.lineTo(wallX + 10, y - 10);
          ctx.stroke();
        }
      }

      // Dimensiones de bloques
      const bW = 120;
      const bH = 46;
      const aW = 76;
      const aH = 42;

      const pxScale = 35;
      const bCenterBaseX = w * 0.44;
      const bCenterX = bCenterBaseX - distB * pxScale;
      const bCenterY = tableY - bH / 2;

      // Centro del bloque A
      let aCenterX = bCenterX;
      if (setupCase === 'a') {
        aCenterX = bCenterX; // viaja sobre B
      } else if (setupCase === 'b') {
        aCenterX = bCenterBaseX; // fijo en el centro
      } else if (setupCase === 'c') {
        aCenterX = bCenterBaseX + distA * pxScale; // viaja a la derecha
      }
      const aCenterY = tableY - bH - aH / 2;

      // Polea fija a la pared en caso c
      const pulleyR = 14;
      const pulleyX = wallX - pulleyR;
      const pulleyY = tableY - bH / 2 - aH / 2;

      if (setupCase === 'c') {
        ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
        ctx.strokeStyle = isDark ? '#f8fafc' : '#1e293b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
        ctx.beginPath();
        ctx.arc(pulleyX, pulleyY, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Soporte de polea a la pared
        ctx.strokeStyle = isDark ? '#64748b' : '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pulleyX, pulleyY);
        ctx.lineTo(wallX, pulleyY);
        ctx.stroke();

        // Cuerda superior (a Bloque A)
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(aCenterX + aW / 2, aCenterY);
        ctx.lineTo(pulleyX, pulleyY - pulleyR);
        ctx.stroke();

        // Cuerda inferior (a Bloque B)
        ctx.beginPath();
        ctx.moveTo(bCenterX + bW / 2, bCenterY);
        ctx.lineTo(pulleyX, pulleyY + pulleyR);
        ctx.stroke();
      } else if (setupCase === 'b') {
        // Cuerda horizontal fija a la pared derecha
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(aCenterX + aW / 2, aCenterY);
        ctx.lineTo(wallX, aCenterY);
        ctx.stroke();
      }

      // Dibujar Bloque B (inferior)
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(bCenterX - bW / 2, bCenterY - bH / 2, bW, bH);
      ctx.strokeRect(bCenterX - bW / 2, bCenterY - bH / 2, bW, bH);

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Bloque B (${mb} kg)`, bCenterX, bCenterY + 4);

      // Dibujar Bloque A (superior)
      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(147, 51, 234, 0.2)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(aCenterX - aW / 2, aCenterY - aH / 2, aW, aH);
      ctx.strokeRect(aCenterX - aW / 2, aCenterY - aH / 2, aW, aH);

      ctx.fillStyle = isDark ? '#f3e8ff' : '#6b21a8';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Bloque A (${ma} kg)`, aCenterX, aCenterY + 4);

      // Fuerza externa horizontal F tirando de B hacia la izquierda
      drawVectorArrow(ctx, bCenterX - bW / 2, bCenterY, bCenterX - bW / 2 - 55, bCenterY, '#38bdf8', `F = ${requiredForce} N`, {
        labelPosition: 'end',
        labelOffset: 16,
        lineWidth: 3.5,
      });

      // Carril cinemático exterior de velocidad constante (a = 0)
      drawVectorArrow(ctx, bCenterX, bCenterY - bH / 2 - aH - 24, bCenterX - 45, bCenterY - bH / 2 - aH - 24, '#06b6d4', 'v = cte (a = 0)', {
        labelPosition: 'above',
        labelOffset: 12,
        lineWidth: 2.5,
      });

      ctx.restore();
    } else {
      // MODO 2: DCL DESACOPLADO CON DESGLOSE VERTICAL DE INTERFASE
      const sc = Math.min(1, w / 460);
      // Bloque A arriba
      const dclAX = w * 0.5;
      const dclAY = h * 0.27;

      // Bloque B abajo
      const dclBX = w * 0.5;
      const dclBY = h * 0.72;

      const fSc = 2.0 * sc;

      // --- DCL Bloque A ---
      ctx.save();
      ctx.translate(dclAX, dclAY);

      const boxAW = Math.round(70 * sc);
      const boxAH = Math.round(44 * sc);
      const axisLenA = Math.round(115 * sc);

      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-axisLenA, 0);
      ctx.lineTo(axisLenA, 0);
      ctx.moveTo(0, -64);
      ctx.lineTo(0, 64);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.2)' : 'rgba(147, 51, 234, 0.15)';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-boxAW / 2, -boxAH / 2, boxAW, boxAH);
      ctx.strokeRect(-boxAW / 2, -boxAH / 2, boxAW, boxAH);

      ctx.fillStyle = isDark ? '#c084fc' : '#7e22ce';
      ctx.font = `bold ${w < 380 ? 10.5 : 12}px ui-monospace, monospace`;
      ctx.textAlign = 'right';
      ctx.fillText(`Bloque A (${ma} kg)`, -boxAW / 2 - 6, -boxAH / 2 - 4);

      // Normal de apoyo NAB (hacia arriba) y Peso PA (hacia abajo)
      drawVectorArrow(ctx, 0, -boxAH / 2, 0, -boxAH / 2 - nab * 0.9, '#06b6d4', 'N_AB = 40 N', { labelPosition: 'end', labelOffset: 14 });
      drawVectorArrow(ctx, 0, boxAH / 2, 0, boxAH / 2 + pa * 0.9, '#ef4444', 'P_A = 40 N', { labelPosition: 'end', labelOffset: 14 });

      if (setupCase === 'b') {
        // Tensión T tira a la derecha
        drawVectorArrow(ctx, boxAW / 2, 0, boxAW / 2 + tension * fSc * 2.1, 0, '#10b981', w < 380 ? 'T = 10 N' : 'T = 10 N (cuerda)', {
          labelPosition: 'end',
          labelOffset: 12,
        });
        // Rozamiento fBA tira a la izquierda (debido al avance de B a la izq)
        drawVectorArrow(ctx, -boxAW / 2, 0, -boxAW / 2 - activeFrInter * fSc * 2.1, 0, '#f59e0b', 'f_BA = 10 N', {
          labelPosition: 'end',
          labelOffset: 12,
        });
      } else if (setupCase === 'c') {
        // Tensión de la polea tira a la derecha (porque A va a la derecha)
        drawVectorArrow(ctx, boxAW / 2, 0, boxAW / 2 + tension * fSc * 2.1, 0, '#10b981', 'T = 10 N', {
          labelPosition: 'end',
          labelOffset: 12,
        });
        // Rozamiento fBA tira a la izquierda (se opone al avance de A a la der)
        drawVectorArrow(ctx, -boxAW / 2, 0, -boxAW / 2 - activeFrInter * fSc * 2.1, 0, '#f59e0b', 'f_BA = 10 N', {
          labelPosition: 'end',
          labelOffset: 12,
        });
      } else {
        // En caso a, v = cte => fr = 0 (fuera del eje vertical de P_A)
        ctx.fillStyle = '#10b981';
        ctx.font = `${w < 380 ? 9.5 : 11}px ui-monospace, monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(w < 380 ? 'f(AB) = 0' : 'f(AB) = 0 (Sin aceleración relativa)', boxAW / 2 + 10, 4);
      }
      ctx.restore();

      // --- DCL Bloque B ---
      ctx.save();
      ctx.translate(dclBX, dclBY);

      const boxBW = Math.round(96 * sc);
      const boxBH = Math.round(48 * sc);
      const axisLenB = Math.round(145 * sc);

      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-axisLenB, 0);
      ctx.lineTo(axisLenB, 0);
      ctx.moveTo(0, -85);
      ctx.lineTo(0, 85);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(2, 132, 199, 0.15)';
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.fillRect(-boxBW / 2, -boxBH / 2, boxBW, boxBH);
      ctx.strokeRect(-boxBW / 2, -boxBH / 2, boxBW, boxBH);

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = `bold ${w < 380 ? 10.5 : 12}px ui-monospace, monospace`;
      ctx.textAlign = 'right';
      ctx.fillText(`Bloque B (${mb} kg)`, -boxBW / 2 - 6, -boxBH / 2 - 4);

      // Normal de la mesa (hacia arriba) = 120 N
      drawVectorArrow(ctx, 0, -boxBH / 2, 0, -boxBH / 2 - nTable * 0.5, '#06b6d4', 'N_mesa = 120 N', {
        labelPosition: 'end',
        labelOffset: 14,
      });
      // Peso PB (hacia abajo) = 80 N (etiqueta izquierda) y N'AB = 40 N (etiqueta derecha o abajo separada)
      const pbX = -Math.round(22 * sc);
      const nabX = Math.round(22 * sc);
      drawVectorArrow(ctx, pbX, boxBH / 2, pbX, boxBH / 2 + pb * 0.55, '#ef4444', 'P_B = 80 N', {
        labelPosition: 'left',
        labelOffset: 8,
      });
      drawVectorArrow(ctx, nabX, boxBH / 2, nabX, boxBH / 2 + nab * 0.7, '#f87171', "N'_AB = 40 N", {
        labelPosition: 'end',
        labelOffset: 14,
      });

      // Fuerza externa F hacia la izquierda
      drawVectorArrow(ctx, -boxBW / 2, 0, -boxBW / 2 - requiredForce * fSc * 0.9, 0, '#38bdf8', `F = ${requiredForce} N`, {
        labelPosition: 'end',
        labelOffset: 12,
      });

      // Rozamiento mesa hacia la derecha (eje central)
      drawVectorArrow(ctx, boxBW / 2, 0, boxBW / 2 + frTable * fSc * 0.95, 0, '#f59e0b', 'f_mesa = 30 N', {
        labelPosition: setupCase === 'a' ? 'end' : w < 380 ? 'below' : 'end',
        labelOffset: setupCase === 'a' ? 12 : w < 380 ? 20 : 12,
      });

      if (setupCase === 'b') {
        // Rozamiento de interfase sobre B hacia la derecha (arriba)
        drawVectorArrow(ctx, boxBW / 2, -16, boxBW / 2 + activeFrInter * fSc * 2.1, -16, '#ec4899', 'f_AB = 10 N', {
          labelPosition: 'above',
          labelOffset: 14,
        });
      } else if (setupCase === 'c') {
        // Rozamiento interfase sobre B hacia la derecha (arriba)
        drawVectorArrow(ctx, boxBW / 2, -16, boxBW / 2 + activeFrInter * fSc * 2.1, -16, '#ec4899', 'f_AB = 10 N', {
          labelPosition: 'above',
          labelOffset: 14,
        });
        // Tensión de cuerda tirando de B hacia la derecha (abajo)
        drawVectorArrow(ctx, boxBW / 2, 16, boxBW / 2 + tension * fSc * 2.1, 16, '#10b981', 'T = 10 N', {
          labelPosition: 'below',
          labelOffset: 14,
        });
      }

      ctx.restore();
    }
  }, [viewMode, setupCase, simTime, distA, distB, requiredForce, tension, activeFrInter, frTable, nTable, nab, pa, pb, ma, mb, isDark, resizeTick]);

  return (
    <div className="w-full flex flex-col gap-3 font-sans">
      {/* Barra superior de control */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mr-1">FIGURAS:</span>
          {(['a', 'b', 'c'] as CaseType[]).map((cKey) => (
            <button
              key={cKey}
              onClick={() => handleCaseChange(cKey)}
              className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition border ${
                setupCase === cKey
                  ? 'bg-sky-500 border-sky-400 text-white shadow-md shadow-sky-500/20'
                  : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              Fig. {cKey})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Conmutador Multi-Vista */}
          <button
            onClick={() => setViewMode(viewMode === 'real' ? 'dcl' : 'real')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold transition ${
              viewMode === 'dcl'
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-white dark:bg-[#21262d] border-slate-200 dark:border-[#30363d] text-slate-700 dark:text-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {viewMode === 'real' ? 'Ver DCL Desacoplado' : 'Ver Montaje 1:1'}
          </button>

          {/* Toggle HUD */}
          <button
            onClick={() => setShowHud(!showHud)}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            title={showHud ? 'Ocultar Telemetría' : 'Mostrar Telemetría'}
          >
            {showHud ? <Eye className="w-4 h-4 text-sky-500" /> : <EyeOff className="w-4 h-4" />}
          </button>

          {/* Play/Pause */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-1.5 rounded-xl border text-xs font-mono transition ${
              isPlaying
                ? 'bg-amber-500 border-amber-600 text-white'
                : 'bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-500'
            }`}
            title={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Reset */}
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl border border-slate-200 dark:border-[#30363d] bg-white dark:bg-[#21262d] text-slate-600 dark:text-slate-300 hover:bg-slate-50"
            title="Reiniciar"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info didáctica de la figura activa */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0d1117] border border-slate-200 dark:border-[#30363d] text-xs font-mono">
        <Box className="w-4 h-4 text-sky-500 shrink-0" />
        <span className="text-slate-700 dark:text-slate-300">
          <strong>Configuración:</strong> {caseTitle}
        </span>
      </div>

      {/* Canvas con altura garantizada */}
      <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#30363d] bg-slate-50 dark:bg-[#0d1117] shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* HUD Flotante */}
      </div>

      {showHud && (
          <div className="w-full mt-1 p-3 rounded-xl bg-white dark:bg-[#161b22] border border-slate-200 dark:border-[#30363d] text-slate-900 dark:text-slate-100 font-mono text-xs space-y-1.5 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
              <span className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Telemetría (Problema 55)
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">{`Fig. ${setupCase}`}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Fuerza motriz F requerida:</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400 text-sm">{requiredForce} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento mesa f_mesa:</span>
              <span className="font-bold text-amber-700 dark:text-amber-300">{frTable} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Rozamiento contacto f_AB:</span>
              <span className="font-bold text-pink-400">{activeFrInter} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Tensión cuerda T:</span>
              <span className="font-bold text-sky-700 dark:text-sky-300">{tension} N</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400">Estado dinámico:</span>
              <span className="font-bold text-purple-700 dark:text-purple-300">v = cte (a = 0)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Normal sobre la mesa:</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{nTable} N (P_A + P_B)</span>
            </div>
          </div>
        )}
    </div>
  );
};
