import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { RotateCcw, Play, Pause, Sparkles, Sliders } from 'lucide-react';
import { useCanvasThemeResize } from '@/hooks/useCanvasThemeResize';
import type { Am1MathLabSimulationConfig } from '@/types/am1_sims';
import {
  compileAm1Expr,
  numericDerivative,
  trapezoidalIntegral,
} from '@/utils/am1MathEval';

interface MathFunctionLabCanvasProps {
  config: Am1MathLabSimulationConfig;
}

interface Box2D {
  x: number;
  y: number;
  w: number;
  h: number;
}

const DEFAULT_PALETTE_DARK = ['#38bdf8', '#fbbf24', '#34d399', '#f472b6', '#a78bfa'];
const DEFAULT_PALETTE_LIGHT = ['#0066cc', '#d97706', '#059669', '#db2777', '#7c3aed'];

function adaptColor(hex: string | undefined, isDark: boolean, idx: number): string {
  if (!hex) {
    return (isDark ? DEFAULT_PALETTE_DARK : DEFAULT_PALETTE_LIGHT)[idx % DEFAULT_PALETTE_DARK.length];
  }
  if (isDark) return hex;
  const low = hex.toLowerCase();
  if (low === '#facc15' || low === '#fde047' || low === '#fbbf24') return '#b45309';
  if (low === '#34d399' || low === '#4ade80') return '#047857';
  if (low === '#38bdf8' || low === '#22d3ee' || low === '#60a5fa') return '#0369a1';
  if (low === '#f87171' || low === '#fb7185') return '#be123c';
  if (low === '#f472b6') return '#be185d';
  if (low === '#ffffff' || low === '#f8fafc' || low === '#e2e8f0') return '#0f172a';
  return hex;
}

function getNiceStep(span: number, targetTicks = 6): number {
  if (!Number.isFinite(span) || span <= 0) return 1;
  const rawStep = span / targetTicks;
  const power = Math.floor(Math.log10(rawStep));
  const magnitude = Math.pow(10, power);
  const norm = rawStep / magnitude;
  let nice = 1;
  if (norm > 1.5 && norm <= 3.5) nice = 2;
  else if (norm > 3.5 && norm <= 7.5) nice = 5;
  else if (norm > 7.5) nice = 10;
  return nice * magnitude;
}

function formatNum(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '∄';
  if (Math.abs(val) < 1e-9) return '0';
  if (Math.abs(val) >= 10000) return val.toExponential(1);
  const fixed = Number(val.toFixed(decimals));
  return Number.isInteger(fixed) ? `${fixed}` : `${fixed}`;
}

function boxesOverlap(a: Box2D, b: Box2D, gap = 5): boolean {
  return (
    a.x < b.x + b.w + gap &&
    b.x < a.x + a.w + gap &&
    a.y < b.y + b.h + gap &&
    b.y < a.y + a.h + gap
  );
}

function fitsBounds(b: Box2D, W: number, H: number, pad = 6): boolean {
  return b.x >= pad && b.y >= pad && b.x + b.w <= W - pad && b.y + b.h <= H - pad;
}

const MODE_LABELS: Record<Am1MathLabSimulationConfig['mode'], string> = {
  'function-study': 'Estudio de Función',
  'limit-explorer': 'Explorador de Límite ε-δ',
  'tangent-derivative': 'Recta Tangente & Teoremas',
  'taylor-approx': 'Polinomio de Taylor',
  'area-integral': 'Integral Definida & Área',
  'parametric-polar': 'Curva Paramétrica / Polar',
  'sequence-series': 'Sucesiones & Series',
};

export const MathFunctionLabCanvas: React.FC<MathFunctionLabCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark: hookDark, resizeTick } = useCanvasThemeResize(canvasRef);
  const [domDark, setDomDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : hookDark
  );

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const sync = () => setDomDark(document.documentElement.classList.contains('dark'));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  const isDark = hookDark || domDark;

  const [xMin, xMax] = useMemo<[number, number]>(() => {
    const a = Number.isFinite(config.xRange?.[0]) ? config.xRange[0] : -5;
    const b = Number.isFinite(config.xRange?.[1]) ? config.xRange[1] : 5;
    return a < b ? [a, b] : [-5, 5];
  }, [config.xRange]);

  const [yMin, yMax] = useMemo<[number, number]>(() => {
    const a = Number.isFinite(config.yRange?.[0]) ? config.yRange[0] : -5;
    const b = Number.isFinite(config.yRange?.[1]) ? config.yRange[1] : 5;
    return a < b ? [a, b] : [-5, 5];
  }, [config.yRange]);

  const defaultProbeX = useMemo(() => {
    if (config.probeInitial !== undefined && Number.isFinite(config.probeInitial)) {
      return config.probeInitial;
    }
    if (config.mode === 'limit-explorer' && config.limitConfig) {
      return config.limitConfig.x0;
    }
    if (config.mode === 'tangent-derivative' && config.derivativeConfig) {
      return config.derivativeConfig.x0;
    }
    if (config.mode === 'taylor-approx' && config.taylorConfig) {
      return config.taylorConfig.x0;
    }
    return Number(((xMin + xMax) / 2).toFixed(2));
  }, [config, xMin, xMax]);

  const [probeX, setProbeX] = useState<number>(defaultProbeX);
  const [taylorDegree, setTaylorDegree] = useState<number>(
    config.taylorConfig?.initialDegree ?? Math.min(3, config.taylorConfig?.maxDegree ?? 3)
  );
  const [deltaVal, setDeltaVal] = useState<number>(config.limitConfig?.deltaInitial ?? 0.4);
  const [secantH, setSecantH] = useState<number>(config.derivativeConfig?.secantHInitial ?? 1.0);
  const [areaUpperB, setAreaUpperB] = useState<number>(
    config.shadedRegion?.interactiveUpperSlider?.initial ?? config.shadedRegion?.xMax ?? xMax
  );
  const [paramT, setParamT] = useState<number>(
    config.parametricConfig?.initialT ?? config.parametricConfig?.tRange?.[0] ?? 0
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [seqN, setSeqN] = useState<number>(
    config.sequenceSeriesConfig?.initialN ?? config.sequenceSeriesConfig?.nMax ?? 12
  );
  const [constC, setConstC] = useState<number>(config.constantCConfig?.initial ?? 0);
  const [isDraggingCanvas, setIsDraggingCanvas] = useState<boolean>(false);

  // Reset all interactive states when exercise/config changes
  useEffect(() => {
    setProbeX(defaultProbeX);
    setTaylorDegree(
      config.taylorConfig?.initialDegree ?? Math.min(3, config.taylorConfig?.maxDegree ?? 3)
    );
    setDeltaVal(config.limitConfig?.deltaInitial ?? 0.4);
    setSecantH(config.derivativeConfig?.secantHInitial ?? 1.0);
    setAreaUpperB(
      config.shadedRegion?.interactiveUpperSlider?.initial ?? config.shadedRegion?.xMax ?? xMax
    );
    setParamT(config.parametricConfig?.initialT ?? config.parametricConfig?.tRange?.[0] ?? 0);
    setIsPlaying(false);
    setSeqN(config.sequenceSeriesConfig?.initialN ?? config.sequenceSeriesConfig?.nMax ?? 12);
    setConstC(config.constantCConfig?.initial ?? 0);
  }, [config, defaultProbeX, xMax]);

  const handleReset = () => {
    setProbeX(defaultProbeX);
    setTaylorDegree(
      config.taylorConfig?.initialDegree ?? Math.min(3, config.taylorConfig?.maxDegree ?? 3)
    );
    setDeltaVal(config.limitConfig?.deltaInitial ?? 0.4);
    setSecantH(config.derivativeConfig?.secantHInitial ?? 1.0);
    setAreaUpperB(
      config.shadedRegion?.interactiveUpperSlider?.initial ?? config.shadedRegion?.xMax ?? xMax
    );
    setParamT(config.parametricConfig?.initialT ?? config.parametricConfig?.tRange?.[0] ?? 0);
    setIsPlaying(false);
    setSeqN(config.sequenceSeriesConfig?.initialN ?? config.sequenceSeriesConfig?.nMax ?? 12);
    setConstC(config.constantCConfig?.initial ?? 0);
  };

  // Parametric / Polar animation playback
  useEffect(() => {
    if (!isPlaying || config.mode !== 'parametric-polar' || !config.parametricConfig) return;
    const [t0, t1] = config.parametricConfig.tRange;
    const span = Math.max(0.01, t1 - t0);
    let rafId = 0;
    let lastTs: number | null = null;
    const step = (ts: number) => {
      if (lastTs !== null) {
        const dt = (ts - lastTs) / 1000;
        setParamT((prev) => {
          const next = prev + dt * (span / 6);
          return next > t1 ? t0 : next;
        });
      }
      lastTs = ts;
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, config]);

  // Pre-compile primary expressions
  const compiledCurves = useMemo(() => {
    return (config.curves || []).map((c) => ({
      ...c,
      fn: compileAm1Expr(c.expr),
    }));
  }, [config.curves]);

  const primaryExprFn = useMemo(() => {
    if (config.limitConfig?.expr) return compileAm1Expr(config.limitConfig.expr);
    if (config.derivativeConfig?.expr) return compileAm1Expr(config.derivativeConfig.expr);
    if (config.taylorConfig?.targetExpr) return compileAm1Expr(config.taylorConfig.targetExpr);
    if (compiledCurves.length > 0) return compiledCurves[0].fn;
    return null;
  }, [config, compiledCurves]);

  // Scrub probeX on pointer interaction for Cartesian modes
  const updateProbeFromClientX = useCallback(
    (clientX: number) => {
      if (config.mode === 'parametric-polar' || config.mode === 'sequence-series') return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const padL = rect.width < 430 ? 44 : 54;
      const padR = rect.width < 430 ? 16 : 24;
      const plotW = Math.max(1, rect.width - padL - padR);
      const frac = Math.max(0, Math.min(1, (clientX - rect.left - padL) / plotW));
      const nextX = xMin + frac * (xMax - xMin);
      setProbeX(Number(nextX.toFixed(2)));
    },
    [config.mode, xMin, xMax]
  );

  // Compute live telemetry values for display below canvas
  const telemetry = useMemo(() => {
    if (config.mode === 'taylor-approx' && config.taylorConfig) {
      const targetFn = compileAm1Expr(config.taylorConfig.targetExpr);
      const polyEntry = config.taylorConfig.polyExprs?.find((p) => p.degree === taylorDegree);
      const polyFn = polyEntry ? compileAm1Expr(polyEntry.expr) : null;
      const fx = targetFn({ x: probeX, C: constC });
      const px = polyFn ? polyFn({ x: probeX, C: constC }) : NaN;
      const err = Number.isFinite(fx) && Number.isFinite(px) ? Math.abs(fx - px) : NaN;
      return { fx, px, err };
    }
    if (config.mode === 'area-integral' && config.shadedRegion) {
      const uFn = compileAm1Expr(config.shadedRegion.upperExpr);
      const lFn = config.shadedRegion.lowerExpr ? compileAm1Expr(config.shadedRegion.lowerExpr) : null;
      const areaVal = trapezoidalIntegral(
        (x) => uFn({ x, C: constC }),
        lFn ? (x) => lFn({ x, C: constC }) : null,
        config.shadedRegion.xMin,
        areaUpperB
      );
      return { areaVal };
    }
    if (config.mode === 'tangent-derivative' && config.derivativeConfig) {
      const dFn = compileAm1Expr(config.derivativeConfig.expr);
      const fx = dFn({ x: probeX, C: constC });
      const dfx = numericDerivative((x) => dFn({ x, C: constC }), probeX);
      const x2 = probeX + secantH;
      const f2 = dFn({ x: x2, C: constC });
      const secSlope =
        Math.abs(secantH) > 1e-6 && Number.isFinite(fx) && Number.isFinite(f2)
          ? (f2 - fx) / secantH
          : NaN;
      return { fx, dfx, secSlope };
    }
    if (config.mode === 'limit-explorer' && config.limitConfig) {
      const lFn = primaryExprFn;
      const x0 = config.limitConfig.x0;
      const fProbe = lFn ? lFn({ x: probeX, C: constC }) : NaN;
      const fLeft = lFn ? lFn({ x: x0 - deltaVal, C: constC }) : NaN;
      const fRight = lFn ? lFn({ x: x0 + deltaVal, C: constC }) : NaN;
      return { fProbe, fLeft, fRight };
    }
    if (config.mode === 'parametric-polar' && config.parametricConfig) {
      const pc = config.parametricConfig;
      if (pc.kind === 'polar' && pc.rExpr) {
        const rFn = compileAm1Expr(pc.rExpr);
        const r = rFn({ t: paramT, x: paramT, C: constC });
        return {
          px: Number.isFinite(r) ? r * Math.cos(paramT) : NaN,
          py: Number.isFinite(r) ? r * Math.sin(paramT) : NaN,
          rVal: r,
        };
      }
      const xFn = compileAm1Expr(pc.xExpr || 't');
      const yFn = compileAm1Expr(pc.yExpr || 't');
      return {
        px: xFn({ t: paramT, x: paramT, C: constC }),
        py: yFn({ t: paramT, x: paramT, C: constC }),
        rVal: NaN,
      };
    }
    if (config.mode === 'sequence-series' && config.sequenceSeriesConfig) {
      const sc = config.sequenceSeriesConfig;
      const termFn = compileAm1Expr(sc.termExpr);
      const pSumFn = sc.partialSumExpr ? compileAm1Expr(sc.partialSumExpr) : null;
      const nMin = sc.nMin ?? 1;
      let sum = 0;
      let lastTerm = NaN;
      for (let k = nMin; k <= seqN; k++) {
        const ak = termFn({ n: k, x: probeX, C: constC });
        if (Number.isFinite(ak)) {
          sum += ak;
          lastTerm = ak;
        }
      }
      const sn = pSumFn ? pSumFn({ n: seqN, x: probeX, C: constC }) : sum;
      return { an: lastTerm, sn };
    }
    // function-study
    const fx = primaryExprFn ? primaryExprFn({ x: probeX, C: constC }) : NaN;
    return { fx };
  }, [config, probeX, taylorDegree, deltaVal, secantH, areaUpperB, paramT, seqN, constC, primaryExprFn]);

  // Main HiDPI canvas render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const W = Math.max(240, Math.round(rect.width));
    const H = Math.max(260, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Palette
    const bg = isDark ? '#100e0c' : '#f8fafc';
    const gridColor = isDark ? 'rgba(216, 195, 173, 0.08)' : 'rgba(15, 23, 42, 0.07)';
    const axisColor = isDark ? 'rgba(216, 195, 173, 0.45)' : 'rgba(51, 65, 85, 0.55)';
    const tickColor = isDark ? '#a08e7a' : '#475569';
    const pillBg = isDark ? 'rgba(29, 27, 25, 0.94)' : 'rgba(255, 255, 255, 0.94)';
    const accent = isDark ? '#fbbf24' : '#0066cc';
    const green = isDark ? '#34d399' : '#059669';
    const rose = isDark ? '#fb7185' : '#e11d48';

    // Full canvas clear/fill (resets canvasLayoutGuard frame)
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const isNarrow = W < 430;
    const padL = isNarrow ? 44 : 54;
    const padR = isNarrow ? 16 : 24;
    const padT = 22;
    const padB = isNarrow ? 34 : 38;
    const plotW = Math.max(40, W - padL - padR);
    const plotH = Math.max(40, H - padT - padB);

    const seqCfg = config.sequenceSeriesConfig;
    const effectiveXMin =
      config.mode === 'sequence-series' && seqCfg && seqCfg.kind !== 'power-series'
        ? (seqCfg.nMin ?? 1) - 0.5
        : xMin;
    const effectiveXMax =
      config.mode === 'sequence-series' && seqCfg && seqCfg.kind !== 'power-series'
        ? Math.max(seqN + 1, seqCfg.nMax ?? 15) + 0.5
        : xMax;

    const toPxX = (wx: number) => padL + ((wx - effectiveXMin) / (effectiveXMax - effectiveXMin)) * plotW;
    const toPxY = (wy: number) => padT + ((yMax - wy) / (yMax - yMin)) * plotH;

    const placedBoxes: Box2D[] = [];
    const registerBox = (b: Box2D) => placedBoxes.push(b);

    // Draw grid lines
    const xStep = getNiceStep(effectiveXMax - effectiveXMin, isNarrow ? 4 : 7);
    const yStep = getNiceStep(yMax - yMin, isNarrow ? 4 : 6);

    ctx.lineWidth = 1;
    ctx.strokeStyle = gridColor;

    const firstXTick = Math.ceil(effectiveXMin / xStep) * xStep;
    for (let tx = firstXTick; tx <= effectiveXMax + xStep * 1e-6; tx += xStep) {
      const px = toPxX(tx);
      if (px < padL - 1 || px > W - padR + 1) continue;
      ctx.beginPath();
      ctx.moveTo(px, padT);
      ctx.lineTo(px, H - padB);
      ctx.stroke();
    }

    const firstYTick = Math.ceil(yMin / yStep) * yStep;
    for (let ty = firstYTick; ty <= yMax + yStep * 1e-6; ty += yStep) {
      const py = toPxY(ty);
      if (py < padT - 1 || py > H - padB + 1) continue;
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(W - padR, py);
      ctx.stroke();
    }

    // Plot border frame (subtle)
    ctx.strokeStyle = isDark ? 'rgba(55, 52, 50, 0.7)' : 'rgba(203, 213, 225, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, H - padB);
    ctx.lineTo(W - padR, H - padB);
    ctx.stroke();

    // Main Cartesian axes if inside plot
    const zeroX = toPxX(0);
    const zeroY = toPxY(0);
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1.4;
    if (zeroX >= padL && zeroX <= W - padR) {
      ctx.beginPath();
      ctx.moveTo(zeroX, padT);
      ctx.lineTo(zeroX, H - padB);
      ctx.stroke();
    }
    if (zeroY >= padT && zeroY <= H - padB) {
      ctx.beginPath();
      ctx.moveTo(padL, zeroY);
      ctx.lineTo(W - padR, zeroY);
      ctx.stroke();
    }

    // Tick labels (strict collision-free against edges & previously drawn ticks)
    ctx.font = `500 ${isNarrow ? 10 : 11}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillStyle = tickColor;

    // X-axis tick labels along bottom of plot
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const xTickY = H - padB + 6;
    for (let tx = firstXTick; tx <= effectiveXMax + xStep * 1e-6; tx += xStep) {
      const px = toPxX(tx);
      if (px < padL + 6 || px > W - padR - 6) continue;
      const lbl = formatNum(tx, 2);
      const tw = ctx.measureText(lbl).width;
      const box: Box2D = { x: px - tw / 2, y: xTickY, w: tw, h: 12 };
      if (!fitsBounds(box, W, H, 4)) continue;
      if (placedBoxes.some((b) => boxesOverlap(box, b, 6))) continue;
      ctx.fillText(lbl, px, xTickY);
      registerBox(box);
    }

    // Y-axis tick labels along left of plot
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const yTickX = padL - 7;
    for (let ty = firstYTick; ty <= yMax + yStep * 1e-6; ty += yStep) {
      const py = toPxY(ty);
      if (py < padT + 4 || py > H - padB - 4) continue;
      const lbl = formatNum(ty, 2);
      const tw = ctx.measureText(lbl).width;
      const box: Box2D = { x: yTickX - tw, y: py - 6, w: tw, h: 12 };
      if (!fitsBounds(box, W, H, 4)) continue;
      if (placedBoxes.some((b) => boxesOverlap(box, b, 4))) continue;
      ctx.fillText(lbl, yTickX, py);
      registerBox(box);
    }

    // Axis labels
    const xAxisTitle = (config.xLabel || (config.mode === 'sequence-series' ? 'n' : 'x')).replace(/_/g, '');
    const yAxisTitle = (config.yLabel || 'y').replace(/_/g, '');
    ctx.font = `700 ${isNarrow ? 10 : 11}px system-ui, sans-serif`;
    ctx.fillStyle = isDark ? '#d8c3ad' : '#334155';

    // Put xAxisTitle at bottom-right if it doesn't collide
    const xTitleW = ctx.measureText(xAxisTitle).width;
    const xTitleBox: Box2D = { x: W - padR - xTitleW, y: H - padB - 16, w: xTitleW, h: 12 };
    if (fitsBounds(xTitleBox, W, H, 4) && !placedBoxes.some((b) => boxesOverlap(xTitleBox, b, 4))) {
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(xAxisTitle, W - padR, H - padB - 16);
      registerBox(xTitleBox);
    }

    const yTitleW = ctx.measureText(yAxisTitle).width;
    const yTitleBox: Box2D = { x: padL + 6, y: padT + 2, w: yTitleW, h: 12 };
    if (fitsBounds(yTitleBox, W, H, 4) && !placedBoxes.some((b) => boxesOverlap(yTitleBox, b, 4))) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(yAxisTitle, padL + 6, padT + 2);
      registerBox(yTitleBox);
    }

    // Helper: clip drawing strictly inside plot region for curves/shading/asymptotes
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL + plotW, padT);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.lineTo(padL, padT + plotH);
    ctx.closePath();
    ctx.clip();

    const jumpThreshold = 1.5 * (yMax - yMin);

    const drawSampledCurve = (
      evalFn: (x: number) => number,
      color: string,
      dashed = false,
      lineWidth = 2.3,
      domain?: [number, number]
    ) => {
      const dMin = domain ? Math.max(effectiveXMin, domain[0]) : effectiveXMin;
      const dMax = domain ? Math.min(effectiveXMax, domain[1]) : effectiveXMax;
      if (dMax <= dMin) return;

      const samples = Math.max(220, Math.round(plotW * 1.4));
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (dashed) ctx.setLineDash([6, 5]);

      let drawing = false;
      let prevYVal = NaN;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const wx = dMin + (i / samples) * (dMax - dMin);
        const wy = evalFn(wx);
        if (!Number.isFinite(wy)) {
          if (drawing) {
            ctx.stroke();
            ctx.beginPath();
            drawing = false;
          }
          prevYVal = NaN;
          continue;
        }
        if (drawing && Number.isFinite(prevYVal) && Math.abs(wy - prevYVal) > jumpThreshold) {
          ctx.stroke();
          ctx.beginPath();
          drawing = false;
        }
        const px = toPxX(wx);
        const py = toPxY(wy);
        if (!drawing) {
          ctx.moveTo(px, py);
          drawing = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevYVal = wy;
      }
      if (drawing) ctx.stroke();
      ctx.restore();
    };

    // 1. Shaded region (for area-integral or general shadedRegion)
    if (config.shadedRegion) {
      const sr = config.shadedRegion;
      const uFn = compileAm1Expr(sr.upperExpr);
      const lFn = sr.lowerExpr ? compileAm1Expr(sr.lowerExpr) : null;
      const a = Math.max(effectiveXMin, Math.min(sr.xMin, areaUpperB));
      const b = Math.min(effectiveXMax, Math.max(sr.xMin, areaUpperB));
      if (b > a) {
        const steps = 160;
        const topPts: Array<{ x: number; y: number }> = [];
        const botPts: Array<{ x: number; y: number }> = [];
        for (let i = 0; i <= steps; i++) {
          const wx = a + (i / steps) * (b - a);
          const uy = uFn({ x: wx, C: constC });
          const ly = lFn ? lFn({ x: wx, C: constC }) : 0;
          if (Number.isFinite(uy) && Number.isFinite(ly)) {
            topPts.push({ x: toPxX(wx), y: toPxY(uy) });
            botPts.push({ x: toPxX(wx), y: toPxY(ly) });
          }
        }
        if (topPts.length >= 2) {
          ctx.save();
          ctx.fillStyle =
            sr.color || (isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(0, 102, 204, 0.16)');
          ctx.beginPath();
          ctx.moveTo(topPts[0].x, topPts[0].y);
          for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
          for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 2. Limit Explorer epsilon-delta bands
    if (config.mode === 'limit-explorer' && config.limitConfig) {
      const lc = config.limitConfig;
      const eps = lc.epsilon ?? 0.5;
      const L = lc.limitValue;
      const dLeft = toPxX(lc.x0 - deltaVal);
      const dRight = toPxX(lc.x0 + deltaVal);
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(251, 191, 36, 0.12)' : 'rgba(0, 102, 204, 0.10)';
      const dW = Math.max(1, dRight - dLeft);
      ctx.beginPath();
      ctx.moveTo(dLeft, padT);
      ctx.lineTo(dLeft + dW, padT);
      ctx.lineTo(dLeft + dW, padT + plotH);
      ctx.lineTo(dLeft, padT + plotH);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.55)' : 'rgba(0, 102, 204, 0.55)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(dLeft, padT);
      ctx.lineTo(dLeft, H - padB);
      ctx.moveTo(dRight, padT);
      ctx.lineTo(dRight, H - padB);
      ctx.stroke();

      if (L !== null && L !== undefined && Number.isFinite(L)) {
        const yTop = toPxY(L + eps);
        const yBot = toPxY(L - eps);
        const eH = Math.max(1, yBot - yTop);
        ctx.fillStyle = isDark ? 'rgba(52, 211, 153, 0.12)' : 'rgba(5, 150, 105, 0.10)';
        ctx.beginPath();
        ctx.moveTo(padL, yTop);
        ctx.lineTo(padL + plotW, yTop);
        ctx.lineTo(padL + plotW, yTop + eH);
        ctx.lineTo(padL, yTop + eH);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = isDark ? 'rgba(52, 211, 153, 0.6)' : 'rgba(5, 150, 105, 0.6)';
        ctx.beginPath();
        ctx.moveTo(padL, yTop);
        ctx.lineTo(W - padR, yTop);
        ctx.moveTo(padL, yBot);
        ctx.lineTo(W - padR, yBot);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Asymptotes
    for (const asym of config.asymptotes || []) {
      const aColor = adaptColor(asym.color || '#f472b6', isDark, 3);
      ctx.save();
      ctx.strokeStyle = aColor;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      if (asym.type === 'vertical' && asym.value !== undefined) {
        const px = toPxX(asym.value);
        ctx.moveTo(px, padT);
        ctx.lineTo(px, H - padB);
      } else if (asym.type === 'horizontal' && asym.value !== undefined) {
        const py = toPxY(asym.value);
        ctx.moveTo(padL, py);
        ctx.lineTo(W - padR, py);
      } else if (asym.type === 'oblique' && asym.slope !== undefined && asym.intercept !== undefined) {
        const y1 = asym.slope * effectiveXMin + asym.intercept;
        const y2 = asym.slope * effectiveXMax + asym.intercept;
        ctx.moveTo(toPxX(effectiveXMin), toPxY(y1));
        ctx.lineTo(toPxX(effectiveXMax), toPxY(y2));
      }
      ctx.stroke();
      ctx.restore();
    }

    // 4. Curves (standard / parametric / taylor / sequence)
    if (config.mode === 'parametric-polar' && config.parametricConfig) {
      const pc = config.parametricConfig;
      const [t0, t1] = pc.tRange;
      const steps = 320;
      const xFn = pc.kind === 'polar' && pc.rExpr ? compileAm1Expr(pc.rExpr) : compileAm1Expr(pc.xExpr || 't');
      const yFn = pc.kind === 'polar' && pc.rExpr ? compileAm1Expr(pc.rExpr) : compileAm1Expr(pc.yExpr || 't');

      ctx.save();
      ctx.strokeStyle = adaptColor(undefined, isDark, 0);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const tv = t0 + (i / steps) * (t1 - t0);
        let wx = NaN;
        let wy = NaN;
        if (pc.kind === 'polar') {
          const r = xFn({ t: tv, x: tv, C: constC });
          if (Number.isFinite(r)) {
            wx = r * Math.cos(tv);
            wy = r * Math.sin(tv);
          }
        } else {
          wx = xFn({ t: tv, x: tv, C: constC });
          wy = yFn({ t: tv, x: tv, C: constC });
        }
        if (!Number.isFinite(wx) || !Number.isFinite(wy)) {
          started = false;
          continue;
        }
        const px = toPxX(wx);
        const py = toPxY(wy);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    } else if (config.mode === 'sequence-series' && config.sequenceSeriesConfig) {
      const sc = config.sequenceSeriesConfig;
      if (sc.kind === 'power-series') {
        // Draw convergence interval bar along y = 0 (or bottom)
        for (let i = 0; i < compiledCurves.length; i++) {
          const c = compiledCurves[i];
          drawSampledCurve(
            (x) => c.fn({ x, C: constC }),
            adaptColor(c.color, isDark, i),
            c.dashed,
            c.lineWidth ?? 2.3,
            c.domain
          );
        }
        if (sc.convergenceInterval) {
          const { center, radius, leftClosed, rightClosed } = sc.convergenceInterval;
          const xL = center - radius;
          const xR = center + radius;
          const pyBar = zeroY >= padT + 10 && zeroY <= H - padB - 10 ? zeroY : H - padB - 14;
          const pxL = Math.max(padL, toPxX(xL));
          const pxR = Math.min(W - padR, toPxX(xR));
          ctx.save();
          ctx.strokeStyle = green;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(pxL, pyBar);
          ctx.lineTo(pxR, pyBar);
          ctx.stroke();
          // Endpoints
          for (const [epX, closed] of [
            [xL, leftClosed],
            [xR, rightClosed],
          ] as Array<[number, boolean | undefined]>) {
            const pEp = toPxX(epX);
            if (pEp >= padL && pEp <= W - padR) {
              ctx.beginPath();
              ctx.arc(pEp, pyBar, 4.5, 0, Math.PI * 2);
              ctx.fillStyle = closed ? green : bg;
              ctx.fill();
              ctx.lineWidth = 2;
              ctx.strokeStyle = green;
              ctx.stroke();
            }
          }
          ctx.restore();
        }
      } else {
        // Discrete sequence / partial sums
        const termFn = compileAm1Expr(sc.termExpr);
        const pSumFn = sc.partialSumExpr ? compileAm1Expr(sc.partialSumExpr) : null;
        const nMin = sc.nMin ?? 1;
        if (sc.limitL !== null && sc.limitL !== undefined && Number.isFinite(sc.limitL)) {
          const pyL = toPxY(sc.limitL);
          ctx.save();
          ctx.strokeStyle = green;
          ctx.setLineDash([6, 4]);
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(padL, pyL);
          ctx.lineTo(W - padR, pyL);
          ctx.stroke();
          ctx.restore();
        }
        let runningSum = 0;
        for (let k = nMin; k <= seqN; k++) {
          const ak = termFn({ n: k, C: constC });
          if (Number.isFinite(ak)) runningSum += ak;
          const sk = pSumFn ? pSumFn({ n: k, C: constC }) : runningSum;
          const px = toPxX(k);
          if (Number.isFinite(ak)) {
            const py = toPxY(ak);
            ctx.beginPath();
            ctx.arc(px, py, 3.8, 0, Math.PI * 2);
            ctx.fillStyle = adaptColor(undefined, isDark, 0);
            ctx.fill();
          }
          if (sc.kind === 'series' && Number.isFinite(sk)) {
            const pyS = toPxY(sk);
            ctx.beginPath();
            ctx.arc(px, pyS, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.fill();
          }
        }
      }
    } else {
      // Standard Cartesian curves
      for (let i = 0; i < compiledCurves.length; i++) {
        const c = compiledCurves[i];
        drawSampledCurve(
          (x) => c.fn({ x, C: constC }),
          adaptColor(c.color, isDark, i),
          c.dashed,
          c.lineWidth ?? 2.3,
          c.domain
        );
      }

      // If Taylor mode, draw targetExpr + current polynomial degree
      if (config.mode === 'taylor-approx' && config.taylorConfig) {
        const tc = config.taylorConfig;
        const targetFn = compileAm1Expr(tc.targetExpr);
        if (compiledCurves.length === 0) {
          drawSampledCurve((x) => targetFn({ x, C: constC }), adaptColor(undefined, isDark, 0), false, 2.5);
        }
        const polyEntry = tc.polyExprs?.find((p) => p.degree === taylorDegree);
        if (polyEntry) {
          const polyFn = compileAm1Expr(polyEntry.expr);
          drawSampledCurve((x) => polyFn({ x, C: constC }), accent, true, 2.4);
        }
      }

      // If tangent-derivative mode, draw curve (if not in curves), tangent line, secant line, Rolle/Lagrange chord
      if (config.mode === 'tangent-derivative' && config.derivativeConfig) {
        const dc = config.derivativeConfig;
        const dFn = compileAm1Expr(dc.expr);
        if (compiledCurves.length === 0) {
          drawSampledCurve((x) => dFn({ x, C: constC }), adaptColor(undefined, isDark, 0), false, 2.5);
        }
        if (dc.showDerivativeCurve) {
          drawSampledCurve(
            (x) => numericDerivative((v) => dFn({ x: v, C: constC }), x),
            green,
            true,
            1.8
          );
        }
        // Tangent line at probeX
        const y0 = dFn({ x: probeX, C: constC });
        const slope = numericDerivative((v) => dFn({ x: v, C: constC }), probeX);
        if (Number.isFinite(y0) && Number.isFinite(slope)) {
          drawSampledCurve((x) => y0 + slope * (x - probeX), accent, false, 2.0);
        }
        // Secant line if enabled
        if (dc.showSecant && Math.abs(secantH) > 1e-4) {
          const x2 = probeX + secantH;
          const y2 = dFn({ x: x2, C: constC });
          if (Number.isFinite(y0) && Number.isFinite(y2)) {
            const mSec = (y2 - y0) / secantH;
            drawSampledCurve((x) => y0 + mSec * (x - probeX), rose, true, 1.7);
          }
        }
        // Rolle or Lagrange chord
        const interval = dc.rolleInterval || dc.lagrangeInterval;
        if (interval) {
          const [ia, ib] = interval;
          const fa = dFn({ x: ia, C: constC });
          const fb = dFn({ x: ib, C: constC });
          if (Number.isFinite(fa) && Number.isFinite(fb)) {
            ctx.save();
            ctx.strokeStyle = green;
            ctx.lineWidth = 1.8;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(toPxX(ia), toPxY(fa));
            ctx.lineTo(toPxX(ib), toPxY(fb));
            ctx.stroke();
            ctx.restore();
          }
        }
      }
    }

    // 5. Probe vertical crosshair & marker dot
    if (config.mode !== 'parametric-polar' && config.mode !== 'sequence-series') {
      const probePxX = toPxX(probeX);
      if (probePxX >= padL && probePxX <= W - padR) {
        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(251, 191, 36, 0.35)' : 'rgba(0, 102, 204, 0.30)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(probePxX, padT);
        ctx.lineTo(probePxX, H - padB);
        ctx.stroke();
        ctx.restore();

        const probeVal = primaryExprFn ? primaryExprFn({ x: probeX, C: constC }) : NaN;
        if (Number.isFinite(probeVal)) {
          const probePxY = toPxY(probeVal);
          if (probePxY >= padT && probePxY <= H - padB) {
            ctx.beginPath();
            ctx.arc(probePxX, probePxY, 5, 0, Math.PI * 2);
            ctx.fillStyle = accent;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = bg;
            ctx.stroke();
          }
        }
      }
    } else if (config.mode === 'parametric-polar' && Number.isFinite(telemetry.px) && Number.isFinite(telemetry.py)) {
      const ppx = toPxX(telemetry.px!);
      const ppy = toPxY(telemetry.py!);
      if (ppx >= padL && ppx <= W - padR && ppy >= padT && ppy <= H - padB) {
        ctx.beginPath();
        ctx.arc(ppx, ppy, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = bg;
        ctx.stroke();
      }
    }

    // 6. Notable points (open/closed/critical/inflection)
    for (const pt of config.points || []) {
      const px = toPxX(pt.x);
      const py = toPxY(pt.y);
      if (px < padL - 2 || px > W - padR + 2 || py < padT - 2 || py > H - padB + 2) continue;
      const pColor = adaptColor(pt.color || accent, isDark, 0);
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      if (pt.style === 'open') {
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = pColor;
        ctx.stroke();
      } else {
        ctx.fillStyle = pColor;
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = bg;
        ctx.stroke();
      }
    }

    ctx.restore(); // end plot clip

    // 7. Strict collision-free floating label pills (drawn outside clip, clamped to canvas bounds)
    const drawPillIfFree = (
      text: string,
      anchorX: number,
      anchorY: number,
      color: string
    ) => {
      const cleanText = text.replace(/_/g, '');
      if (!cleanText) return;
      ctx.font = `600 ${isNarrow ? 10 : 11}px system-ui, sans-serif`;
      const tw = ctx.measureText(cleanText).width;
      const pillW = Math.min(W - 16, tw + 14);
      const pillH = 20;

      const offsets: Array<[number, number]> = [
        [8, -26],
        [-pillW - 8, -26],
        [8, 8],
        [-pillW - 8, 8],
        [-pillW / 2, -28],
        [-pillW / 2, 10],
        [14, -10],
        [-pillW - 14, -10],
        [0, -48],
        [0, 30],
      ];

      let chosen: Box2D | null = null;
      for (const [dx, dy] of offsets) {
        const cx = Math.max(6, Math.min(W - pillW - 6, anchorX + dx));
        const cy = Math.max(6, Math.min(H - pillH - 6, anchorY + dy));
        const cand: Box2D = { x: cx, y: cy, w: pillW, h: pillH };
        if (!fitsBounds(cand, W, H, 5)) continue;
        if (!placedBoxes.some((b) => boxesOverlap(cand, b, 5))) {
          chosen = cand;
          break;
        }
      }

      if (!chosen) return;
      registerBox(chosen);

      ctx.save();
      ctx.fillStyle = pillBg;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cleanText, chosen.x + chosen.w / 2, chosen.y + chosen.h / 2, chosen.w - 8);
      ctx.restore();
    };

    // Place labels for notable points (up to 5 so narrow screens stay clean)
    for (const pt of (config.points || []).slice(0, isNarrow ? 3 : 5)) {
      const px = toPxX(pt.x);
      const py = toPxY(pt.y);
      if (px >= padL && px <= W - padR && py >= padT && py <= H - padB) {
        drawPillIfFree(pt.label, px, py, adaptColor(pt.color || accent, isDark, 0));
      }
    }

    // Place labels for asymptotes
    for (const asym of (config.asymptotes || []).slice(0, 3)) {
      if (!asym.label) continue;
      const aColor = adaptColor(asym.color || '#f472b6', isDark, 3);
      if (asym.type === 'vertical' && asym.value !== undefined) {
        const px = toPxX(asym.value);
        if (px >= padL && px <= W - padR) {
          drawPillIfFree(asym.label, px, padT + 22, aColor);
        }
      } else if (asym.type === 'horizontal' && asym.value !== undefined) {
        const py = toPxY(asym.value);
        if (py >= padT && py <= H - padB) {
          drawPillIfFree(asym.label, W - padR - 45, py, aColor);
        }
      }
    }

    ctx.restore();
  }, [
    isDark,
    resizeTick,
    config,
    xMin,
    xMax,
    yMin,
    yMax,
    probeX,
    taylorDegree,
    deltaVal,
    secantH,
    areaUpperB,
    paramT,
    seqN,
    constC,
    compiledCurves,
    primaryExprFn,
    telemetry,
  ]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Top Info Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 shrink-0">
            <Sparkles className="w-3 h-3" />
            {MODE_LABELS[config.mode]}
          </span>
          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#f8fafc] truncate">
            {config.title}
          </span>
        </div>
        {config.subtitle && (
          <span className="text-[11px] font-mono text-slate-500 dark:text-[#a08e7a] truncate">
            {config.subtitle}
          </span>
        )}
      </div>

      {/* Curve Legend Strip */}
      {config.curves && config.curves.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 px-2 text-xs">
          {config.curves.map((c, idx) => (
            <div key={c.id || idx} className="inline-flex items-center gap-1.5 font-mono text-slate-700 dark:text-[#d8c3ad]">
              <span
                className="w-3 h-1 rounded-full shrink-0"
                style={{ backgroundColor: adaptColor(c.color, isDark, idx) }}
              />
              <span>{c.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Main HiDPI Canvas */}
      <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 dark:border-[#373432] bg-[#f8fafc] dark:bg-[#100e0c]">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            setIsDraggingCanvas(true);
            updateProbeFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (isDraggingCanvas) updateProbeFromClientX(e.clientX);
          }}
          onPointerUp={() => setIsDraggingCanvas(false)}
          onPointerLeave={() => setIsDraggingCanvas(false)}
          className="w-full h-[360px] sm:h-[420px] block touch-pan-y cursor-crosshair"
        />
      </div>

      {/* Interactive Controls & Live Telemetry */}
      <div className="p-3 sm:p-4 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-[#373432]">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-[#f8fafc]">
            <Sliders className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            <span>Controles Interactivos</span>
          </div>
          <div className="flex items-center gap-2">
            {config.mode === 'parametric-polar' && (
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pausar' : 'Animar'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#2c2a27] hover:bg-slate-200 dark:hover:bg-[#373432] border border-slate-200 dark:border-[#373432] text-slate-700 dark:text-[#e7e1de] text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {/* Cartesian probe slider (for function-study, limit-explorer, tangent-derivative, taylor-approx, area-integral, power-series) */}
          {config.mode !== 'parametric-polar' &&
            (config.mode !== 'sequence-series' || config.sequenceSeriesConfig?.kind === 'power-series') && (
              <label className="flex flex-col gap-1">
                <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                  <span>Punto de prueba x</span>
                  <span className="font-bold text-[#0066cc] dark:text-amber-400">
                    x = {formatNum(probeX, 2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={xMin}
                  max={xMax}
                  step={Number(((xMax - xMin) / 200).toFixed(3)) || 0.05}
                  value={probeX}
                  onChange={(e) => setProbeX(Number(e.target.value))}
                  className="w-full accent-[#0066cc] dark:accent-amber-500 cursor-pointer"
                />
              </label>
            )}

          {/* Limit delta slider */}
          {config.mode === 'limit-explorer' && config.limitConfig && (
            <label className="flex flex-col gap-1">
              <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                <span>Semiancho δ</span>
                <span className="font-bold text-[#0066cc] dark:text-amber-400">
                  δ = {formatNum(deltaVal, 3)}
                </span>
              </div>
              <input
                type="range"
                min={config.limitConfig.deltaMin ?? 0.02}
                max={config.limitConfig.deltaMax ?? Math.max(0.5, (xMax - xMin) / 4)}
                step={0.01}
                value={deltaVal}
                onChange={(e) => setDeltaVal(Number(e.target.value))}
                className="w-full accent-[#0066cc] dark:accent-amber-500 cursor-pointer"
              />
            </label>
          )}

          {/* Secant h slider */}
          {config.mode === 'tangent-derivative' && config.derivativeConfig?.showSecant && (
            <label className="flex flex-col gap-1">
              <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                <span>Incremento secante h</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">
                  h = {formatNum(secantH, 2)}
                </span>
              </div>
              <input
                type="range"
                min={-2}
                max={2}
                step={0.05}
                value={secantH}
                onChange={(e) => setSecantH(Number(e.target.value))}
                className="w-full accent-rose-600 dark:accent-rose-400 cursor-pointer"
              />
            </label>
          )}

          {/* Taylor degree slider */}
          {config.mode === 'taylor-approx' && config.taylorConfig && (
            <label className="flex flex-col gap-1">
              <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                <span>Grado del Polinomio n</span>
                <span className="font-bold text-[#0066cc] dark:text-amber-400">
                  n = {taylorDegree}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={config.taylorConfig.maxDegree}
                step={1}
                value={taylorDegree}
                onChange={(e) => setTaylorDegree(Number(e.target.value))}
                className="w-full accent-[#0066cc] dark:accent-amber-500 cursor-pointer"
              />
            </label>
          )}

          {/* Area upper limit b slider */}
          {config.mode === 'area-integral' && config.shadedRegion?.interactiveUpperSlider && (
            <label className="flex flex-col gap-1">
              <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                <span>{config.shadedRegion.interactiveUpperSlider.label || 'Límite superior b'}</span>
                <span className="font-bold text-[#0066cc] dark:text-amber-400">
                  b = {formatNum(areaUpperB, 2)}
                </span>
              </div>
              <input
                type="range"
                min={config.shadedRegion.interactiveUpperSlider.min}
                max={config.shadedRegion.interactiveUpperSlider.max}
                step={config.shadedRegion.interactiveUpperSlider.step ?? 0.05}
                value={areaUpperB}
                onChange={(e) => setAreaUpperB(Number(e.target.value))}
                className="w-full accent-[#0066cc] dark:accent-amber-500 cursor-pointer"
              />
            </label>
          )}

          {/* Parametric / Polar t slider */}
          {config.mode === 'parametric-polar' && config.parametricConfig && (
            <label className="flex flex-col gap-1 sm:col-span-2">
              <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                <span>{config.parametricConfig.tLabel || 'Parámetro t'}</span>
                <span className="font-bold text-[#0066cc] dark:text-amber-400">
                  t = {formatNum(paramT, 2)}
                </span>
              </div>
              <input
                type="range"
                min={config.parametricConfig.tRange[0]}
                max={config.parametricConfig.tRange[1]}
                step={Number(((config.parametricConfig.tRange[1] - config.parametricConfig.tRange[0]) / 200).toFixed(3)) || 0.02}
                value={paramT}
                onChange={(e) => {
                  setIsPlaying(false);
                  setParamT(Number(e.target.value));
                }}
                className="w-full accent-[#0066cc] dark:accent-amber-500 cursor-pointer"
              />
            </label>
          )}

          {/* Sequence / Series N slider */}
          {config.mode === 'sequence-series' &&
            config.sequenceSeriesConfig &&
            config.sequenceSeriesConfig.kind !== 'power-series' && (
              <label className="flex flex-col gap-1 sm:col-span-2">
                <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                  <span>Cantidad de términos N</span>
                  <span className="font-bold text-[#0066cc] dark:text-amber-400">N = {seqN}</span>
                </div>
                <input
                  type="range"
                  min={config.sequenceSeriesConfig.nMin ?? 1}
                  max={config.sequenceSeriesConfig.nMax ?? 25}
                  step={1}
                  value={seqN}
                  onChange={(e) => setSeqN(Number(e.target.value))}
                  className="w-full accent-[#0066cc] dark:accent-amber-500 cursor-pointer"
                />
              </label>
            )}

          {/* Optional constant C slider (primitives/EDO) */}
          {config.constantCConfig && (
            <label className="flex flex-col gap-1">
              <div className="flex justify-between font-mono text-slate-600 dark:text-[#d8c3ad]">
                <span>{config.constantCConfig.label || 'Constante C'}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  C = {formatNum(constC, 2)}
                </span>
              </div>
              <input
                type="range"
                min={config.constantCConfig.min}
                max={config.constantCConfig.max}
                step={config.constantCConfig.step ?? 0.25}
                value={constC}
                onChange={(e) => setConstC(Number(e.target.value))}
                className="w-full accent-emerald-600 dark:accent-emerald-400 cursor-pointer"
              />
            </label>
          )}
        </div>

        {/* Live Telemetry Readout Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80 dark:border-[#373432] text-xs font-mono">
          {config.mode === 'function-study' && (
            <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
              f({formatNum(probeX, 2)}) = {formatNum((telemetry as { fx: number }).fx, 3)}
            </span>
          )}

          {config.mode === 'limit-explorer' && config.limitConfig && (
            <>
              <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
                f(x₀−δ) = {formatNum((telemetry as { fLeft: number }).fLeft, 3)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
                f(x₀+δ) = {formatNum((telemetry as { fRight: number }).fRight, 3)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
                f({formatNum(probeX, 2)}) = {formatNum((telemetry as { fProbe: number }).fProbe, 3)}
              </span>
            </>
          )}

          {config.mode === 'tangent-derivative' && (
            <>
              <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
                f({formatNum(probeX, 2)}) = {formatNum((telemetry as { fx: number }).fx, 3)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-amber-300 font-bold">
                f′({formatNum(probeX, 2)}) ≈ {formatNum((telemetry as { dfx: number }).dfx, 3)}
              </span>
              {config.derivativeConfig?.showSecant && (
                <span className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300">
                  m_sec ≈ {formatNum((telemetry as { secSlope: number }).secSlope, 3)}
                </span>
              )}
            </>
          )}

          {config.mode === 'taylor-approx' && (
            <>
              <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
                f({formatNum(probeX, 2)}) = {formatNum((telemetry as { fx: number }).fx, 4)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-amber-300 font-bold">
                P{taylorDegree}({formatNum(probeX, 2)}) = {formatNum((telemetry as { px: number }).px, 4)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                |R{taylorDegree}| = {formatNum((telemetry as { err: number }).err, 4)}
              </span>
            </>
          )}

          {config.mode === 'area-integral' && config.shadedRegion && (
            <span className="px-2.5 py-1 rounded-lg bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-amber-300 font-bold">
              ∫[{formatNum(config.shadedRegion.xMin, 2)}, {formatNum(areaUpperB, 2)}] ≈{' '}
              {formatNum((telemetry as { areaVal: number }).areaVal, 4)}
            </span>
          )}

          {config.mode === 'parametric-polar' && (
            <>
              <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
                (x, y) = ({formatNum((telemetry as { px: number }).px, 2)},{' '}
                {formatNum((telemetry as { py: number }).py, 2)})
              </span>
              {config.parametricConfig?.kind === 'polar' && (
                <span className="px-2.5 py-1 rounded-lg bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-amber-300 font-bold">
                  r(θ) = {formatNum((telemetry as { rVal: number }).rVal, 3)}
                </span>
              )}
            </>
          )}

          {config.mode === 'sequence-series' && (
            <>
              <span className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de]">
                a({seqN}) = {formatNum((telemetry as { an: number }).an, 4)}
              </span>
              {config.sequenceSeriesConfig?.kind === 'series' && (
                <span className="px-2.5 py-1 rounded-lg bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-amber-300 font-bold">
                  S({seqN}) = {formatNum((telemetry as { sn: number }).sn, 4)}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
