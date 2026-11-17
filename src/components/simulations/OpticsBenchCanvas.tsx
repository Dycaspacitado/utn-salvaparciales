import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { OpticsSimulationConfig } from '@/types/exercise';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  Move,
  Focus,
  Maximize2,
  Sliders,
} from 'lucide-react';

interface OpticsBenchCanvasProps {
  config: OpticsSimulationConfig;
}

export const OpticsBenchCanvas: React.FC<OpticsBenchCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Estado interactivo físico
  const [focalLength, setFocalLength] = useState<number>(config.focalLength);
  const [objectDistance, setObjectDistance] = useState<number>(config.objectDistance);
  const [objectHeight, setObjectHeight] = useState<number>(config.objectHeight);

  // Estado de navegación: Zoom y Pan (Desplazamiento por el gráfico)
  const [zoom, setZoom] = useState<number>(1.0);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragMode, setDragMode] = useState<'none' | 'object' | 'pan'>('none');
  const [dragStart, setDragStart] = useState<{ clientX: number; clientY: number; panX: number; panY: number }>({
    clientX: 0,
    clientY: 0,
    panX: 0,
    panY: 0,
  });
  const [cursorStyle, setCursorStyle] = useState<string>('grab');

  // Cálculos ópticos físicos de Gauss
  const f = focalLength;
  const p = Math.max(1, objectDistance);
  const h = objectHeight;

  // 1/f = 1/p + 1/q  =>  q = (f * p) / (p - f)
  const isAtFocus = Math.abs(p - f) < 0.2;
  const q = isAtFocus ? 9999 : (f * p) / (p - f);
  const magnification = isAtFocus ? 0 : -q / p;
  const hPrime = isAtFocus ? 0 : magnification * h;
  const isVirtual = q < 0;

  // Reiniciar valores físicos y vista
  const handleResetAll = () => {
    setFocalLength(config.focalLength);
    setObjectDistance(config.objectDistance);
    setObjectHeight(config.objectHeight);
    setZoom(1.0);
    setPan({ x: 0, y: 0 });
  };

  // Restablecer únicamente la vista (zoom 100% y centrado)
  const handleResetView = () => {
    setZoom(1.0);
    setPan({ x: 0, y: 0 });
  };

  // Centrar en el objeto
  const handleCenterOnObject = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const vertexX = rect.width * 0.65;
    const scale = Math.min(rect.width / 90, 7.5);
    const objX = vertexX - p * scale;
    // Centrar objX en rect.width / 2
    setPan({ x: rect.width / 2 - objX, y: 0 });
  };

  // Controles de paso de Zoom
  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev * 1.25, 3.0));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev * 0.8, 0.35));
  };

  // Manejador de la rueda del ratón (Wheel Zoom centrado en el cursor)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const vertexX = rect.width * 0.65;
      const axisY = rect.height / 2;

      const factor = e.deltaY < 0 ? 1.15 : 0.87;

      setZoom((prevZoom) => {
        const nextZoom = Math.min(Math.max(prevZoom * factor, 0.35), 3.0);
        const scaleRatio = nextZoom / prevZoom;

        setPan((prevPan) => ({
          x: mouseX - vertexX - (mouseX - vertexX - prevPan.x) * scaleRatio,
          y: mouseY - axisY - (mouseY - axisY - prevPan.y) * scaleRatio,
        }));

        return nextZoom;
      });
    };

    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', onWheel);
  }, [isDark, resizeTick]);

  // Dibujo continuo en Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Retina / High-DPI support
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;

    // Fondo estilo laboratorio oscuro
    ctx.fillStyle = isDark ? '#060a12' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    const vertexX = width * 0.65;
    const axisY = height / 2;
    const scale = Math.min(width / 90, 7.5); // Escala base píxeles por cm

    // APLICAR TRANSFORMACIÓN DE PAN Y ZOOM
    ctx.save();
    ctx.translate(vertexX + pan.x, axisY + pan.y);
    ctx.scale(zoom, zoom);
    ctx.translate(-vertexX, -axisY);

    // 1. Cuadrícula técnica infinita que se desplaza y escala con el zoom
    ctx.strokeStyle = isDark ? 'rgba(30, 41, 59, 0.35)' : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1 / zoom;
    const gridSize = 25;
    const gridLeft = vertexX - 2500;
    const gridRight = vertexX + 2500;
    const gridTop = axisY - 1500;
    const gridBottom = axisY + 1500;

    for (let x = gridLeft; x <= gridRight; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, gridTop);
      ctx.lineTo(x, gridBottom);
      ctx.stroke();
    }
    for (let y = gridTop; y <= gridBottom; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(gridLeft, y);
      ctx.lineTo(gridRight, y);
      ctx.stroke();
    }

    // 2. Eje Óptico Principal (Infinito)
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
    ctx.lineWidth = 1.5 / zoom;
    ctx.moveTo(gridLeft, axisY);
    ctx.lineTo(gridRight, axisY);
    ctx.stroke();

    // Graduaciones en el eje cada 10 cm con números cada 20 cm
    ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    for (let cm = -200; cm <= 200; cm += 10) {
      const markX = vertexX - cm * scale;
      ctx.beginPath();
      ctx.moveTo(markX, axisY - 4 / zoom);
      ctx.lineTo(markX, axisY + 4 / zoom);
      ctx.stroke();
      if (cm !== 0 && cm % 20 === 0) {
        ctx.fillText(`${cm} cm`, markX, axisY + 16 / zoom);
      }
    }

    // 3. Elemento Óptico (Espejo Cóncavo / Lente)
    const isConcave = f > 0;
    const mirrorHeight = height * 0.85;

    ctx.save();
    ctx.lineWidth = 4 / zoom;
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.shadowColor = '#0284c7';
    ctx.shadowBlur = 12;

    ctx.beginPath();
    if (config.opticalElementType === 'concave-mirror' || isConcave) {
      // Arco cóncavo (curvatura hacia la derecha)
      const sagitta = 20;
      ctx.moveTo(vertexX, axisY - mirrorHeight / 2);
      ctx.quadraticCurveTo(vertexX + sagitta, axisY, vertexX, axisY + mirrorHeight / 2);
      ctx.stroke();

      // Rayado posterior del espejo
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1.5 / zoom;
      for (let y = axisY - mirrorHeight / 2 + 10; y < axisY + mirrorHeight / 2; y += 12) {
        ctx.beginPath();
        ctx.moveTo(vertexX + 2, y);
        ctx.lineTo(vertexX + 12, y - 6);
        ctx.stroke();
      }
    } else {
      // Lente delgada
      ctx.moveTo(vertexX, axisY - mirrorHeight / 2);
      ctx.lineTo(vertexX, axisY + mirrorHeight / 2);
      ctx.stroke();
    }
    ctx.restore();

    // Etiqueta del Vértice (V)
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('V (Vértice)', vertexX, axisY + 28 / zoom);

    // 4. Puntos Notables: Foco (F) y Centro de Curvatura (C)
    const focusX = vertexX - f * scale;
    const centerX = vertexX - f * 2 * scale;

    const drawPoint = (px: number, py: number, label: string, color: string) => {
      ctx.beginPath();
      ctx.arc(px, py, 4 / zoom, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.font = 'bold 11px monospace';
      ctx.fillText(label, px, py - 10 / zoom);
    };

    drawPoint(focusX, axisY, `F (f = ${f} cm)`, '#fbbf24');
    drawPoint(centerX, axisY, `C (R = ${f * 2} cm)`, '#c084fc');

    // 5. Objeto Luminoso (Flecha Cian interactiva)
    const objX = vertexX - p * scale;
    const objY = axisY - h * scale;

    const drawArrow = (
      fromX: number,
      fromY: number,
      toX: number,
      toY: number,
      color: string,
      label: string,
      isDashed = false
    ) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3 / zoom;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;

      if (isDashed) {
        ctx.setLineDash([6 / zoom, 4 / zoom]);
      }

      // Línea del cuerpo
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.stroke();

      ctx.setLineDash([]);

      // Cabeza de flecha
      const headlen = 10 / zoom;
      const angle = Math.atan2(toY - fromY, toX - fromX);
      ctx.beginPath();
      ctx.moveTo(toX, toY);
      ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();

      // Etiqueta
      ctx.shadowBlur = 0;
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, toX, toY - 12 / zoom);
      ctx.restore();
    };

    // Dibujar objeto con halo interactivo
    drawArrow(objX, axisY, objX, objY, '#38bdf8', `Objeto (h = ${h} cm)`);

    // Circulito de agarre en la punta del objeto
    ctx.beginPath();
    ctx.arc(objX, objY, 6 / zoom, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = isDark ? '#ffffff' : '#0f172a';
    ctx.lineWidth = 2 / zoom;
    ctx.fill();
    ctx.stroke();

    // 6. Trazado de Rayos Notables de Alta Fidelidad
    if (!isAtFocus) {
      const imgX = vertexX - q * scale;
      const imgY = axisY - hPrime * scale;
      const farBoundLeft = vertexX - 2500;
      const farBoundRight = vertexX + 2500;

      // RAYO 1: Paralelo al eje -> rebota pasando por el foco F
      ctx.save();
      ctx.lineWidth = 2 / zoom;
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7'; // Láser cian
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      // Incidente
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(vertexX, objY);
      ctx.stroke();

      // Reflejado
      ctx.beginPath();
      ctx.moveTo(vertexX, objY);
      if (!isVirtual) {
        // Pasa por el foco y continúa hacia la izquierda
        const slope1 = (axisY - objY) / (focusX - vertexX);
        ctx.lineTo(farBoundLeft, objY + slope1 * (farBoundLeft - vertexX));
        ctx.stroke();
      } else {
        // Rayo diverge hacia la izquierda
        const slope1 = (axisY - objY) / (focusX - vertexX);
        ctx.lineTo(farBoundLeft, objY + slope1 * (farBoundLeft - vertexX));
        ctx.stroke();

        // Prolongación virtual punteada detrás del espejo
        ctx.setLineDash([5 / zoom, 5 / zoom]);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.beginPath();
        ctx.moveTo(vertexX, objY);
        ctx.lineTo(imgX, imgY);
        ctx.stroke();
      }
      ctx.restore();

      // RAYO 2: Incide en el vértice V y se refleja simétrico
      ctx.save();
      ctx.lineWidth = 2 / zoom;
      ctx.strokeStyle = isDark ? '#34d399' : '#047857'; // Láser verde esmeralda
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 8;
      // Incidente
      ctx.beginPath();
      ctx.moveTo(objX, objY);
      ctx.lineTo(vertexX, axisY);
      ctx.stroke();

      // Reflejado
      ctx.beginPath();
      ctx.moveTo(vertexX, axisY);
      if (!isVirtual) {
        const slope2 = -(objY - axisY) / (vertexX - objX);
        ctx.lineTo(farBoundLeft, axisY + slope2 * (farBoundLeft - vertexX));
        ctx.stroke();
      } else {
        const slope2 = -(objY - axisY) / (vertexX - objX);
        ctx.lineTo(farBoundLeft, axisY + slope2 * (farBoundLeft - vertexX));
        ctx.stroke();

        // Prolongación virtual
        ctx.setLineDash([5 / zoom, 5 / zoom]);
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.7)';
        ctx.beginPath();
        ctx.moveTo(vertexX, axisY);
        ctx.lineTo(imgX, imgY);
        ctx.stroke();
      }
      ctx.restore();

      // RAYO 3: Pasa por el centro de curvatura C y rebota sobre sí mismo
      ctx.save();
      ctx.lineWidth = 1.5 / zoom;
      ctx.strokeStyle = isDark ? '#c084fc' : '#7e22ce'; // Láser púrpura
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 6;
      ctx.beginPath();
      if (!isVirtual) {
        ctx.moveTo(farBoundLeft, axisY);
        ctx.lineTo(vertexX, axisY);
      } else {
        ctx.moveTo(centerX, axisY);
        ctx.lineTo(vertexX, axisY);
      }
      ctx.stroke();
      ctx.restore();

      // 7. Flecha de la Imagen Formada (Rosa fucsia o púrpura)
      const imageColor = isVirtual ? '#c084fc' : '#f43f5e';
      drawArrow(
        imgX,
        axisY,
        imgX,
        imgY,
        imageColor,
        `Imagen ${isVirtual ? 'Virtual' : 'Real'} (q = ${q.toFixed(1)} cm)`,
        isVirtual
      );
    }

    ctx.restore(); // Termina transformación de Pan y Zoom
  }, [focalLength, objectDistance, objectHeight, config.opticalElementType, isAtFocus, f, h, p, q, hPrime, isVirtual, zoom, pan]);

  // Conversión de coordenadas pantalla a mundo
  const screenToWorld = useCallback(
    (screenX: number, screenY: number, width: number, height: number) => {
      const vertexX = width * 0.65;
      const axisY = height / 2;
      const worldX = (screenX - vertexX - pan.x) / zoom + vertexX;
      const worldY = (screenY - axisY - pan.y) / zoom + axisY;
      return { worldX, worldY, vertexX, axisY };
    },
    [pan, zoom]
  );

  // Manejador de puntero: Clic / Drag de Objeto vs. Pan del Canvas
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;

    const { worldX, worldY, vertexX, axisY } = screenToWorld(screenX, screenY, rect.width, rect.height);
    const scale = Math.min(rect.width / 90, 7.5);
    const currentObjX = vertexX - objectDistance * scale;

    const isNearObjX = Math.abs(worldX - currentObjX) <= 22 / zoom;
    const objTop = Math.min(axisY, axisY - objectHeight * scale);
    const objBottom = Math.max(axisY, axisY - objectHeight * scale);
    const isNearObjY = worldY >= objTop - 25 / zoom && worldY <= objBottom + 25 / zoom;

    if (isNearObjX && isNearObjY) {
      setDragMode('object');
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setCursorStyle('ew-resize');
    } else {
      setDragMode('pan');
      setDragStart({
        clientX: e.clientX,
        clientY: e.clientY,
        panX: pan.x,
        panY: pan.y,
      });
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setCursorStyle('grabbing');
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();

    if (dragMode === 'object') {
      const screenX = e.clientX - rect.left;
      const screenY = e.clientY - rect.top;
      const { worldX, vertexX } = screenToWorld(screenX, screenY, rect.width, rect.height);
      const scale = Math.min(rect.width / 90, 7.5);

      const newDistance = (vertexX - worldX) / scale;
      if (newDistance >= 3 && newDistance <= 85) {
        setObjectDistance(Math.round(newDistance * 10) / 10);
      }
      return;
    }

    if (dragMode === 'pan') {
      const dx = e.clientX - dragStart.clientX;
      const dy = e.clientY - dragStart.clientY;
      setPan({ x: dragStart.panX + dx, y: dragStart.panY + dy });
      return;
    }

    // Si no está arrastrando, detectar hover para cambiar cursor
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;
    const { worldX, worldY, vertexX, axisY } = screenToWorld(screenX, screenY, rect.width, rect.height);
    const scale = Math.min(rect.width / 90, 7.5);
    const currentObjX = vertexX - objectDistance * scale;

    const isNearObjX = Math.abs(worldX - currentObjX) <= 20 / zoom;
    const objTop = Math.min(axisY, axisY - objectHeight * scale);
    const objBottom = Math.max(axisY, axisY - objectHeight * scale);
    const isNearObjY = worldY >= objTop - 20 / zoom && worldY <= objBottom + 20 / zoom;

    setCursorStyle(isNearObjX && isNearObjY ? 'ew-resize' : 'grab');
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignorar si el pointer ya no está capturado
    }
    setDragMode('none');
    setCursorStyle('grab');
  };
  return (
    <div className="my-6 rounded-3xl bg-white dark:bg-[#060a12] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xl">
      {/* Header del simulador */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-200 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-sky-700 dark:text-cyan-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              Banco Óptico Interactivo HD: Trazado de Rayos Láser
            </h4>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              Desplaza el plano arrastrando con el ratón, ajusta el zoom con la rueda o los botones, y mueve el objeto azul.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleResetView}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors"
            title="Restablecer posición y zoom a 100%"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Centrar Vista</span>
          </button>
          <button
            onClick={handleResetAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors"
            title="Restablecer valores originales del ejercicio"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar Físicos</span>
          </button>
        </div>
      </div>

      {/* Canvas interactivo con controles flotantes de navegación */}
      <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#060a12] select-none shadow-inner transition-colors duration-300">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ cursor: cursorStyle }}
          className="w-full h-full block touch-none"
        />

        {/* Toolbar Flotante de Zoom y Navegación (Esquina superior derecha) */}
        <div className="absolute top-3 right-3 flex items-center gap-1 p-1 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-300 dark:border-slate-700/60 shadow-lg">
          <button
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-cyan-500 hover:text-slate-950 text-slate-800 dark:text-slate-200 transition-colors"
            title="Acercar zoom (+)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <span className="px-2 font-mono text-[11px] font-bold text-sky-700 dark:text-cyan-300 min-w-[44px] text-center">
            {Math.round(zoom * 100)}%
          </span>

          <button
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-cyan-500 hover:text-slate-950 text-slate-800 dark:text-slate-200 transition-colors"
            title="Alejar zoom (-)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <div className="w-[1px] h-4 bg-slate-200 dark:bg-slate-700 mx-0.5" />

          <button
            onClick={handleCenterOnObject}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-cyan-500 hover:text-slate-950 text-slate-800 dark:text-slate-200 transition-colors"
            title="Centrar en el objeto luminoso"
          >
            <Focus className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetView}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            title="Restablecer vista 100%"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Leyenda y Tip flotante de navegación interactiva (Esquina inferior izquierda) */}
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-300 dark:border-slate-700/60 text-[11px] text-slate-700 dark:text-slate-300 flex items-center gap-2 pointer-events-none shadow-md">
          <Move className="w-3.5 h-3.5 text-sky-700 dark:text-cyan-400 animate-pulse" />
          <span>
            <strong>Arrastra</strong> para mover el plano • <strong>Rueda</strong> para zoom • <strong>Flecha azul</strong> para p
          </span>
        </div>
      </div>

      {/* Controles de deslizadores y Panel de Diagnóstico Físico */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-3 border-t border-slate-800/70">
        {/* Controles de deslizadores */}
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Distancia Objeto (p):</span>
              <span className="text-sky-700 dark:text-cyan-400 font-bold">{objectDistance} cm</span>
            </div>
            <input
              type="range"
              min="4"
              max="80"
              step="1"
              value={objectDistance}
              onChange={(e) => setObjectDistance(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Distancia Focal (f):</span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">{focalLength} cm</span>
            </div>
            <input
              type="range"
              min="10"
              max="40"
              step="1"
              value={focalLength}
              onChange={(e) => setFocalLength(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Zoom de Vista:</span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">{Math.round(zoom * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.35"
              max="2.5"
              step="0.05"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
            />
          </div>
        </div>

        {/* Diagnóstico en tiempo real */}
        <div className="p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2.5 text-xs font-mono">
          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Posición Imagen (q):</span>
            <span className={`font-bold text-sm ${isVirtual ? 'text-purple-700 dark:text-purple-400' : 'text-rose-700 dark:text-rose-400'}`}>
              {isAtFocus ? 'En el infinito (∞)' : `${q.toFixed(2)} cm`}
            </span>
          </div>

          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Aumento Lateral (M):</span>
            <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
              {isAtFocus ? 'Indefinido' : `${magnification.toFixed(2)}x`}
            </span>
          </div>

          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Naturaleza:</span>
            <span className={`font-semibold ${isVirtual ? 'text-purple-700 dark:text-purple-300' : 'text-rose-700 dark:text-rose-300'}`}>
              {isVirtual ? 'Virtual (detrás del espejo)' : 'Real (intersección real)'}
            </span>
          </div>

          <div>
            <span className="text-slate-600 dark:text-slate-400 block text-[10px] uppercase">Orientación:</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {magnification < 0 ? 'Invertida' : 'Derecha'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
