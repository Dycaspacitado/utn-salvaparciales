export interface PointMassRodTorqueSimulationConfig {
  type: 'point-mass-rod-torque';
  massKg: number;
  lengthM: number;
  forceN: number;
  targetRps: number;
}

export interface RigidCrossInertiaSimulationConfig {
  type: 'rigid-cross-inertia';
  armLengthM: number;
  baseMassKg: number;
  angleDeg: number;
}

export interface SquareMassesInertiaSimulationConfig {
  type: 'square-masses-inertia';
  sideLengthM: number;
  massKg: number;
}

export interface ThinRodSteinerSimulationConfig {
  type: 'thin-rod-steiner';
  lengthM: number;
  massKg: number;
}

export interface SolidCylinderAxesSimulationConfig {
  type: 'solid-cylinder-axes';
  massKg: number;
  radiusM: number;
  heightM: number;
}

export interface CompositeRodSpheresPulleySimulationConfig {
  type: 'composite-rod-spheres-pulley';
  rodLengthM: number;
  rodMassKg: number;
  sphereRadiusM: number;
  sphereMassKg: number;
  pulleyRadiusM: number;
  pulleyMassKg: number;
  forceN: number;
}

export interface BalancedLeverInertiaSimulationConfig {
  type: 'balanced-lever-inertia';
  lengthM: number;
  mass1Kg: number;
  mass2Kg: number;
}

export interface UnbalancedSeesawGammaSimulationConfig {
  type: 'unbalanced-seesaw-gamma';
  halfLengthM: number;
  mass1Kg: number;
  mass2Kg: number;
}

export interface PulleyForceVsHangingMassSimulationConfig {
  type: 'pulley-force-vs-hanging-mass';
  pulleyMassKg: number;
  radiusM: number;
  hangingMassKg: number;
}

export interface PulleyHangingFrictionMomentSimulationConfig {
  type: 'pulley-hanging-friction-moment';
  radiusM: number;
  inertiaKgM2: number;
  massKg: number;
  frictionMomentNm: number;
}

export interface PulleyDescentFindInertiaSimulationConfig {
  type: 'pulley-descent-find-inertia';
  radiusM: number;
  massKg: number;
  descentM: number;
  timeS: number;
}

export interface PulleyRisingMassMaxHeightSimulationConfig {
  type: 'pulley-rising-mass-max-height';
  radiusM: number;
  inertiaKgM2: number;
  massKg: number;
  v0Ms: number;
}

export interface AtwoodMassivePulleySimulationConfig {
  type: 'atwood-massive-pulley';
  pulleyMassKg: number;
  radiusM: number;
  mass1Kg: number;
  mass2Kg: number;
}

export interface AtwoodFrictionTorqueSimulationConfig {
  type: 'atwood-friction-torque';
  radiusM: number;
  inertiaKgM2: number;
  frictionMomentNm: number;
  mass1Kg: number;
  mass2Kg: number;
  targetTimeS: number;
}

export interface CoaxialCylindersOpposingMassesSimulationConfig {
  type: 'coaxial-cylinders-opposing-masses';
  cylMassKg: number;
  r1M: number;
  r2M: number;
  hangingMassKg: number;
  targetDescentM: number;
  targetTimeS: number;
}

export interface SteppedPulleyBlockHangingSimulationConfig {
  type: 'stepped-pulley-block-hanging';
  m1Kg: number;
  m2Kg: number;
  mu: number;
  m3Kg: number;
  r3M: number;
  m4Kg: number;
  r4M: number;
  omega0: number;
}

export type DinamicaRigidoS1SimulationConfig =
  | PointMassRodTorqueSimulationConfig
  | RigidCrossInertiaSimulationConfig
  | SquareMassesInertiaSimulationConfig
  | ThinRodSteinerSimulationConfig
  | SolidCylinderAxesSimulationConfig
  | CompositeRodSpheresPulleySimulationConfig
  | BalancedLeverInertiaSimulationConfig
  | UnbalancedSeesawGammaSimulationConfig
  | PulleyForceVsHangingMassSimulationConfig
  | PulleyHangingFrictionMomentSimulationConfig
  | PulleyDescentFindInertiaSimulationConfig
  | PulleyRisingMassMaxHeightSimulationConfig
  | AtwoodMassivePulleySimulationConfig
  | AtwoodFrictionTorqueSimulationConfig
  | CoaxialCylindersOpposingMassesSimulationConfig
  | SteppedPulleyBlockHangingSimulationConfig;
