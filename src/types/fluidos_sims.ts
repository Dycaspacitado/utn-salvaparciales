export interface PoolHydrostaticForceSimulationConfig {
  type: 'pool-hydrostatic-force';
  lengthM: number;
  widthM: number;
  depthM: number;
  patmPa: number;
  gravity: number;
}

export interface UtubeMercuryWaterSimulationConfig {
  type: 'utube-mercury-water';
  waterHeightCm: number;
  rhoWaterGCm3: number;
  rhoHgGCm3: number;
}

export interface CommunicatingVesselsWorkSimulationConfig {
  type: 'communicating-vessels-work';
  h1M: number;
  h2M: number;
  areaM2: number;
  rhoKgM3: number;
}

export interface HydraulicPressPistonsSimulationConfig {
  type: 'hydraulic-press-pistons';
  smallDiamCm: number;
  largeDiamCm: number;
  loadKgf: number;
  smallStrokeCm: number;
}

export interface IceFloeCarBuoyancySimulationConfig {
  type: 'ice-floe-car-buoyancy';
  iceThicknessM: number;
  rhoIceGCm3: number;
  rhoWaterGCm3: number;
  carWeightKgf: number;
}

export interface WoodenLogsRaftSimulationConfig {
  type: 'wooden-logs-raft';
  numChildren: number;
  childWeightKgf: number;
  logDiamCm: number;
  logLengthM: number;
  rhoWoodGCm3: number;
}

export interface WoodBlockWaterOilSimulationConfig {
  type: 'wood-block-water-oil';
  submergedWaterFrac: number;
  submergedOilFrac: number;
  rhoWaterGCm3: number;
}

export interface HollowIronSphereBuoyancySimulationConfig {
  type: 'hollow-iron-sphere-buoyancy';
  outerDiamM: number;
  rhoIronGCm3: number;
  rhoWaterGCm3: number;
}

export interface SprinklerContinuityFlowSimulationConfig {
  type: 'sprinkler-continuity-flow';
  hoseDiamCm: number;
  hoseSpeedMs: number;
  nozzleCount: number;
  nozzleDiamCm: number;
}

export interface DescendingPipeBernoulliSimulationConfig {
  type: 'descending-pipe-bernoulli';
  v1Ms: number;
  area1Cm2: number;
  area2Cm2: number;
  dropHeightM: number;
  p1Pa: number;
}

export interface AscendingNozzleBernoulliSimulationConfig {
  type: 'ascending-nozzle-bernoulli';
  d1Cm: number;
  v1Ms: number;
  p1KgfCm2: number;
  riseHeightM: number;
  d2Cm: number;
}

export interface TorricelliTankJetSimulationConfig {
  type: 'torricelli-tank-jet';
  tankHeightM: number;
  holeDepthM: number;
  gravity: number;
}

export interface VenturiMeterFlowSimulationConfig {
  type: 'venturi-meter-flow';
  pipeDiamCm: number;
  throatDiamCm: number;
  p1KgfCm2: number;
  p2KgfCm2: number;
}

export interface MaxRangeTorricelliJetSimulationConfig {
  type: 'max-range-torricelli-jet';
  tankHeightM: number;
  initialDepthRatio: number;
  gravity: number;
}

export type FluidosSimulationConfig =
  | PoolHydrostaticForceSimulationConfig
  | UtubeMercuryWaterSimulationConfig
  | CommunicatingVesselsWorkSimulationConfig
  | HydraulicPressPistonsSimulationConfig
  | IceFloeCarBuoyancySimulationConfig
  | WoodenLogsRaftSimulationConfig
  | WoodBlockWaterOilSimulationConfig
  | HollowIronSphereBuoyancySimulationConfig
  | SprinklerContinuityFlowSimulationConfig
  | DescendingPipeBernoulliSimulationConfig
  | AscendingNozzleBernoulliSimulationConfig
  | TorricelliTankJetSimulationConfig
  | VenturiMeterFlowSimulationConfig
  | MaxRangeTorricelliJetSimulationConfig;
