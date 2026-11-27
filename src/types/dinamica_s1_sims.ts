export interface ObliquePushWorkFrictionSimulationConfig {
  type: 'oblique-push-work-friction';
  weightN: number;
  distanceM: number;
  angleFromVerticalDeg: number;
  muK: number;
}

export interface VectorLinearForceWorkSimulationConfig {
  type: 'vector-linear-force-work';
  fxConst: number;
  fyConst: number;
  xStart: number;
  xEnd: number;
  paramA: number;
  paramB: number;
  paramD: number;
}

export interface ForceGraphsImpulseWorkSimulationConfig {
  type: 'force-graphs-impulse-work';
  massKg: number;
  v0Ms: number;
}

export interface VelocityGraphWorkSignSimulationConfig {
  type: 'velocity-graph-work-sign';
  massKg: number;
  vMaxMs: number;
}

export interface ProtonAcceleratorWorkSimulationConfig {
  type: 'proton-accelerator-work';
  protonMassKg: number;
  finalSpeedMs: number;
}

export interface KineticEnergyGraphForceSimulationConfig {
  type: 'kinetic-energy-graph-force';
  massKg: number;
}

export interface BlockConstantForceEnergySimulationConfig {
  type: 'block-constant-force-energy';
  massKg: number;
  forceN: number;
  timeS: number;
}

export interface TwoTrucksMomentumEnergySimulationConfig {
  type: 'two-trucks-momentum-energy';
  mass1Kg: number;
  speed1Kmh: number;
  mass2Kg: number;
}

export interface InclineSledRopeWorkSimulationConfig {
  type: 'incline-sled-rope-work';
  massKg: number;
  distanceM: number;
  angleDeg: number;
  muK: number;
}

export interface HorizontalWorkKineticEnergySimulationConfig {
  type: 'horizontal-work-kinetic-energy';
  massKg: number;
  frictionN: number;
  v0Ms: number;
  appliedForceN: number;
  distanceM: number;
}

export interface FreeFallEnergyConservationSimulationConfig {
  type: 'free-fall-energy-conservation';
  massKg: number;
  initialHeightM: number;
  intermediateHeightM: number;
}

export interface SledRampKineticHeightSimulationConfig {
  type: 'sled-ramp-kinetic-height';
  speedKmh: number;
}

export interface StackedBlocksMaxStaticWorkSimulationConfig {
  type: 'stacked-blocks-max-static-work';
  m1Kg: number;
  m2Kg: number;
  muS: number;
  muK: number;
  durationS: number;
}

export interface RestoringForceStoppingWorkSimulationConfig {
  type: 'restoring-force-stopping-work';
  massKg: number;
  v0Ms: number;
  kNm: number;
}

export interface CarMountainCoastEnergySimulationConfig {
  type: 'car-mountain-coast-energy';
  massKg: number;
  speedKmh: number;
  remainingHeightM: number;
}

export interface RollerCoasterHillsFrictionSimulationConfig {
  type: 'roller-coaster-hills-friction';
  v0Ms: number;
  heightM: number;
  flatLenM: number;
}

export interface CurvedTrackFrictionStopSimulationConfig {
  type: 'curved-track-friction-stop';
  massKg: number;
  vAMs: number;
  vBMs: number;
  hAM: number;
  hBM: number;
  arcABM: number;
}

export interface UphillCarAverageFrictionSimulationConfig {
  type: 'uphill-car-average-friction';
  massKg: number;
  vAMs: number;
  vBMs: number;
  pathLenM: number;
  heightGainM: number;
}

export type DinamicaS1SimulationConfig =
  | ObliquePushWorkFrictionSimulationConfig
  | VectorLinearForceWorkSimulationConfig
  | ForceGraphsImpulseWorkSimulationConfig
  | VelocityGraphWorkSignSimulationConfig
  | ProtonAcceleratorWorkSimulationConfig
  | KineticEnergyGraphForceSimulationConfig
  | BlockConstantForceEnergySimulationConfig
  | TwoTrucksMomentumEnergySimulationConfig
  | InclineSledRopeWorkSimulationConfig
  | HorizontalWorkKineticEnergySimulationConfig
  | FreeFallEnergyConservationSimulationConfig
  | SledRampKineticHeightSimulationConfig
  | StackedBlocksMaxStaticWorkSimulationConfig
  | RestoringForceStoppingWorkSimulationConfig
  | CarMountainCoastEnergySimulationConfig
  | RollerCoasterHillsFrictionSimulationConfig
  | CurvedTrackFrictionStopSimulationConfig
  | UphillCarAverageFrictionSimulationConfig;
