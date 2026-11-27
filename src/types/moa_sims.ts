export interface MoaCosKinematicsSimulationConfig {
  type: 'moa-cos-kinematics';
  amplitudeCm: number;
  omegaRadS: number;
  phaseRad: number;
}

export interface MoaSinKinematicsSimulationConfig {
  type: 'moa-sin-kinematics';
  amplitudeCm: number;
  omegaRadS: number;
  phaseRad: number;
}

export interface MoaFreqAmplitudeSimulationConfig {
  type: 'moa-freq-amplitude';
  amplitudeCm: number;
  freqHz: number;
  targetXCm: number;
  targetX2Cm: number;
}

export interface MoaVerticalSpringEqSimulationConfig {
  type: 'moa-vertical-spring-eq';
  naturalLengthM: number;
  massKg: number;
  eqLengthM: number;
  amplitudeM: number;
  gravity: number;
}

export interface MoaVerticalSpringTimeSimulationConfig {
  type: 'moa-vertical-spring-time';
  naturalLengthCm: number;
  massG: number;
  eqLengthCm: number;
  amplitudeCm: number;
  targetYCm: number;
  gravity: number;
}

export interface MoaPhaseTrajectorySimulationConfig {
  type: 'moa-phase-trajectory';
  periodS: number;
  trajectoryCm: number;
  initialXCm: number;
  targetXCm: number;
  evalTimeS: number;
}

export interface MoaVerticalSpringReactionsSimulationConfig {
  type: 'moa-vertical-spring-reactions';
  naturalLengthCm: number;
  massG: number;
  springK: number;
  amplitudeCm: number;
  gravity: number;
}

export interface MoaVerticalHorizontalSpringSimulationConfig {
  type: 'moa-vertical-horizontal-spring';
  massKg: number;
  springK: number;
  amplitudeM: number;
  gravity: number;
}

export interface MoaSimplePendulumTensionSimulationConfig {
  type: 'moa-simple-pendulum-tension';
  lengthM: number;
  massKg: number;
  maxAngleDeg: number;
  gravity: number;
}

export interface MoaEnergyPartitionSimulationConfig {
  type: 'moa-energy-partition';
  amplitudeCm: number;
  omegaRadS: number;
  phaseRad: number;
}

export interface MoaSimplePendulumVmaxSimulationConfig {
  type: 'moa-simple-pendulum-vmax';
  massKg: number;
  lengthM: number;
  maxAngleDeg: number;
  gravity: number;
}

export interface MoaEarthMoonPendulumSimulationConfig {
  type: 'moa-earth-moon-pendulum';
  periodS: number;
  gravityEarth: number;
  gravityRatio: number;
}

export interface MoaPendulumLengthRatioSimulationConfig {
  type: 'moa-pendulum-length-ratio';
  oscPerMin1: number;
  oscPerMin2: number;
  gravity: number;
}

export interface MoaGravityLengthCalibrationSimulationConfig {
  type: 'moa-gravity-length-calibration';
  g1: number;
  g2: number;
  periodS: number;
}

export interface MoaTwoSpringsParallelSimulationConfig {
  type: 'moa-two-springs-parallel';
  massKg: number;
  k1: number;
  k2: number;
  amplitudeM: number;
}

export interface MoaPhysicalPendulumDiscSimulationConfig {
  type: 'moa-physical-pendulum-disc';
  massKg: number;
  radiusM: number;
  pivotDistM: number;
  gravity: number;
}

export interface MoaPhysicalPendulumRodDiscSimulationConfig {
  type: 'moa-physical-pendulum-rod-disc';
  rodMassKg: number;
  rodLengthM: number;
  discMassKg: number;
  discRadiusM: number;
  discDistM: number;
  gravity: number;
}

export type MoaSimulationConfig =
  | MoaCosKinematicsSimulationConfig
  | MoaSinKinematicsSimulationConfig
  | MoaFreqAmplitudeSimulationConfig
  | MoaVerticalSpringEqSimulationConfig
  | MoaVerticalSpringTimeSimulationConfig
  | MoaPhaseTrajectorySimulationConfig
  | MoaVerticalSpringReactionsSimulationConfig
  | MoaVerticalHorizontalSpringSimulationConfig
  | MoaSimplePendulumTensionSimulationConfig
  | MoaEnergyPartitionSimulationConfig
  | MoaSimplePendulumVmaxSimulationConfig
  | MoaEarthMoonPendulumSimulationConfig
  | MoaPendulumLengthRatioSimulationConfig
  | MoaGravityLengthCalibrationSimulationConfig
  | MoaTwoSpringsParallelSimulationConfig
  | MoaPhysicalPendulumDiscSimulationConfig
  | MoaPhysicalPendulumRodDiscSimulationConfig;
