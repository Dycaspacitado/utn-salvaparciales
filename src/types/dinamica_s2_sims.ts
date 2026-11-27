export interface PendulumThreePointsSimulationConfig {
  type: 'pendulum-three-points';
  massKg?: number;
  lengthM?: number;
  angleCDeg?: number;
  gravity?: number;
}

export interface PendulumAngleSpeedSimulationConfig {
  type: 'pendulum-angle-speed';
  lengthM?: number;
  vBottomMs?: number;
  angleCDeg?: number;
  gravity?: number;
}

export interface PendulumPegLoopSimulationConfig {
  type: 'pendulum-peg-loop';
  lengthM?: number;
  pegRatioD?: number;
  gravity?: number;
}

export interface RampCircularLoopSimulationConfig {
  type: 'ramp-circular-loop';
  radiusM?: number;
  releaseHeightRatio?: number;
  gravity?: number;
}

export interface VerticalDropSpringSimulationConfig {
  type: 'vertical-drop-spring';
  massKg?: number;
  dropHeightM?: number;
  springKNm?: number;
  gravity?: number;
}

export interface InclineSpringFrictionCasesSimulationConfig {
  type: 'incline-spring-friction-cases';
  massKg?: number;
  angleDeg?: number;
  springKNm?: number;
  compressionM?: number;
  muC?: number;
  gravity?: number;
}

export interface SpringVerticalLaunchSimulationConfig {
  type: 'spring-vertical-launch';
  massKg?: number;
  springEnergyJ?: number;
  gravity?: number;
}

export interface TrapezoidTrackSpringSimulationConfig {
  type: 'trapezoid-track-spring';
  massKg?: number;
  vAMs?: number;
  springKNm?: number;
  muC?: number;
  plateauHeightM?: number;
  gravity?: number;
}

export interface TrapezoidTrackShortLaunchSimulationConfig {
  type: 'trapezoid-track-short-launch';
  massKg?: number;
  vAMs?: number;
  springKNm?: number;
  muC?: number;
  cdLengthM?: number;
  plateauHeightM?: number;
  gravity?: number;
}

export interface HorizontalFrictionSpringImpactSimulationConfig {
  type: 'horizontal-friction-spring-impact';
  massKg?: number;
  springKNm?: number;
  compressionM?: number;
  muC?: number;
  gravity?: number;
}

export interface AirDragDropSpringSimulationConfig {
  type: 'air-drag-drop-spring';
  massKg?: number;
  springKNm?: number;
  compressionM?: number;
  airLossFraction?: number;
  gravity?: number;
}

export interface FiniteRampParabolicLaunchSimulationConfig {
  type: 'finite-ramp-parabolic-launch';
  rampLengthM?: number;
  angleDeg?: number;
  v0Ms?: number;
  muC?: number;
  gravity?: number;
}

export interface ElevatedRailFrictionDropSimulationConfig {
  type: 'elevated-rail-friction-drop';
  massKg?: number;
  startHeightM?: number;
  exitHeightM?: number;
  exitSpeedMs?: number;
  gravity?: number;
}

export interface InclineSpringReboundStopSimulationConfig {
  type: 'incline-spring-rebound-stop';
  massKg?: number;
  angleDeg?: number;
  springKNm?: number;
  compressionM?: number;
  muC?: number;
  gravity?: number;
}

export interface CurvedValleySpringFrictionSimulationConfig {
  type: 'curved-valley-spring-friction';
  massKg?: number;
  hAM?: number;
  hCM?: number;
  sABM?: number;
  sBDM?: number;
  springKNm?: number;
  compressionM?: number;
  gravity?: number;
}

export interface VerticalThrowEnergyLevelsSimulationConfig {
  type: 'vertical-throw-energy-levels';
  massKg?: number;
  v0Ms?: number;
  targetSpeedMs?: number;
  gravity?: number;
}

export interface AtwoodEnergyMethodSimulationConfig {
  type: 'atwood-energy-method';
  baseMKg?: number;
  addedMKg?: number;
  distanceM?: number;
  timeS?: number;
  gravity?: number;
}

export interface TablePulleyEnergyStopSimulationConfig {
  type: 'table-pulley-energy-stop';
  m1Kg?: number;
  m2Kg?: number;
  v0Ms?: number;
  muC?: number;
  muE?: number;
  gravity?: number;
}

export interface PulleyFloorSpringSystemSimulationConfig {
  type: 'pulley-floor-spring-system';
  l0M?: number;
  hM?: number;
  m2Kg?: number;
  defaultCase?: 'I' | 'II';
  gravity?: number;
}

export interface MotorEfficiencyVerticalLiftSimulationConfig {
  type: 'motor-efficiency-vertical-lift';
  massKg?: number;
  speedMs?: number;
  efficiency?: number;
  wattsPerHp?: number;
  gravity?: number;
}

export interface MotorInclineInstantPowerSimulationConfig {
  type: 'motor-incline-instant-power';
  massKg?: number;
  angleDeg?: number;
  accelMs2?: number;
  muC?: number;
  targetTimeS?: number;
  gravity?: number;
}

export interface TruckMountainMinPowerSimulationConfig {
  type: 'truck-mountain-min-power';
  massKg?: number;
  heightM?: number;
  timeMin?: number;
  wattsPerHp?: number;
  gravity?: number;
}

export type DinamicaS2SimulationConfig =
  | PendulumThreePointsSimulationConfig
  | PendulumAngleSpeedSimulationConfig
  | PendulumPegLoopSimulationConfig
  | RampCircularLoopSimulationConfig
  | VerticalDropSpringSimulationConfig
  | InclineSpringFrictionCasesSimulationConfig
  | SpringVerticalLaunchSimulationConfig
  | TrapezoidTrackSpringSimulationConfig
  | TrapezoidTrackShortLaunchSimulationConfig
  | HorizontalFrictionSpringImpactSimulationConfig
  | AirDragDropSpringSimulationConfig
  | FiniteRampParabolicLaunchSimulationConfig
  | ElevatedRailFrictionDropSimulationConfig
  | InclineSpringReboundStopSimulationConfig
  | CurvedValleySpringFrictionSimulationConfig
  | VerticalThrowEnergyLevelsSimulationConfig
  | AtwoodEnergyMethodSimulationConfig
  | TablePulleyEnergyStopSimulationConfig
  | PulleyFloorSpringSystemSimulationConfig
  | MotorEfficiencyVerticalLiftSimulationConfig
  | MotorInclineInstantPowerSimulationConfig
  | TruckMountainMinPowerSimulationConfig;
