export interface DoubleInclinePulleyCylinderSimulationConfig {
  type: 'double-incline-pulley-cylinder';
  m1Kg: number; // 10 kg
  m2Kg: number; // 5 kg
  mpKg: number; // 20 kg
  alpha1Deg: number; // 53°
  alpha2Deg: number; // 37°
  mu1: number; // 0.1
  mu2: number; // 0.2
}

export interface FallingYoyoStringTensionSimulationConfig {
  type: 'falling-yoyo-string-tension';
  massKg: number; // 0.1 kg (100 g)
  outerRadiusM: number; // a
  innerRatio: number; // b/a = 0.5
}

export interface ClimbingDiskWeightRatioSimulationConfig {
  type: 'climbing-disk-weight-ratio';
  massKg: number; // M
  radiusM: number; // R
  initialSpeedMs: number; // v0 ascenso inicial
}

export interface DoubleStringClimbingCylinderSimulationConfig {
  type: 'double-string-climbing-cylinder';
  massKg: number; // 3 kg
  initialSpeedMs: number; // 4 m/s
}

export interface PulleyWithHangingMassDescentSimulationConfig {
  type: 'pulley-hanging-mass-descent';
  pulleyMassKg: number; // 6 kg
  accelerationMs2: number; // 8 m/s^2
}

export interface YoyoAngleCriticalRollingSimulationConfig {
  type: 'yoyo-angle-critical-rolling';
  innerRadiusCm: number; // r
  outerRadiusCm: number; // R
  forceN: number; // F
  massKg: number; // m
  alphaDeg: number; // ángulo inicial
}

export interface FrictionlessYoyoPullSimulationConfig {
  type: 'frictionless-yoyo-pull';
  forceN: number; // 2 N
  massKg: number; // 0.5 kg
  alphaDeg: number; // 37°
  innerRadiusM: number; // 0.1 m
  outerRadiusM: number; // 0.2 m
}

export interface CylinderHorizontalForceOffsetSimulationConfig {
  type: 'cylinder-horizontal-force-offset';
  massKg: number; // 3 kg
  radiusM: number; // 0.1 m
  muStatic: number; // 0.4
  forceN: number; // 15 N
  offsetCm: number; // 2 cm
}

export interface CylinderMaxInclineAngleSimulationConfig {
  type: 'cylinder-max-incline-angle';
  muStatic: number; // 0.5
  massKg: number; // parámetro ilustrativo
}

export interface SphereRollingUpInclineSimulationConfig {
  type: 'sphere-rolling-up-incline';
  initialSpeedMs: number; // 4 m/s
  angleDeg: number; // 30° ilustrativo
}

export interface PulledCylinderUpInclineSimulationConfig {
  type: 'pulled-cylinder-up-incline';
  massKg: number; // 2 kg
  angleDeg: number; // 37°
  accelerationMs2: number; // 2 m/s^2
}

export interface CylinderInclineBeltHangingMassSimulationConfig {
  type: 'cylinder-incline-belt-hanging-mass';
  cylinderWeightN: number; // 10 N
  hangingWeightN: number; // 20 N
  angleDeg: number; // 30°
}

export interface CylinderFrictionlessBottomPullSimulationConfig {
  type: 'cylinder-frictionless-bottom-pull';
  forceN: number; // F ilustrativa
  massKg: number; // m
  radiusM: number; // R
}

export interface IceDiskTwoSkatersSimulationConfig {
  type: 'ice-disk-two-skaters';
  massKg: number; // 100 kg
  radiusM: number; // 0.5 m
  force1N: number; // 30 N
  force2N: number; // 20 N
}

export interface RollingRaceRampComparisonSimulationConfig {
  type: 'rolling-race-ramp-comparison';
  rampLengthM: number; // 2 m
  angleDeg: number; // 5°
}

export interface CoupleCylinderUpInclineSimulationConfig {
  type: 'couple-cylinder-up-incline';
  massKg: number; // 3 kg
  radiusM: number; // 0.1 m
  angleDeg: number; // 30°
  coupleForceN: number; // 18 N
}

export type DinamicaRigidoS2SimulationConfig =
  | DoubleInclinePulleyCylinderSimulationConfig
  | FallingYoyoStringTensionSimulationConfig
  | ClimbingDiskWeightRatioSimulationConfig
  | DoubleStringClimbingCylinderSimulationConfig
  | PulleyWithHangingMassDescentSimulationConfig
  | YoyoAngleCriticalRollingSimulationConfig
  | FrictionlessYoyoPullSimulationConfig
  | CylinderHorizontalForceOffsetSimulationConfig
  | CylinderMaxInclineAngleSimulationConfig
  | SphereRollingUpInclineSimulationConfig
  | PulledCylinderUpInclineSimulationConfig
  | CylinderInclineBeltHangingMassSimulationConfig
  | CylinderFrictionlessBottomPullSimulationConfig
  | IceDiskTwoSkatersSimulationConfig
  | RollingRaceRampComparisonSimulationConfig
  | CoupleCylinderUpInclineSimulationConfig;
