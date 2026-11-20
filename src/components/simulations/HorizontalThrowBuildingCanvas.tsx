import React, { useRef, useEffect, useState } from 'react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import { HorizontalThrowBuildingSimulationConfig, StepGraphConfig } from '@/types/exercise';
import { Play, Pause, RotateCcw, LineChart, Target, Building2 } from 'lucide-react';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';

interface HorizontalThrowBuildingCanvasProps {
  config?: HorizontalThrowBuildingSimulationConfig;
}

export const HorizontalThrowBuildingCanvas: React.FC<HorizontalThrowBuildingCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark, resizeTick } = useCanvasThemeResize(canvasRef);

  const h0 = config?.buildingHeight ?? 20; // 20 m
  const targetX = config?.targetDistance ?? 6; // 6 m
  const g = config?.gravity ?? 10; // 10 m/s^2

  // Caso 1: Tiro Horizontal
  // v0x = 3 m/s, v0y = 0, tImpact = 2 s
  const case1 = {
    v0x: 3.0,
    v0y: 0.0,
    tImpact: 2.0,
    label: 'Tiro Horizontal (t = 2 s, v₀ = 3 m/s)',
  };

  // Caso 2: Tiro Inclinado Hacia Abajo
  // t = 1 s, v0x = 6 m/s, v0y = -15 m/s, v0 = 16.15 m/s, angle = -68.2°
  const case2 = {
    v0x: 6.0,
    v0y: -15.0,
    tImpact: 1.0,
    label: 'Tiro Forzado (t = 1 s, v₀ = 16,15 m/s, α = -68,2°)',
  };

  const [activeCase, setActiveCase] = useState<'case1' | 'case2'>('case1');
  const [activeTab, setActiveTab] = useState<'scenario' | 'trajectory' | 'positions' | 'velocities'>('scenario');
  const [t, setT] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const currentCase = activeCase === 'case1' ? case1 : case2;
  const currentTImpact = currentCase.tImpact;

  // Cálculos cinemáticos instantáneos
  const getX = (time: number): number => {
    const clampedT = Math.min(time, currentTImpact);
    return currentCase.v0x * clampedT;
  };

  const getY = (time: number): number => {
    if (time >= currentTImpact) return 0;
    return Math.max(0, h0 + currentCase.v0y * time - 0.5 * g * time * time);
  };

  const getVx = (): number => currentCase.v0x;

  const getVy = (time: number): number => {
    if (time >= currentTImpact) return currentCase.v0y - g * currentTImpact;
    return currentCase.v0y - g * time;
  };

  const currentX = getX(t);
  const currentY = getY(t);
  const currentVx = getVx();
  const currentVy = getVy(t);
  const currentV = Math.sqrt(currentVx * currentVx + currentVy * currentVy);
  const currentAngleDeg = (Math.atan2(currentVy, currentVx) * 180) / Math.PI;

  // Bucle de animación continuo
  useEffect(() => {
    if (!isPlaying) return;
    let animId: number;
    let lastStamp = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastStamp) / 1000;
      lastStamp = now;

      setT((prev) => {
        const next = prev + dt * 0.75; // Velocidad de reproducción 0.75x para observar claramente
        if (next >= currentTImpact) {
          setIsPlaying(false);
          return currentTImpact;
        }
        return next;
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, currentTImpact]);

  // Manejador de cambio de caso
  const handleCaseChange = (newCase: 'case1' | 'case2') => {
    setActiveCase(newCase);
    setIsPlaying(false);
    setT(0);
  };

  // Renderizado del Canvas 1:1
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

    // Fondo: Cielo urbano con gradiente atardecer / crepúsculo
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, isDark ? '#091328' : '#f8fafc');
    skyGrad.addColorStop(0.7, isDark ? '#152542' : '#f1f5f9');
    skyGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Sistema de Coordenadas Físico:
    // El edificio está en x = 0 y tiene altura 20 m
    // El suelo está en y = 0
    // x va de -2 m a +9 m (Total ~11 m de ancho)
    // y va de 0 a 23 m
    const paddingLeft = 110;
    const paddingRight = 40;
    const paddingBottom = 55;
    const paddingTop = 45;

    const simWidthMeters = 8.5; // De x = 0 a 8.5 m
    const simHeightMeters = 22.0; // De y = 0 a 22 m

    const scaleX = (width - paddingLeft - paddingRight) / simWidthMeters;
    const scaleY = (height - paddingBottom - paddingTop) / simHeightMeters;

    const toCanvasX = (xm: number) => paddingLeft + xm * scaleX;
    const toCanvasY = (ym: number) => height - paddingBottom - ym * scaleY;

    const groundY = toCanvasY(0);
    const roofY = toCanvasY(20);
    const buildingWidthPx = paddingLeft - 25;

    // 1. Dibujar Asfalto / Suelo Urbano con acera
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, groundY, width, height - groundY);

    // Acera de hormigón
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, groundY - 4, width, 5);

    // Líneas de baldosas y marcas métricas en el suelo
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    for (let xm = 0; xm <= 8; xm += 1) {
      const cx = toCanvasX(xm);
      ctx.beginPath();
      ctx.moveTo(cx, groundY - 4);
      ctx.lineTo(cx, groundY + 10);
      ctx.stroke();

      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = xm === targetX ? '#f87171' : '#94a3b8';
      ctx.textAlign = 'center';
      ctx.fillText(`${xm} m`, cx, groundY + 22);
    }

    // 2. Dibujar Edificio de 20 m de Altura (Fachada de ladrillo oscuro con ventanas iluminadas)
    const bGrad = ctx.createLinearGradient(0, roofY, buildingWidthPx, roofY);
    bGrad.addColorStop(0, '#1e293b');
    bGrad.addColorStop(0.85, '#334155');
    bGrad.addColorStop(1, '#475569');

    ctx.fillStyle = bGrad;
    ctx.fillRect(0, roofY, buildingWidthPx, groundY - roofY);

    // Borde de coronamiento / parapeto de la terraza
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, roofY - 7, buildingWidthPx + 5, 7);

    // Ventanas en los pisos del edificio (5 pisos de 4 m de alto)
    for (let floor = 0; floor < 5; floor++) {
      const floorY = roofY + 12 + floor * ((groundY - roofY - 20) / 5);
      for (let col = 0; col < 2; col++) {
        const winX = 18 + col * 32;
        ctx.fillStyle = (floor + col) % 2 === 0 ? 'rgba(253, 224, 71, 0.45)' : 'rgba(30, 41, 59, 0.8)';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(winX, floorY, 18, 22, 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Cota de altura del edificio (20 m)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(12, groundY);
    ctx.lineTo(12, roofY);
    ctx.stroke();

    // Flechas de cota
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(12, groundY);
    ctx.lineTo(9, groundY - 6);
    ctx.lineTo(15, groundY - 6);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(12, roofY);
    ctx.lineTo(9, roofY + 6);
    ctx.lineTo(15, roofY + 6);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.translate(22, (roofY + groundY) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = 'bold 11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('h = 20 m (Altura Edificio)', 0, 0);
    ctx.restore();

    // 3. Personaje que lanza en la cornisa del edificio
    const throwerX = buildingWidthPx - 4;
    const throwerY = roofY - 7;

    // Silueta del lanzador
    ctx.fillStyle = '#f8fafc';
    // Cabeza
    ctx.beginPath();
    ctx.arc(throwerX - 4, throwerY - 20, 4, 0, Math.PI * 2);
    ctx.fill();
    // Torso inclinado
    ctx.strokeStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(throwerX - 4, throwerY - 16);
    ctx.lineTo(throwerX - 2, throwerY - 6);
    // Brazo extendido hacia adelante
    ctx.moveTo(throwerX - 4, throwerY - 14);
    ctx.lineTo(throwerX + 6, throwerY - 16);
    // Piernas
    ctx.moveTo(throwerX - 2, throwerY - 6);
    ctx.lineTo(throwerX - 6, throwerY);
    ctx.moveTo(throwerX - 2, throwerY - 6);
    ctx.lineTo(throwerX + 2, throwerY);
    ctx.stroke();

    // 4. Marca de Diana / Impacto en el Suelo a x = 6 m
    const targetCanvasX = toCanvasX(targetX);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(targetCanvasX, groundY, 14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(targetCanvasX, groundY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Banderola de llamada en x = 6 m
    ctx.strokeStyle = isDark ? '#f87171' : '#dc2626';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(targetCanvasX, groundY);
    ctx.lineTo(targetCanvasX, groundY - 32);
    ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(targetCanvasX, groundY - 32);
    ctx.lineTo(targetCanvasX + 16, groundY - 26);
    ctx.lineTo(targetCanvasX, groundY - 20);
    ctx.closePath();
    ctx.fill();

    ctx.font = 'bold 10px monospace';
    ctx.fillStyle = isDark ? '#fca5a5' : '#dc2626';
    ctx.textAlign = 'center';
    ctx.fillText('Impacto x = 6 m', targetCanvasX, groundY - 36);

    // 5. Trayectorias teóricas (Punteadas)
    // Curva del Caso Actual
    ctx.strokeStyle = activeCase === 'case1' ? 'rgba(56, 189, 248, 0.7)' : 'rgba(251, 191, 36, 0.7)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let simT = 0; simT <= currentTImpact; simT += 0.02) {
      const px = currentCase.v0x * simT;
      const py = Math.max(0, h0 + currentCase.v0y * simT - 0.5 * g * simT * simT);
      const cx = toCanvasX(px);
      const cy = toCanvasY(py);
      if (simT === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // 6. Estela de la piedra en vuelo
    ctx.strokeStyle = activeCase === 'case1' ? '#38bdf8' : '#fbbf24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let simT = 0; simT <= t; simT += 0.02) {
      const px = currentCase.v0x * simT;
      const py = Math.max(0, h0 + currentCase.v0y * simT - 0.5 * g * simT * simT);
      const cx = toCanvasX(px);
      const cy = toCanvasY(py);
      if (simT === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    // 7. La Piedra Arrojada
    const ballCanvasX = toCanvasX(currentX);
    const ballCanvasY = toCanvasY(currentY);

    // Sombra proyectada en el suelo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(ballCanvasX, groundY, 7, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Piedra metálica/rocosa con sombreado esférico
    const stoneGrad = ctx.createRadialGradient(
      ballCanvasX - 2,
      ballCanvasY - 2,
      1,
      ballCanvasX,
      ballCanvasY,
      6
    );
    stoneGrad.addColorStop(0, '#f8fafc');
    stoneGrad.addColorStop(0.5, '#94a3b8');
    stoneGrad.addColorStop(1, '#334155');

    ctx.fillStyle = stoneGrad;
    ctx.beginPath();
    ctx.arc(ballCanvasX, ballCanvasY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 8. Vectores Velocidad Instantánea (v, vx, vy)
    const vScale = 2.2;
    const arrowX = ballCanvasX + currentVx * vScale;
    const arrowY = ballCanvasY - currentVy * scaleY * 0.12;

    // Componente vx (horizontal cian)
    ctx.strokeStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ballCanvasX, ballCanvasY);
    ctx.lineTo(ballCanvasX + currentVx * vScale * 1.5, ballCanvasY);
    ctx.stroke();

    // Componente vy (vertical magenta)
    ctx.strokeStyle = '#f43f5e';
    ctx.beginPath();
    ctx.moveTo(ballCanvasX, ballCanvasY);
    ctx.lineTo(ballCanvasX, ballCanvasY - currentVy * scaleY * 0.12);
    ctx.stroke();

    // Vector v total resultante (verde esmeralda o ámbar)
    ctx.strokeStyle = isDark ? '#34d399' : '#047857';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(ballCanvasX, ballCanvasY);
    ctx.lineTo(ballCanvasX + currentVx * vScale * 1.5, ballCanvasY - currentVy * scaleY * 0.12);
    ctx.stroke();

    // Etiqueta flotante con coordenadas y velocidad
    ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(ballCanvasX + 12, ballCanvasY - 32, 115, 34, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 9px monospace';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0284c7';
    ctx.textAlign = 'left';
    ctx.fillText(`x=${currentX.toFixed(2)}m  y=${currentY.toFixed(2)}m`, ballCanvasX + 16, ballCanvasY - 20);
    ctx.fillStyle = isDark ? '#34d399' : '#047857';
    ctx.fillText(`v=${currentV.toFixed(2)} m/s (${currentAngleDeg.toFixed(1)}°)`, ballCanvasX + 16, ballCanvasY - 8);

    // Si ha impactado: efecto de impacto / polvo
    if (t >= currentTImpact) {
      ctx.strokeStyle = isDark ? '#fbbf24' : '#b45309';
      ctx.lineWidth = 2;
      for (let angle = 0; angle < Math.PI; angle += Math.PI / 4) {
        ctx.beginPath();
        ctx.moveTo(targetCanvasX, groundY);
        ctx.lineTo(targetCanvasX + 14 * Math.cos(angle), groundY - 14 * Math.sin(angle));
        ctx.stroke();
      }
    }

  }, [t, activeCase, activeTab, currentCase, currentTImpact, currentX, currentY, currentV, currentAngleDeg, currentVx, currentVy, h0, targetX, g, isDark, resizeTick]);

  // Datos para gráficos cinemáticos
  const trajectoryPlotData: StepGraphConfig = {
    title: 'Trayectoria Espacial y(x) en el Plano Vertical',
    xLabel: 'x (m)',
    yLabel: 'y (m)',
    tMin: 0,
    tMax: 7,
    yMin: 0,
    yMax: 22,
    curves: [
      {
        id: 'caso1',
        name: 'Caso 1: Tiro Horizontal (v₀ = 3 m/s, t = 2 s)',
        color: '#38bdf8',
        fn: (x: number) => (x <= 6 ? 20 - (5 / 9) * x * x : NaN),
        katexFormula: 'y_1(x) = 20 - \\frac{5}{9}x^2',
      },
      {
        id: 'caso2',
        name: 'Caso 2: Tiro Forzado (v₀ = 16,15 m/s, t = 1 s)',
        color: '#fbbf24',
        fn: (x: number) => (x <= 6 ? Math.max(0, 20 - 2.5 * x - (5 / 36) * x * x) : NaN),
        katexFormula: 'y_2(x) = 20 - 2{,}5x - \\frac{5}{36}x^2',
      },
    ],
    keyPoints: [
      {
        t: 0,
        val: 20,
        label: 'Azotea (0, 20 m)',
        color: '#a855f7',
        katexCoords: '(0\\text{ m}, 20\\text{ m})',
      },
      {
        t: 6,
        val: 0,
        label: 'Impacto Común (6 m, 0 m)',
        color: '#ef4444',
        katexCoords: '(6\\text{ m}, 0\\text{ m})',
      },
    ],
  };

  const positionPlotData: StepGraphConfig = {
    title: 'Evolución Temporal de Altura y(t) y Alcance x(t)',
    xLabel: 't (s)',
    yLabel: 'Posición (m)',
    tMin: 0,
    tMax: 2.2,
    yMin: 0,
    yMax: 22,
    curves: [
      {
        id: 'y1',
        name: 'y₁(t) Tiro Horizontal: 20 - 5t²',
        color: '#38bdf8',
        fn: (time: number) => (time <= 2.0 ? 20 - 5 * time * time : NaN),
        katexFormula: 'y_1(t) = 20 - 5t^2',
      },
      {
        id: 'y2',
        name: 'y₂(t) Tiro Forzado: 20 - 15t - 5t²',
        color: '#fbbf24',
        fn: (time: number) => (time <= 1.0 ? 20 - 15 * time - 5 * time * time : NaN),
        katexFormula: 'y_2(t) = 20 - 15t - 5t^2',
      },
      {
        id: 'x1',
        name: 'x₁(t) = 3t (Horizontal)',
        color: '#34d399',
        fn: (time: number) => (time <= 2.0 ? 3 * time : NaN),
        katexFormula: 'x_1(t) = 3t',
      },
      {
        id: 'x2',
        name: 'x₂(t) = 6t (Forzado)',
        color: '#f43f5e',
        fn: (time: number) => (time <= 1.0 ? 6 * time : NaN),
        katexFormula: 'x_2(t) = 6t',
      },
    ],
    keyPoints: [
      { t: 1.0, val: 0, label: 'Impacto Caso 2 (t = 1 s)', color: '#fbbf24', katexCoords: '(1\\text{ s}, 0\\text{ m})' },
      { t: 2.0, val: 0, label: 'Impacto Caso 1 (t = 2 s)', color: '#38bdf8', katexCoords: '(2\\text{ s}, 0\\text{ m})' },
    ],
  };

  const velocityPlotData: StepGraphConfig = {
    title: 'Evolución de Velocidad Vertical vy(t) y Módulo |v(t)|',
    xLabel: 't (s)',
    yLabel: 'v (m/s)',
    tMin: 0,
    tMax: 2.2,
    yMin: -28,
    yMax: 28,
    curves: [
      {
        id: 'vy1',
        name: 'vy₁(t) = -10t (Caso 1)',
        color: '#38bdf8',
        fn: (time: number) => (time <= 2.0 ? -10 * time : NaN),
        katexFormula: 'v_{y1}(t) = -10t',
      },
      {
        id: 'vy2',
        name: 'vy₂(t) = -15 - 10t (Caso 2)',
        color: '#fbbf24',
        fn: (time: number) => (time <= 1.0 ? -15 - 10 * time : NaN),
        katexFormula: 'v_{y2}(t) = -15 - 10t',
      },
      {
        id: 'modv1',
        name: '|v₁|(t) = √(3² + (-10t)²)',
        color: '#34d399',
        fn: (time: number) => (time <= 2.0 ? Math.sqrt(9 + 100 * time * time) : NaN),
        katexFormula: '|v_1(t)|',
      },
      {
        id: 'modv2',
        name: '|v₂|(t) = √(6² + (-15 - 10t)²)',
        color: '#ec4899',
        fn: (time: number) => (time <= 1.0 ? Math.sqrt(36 + Math.pow(-15 - 10 * time, 2)) : NaN),
        katexFormula: '|v_2(t)|',
      },
    ],
    keyPoints: [
      { t: 1.0, val: -25, label: 'vy Impacto 2 (-25 m/s)', color: '#fbbf24', katexCoords: '(1\\text{ s}, -25\\text{ m/s})' },
      { t: 2.0, val: -20, label: 'vy Impacto 1 (-20 m/s)', color: '#38bdf8', katexCoords: '(2\\text{ s}, -20\\text{ m/s})' },
    ],
  };
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070b16] overflow-hidden shadow-2xl">
      {/* Cabecera interactiva */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-200 dark:border-slate-800/80 px-4 py-3 bg-slate-50/90 dark:bg-[#0a0f20]/90 backdrop-blur-sm gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Building2 className="w-5 h-5 text-sky-700 dark:text-cyan-400" />
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
            Simulador 1:1 - Lanzamiento desde Edificio (Cinemática en 2D)
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 dark:bg-cyan-950/80 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 dark:border-cyan-800/60">
            h = 20 m | x = 6 m
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveTab('scenario')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'scenario'
                ? 'bg-cyan-500/20 text-sky-700 dark:text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/50'
            }`}
          >
            🏢 Escenario 1:1
          </button>
          <button
            onClick={() => setActiveTab('trajectory')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'trajectory'
                ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/50'
            }`}
          >
            📈 Trayectoria y(x)
          </button>
          <button
            onClick={() => setActiveTab('positions')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'positions'
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/50'
            }`}
          >
            📉 Posiciones y(t), x(t)
          </button>
          <button
            onClick={() => setActiveTab('velocities')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'velocities'
                ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/50'
            }`}
          >
            ⚡ Velocidades v(t)
          </button>
        </div>
      </div>

      {/* Selector de Modo / Inciso */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 bg-slate-50 dark:bg-[#050914] border-b border-slate-200 dark:border-slate-800/60 transition-colors duration-300">
        <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">Configuración de Tiro:</span>
        <button
          onClick={() => handleCaseChange('case1')}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
            activeCase === 'case1'
              ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20'
              : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-transparent'
          }`}
        >
          🎯 Caso 1: Tiro Horizontal (t = 2 s, v₀ = 3 m/s)
        </button>
        <button
          onClick={() => handleCaseChange('case2')}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
            activeCase === 'case2'
              ? 'bg-amber-400 text-slate-950 font-bold shadow-md shadow-amber-400/20'
              : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-transparent'
          }`}
        >
          🚀 Caso 2: Tiro Forzado Inclinado (t = 1 s, v₀ = 16,15 m/s, -68,2°)
        </button>
      </div>

      {/* Contenido Visual */}
      {activeTab === 'scenario' && (
        <div className="relative w-full h-[440px] sm:h-[500px] bg-slate-50 dark:bg-[#050811] transition-colors duration-300">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
      )}

      {activeTab === 'trajectory' && (
        <div className="p-4 bg-slate-50 dark:bg-[#050811] transition-colors duration-300">
          <KinematicGraphPlot config={trajectoryPlotData} />
        </div>
      )}

      {activeTab === 'positions' && (
        <div className="p-4 bg-slate-50 dark:bg-[#050811] transition-colors duration-300">
          <KinematicGraphPlot config={positionPlotData} />
        </div>
      )}

      {activeTab === 'velocities' && (
        <div className="p-4 bg-slate-50 dark:bg-[#050811] transition-colors duration-300">
          <KinematicGraphPlot config={velocityPlotData} />
        </div>
      )}

      {/* Barra de Controles y Telemetría */}
      <div className="p-4 bg-slate-50 dark:bg-[#090e1d] border-t border-slate-200 dark:border-slate-800 space-y-3 transition-colors duration-300">
        {/* Slider de tiempo interactivo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white transition-all shadow-md shadow-cyan-600/20"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setT(0);
            }}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all"
            title="Reiniciar"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <input
            type="range"
            min="0"
            max={currentTImpact}
            step="0.01"
            value={t}
            onChange={(e) => {
              setIsPlaying(false);
              setT(parseFloat(e.target.value));
            }}
            className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-xs font-mono font-bold text-sky-700 dark:text-cyan-300 w-16 text-right">
            {t.toFixed(2)} / {currentTImpact.toFixed(2)} s
          </span>
        </div>

        {/* Botones de salto a eventos clave */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200 dark:border-slate-800/60">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setIsPlaying(false);
                setT(0);
              }}
              className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium"
            >
              Salida (t = 0 s)
            </button>
            <button
              onClick={() => {
                setIsPlaying(false);
                setT(currentTImpact / 2);
              }}
              className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium"
            >
              Mitad de Vuelo (t = {(currentTImpact / 2).toFixed(2)} s)
            </button>
            <button
              onClick={() => {
                setIsPlaying(false);
                setT(currentTImpact);
              }}
              className="px-2.5 py-1 rounded bg-rose-950/80 hover:bg-rose-900/80 text-rose-700 dark:text-rose-300 border border-rose-800/60 text-xs font-medium"
            >
              🎯 Impacto Suelo (t = {currentTImpact.toFixed(2)} s, x = 6 m)
            </button>
          </div>

          {/* Telemetría en tiempo real */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <div className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              x: <span className="text-sky-700 dark:text-cyan-400 font-bold">{currentX.toFixed(2)} m</span>
            </div>
            <div className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              y: <span className="text-sky-700 dark:text-cyan-400 font-bold">{currentY.toFixed(2)} m</span>
            </div>
            <div className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              vx: <span className="text-emerald-700 dark:text-emerald-400 font-bold">{currentVx.toFixed(2)} m/s</span>
            </div>
            <div className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              vy: <span className="text-rose-700 dark:text-rose-400 font-bold">{currentVy.toFixed(2)} m/s</span>
            </div>
            <div className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              |v|: <span className="text-amber-700 dark:text-amber-400 font-bold">{currentV.toFixed(2)} m/s</span> ({currentAngleDeg.toFixed(1)}°)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
