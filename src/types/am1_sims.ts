export type Am1LabMode =
  | 'function-study'
  | 'limit-explorer'
  | 'tangent-derivative'
  | 'taylor-approx'
  | 'area-integral'
  | 'parametric-polar'
  | 'sequence-series';

export interface Am1CurveSpec {
  id?: string;
  label: string;
  expr: string;
  color?: string;
  dashed?: boolean;
  domain?: [number, number];
  lineWidth?: number;
}

export interface Am1AsymptoteSpec {
  type: 'vertical' | 'horizontal' | 'oblique';
  value?: number;
  slope?: number;
  intercept?: number;
  label?: string;
  color?: string;
}

export interface Am1PointSpec {
  x: number;
  y: number;
  label: string;
  style?: 'closed' | 'open' | 'critical' | 'inflection';
  color?: string;
}

export interface Am1ShadedRegionSpec {
  upperExpr: string;
  lowerExpr?: string;
  xMin: number;
  xMax: number;
  label?: string;
  color?: string;
  interactiveUpperSlider?: {
    min: number;
    max: number;
    step?: number;
    initial: number;
    label?: string;
  };
}

export interface Am1LimitConfig {
  x0: number;
  limitValue?: number | null;
  leftLimit?: number | null;
  rightLimit?: number | null;
  epsilon?: number;
  deltaInitial?: number;
  deltaMin?: number;
  deltaMax?: number;
  showEpsilonDelta?: boolean;
  expr?: string;
}

export interface Am1DerivativeConfig {
  x0: number;
  expr: string;
  showSecant?: boolean;
  secantHInitial?: number;
  rolleInterval?: [number, number];
  lagrangeInterval?: [number, number];
  showDerivativeCurve?: boolean;
}

export interface Am1TaylorConfig {
  x0: number;
  targetExpr: string;
  maxDegree: number;
  initialDegree?: number;
  polyExprs?: Array<{
    degree: number;
    expr: string;
    label?: string;
  }>;
  remainderBoundLabel?: string;
}

export interface Am1ParametricConfig {
  kind: 'parametric' | 'polar';
  xExpr?: string;
  yExpr?: string;
  rExpr?: string;
  tRange: [number, number];
  initialT?: number;
  tLabel?: string;
  showTangent?: boolean;
}

export interface Am1SequenceSeriesConfig {
  kind: 'sequence' | 'series' | 'power-series';
  termExpr: string;
  nMin?: number;
  nMax?: number;
  initialN?: number;
  limitL?: number | null;
  partialSumExpr?: string;
  convergenceInterval?: {
    center: number;
    radius: number;
    leftClosed?: boolean;
    rightClosed?: boolean;
  };
}

export interface Am1ConstantCConfig {
  min: number;
  max: number;
  step?: number;
  initial: number;
  label?: string;
}

export interface Am1MathLabSimulationConfig {
  type: 'am1-math-lab';
  mode: Am1LabMode;
  title: string;
  subtitle?: string;
  xLabel?: string;
  yLabel?: string;
  xRange: [number, number];
  yRange: [number, number];
  probeInitial?: number;
  constantCConfig?: Am1ConstantCConfig;
  curves?: Am1CurveSpec[];
  asymptotes?: Am1AsymptoteSpec[];
  points?: Am1PointSpec[];
  shadedRegion?: Am1ShadedRegionSpec;
  limitConfig?: Am1LimitConfig;
  derivativeConfig?: Am1DerivativeConfig;
  taylorConfig?: Am1TaylorConfig;
  parametricConfig?: Am1ParametricConfig;
  sequenceSeriesConfig?: Am1SequenceSeriesConfig;
}
