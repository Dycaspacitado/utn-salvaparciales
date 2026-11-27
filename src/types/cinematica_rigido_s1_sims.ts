export interface UniformSpinningDiscSimulationConfig {
  type: 'uniform-spinning-disc';
  diameterCm: number;
  rpm: number;
}

export interface FlywheelFrictionDecelSimulationConfig {
  type: 'flywheel-friction-decel';
  initialRpm: number;
  retentionAt60s: number;
  targetTimeS: number;
}

export interface AcceleratedWheel200RevSimulationConfig {
  type: 'accelerated-wheel-200rev';
  diameterCm: number;
  initialRpm: number;
  revolutions: number;
  durationS: number;
}

export interface RouletteWheelBrakingSimulationConfig {
  type: 'roulette-wheel-braking';
  diameterCm: number;
  stopTimeS: number;
  revolutions: number;
}

export interface VehicleWheelRollingSimulationConfig {
  type: 'vehicle-wheel-rolling';
  diameterM: number;
  cruiseSpeedMs: number;
  accelRevolutions: number;
  accelTimeS: number;
}

export interface GraphicalCirPlaneBodySimulationConfig {
  type: 'graphical-cir-plane-body';
  defaultCase: 'a' | 'b';
}

export type CinematicaRigidoS1SimulationConfig =
  | UniformSpinningDiscSimulationConfig
  | FlywheelFrictionDecelSimulationConfig
  | AcceleratedWheel200RevSimulationConfig
  | RouletteWheelBrakingSimulationConfig
  | VehicleWheelRollingSimulationConfig
  | GraphicalCirPlaneBodySimulationConfig;
