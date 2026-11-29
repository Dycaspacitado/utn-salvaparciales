export interface Am1EvalVars {
  x?: number;
  t?: number;
  n?: number;
  C?: number;
}

export type CompiledAm1Expr = (vars: Am1EvalVars) => number;

const ALLOWED_IDENTIFIERS = new Set([
  'x',
  't',
  'n',
  'C',
  'Math',
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'atan2',
  'sinh',
  'cosh',
  'tanh',
  'asinh',
  'acosh',
  'atanh',
  'exp',
  'log',
  'ln',
  'log10',
  'log2',
  'sqrt',
  'cbrt',
  'abs',
  'sign',
  'sg',
  'pow',
  'floor',
  'ceil',
  'round',
  'min',
  'max',
  'PI',
  'E',
  'fact',
  'Infinity',
  'NaN',
]);

const factCache: number[] = [1, 1];
function fact(k: number): number {
  if (!Number.isFinite(k) || k < 0 || Math.floor(k) !== k || k > 170) return NaN;
  for (let i = factCache.length; i <= k; i++) {
    factCache[i] = factCache[i - 1] * i;
  }
  return factCache[k];
}

function sg(v: number): number {
  if (!Number.isFinite(v)) return NaN;
  if (v > 0) return 1;
  if (v < 0) return -1;
  return 0;
}

function safeLn(v: number): number {
  return v > 0 ? Math.log(v) : NaN;
}

function safeLog10(v: number): number {
  return v > 0 ? Math.log10(v) : NaN;
}

function safeLog2(v: number): number {
  return v > 0 ? Math.log2(v) : NaN;
}

const HELPER_SCOPE = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  atan2: Math.atan2,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  asinh: Math.asinh,
  acosh: Math.acosh,
  atanh: Math.atanh,
  exp: Math.exp,
  log: safeLn,
  ln: safeLn,
  log10: safeLog10,
  log2: safeLog2,
  sqrt: (v: number) => (v >= 0 ? Math.sqrt(v) : NaN),
  cbrt: Math.cbrt,
  abs: Math.abs,
  sign: sg,
  sg,
  pow: Math.pow,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  min: Math.min,
  max: Math.max,
  PI: Math.PI,
  E: Math.E,
  fact,
};

const SCOPE_KEYS = Object.keys(HELPER_SCOPE) as Array<keyof typeof HELPER_SCOPE>;
const SCOPE_VALUES = SCOPE_KEYS.map((k) => HELPER_SCOPE[k]);

const exprCache = new Map<string, CompiledAm1Expr>();

function validateExpr(raw: string): boolean {
  if (!raw || typeof raw !== 'string') return false;
  if (/[;{}\[\]`"'$\\]/.test(raw)) return false;
  // Disallow single '=' assignment (allow ==, ===, !=, !==, <=, >=)
  if (/(?<![=!<>])=(?!=)/.test(raw)) return false;

  // Strip scientific notation exponents like 1e-5 or 2E+3 before scanning identifiers
  const withoutSci = raw.replace(/\b\d+(?:\.\d+)?[eE][+-]?\d+\b/g, '0');
  const ids = withoutSci.match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
  for (const id of ids) {
    if (!ALLOWED_IDENTIFIERS.has(id)) return false;
  }
  return true;
}

export function compileAm1Expr(expr: string): CompiledAm1Expr {
  const trimmed = (expr || '').trim();
  const cached = exprCache.get(trimmed);
  if (cached) return cached;

  if (!validateExpr(trimmed)) {
    const invalid: CompiledAm1Expr = () => NaN;
    exprCache.set(trimmed, invalid);
    return invalid;
  }

  try {
    const fn = new Function(
      'x',
      't',
      'n',
      'C',
      ...SCOPE_KEYS,
      `"use strict"; return (${trimmed});`
    ) as (...args: unknown[]) => unknown;

    const compiled: CompiledAm1Expr = (vars: Am1EvalVars) => {
      try {
        const res = fn(
          vars.x ?? NaN,
          vars.t ?? NaN,
          vars.n ?? NaN,
          vars.C ?? 0,
          ...SCOPE_VALUES
        );
        return typeof res === 'number' && Number.isFinite(res) ? res : NaN;
      } catch {
        return NaN;
      }
    };

    if (exprCache.size > 500) {
      const oldest = exprCache.keys().next().value;
      if (oldest !== undefined) exprCache.delete(oldest);
    }
    exprCache.set(trimmed, compiled);
    return compiled;
  } catch {
    const broken: CompiledAm1Expr = () => NaN;
    exprCache.set(trimmed, broken);
    return broken;
  }
}

export function evalAm1Expr(expr: string, vars: Am1EvalVars): number {
  return compileAm1Expr(expr)(vars);
}

export function numericDerivative(
  fn: (x: number) => number,
  x: number,
  h = 1e-4
): number {
  const f1 = fn(x + h);
  const f0 = fn(x - h);
  if (!Number.isFinite(f1) || !Number.isFinite(f0)) {
    // Try one-sided differences near domain boundary
    const fCenter = fn(x);
    if (!Number.isFinite(fCenter)) return NaN;
    if (Number.isFinite(f1)) return (f1 - fCenter) / h;
    if (Number.isFinite(f0)) return (fCenter - f0) / h;
    return NaN;
  }
  const slope = (f1 - f0) / (2 * h);
  return Number.isFinite(slope) ? slope : NaN;
}

export function trapezoidalIntegral(
  upperFn: (x: number) => number,
  lowerFn: ((x: number) => number) | null,
  a: number,
  b: number,
  steps = 240
): number {
  if (!Number.isFinite(a) || !Number.isFinite(b) || a === b) return 0;
  const sign = b >= a ? 1 : -1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const dx = (hi - lo) / steps;
  let total = 0;
  let prevVal: number | null = null;

  for (let i = 0; i <= steps; i++) {
    const x = lo + i * dx;
    const u = upperFn(x);
    const l = lowerFn ? lowerFn(x) : 0;
    const diff = Number.isFinite(u) && Number.isFinite(l) ? u - l : NaN;
    if (Number.isFinite(diff)) {
      if (prevVal !== null) {
        total += 0.5 * (prevVal + diff) * dx;
      }
      prevVal = diff;
    } else {
      prevVal = null;
    }
  }
  return sign * total;
}
