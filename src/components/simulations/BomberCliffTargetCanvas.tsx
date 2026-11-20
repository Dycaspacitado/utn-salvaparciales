import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { BomberCliffTargetSimulationConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, Plane, Anchor, Sparkles, ZoomIn, Eye } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface BomberCliffTargetCanvasProps {
  config?: BomberCliffTargetSimulationConfig;
}

export const BomberCliffTargetCanvas: React.FC<BomberCliffTargetCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  // Parámetros físicos oficiales del Problema 20 de la cátedra UTN FRBA
  const H_plane = config?.planeAltitude ?? 2000; // 2000 m sobre el acantilado
  const v0Kmh = config?.planeSpeedKmh ?? 648; // 648 km/h
  const v0 = v0Kmh / 3.6; // 180 m/s
  const g = config?.gravity ?? 10; // 10 m/s^2

  const tCliff = config?.cliffPassTime ?? 20.0; // 20.0 s
  const tImpact = config?.impactTime ?? 20.2; // 20.2 s

  // Cotas y distancias calculadas
  const xCliff = v0 * tCliff; // 3600 m
  const xImpact = v0 * tImpact; // 3636 m
  const dCliffToTarget = xImpact - xCliff; // 36 m

  // Altura del acantilado sobre el nivel del mar:
  // Caída a t = 20.2 s: y_caída = 0.5 * 10 * 20.2^2 = 2040.2 m
  // Caída a t = 20.0 s: 0.5 * 10 * 20^2 = 2000.0 m
  // h_cliff = 2040.2 - 2000.0 = 40.2 m
  const hCliff = config?.cliffHeight ?? 40.2; // 40.2 m
  const yTotalPlane = H_plane + hCliff; // 2040.2 m sobre el nivel del mar

  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'panoramic' | 'cliff-zoom'>('panoramic');
  const [activeTab, setActiveTab] = useState<'scenario' | 'trajectory' | 'height-time' | 'vy-time'>('scenario');

  // Estado cinemático instantáneo
  const activeT = Math.min(t, tImpact);
  const planeX = v0 * t; // Avión sigue volando
  const bombX = v0 * activeT;
  const bombY = Math.max(0, yTotalPlane - 0.5 * g * activeT * activeT);
  const bombVx = v0;
  const bombVy = activeT >= tImpact ? -g * tImpact : -g * activeT;
  const bombSpeed = Math.sqrt(bombVx * bombVx + bombVy * bombVy);
  const bombAngle = (Math.atan2(bombVy, bombVx) * 180) / Math.PI;

  // Distancia avión-blanco en el instante actual
  const distPlaneToTarget = Math.sqrt(
    Math.pow(planeX - xImpact, 2) + Math.pow(yTotalPlane - 0, 2)
  );

  // Bucle de animación continuo
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        // Escala de tiempo: 1.5s reales por segundo de simulación para que sea ágil
        const next = prev + dt * playbackSpeed * 1.5;
        if (next >= tImpact) {
          setIsPlaying(false);
          return tImpact;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, playbackSpeed, tImpact]);

  // Dibujado del Canvas 1:1
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'scenario') return;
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

    if (viewMode === 'panoramic') {
      // ========================================================
      // MODO PANORÁMICO GLOBAL (0 a 3800 m, 0 a 2200 m)
      // ========================================================
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, isDark ? '#020617' : '#f8fafc');
      sky.addColorStop(0.6, isDark ? '#091e3a' : '#e2e8f0');
      sky.addColorStop(1, isDark ? '#0f2b48' : '#cbd5e1');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      const physXMin = -200;
      const physXMax = 4000;
      const physYMin = -50;
      const physYMax = 2250;

      const padLeft = width < 420 ? 48 : 60;
      const padRight = width < 420 ? 22 : 40;
      const padBottom = 50;
      const padTop = 32;

      const plotW = width - padLeft - padRight;
      const plotH = height - padBottom - padTop;

      const toScreenX = (xM: number) => padLeft + ((xM - physXMin) / (physXMax - physXMin)) * plotW;
      const toScreenY = (yM: number) => height - padBottom - ((yM - physYMin) / (physYMax - physYMin)) * plotH;

      const seaY = toScreenY(0);
      const cliffPlatY = toScreenY(hCliff);
      const cliffEdgeSX = toScreenX(xCliff);

      // Océano (desde xCliff en adelante)
      ctx.fillStyle = '#0369a1';
      ctx.fillRect(cliffEdgeSX, seaY, width - cliffEdgeSX, height - seaY);

      // Olas marinas decorativas
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1;
      for (let ox = cliffEdgeSX + 15; ox < width; ox += 30) {
        ctx.beginPath();
        ctx.arc(ox, seaY + 4, 8, Math.PI, 0);
        ctx.stroke();
      }

      // Meseta terrestre (continente) desde 0 hasta xCliff
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.moveTo(0, cliffPlatY);
      ctx.lineTo(cliffEdgeSX, cliffPlatY);
      ctx.lineTo(cliffEdgeSX, seaY);
      ctx.lineTo(0, seaY);
      ctx.closePath();
      ctx.fill();

      // Borde del acantilado
      ctx.strokeStyle = '#78716c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, cliffPlatY);
      ctx.lineTo(cliffEdgeSX, cliffPlatY);
      ctx.lineTo(cliffEdgeSX, seaY);
      ctx.stroke();

      // Grilla de coordenadas
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(148, 163, 184, 0.25)';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';

      // Marcas X cada 1000 m
      for (let xm = 0; xm <= 3600; xm += 1000) {
        const sx = toScreenX(xm);
        ctx.beginPath();
        ctx.setLineDash([2, 4]);
        ctx.moveTo(sx, padTop);
        ctx.lineTo(sx, seaY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillText(`${xm}m`, sx, seaY + 16);
      }
      ctx.fillText(`${xCliff}m (B)`, cliffEdgeSX, seaY + 28);

      // Marcas Y cada 500 m
      ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.75)' : '#334155';
      ctx.textAlign = 'right';
      for (let ym = 500; ym <= 2000; ym += 500) {
        const sy = Math.max(14, toScreenY(ym));
        ctx.beginPath();
        ctx.setLineDash([2, 4]);
        ctx.moveTo(padLeft, toScreenY(ym));
        ctx.lineTo(width - padRight, toScreenY(ym));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillText(`${ym}m`, padLeft - 6, sy + 3);
      }

      // Trayectoria parabólica teórica de la bomba (línea discontinua amarilla)
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const nSteps = 100;
      for (let i = 0; i <= nSteps; i++) {
        const tStep = (i / nSteps) * tImpact;
        const px = v0 * tStep;
        const py = Math.max(0, yTotalPlane - 0.5 * g * tStep * tStep);
        const sx = toScreenX(px);
        const sy = toScreenY(py);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Estela recorrida de la bomba
      if (activeT > 0) {
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        const trailSteps = 50;
        for (let i = 0; i <= trailSteps; i++) {
          const ct = (i / trailSteps) * activeT;
          const px = v0 * ct;
          const py = Math.max(0, yTotalPlane - 0.5 * g * ct * ct);
          const sx = toScreenX(px);
          const sy = toScreenY(py);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      // Línea de alineación vertical avión-bomba (Demostración de Galileo de x_avión = x_bomba)
      const pSX = toScreenX(planeX);
      const pSY = toScreenY(yTotalPlane);
      const bSX = toScreenX(bombX);
      const bSY = toScreenY(bombY);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pSX, pSY);
      ctx.lineTo(bSX, bSY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Dibujo del Avión
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(pSX, pSY, 5, 0, Math.PI * 2);
      ctx.fill();
      // Silueta simplificada de alas
      ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pSX - 12, pSY);
      ctx.lineTo(pSX + 14, pSY);
      ctx.moveTo(pSX, pSY - 7);
      ctx.lineTo(pSX, pSY + 7);
      ctx.stroke();

      ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      const planeLbl = `Avión (${planeX.toFixed(0)} m)`;
      const planeTw = ctx.measureText(planeLbl).width;
      ctx.fillText(
        planeLbl,
        Math.max(planeTw / 2 + 8, Math.min(width - planeTw / 2 - 8, pSX)),
        Math.max(16, pSY - 12)
      );

      // Dibujo de la Bomba
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(bSX, bSY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Blanco flotante C en el mar
      const targetSX = toScreenX(xImpact);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.rect(targetSX - 8, seaY - 5, 16, 5);
      ctx.fill();

      ctx.fillStyle = isDark ? '#34d399' : '#d1fae5';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      const targetLbl = 'Blanco C (3636 m)';
      const targetTw = ctx.measureText(targetLbl).width;
      ctx.fillText(
        targetLbl,
        Math.max(targetTw / 2 + 6, Math.min(width - targetTw / 2 - 6, targetSX)),
        seaY + 16
      );

      // Señal S en la costa
      const signalSX = toScreenX(xCliff - 40);
      ctx.fillStyle = isDark ? '#facc15' : '#b45309';
      ctx.beginPath();
      ctx.arc(signalSX, cliffPlatY - 4, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('Señal (S)', signalSX, cliffPlatY - 8);

      // Etiqueta del acantilado B
      ctx.fillStyle = isDark ? '#f87171' : '#b91c1c';
      ctx.beginPath();
      ctx.arc(cliffEdgeSX, cliffPlatY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('Borde (B)', cliffEdgeSX, cliffPlatY - 8);
    } else {
      // ========================================================
      // MODO ZOOM: ACANTILADO & BLANCO FLOTANTE (x: 3560 a 3670, y: -5 a 65)
      // ========================================================
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, isDark ? '#0f172a' : '#f8fafc');
      sky.addColorStop(1, isDark ? '#1e293b' : '#cbd5e1');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      const zXMin = 3560;
      const zXMax = 3670;
      const zYMin = -5;
      const zYMax = 65;

      const padLeft = 60;
      const padRight = 40;
      const padBottom = 50;
      const padTop = 35;

      const plotW = width - padLeft - padRight;
      const plotH = height - padBottom - padTop;

      const toScreenX = (xM: number) => padLeft + ((xM - zXMin) / (zXMax - zXMin)) * plotW;
      const toScreenY = (yM: number) => height - padBottom - ((yM - zYMin) / (zYMax - zYMin)) * plotH;

      const seaY = toScreenY(0);
      const cliffPlatY = toScreenY(hCliff);
      const cliffEdgeSX = toScreenX(xCliff);

      // Océano con agua agitada
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(cliffEdgeSX, seaY, width - cliffEdgeSX, height - seaY);

      // Acantilado de roca
      ctx.fillStyle = '#292524';
      ctx.beginPath();
      ctx.moveTo(0, cliffPlatY);
      ctx.lineTo(cliffEdgeSX, cliffPlatY);
      ctx.lineTo(cliffEdgeSX, seaY);
      ctx.lineTo(0, seaY);
      ctx.closePath();
      ctx.fill();

      // Textura de estrías en la roca del acantilado
      ctx.strokeStyle = '#44403c';
      ctx.lineWidth = 1.5;
      for (let ry = cliffPlatY + 15; ry < seaY; ry += 20) {
        ctx.beginPath();
        ctx.moveTo(cliffEdgeSX - 40, ry);
        ctx.lineTo(cliffEdgeSX, ry);
        ctx.stroke();
      }

      // Cota de altura del acantilado h = 40.2 m
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cliffEdgeSX + 12, cliffPlatY);
      ctx.lineTo(cliffEdgeSX + 12, seaY);
      ctx.stroke();
      // Flechitas
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`h = 40,2 m`, cliffEdgeSX + 18, (cliffPlatY + seaY) / 2);

      // Cota de distancia d = 36 m entre B y C
      const targetSX = toScreenX(xImpact);
      ctx.strokeStyle = isDark ? '#34d399' : '#047857';
      ctx.beginPath();
      ctx.moveTo(cliffEdgeSX, seaY + 16);
      ctx.lineTo(targetSX, seaY + 16);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#34d399' : '#047857';
      ctx.textAlign = 'center';
      ctx.fillText(`d = 36 m (AC)`, (cliffEdgeSX + targetSX) / 2, seaY + 30);

      // Blanco flotante C (Barco/Balsa)
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.rect(targetSX - 14, seaY - 8, 28, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText('BLANCO C', targetSX, seaY - 12);

      // Borde del acantilado B
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(cliffEdgeSX, cliffPlatY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('Borde B (t = 20 s)', cliffEdgeSX - 10, cliffPlatY - 6);

      // Trayectoria de la bomba en esta zona de zoom
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const ct = 19.8 + (i / 60) * 0.4;
        const px = v0 * ct;
        const py = Math.max(0, yTotalPlane - 0.5 * g * ct * ct);
        const sx = toScreenX(px);
        const sy = toScreenY(py);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Si la bomba está dentro de la ventana de zoom (t >= 19.8 s)
      if (t >= 19.8) {
        const bSX = toScreenX(bombX);
        const bSY = toScreenY(bombY);

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(bSX, bSY, 6, 0, Math.PI * 2);
        ctx.fill();

        // Vector velocidad en impacto
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        const vLen = 25;
        const rad = (-bombAngle * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(bSX, bSY);
        ctx.lineTo(bSX + vLen * Math.cos(rad), bSY - vLen * Math.sin(rad));
        ctx.stroke();

        ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`Bomba (t=${t.toFixed(2)}s)`, bSX + 10, bSY);
      }
    }
  }, [t, viewMode, activeTab, activeT, planeX, bombX, bombY, bombAngle, isDark, resizeTick]);
  return (
    <div className="w-full space-y-4">
      {/* Pestañas de la simulación */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-neutral-800 pb-2">
        <div className="flex flex-wrap items-center gap-1">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'scenario'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Escenario 1:1 (Bombardero & Acantilado)
          </button>
          <button
            onClick={() => setActiveTab('trajectory')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'trajectory'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Curva Parabólica Y(X)
          </button>
          <button
            onClick={() => setActiveTab('height-time')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'height-time'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Caída Libre Y(t)
          </button>
          <button
            onClick={() => setActiveTab('vy-time')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'vy-time'
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800'
            }`}
          >
            Velocidad Vy(t)
          </button>
        </div>

        {/* Toggle de Zoom */}
        {activeTab === 'scenario' && (
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setViewMode('panoramic')}
              className={`px-2.5 py-1 rounded-lg font-medium text-[11px] flex items-center gap-1 ${
                viewMode === 'panoramic'
                  ? 'bg-slate-200 dark:bg-neutral-700 text-slate-900 dark:text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <Eye className="w-3 h-3" />
              Vista Panorámica
            </button>
            <button
              onClick={() => setViewMode('cliff-zoom')}
              className={`px-2.5 py-1 rounded-lg font-medium text-[11px] flex items-center gap-1 ${
                viewMode === 'cliff-zoom'
                  ? 'bg-[#eff6ff] dark:bg-sky-950 font-bold border border-sky-300 text-[#0066cc]'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <ZoomIn className="w-3 h-3" />
              Zoom Acantilado / Blanco
            </button>
          </div>
        )}
      </div>

      {activeTab === 'scenario' ? (
        <div className="space-y-3">
          {/* Badges superiores fuera del canvas */}
          <div
            data-audit-card="sim-status"
            className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800"
          >
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-white text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5 text-sky-700 dark:text-sky-400" />
              Vuelo: 648 km/h (180 m/s)
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Anchor className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              Blanco Marino: x = 3636 m
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 text-[11px] font-mono border border-slate-200 dark:border-white/10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
              Acantilado: h = 40,2 m
            </span>
          </div>

          {/* Canvas container */}
          <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner transition-colors duration-300">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Barra de Controles y Eventos Clave */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-neutral-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pausar' : 'Soltar Bomba'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(0);
                  }}
                  className="p-2 rounded-xl bg-white dark:bg-[#1a1f26] border border-slate-200 dark:border-neutral-800 hover:bg-slate-100 text-slate-700 dark:text-neutral-300 transition-all"
                  title="Reiniciar"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Velocidad */}
                <div className="flex items-center bg-white dark:bg-[#1a1f26] border border-slate-200 dark:border-neutral-800 rounded-xl p-0.5 text-[11px]">
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2 py-1 rounded-lg font-bold transition-all ${
                        playbackSpeed === spd
                          ? 'bg-slate-200 dark:bg-neutral-700 text-slate-900 dark:text-white'
                          : 'text-slate-500 dark:text-neutral-400'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Botones de Salto Directo a Eventos */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(0);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-700 dark:text-neutral-300 font-semibold hover:bg-slate-200"
                >
                  Lanzamiento (0 s)
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(10);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 text-[#0284c7] font-semibold hover:bg-sky-100"
                >
                  Mitad (10 s)
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(tCliff);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-[#d97706] font-semibold hover:bg-amber-100"
                >
                  Borde Acantilado B (20.0 s)
                </button>
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setT(tImpact);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-semibold hover:bg-emerald-100"
                >
                  Impacto en Blanco C (20.2 s)
                </button>
              </div>
            </div>

            {/* Slider Scrubber de Tiempo */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-neutral-400">
                <span>Tiempo: t = {t.toFixed(2)} s</span>
                <span>Impacto en blanco C: t = 20.20 s</span>
              </div>
              <input
                type="range"
                min="0"
                max={tImpact}
                step="0.05"
                value={t}
                onChange={(e) => {
                  setIsPlaying(false);
                  setT(parseFloat(e.target.value));
                }}
                className="w-full accent-black dark:accent-amber-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-lg"
              />
            </div>
          </div>

          {/* Telemetría en Tiempo Real */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Avión */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-sky-200 dark:border-sky-900/40 shadow-sm space-y-2">
              <span className="font-bold text-xs text-[#0284c7] flex items-center gap-1.5">
                <Plane className="w-3.5 h-3.5 text-[#38bdf8]" />
                Avión Bombardero (MRU)
              </span>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Posición X:</span>
                  <span className="font-mono font-bold">{planeX.toFixed(1)} m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Cota de Vuelo:</span>
                  <span className="font-mono font-bold">2040,2 m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Distancia al Blanco:</span>
                  <span className="font-mono text-sky-600 dark:text-sky-400 font-bold">
                    {distPlaneToTarget.toFixed(1)} m
                  </span>
                </div>
              </div>
              <div className="text-[10px] text-slate-500 border-t border-slate-100 dark:border-neutral-800 pt-1">
                Al impacto: <strong>x_avión = 3636 m</strong> (exactamente sobre el blanco).
              </div>
            </div>

            {/* Bomba */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-amber-200 dark:border-amber-900/40 shadow-sm space-y-2">
              <span className="font-bold text-xs text-[#d97706] flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                Bomba en Caída (Tiro Balístico)
              </span>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Posición X:</span>
                  <span className="font-mono font-bold">{bombX.toFixed(1)} m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Altura sobre el mar:</span>
                  <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                    {bombY.toFixed(1)} m
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Rapidez |V|:</span>
                  <span className="font-mono font-bold">{bombSpeed.toFixed(1)} m/s</span>
                </div>
              </div>
              <div className="text-[10px] text-slate-500 border-t border-slate-100 dark:border-neutral-800 pt-1">
                Paso rasante por B en <strong>t = 20 s</strong> (y = 40,2 m).
              </div>
            </div>

            {/* Geometría de Cátedra */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-emerald-200 dark:border-emerald-900/40 shadow-sm space-y-2">
              <span className="font-bold text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <Anchor className="w-3.5 h-3.5 text-emerald-500" />
                Medidas Canónicas de la Costa
              </span>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Altura acantilado h:</span>
                  <span className="font-mono font-bold text-emerald-600">40,2 m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Distancia costa-blanco d:</span>
                  <span className="font-mono font-bold text-emerald-600">36 m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Distancia Avión-Blanco H:</span>
                  <span className="font-mono font-bold text-emerald-600">2040,2 m</span>
                </div>
              </div>
              <div className="text-[10px] text-slate-500 border-t border-slate-100 dark:border-neutral-800 pt-1">
                Vuelo horizontal del avión: <strong>OC = 3636 m</strong>.
              </div>
            </div>
          </div>
        </div>
      ) : activeTab === 'trajectory' ? (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Trayectoria Parabólica en el Plano X-Y: Y(X)
          </h4>
          <p className="text-xs text-slate-500 dark:text-neutral-400">
            Ecuación de la trayectoria de Galileo eliminando el tiempo:
            {' Y(X) = Y₀ - [g / (2·v₀²)] · X² = 2040,2 - [10 / (2 · 180²)] · X².'}
            Impacta el agua exactamente en X = 3636 m.
          </p>
          <KinematicGraphPlot
            config={{
              xLabel: 'X (metros)',
              yLabel: 'Y sobre el mar (metros)',
              tMin: 0,
              tMax: 3800,
              yMin: 0,
              yMax: 2200,
              curves: [
                {
                  id: 'bomb-traj',
                  name: 'Bomba Y(X)',
                  color: '#f59e0b',
                  fn: (x) => (x <= 3636 ? Math.max(0, 2040.2 - (10 / (2 * 180 * 180)) * x * x) : 0),
                  katexFormula: 'Y(X)',
                },
              ],
              keyPoints: [
                { t: 0, val: 2040.2, label: 'Lanzamiento (0, 2040 m)', color: '#38bdf8' },
                { t: 3600, val: 40.2, label: 'Acantilado B (3600 m, 40,2 m)', color: '#f87171' },
                { t: 3636, val: 0, label: 'Blanco Marino C (3636 m, 0 m)', color: '#34d399' },
              ],
            }}
          />
        </div>
      ) : activeTab === 'height-time' ? (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Evolución de la Altura: Y(t) = 2040,2 - 5 t²
          </h4>
          <KinematicGraphPlot
            config={{
              xLabel: 'Tiempo t (segundos)',
              yLabel: 'Altura Y (metros)',
              tMin: 0,
              tMax: 22,
              yMin: 0,
              yMax: 2200,
              curves: [
                {
                  id: 'bomb-y',
                  name: 'Y(t)',
                  color: '#0284c7',
                  fn: (curT) => (curT <= 20.2 ? Math.max(0, 2040.2 - 5 * curT * curT) : 0),
                  katexFormula: 'Y(t)',
                },
              ],
              keyPoints: [
                { t: 20.0, val: 40.2, label: 'Borde B (20 s, 40,2 m)', color: '#f87171' },
                { t: 20.2, val: 0, label: 'Impacto C (20,2 s, 0 m)', color: '#34d399' },
              ],
            }}
          />
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#12161f] border border-slate-200 dark:border-neutral-800 space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Componente Vertical de la Velocidad: Vy(t) = -g · t
          </h4>
          <KinematicGraphPlot
            config={{
              xLabel: 'Tiempo t (segundos)',
              yLabel: 'Vy (m/s)',
              tMin: 0,
              tMax: 22,
              yMin: -220,
              yMax: 20,
              curves: [
                {
                  id: 'bomb-vy',
                  name: 'Vy(t) = -10 · t',
                  color: '#ef4444',
                  fn: (curT) => (curT <= 20.2 ? -10 * curT : -202),
                  katexFormula: 'v_y(t)',
                },
              ],
              keyPoints: [
                { t: 20.0, val: -200, label: 'Vy Borde (-200 m/s)', color: '#f87171' },
                { t: 20.2, val: -202, label: 'Vy Impacto (-202 m/s)', color: '#34d399' },
              ],
            }}
          />
        </div>
      )}
    </div>
  );
};
