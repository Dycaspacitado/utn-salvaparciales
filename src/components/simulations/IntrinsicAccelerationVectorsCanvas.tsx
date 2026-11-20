import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { IntrinsicAccelerationVectorsSimulationConfig } from '@/types/exercise';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { Play, Pause, RotateCcw, Compass, Sparkles, HelpCircle, CheckCircle2 } from 'lucide-react';

interface IntrinsicAccelerationVectorsCanvasProps {
  config?: IntrinsicAccelerationVectorsSimulationConfig;
}

export const IntrinsicAccelerationVectorsCanvas: React.FC<IntrinsicAccelerationVectorsCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const [motionType, setMotionType] = useState<'accelerated' | 'retarded'>('retarded');
  const [selectedConcept, setSelectedConcept] = useState<'all' | 'v' | 'a' | 'an' | 'at'>('all');
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Parámetros de la trayectoria curva (un arco parabólico suave)
  // s en [0, 1]
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        let next = prev + dt * 0.4;
        if (next > 1) next = 0;
        return next;
      });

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
    if (rect.width <= 0 || rect.height <= 0) return;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

    // Fondo técnico
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, isDark ? '#0c121e' : '#f8fafc');
    grad.addColorStop(1, isDark ? '#070b13' : '#e2e8f0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Curva: trayectoria de izquierda a derecha cóncava hacia abajo
    const p0 = { x: Math.min(80, Math.round(width * 0.14)), y: height - 100 };
    const p1 = { x: width * 0.45, y: 70 };
    const p2 = { x: width - Math.min(80, Math.round(width * 0.14)), y: height - 120 };

    // Trazar curva guía
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
    ctx.stroke();

    // Posición del punto central de análisis (figura canónica en el tramo ascendente/cumbre)
    // Usamos s = 0.52 para el punto de estudio canónico
    const sStudy = 0.48;
    const studyPos = {
      x: (1 - sStudy) * (1 - sStudy) * p0.x + 2 * (1 - sStudy) * sStudy * p1.x + sStudy * sStudy * p2.x,
      y: (1 - sStudy) * (1 - sStudy) * p0.y + 2 * (1 - sStudy) * sStudy * p1.y + sStudy * sStudy * p2.y,
    };

    // Vector tangente en studyPos: dP/ds
    const dx = 2 * (1 - sStudy) * (p1.x - p0.x) + 2 * sStudy * (p2.x - p1.x);
    const dy = 2 * (1 - sStudy) * (p1.y - p0.y) + 2 * sStudy * (p2.y - p1.y);
    const tangLen = Math.sqrt(dx * dx + dy * dy);
    const tx = dx / tangLen;
    const ty = dy / tangLen;

    // Vector normal hacia el centro de curvatura (hacia abajo y hacia la concavidad):
    // Como ty va hacia arriba (negativo), la normal hacia la concavidad apunta hacia abajo
    const nx = ty;
    const ny = -tx;

    // Centro del análisis
    const cx = studyPos.x;
    const cy = studyPos.y;

    // Longitud base de los vectores en pantalla
    const L = Math.min(75, Math.max(48, Math.round(width * 0.2)));

    // Definición canónica de los 8 vectores de la figura oficial de UTN:
    // 1: Tangente hacia adelante (tx, ty)
    // 5: Tangente hacia atrás (-tx, -ty)
    // 7: Normal centrípeta hacia el centro (nx, ny)
    // 3: Normal centrífuga hacia afuera (-nx, -ny)
    // 8: Aceleración total hacia adelante-adentro (a_t + a_n acelerado)
    // 6: Aceleración total hacia atrás-adentro (a_t + a_n retardado)
    // 2: Hacia adelante-afuera
    // 4: Hacia atrás-afuera

    const vectors = [
      { id: 1, label: '1', vx: tx, vy: ty, role: 'Velocidad (avance) / aₜ (acelerado)', matches: ['v', 'at'] },
      { id: 2, label: '2', vx: (tx - nx) * 0.7, vy: (ty - ny) * 0.7, role: 'Exterior (No físico)', matches: [] },
      { id: 3, label: '3', vx: -nx, vy: -ny, role: 'Centrífugo exterior', matches: [] },
      { id: 4, label: '4', vx: (-tx - nx) * 0.7, vy: (-ty - ny) * 0.7, role: 'Exterior (No físico)', matches: [] },
      { id: 5, label: '5', vx: -tx, vy: -ty, role: 'aₜ (retardado) / Velocidad si retrocediera', matches: ['at', 'v'] },
      { id: 6, label: '6', vx: (-tx * 0.6 + nx * 0.8), vy: (-ty * 0.6 + ny * 0.8), role: 'Aceleración total retardada', matches: ['a'] },
      { id: 7, label: '7', vx: nx, vy: ny, role: 'Aceleración normal (centrípeta)', matches: ['an', 'a'] },
      { id: 8, label: '8', vx: (tx * 0.6 + nx * 0.8), vy: (ty * 0.6 + ny * 0.8), role: 'Aceleración total acelerada', matches: ['a'] },
    ];

    // Función para dibujar una flecha vectorial con su número encerrado en círculo
    const drawVector = (v: typeof vectors[0]) => {
      // Determinar si este vector está activo bajo la selección actual
      let isActive = false;
      let activeColor = '#94a3b8';

      if (motionType === 'retarded') {
        // En movimiento retardado de izquierda a derecha:
        // v = 1
        // a = 6
        // an = 7
        // at = 5
        if (selectedConcept === 'all') {
          if (v.id === 1 || v.id === 5 || v.id === 6 || v.id === 7) isActive = true;
        } else if (selectedConcept === 'v' && v.id === 1) isActive = true;
        else if (selectedConcept === 'a' && v.id === 6) isActive = true;
        else if (selectedConcept === 'an' && v.id === 7) isActive = true;
        else if (selectedConcept === 'at' && v.id === 5) isActive = true;
      } else {
        // En caso general / acelerado:
        // v: 1 y 5 (según sentido)
        // a: 6, 7 y 8
        // an: 7
        // at: 1 y 5
        if (selectedConcept === 'all') {
          if (v.id === 1 || v.id === 5 || v.id === 6 || v.id === 7 || v.id === 8) isActive = true;
        } else if (selectedConcept === 'v' && (v.id === 1 || v.id === 5)) isActive = true;
        else if (selectedConcept === 'a' && (v.id === 6 || v.id === 7 || v.id === 8)) isActive = true;
        else if (selectedConcept === 'an' && v.id === 7) isActive = true;
        else if (selectedConcept === 'at' && (v.id === 1 || v.id === 5)) isActive = true;
      }

      if (v.id === 1) activeColor = '#38bdf8'; // Celeste v
      else if (v.id === 7) activeColor = '#ec4899'; // Rosa an
      else if (v.id === 5) activeColor = '#f59e0b'; // Ámbar at retardado
      else if (v.id === 6) activeColor = '#ef4444'; // Rojo a total retardado
      else if (v.id === 8) activeColor = '#10b981'; // Verde a total acelerado

      const color = isActive ? activeColor : 'rgba(100, 116, 139, 0.35)';
      const lineWidth = isActive ? 3 : 1.5;

      const endX = cx + v.vx * L;
      const endY = cy + v.vy * L;

      // Trazo de la flecha
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // Punta de flecha
      const arrowAngle = Math.atan2(v.vy, v.vx);
      const headLen = isActive ? 12 : 8;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(endX, endY);
      ctx.lineTo(endX - headLen * Math.cos(arrowAngle - Math.PI / 6), endY - headLen * Math.sin(arrowAngle - Math.PI / 6));
      ctx.lineTo(endX - headLen * Math.cos(arrowAngle + Math.PI / 6), endY - headLen * Math.sin(arrowAngle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      // Círculo con número
      const badgeDist = L + 16;
      const bX = cx + v.vx * badgeDist;
      const bY = cy + v.vy * badgeDist;

      ctx.fillStyle = isActive ? activeColor : '#1e293b';
      ctx.beginPath();
      ctx.arc(bX, bY, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isActive ? '#ffffff' : '#475569';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = isActive ? '#020617' : '#94a3b8';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(v.label, bX, bY);
    };

    // Dibujar los 8 vectores
    vectors.forEach(drawVector);

    // Dibujar punto de la partícula fija de estudio
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('P (Punto de Estudio)', cx, cy - 16);

    // Animación de partícula móvil recorriendo la trayectoria
    const curX = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x;
    const curY = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y;

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(curX, curY, 4, 0, Math.PI * 2);
    ctx.fill();
  }, [motionType, selectedConcept, t, isDark, resizeTick]);
  return (
    <div className="w-full space-y-4">
      {/* Selector de Inciso y Modo */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-neutral-800 pb-2">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMotionType('retarded')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              motionType === 'retarded'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Inciso b: Movimiento Retardado (Izq. a Der.)
          </button>
          <button
            onClick={() => setMotionType('accelerated')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              motionType === 'accelerated'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Inciso a: Clasificación General de Vectores
          </button>
        </div>

        {/* Controles de Animación y Salto Clave */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
            title={isPlaying ? 'Pausar partícula animada' : 'Reanudar'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setT(0);
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
            title="Reiniciar a s = 0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setT(0.48);
            }}
            className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-[11px] font-semibold transition-colors flex items-center gap-1"
            title="Saltar a posición de estudio canónico (s = 0,48)"
          >
            <Sparkles className="w-3 h-3" />
            <span>Saltar al Punto de Estudio (s = 0,48)</span>
          </button>
        </div>
      </div>

      {/* Badges informativos fuera del área de dibujo */}
      <div className="flex flex-wrap gap-2">
        <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#0f1217] text-sky-700 dark:text-sky-300 text-[11px] font-mono border border-slate-200 dark:border-neutral-800 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400 shrink-0" />
          <span>Base Intrínseca:</span>
          <KaTeXMath math="(\hat{\tau}, \hat{n})" />
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#0f1217] text-amber-700 dark:text-amber-300 text-[11px] font-mono border border-slate-200 dark:border-neutral-800 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
          <KaTeXMath math="\vec{a} = a_t \cdot \hat{\tau} + a_n \cdot \hat{n}" />
        </span>
      </div>

      {/* Canvas */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner transition-colors duration-300">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Scrubber de posición en la trayectoria */}
      <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-neutral-800 space-y-1">
        <div className="flex justify-between text-xs font-mono text-slate-500 dark:text-neutral-400">
          <span>Origen (s = 0,00)</span>
          <span className="font-bold text-amber-500">
            Posición: s = {t.toFixed(2)} {t === 0.48 ? '(Punto de Estudio Canónico)' : ''}
          </span>
          <span>Extremo (s = 1,00)</span>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={t}
          onChange={(e) => {
            setIsPlaying(false);
            setT(parseFloat(e.target.value));
          }}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-neutral-800 rounded-lg"
        />
      </div>

      {/* Filtro interactivo de conceptos */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-neutral-800 space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-neutral-800">
          <span className="text-xs font-bold text-slate-700 dark:text-neutral-300 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#0066cc]" />
            Selecciona el concepto para resaltar los vectores que lo representan:
          </span>
          <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
            {motionType === 'retarded' ? 'Modo: Retardado' : 'Modo: General'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedConcept('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedConcept === 'all'
                ? 'bg-black text-white dark:bg-neutral-700 shadow-xs'
                : 'bg-white dark:bg-[#1a1f26] border border-slate-200 dark:border-neutral-800 text-slate-600'
            }`}
          >
            Ver Todos los Válidos
          </button>
          <button
            onClick={() => setSelectedConcept('v')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              selectedConcept === 'v'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#1a1f26] border border-sky-300 dark:border-sky-800 text-sky-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-sky-400" />
            <span>Velocidad <KaTeXMath math="\vec{v}" /> {motionType === 'retarded' ? '(Vector [1])' : '(Vectores [1, 5])'}</span>
          </button>
          <button
            onClick={() => setSelectedConcept('at')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              selectedConcept === 'at'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#1a1f26] border border-amber-300 dark:border-amber-800 text-amber-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Aceleración Tangencial <KaTeXMath math="a_t" /> {motionType === 'retarded' ? '(Vector [5])' : '(Vectores [1, 5])'}</span>
          </button>
          <button
            onClick={() => setSelectedConcept('an')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              selectedConcept === 'an'
                ? 'bg-pink-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#1a1f26] border border-pink-300 dark:border-pink-800 text-pink-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-pink-400" />
            <span>Aceleración Normal <KaTeXMath math="a_n" /> (Vector [7])</span>
          </button>
          <button
            onClick={() => setSelectedConcept('a')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              selectedConcept === 'a'
                ? 'bg-red-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#1a1f26] border border-red-300 dark:border-red-800 text-red-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span>Aceleración Total <KaTeXMath math="\vec{a}" /> {motionType === 'retarded' ? '(Vector [6])' : '(Vectores [6, 7, 8])'}</span>
          </button>
        </div>

        {/* Explicación didáctica dinámica */}
        <div className="p-3 rounded-xl bg-white dark:bg-[#141822] border border-slate-200 dark:border-neutral-800 text-xs text-slate-600 dark:text-neutral-300 space-y-1.5">
          <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            {motionType === 'retarded'
              ? 'Respuesta Oficial Cátedra UTN (Inciso b - Movimiento Retardado de Izq. a Der.):'
              : 'Respuesta Oficial Cátedra UTN (Inciso a - Caso General):'}
          </div>
          {motionType === 'retarded' ? (
            <p className="leading-relaxed">
              Al avanzar hacia la derecha, la velocidad es tangente y hacia adelante: <strong><KaTeXMath math="\vec{v} = [1]" /></strong>. Al ser
              retardado (<KaTeXMath math="a_t < 0" />), la aceleración tangencial se opone al avance: <strong><KaTeXMath math="a_t = [5]" /></strong>. La
              aceleración normal siempre apunta hacia la concavidad (centro de curvatura): <strong><KaTeXMath math="a_n = [7]" /></strong>. La
              aceleración total resulta de la suma vectorial <KaTeXMath math="\vec{a} = \vec{a}_t + \vec{a}_n" />, apuntando hacia el interior
              de la concavidad y hacia atrás: <strong><KaTeXMath math="\vec{a} = [6]" /></strong>.
            </p>
          ) : (
            <p className="leading-relaxed">
              La velocidad sólo puede ser tangente a la curva: <strong>[1 y 5]</strong>. La aceleración normal debe
              apuntar hacia el centro de curvatura: <strong>[7]</strong>. La aceleración tangencial es tangente a la curva:{' '}
              <strong>[1 y 5]</strong>. La aceleración total apunta hacia la concavidad: <strong>[6, 7 y 8]</strong>{' '}
              (siendo [7] el caso particular cuando <KaTeXMath math="a_t = 0" />).
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
