import React, { useRef, useEffect, useState } from 'react';
import { AcrobatTightropeSpringSimulationConfig } from '@/types/exercise';
import { RotateCcw, Eye, EyeOff, Layers, Sliders, Scale } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid } from './VectorUtils';

interface AcrobatTightropeSpringCanvasProps {
  config?: AcrobatTightropeSpringSimulationConfig;
}

export const AcrobatTightropeSpringCanvas: React.FC<AcrobatTightropeSpringCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Parámetros interactivos del problema
  const [spanLength, setSpanLength] = useState<number>(config?.spanLengthM ?? 8); // 8 m
  const [acrobatWeight, setAcrobatWeight] = useState<number>(config?.acrobatWeightN ?? 600); // 600 N
  const [sag, setSag] = useState<number>(config?.sagM ?? 3); // 3 m

  const [viewMode, setViewMode] = useState<'real' | 'dcl'>('real');
  const [showHud, setShowHud] = useState<boolean>(true);

  // Cálculos geométricos y estáticos exactos
  const halfSpan = spanLength / 2; // 4 m
  const halfHypot = Math.sqrt(halfSpan * halfSpan + sag * sag); // sqrt(4^2 + 3^2) = 5 m
  const totalLength = halfHypot * 2; // 10 m
  const deltaLTotal = totalLength - spanLength; // 10 - 8 = 2 m
  const sinTheta = halfHypot > 0 ? sag / halfHypot : 0; // 3/5 = 0.6
  const cosTheta = halfHypot > 0 ? halfSpan / halfHypot : 0; // 4/5 = 0.8
  const thetaRad = Math.atan2(sag, halfSpan);
  const thetaDeg = (thetaRad * 180) / Math.PI; // ~36.87°

  // Equilibrio en el nudo: 2 * T * sin(theta) = P  =>  T = P / (2 * sin(theta))
  const tensionN = sinTheta > 0.05 ? acrobatWeight / (2 * sinTheta) : 0; // 600 / (2 * 0.6) = 500 N
  // Constante elástica del cable completo: k = T / ΔL_total = 500 / 2 = 250 N/m
  const springKNm = deltaLTotal > 0.05 ? tensionN / deltaLTotal : 0; // 250 N/m

  const handleReset = () => {
    setSpanLength(config?.spanLengthM ?? 8);
    setAcrobatWeight(config?.acrobatWeightN ?? 600);
    setSag(config?.sagM ?? 3);
  };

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

    if (viewMode === 'real') {
      // =======================================================================
      // MODO 1: MONTAJE FÍSICO 1:1 - POSTES, CABLE DEFLECTADO Y TRIÁNGULO 3-4-5
      // =======================================================================
      const post1X = width * 0.15;
      const post2X = width * 0.85;
      const cableSpanPx = post2X - post1X;
      const topY = height * 0.32;

      // Escala: 8 m = cableSpanPx  =>  1 m = cableSpanPx / 8
      const pxPerM = cableSpanPx / spanLength;
      const sagPx = sag * pxPerM;
      const midX = (post1X + post2X) / 2;
      const midY = topY + sagPx;
      const groundY = height * 0.88;

      // 1. Postes verticales laterales
      const postWidth = 14;
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 2;

      // Poste izquierdo
      ctx.fillRect(post1X - postWidth, topY - 10, postWidth, groundY - (topY - 10));
      ctx.strokeRect(post1X - postWidth, topY - 10, postWidth, groundY - (topY - 10));

      // Poste derecho
      ctx.fillRect(post2X, topY - 10, postWidth, groundY - (topY - 10));
      ctx.strokeRect(post2X, topY - 10, postWidth, groundY - (topY - 10));

      // Poleas / Anclajes de cable en la cima de los postes
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(post1X, topY, 7, 0, Math.PI * 2);
      ctx.arc(post2X, topY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Suelo de apoyo
      ctx.strokeStyle = isDark ? '#52525b' : '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(post1X - 30, groundY);
      ctx.lineTo(post2X + 30, groundY);
      ctx.stroke();
      ctx.restore();

      // 2. Línea horizontal inicial sin deformar (referencia)
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(post1X, topY);
      ctx.lineTo(post2X, topY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Posición Horizontal Inicial (L₀ = ${spanLength} m)`, midX, topY - 8);

      // 3. Cable elástico deformado (dos tramos en tensión)
      ctx.save();
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(post1X, topY);
      ctx.lineTo(midX, midY);
      ctx.lineTo(post2X, topY);
      ctx.stroke();

      // Rótulos de longitud de cada mitad del cable (hipotenusa)
      ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      const label1X = (post1X + midX) / 2 - 14;
      const label1Y = (topY + midY) / 2 + 16;
      ctx.fillText(`ℓ = ${halfHypot.toFixed(2)} m`, label1X, label1Y);
      const label2X = (post2X + midX) / 2 + 14;
      const label2Y = (topY + midY) / 2 + 16;
      ctx.fillText(`ℓ = ${halfHypot.toFixed(2)} m`, label2X, label2Y);
      ctx.restore();

      // 4. Arco del ángulo θ con la horizontal
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      const arcR = 36;
      ctx.beginPath();
      ctx.arc(post1X, topY, arcR, 0, thetaRad);
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`θ = ${thetaDeg.toFixed(1)}°`, post1X + arcR + 4, topY + 14);
      ctx.restore();

      // 5. Acróbata estilizado en el punto medio
      ctx.save();
      // Cabeza
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(midX, midY - 32, 7, 0, Math.PI * 2);
      ctx.fill();
      // Tronco
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(midX, midY - 25);
      ctx.lineTo(midX, midY - 8);
      ctx.stroke();
      // Brazos extendidos para equilibrio con barra
      ctx.beginPath();
      ctx.moveTo(midX - 16, midY - 20);
      ctx.lineTo(midX + 16, midY - 20);
      ctx.stroke();
      // Barra de contrapeso
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(midX - 35, midY - 18);
      ctx.lineTo(midX + 35, midY - 18);
      ctx.stroke();
      // Piernas apoyadas en el nudo
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(midX, midY - 8);
      ctx.lineTo(midX - 5, midY);
      ctx.moveTo(midX, midY - 8);
      ctx.lineTo(midX + 5, midY);
      ctx.stroke();

      // Vector Peso del acróbata en carril inferior
      drawVectorArrow(
        ctx,
        midX,
        midY,
        midX,
        midY + 65,
        '#ef4444',
        `P = ${acrobatWeight} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );
      ctx.restore();

      // 6. Cotas del triángulo rectángulo (semiluz 4 m, descenso 3 m)
      ctx.save();
      // Cota de descenso h
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.5;
      const dimSagX = midX + 60;
      ctx.beginPath();
      ctx.moveTo(dimSagX, topY);
      ctx.lineTo(dimSagX, midY);
      ctx.stroke();

      // Flechitas
      ctx.beginPath();
      ctx.moveTo(dimSagX - 4, topY + 4);
      ctx.lineTo(dimSagX, topY);
      ctx.lineTo(dimSagX + 4, topY + 4);
      ctx.moveTo(dimSagX - 4, midY - 4);
      ctx.lineTo(dimSagX, midY);
      ctx.lineTo(dimSagX + 4, midY - 4);
      ctx.stroke();

      // Líneas guía auxiliares
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(midX, topY);
      ctx.lineTo(dimSagX + 10, topY);
      ctx.moveTo(midX, midY);
      ctx.lineTo(dimSagX + 10, midY);
      ctx.stroke();

      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`h = ${sag} m`, dimSagX + 6, (topY + midY) / 2 + 3);
      ctx.fillText('(Descenso)', dimSagX + 6, (topY + midY) / 2 + 15);

      // Cota horizontal semiluz L/2 = 4 m
      const dimTopY = topY - 26;
      ctx.setLineDash([]);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.beginPath();
      ctx.moveTo(post1X, dimTopY);
      ctx.lineTo(midX, dimTopY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(post1X + 4, dimTopY - 3);
      ctx.lineTo(post1X, dimTopY);
      ctx.lineTo(post1X + 4, dimTopY + 3);
      ctx.moveTo(midX - 4, dimTopY - 3);
      ctx.lineTo(midX, dimTopY);
      ctx.lineTo(midX - 4, dimTopY + 3);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`L/2 = ${halfSpan} m`, (post1X + midX) / 2, dimTopY - 6);
      ctx.restore();
    } else {
      // =======================================================================
      // MODO 2: DCL DEL NUDO CENTRAL AISLADO (REGLA DE ORO #5: CERO SUPERPOSICIÓN)
      // =======================================================================
      const dclCenterX = width * 0.5;
      const dclCenterY = height * 0.48;

      // 1. Ejes Canónicos Cartesianos XY
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);

      // Eje X
      ctx.beginPath();
      ctx.moveTo(dclCenterX - 180, dclCenterY);
      ctx.lineTo(dclCenterX + 180, dclCenterY);
      ctx.stroke();

      // Eje Y
      ctx.beginPath();
      ctx.moveTo(dclCenterX, dclCenterY - 150);
      ctx.lineTo(dclCenterX, dclCenterY + 150);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('+X', dclCenterX + 195, dclCenterY + 4);
      ctx.fillText('+Y', dclCenterX, dclCenterY - 160);
      ctx.restore();

      // 2. Partícula aislada (Nudo central)
      ctx.save();
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dclCenterX, dclCenterY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('NUDO (O)', dclCenterX + 12, dclCenterY - 12);
      ctx.restore();

      // 3. Vector Peso P hacia abajo
      const weightVectorLen = 110;
      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        dclCenterX,
        dclCenterY + weightVectorLen,
        '#ef4444',
        `P = ${acrobatWeight} N`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 4. Vector Tensión T1 hacia arriba e izquierda a θ
      const tensionLen = 135;
      const t1EndX = dclCenterX - tensionLen * cosTheta;
      const t1EndY = dclCenterY - tensionLen * sinTheta;

      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        t1EndX,
        t1EndY,
        '#38bdf8',
        `T₁ = ${tensionN.toFixed(0)} N (θ = ${thetaDeg.toFixed(1)}°)`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // 5. Vector Tensión T2 hacia arriba y derecha a θ
      const t2EndX = dclCenterX + tensionLen * cosTheta;
      const t2EndY = dclCenterY - tensionLen * sinTheta;

      drawVectorArrow(
        ctx,
        dclCenterX,
        dclCenterY,
        t2EndX,
        t2EndY,
        '#38bdf8',
        `T₂ = ${tensionN.toFixed(0)} N (θ = ${thetaDeg.toFixed(1)}°)`,
        { labelPosition: 'end', labelOffset: 16 }
      );

      // Proyecciones ortogonales punteadas de las componentes
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.2;

      // Componentes de T2
      const t2xX = dclCenterX + tensionLen * cosTheta;
      const t2yY = dclCenterY - tensionLen * sinTheta;
      ctx.beginPath();
      ctx.moveTo(t2xX, t2yY);
      ctx.lineTo(t2xX, dclCenterY);
      ctx.lineTo(dclCenterX, dclCenterY);
      ctx.stroke();

      ctx.fillStyle = '#10b981';
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`T_y = ${(tensionN * sinTheta).toFixed(0)} N`, dclCenterX - 35, t2yY);
      ctx.fillText(`T_y = ${(tensionN * sinTheta).toFixed(0)} N`, dclCenterX + 35, t2yY);

      ctx.fillStyle = '#64748b';
      ctx.fillText(`T_x = ${(tensionN * cosTheta).toFixed(0)} N`, t2xX - 30, dclCenterY + 14);
      ctx.restore();

      // Cuadro de balance estático
      ctx.save();
      const infoX = width * 0.12;
      const infoY = height * 0.78;
      ctx.fillStyle = isDark ? 'rgba(30, 41, 59, 0.7)' : '#f8fafc';
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(infoX - 10, infoY - 14, 210, 56, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Condición de Equilibrio:', infoX, infoY);
      ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText('ΣFy = 2·T·sen(θ) - P = 0', infoX, infoY + 16);
      ctx.fillText('2 · (300 N) = 600 N  ✓', infoX, infoY + 30);
      ctx.restore();
    }
  }, [spanLength, acrobatWeight, sag, viewMode, halfSpan, halfHypot, deltaLTotal, sinTheta, cosTheta, thetaDeg, tensionN, springKNm]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Contenedor Canvas */}
      <div className="relative w-full h-[480px] sm:h-[520px] rounded-2xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-slate-900 shadow-inner">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Toolbar Superior */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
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
              DCL Nudo Central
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

        {/* HUD Telemetría Problema 32 */}
        {showHud && (
          <div className="absolute top-3 left-3 p-3 rounded-xl bg-white/95 dark:bg-[#181614]/95 border border-slate-200 dark:border-[#373432] shadow-md backdrop-blur-xs max-w-xs space-y-1.5 pointer-events-none">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#2c2a27] pb-1">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Equilibrio & Rigidez del Cable</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200">
                2·T·sen(θ) = P
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-400 block">Peso Acróbata:</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">{acrobatWeight} N</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Flecha / Descenso:</span>
                <span className="font-bold text-slate-700 dark:text-[#e7e1de]">{sag.toFixed(1)} m</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Longitud Deformada:</span>
                <span className="font-bold text-slate-700 dark:text-[#e7e1de]">{totalLength.toFixed(2)} m</span>
                <span className="text-[9px] text-slate-400"> (2 × 5 m)</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Estiramiento ΔL:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">{deltaLTotal.toFixed(2)} m</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-100 dark:border-[#2c2a27] grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 block">Tensión T:</span>
                  <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">
                    {tensionN.toFixed(0)} N
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Constante k:</span>
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                    {springKNm.toFixed(0)} N/m
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-1 pt-1 border-t border-slate-100 dark:border-[#2c2a27] text-[9.5px] font-mono text-slate-500">
              T = 500 N; k = 250 N/m (Cotejo oficial pág. 42)
            </div>
          </div>
        )}
      </div>

      {/* Controles y Sliders Dinámicos */}
      <div className="flex flex-col gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-[#1a1816] border border-slate-200 dark:border-[#373432]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Peso del Acróbata (300 a 900 N) */}
          <div className="flex items-center gap-2">
            <Scale className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Peso Acróbata:</span>
            <input
              type="range"
              min="300"
              max="900"
              step="50"
              value={acrobatWeight}
              onChange={(e) => setAcrobatWeight(parseFloat(e.target.value))}
              className="w-28 sm:w-36 accent-rose-600"
            />
            <span className="text-xs font-mono font-bold w-14 text-slate-700 dark:text-[#e7e1de]">
              {acrobatWeight} N
            </span>
          </div>

          {/* Descenso / Flecha h (1 a 5 m) */}
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-mono text-slate-500">Descenso h:</span>
            <input
              type="range"
              min="1"
              max="5"
              step="0.5"
              value={sag}
              onChange={(e) => setSag(parseFloat(e.target.value))}
              className="w-28 sm:w-36 accent-emerald-600"
            />
            <span className="text-xs font-mono font-bold w-12 text-slate-700 dark:text-[#e7e1de]">
              {sag.toFixed(1)} m
            </span>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] hover:bg-slate-300 transition-all cursor-pointer text-xs font-mono"
            title="Restablecer valores originales"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Original (P=600N, h=3m, L=8m)
          </button>
        </div>
      </div>
    </div>
  );
};
