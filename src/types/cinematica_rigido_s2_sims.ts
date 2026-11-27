export interface CarWheelBrakingSimulationConfig {
  type: 'car-wheel-braking';
  speedKmh: number; // 72 km/h
  diameterM: number; // 0.8 m
  revolutionsToStop: number; // 40 vueltas
}

export interface DiskVelocitiesCompatibilitySimulationConfig {
  type: 'disk-velocities-compatibility';
  v1CmS: number; // 10 cm/s
  v2CmS: number; // 2 cm/s
  radiusCm: number; // 10 cm
}

export interface GroovedCylinderRollingSimulationConfig {
  type: 'grooved-cylinder-rolling';
  innerRadiusCm: number; // a = 2 cm
  outerRadiusCm: number; // b = 6 cm
  freqRpm: number; // 30 rpm horario
}

export interface RectangularLaminaMotionSimulationConfig {
  type: 'rectangular-lamina-motion';
  sideACm: number; // a = 3 cm
  sideBCm: number; // b = 4 cm
  alphaDeg: number; // 37°
  betaDeg: number; // 53°
  vACmS: number; // 10 cm/s
  freqRpm: number; // 30 rpm antihorario
}

export interface WheelSlippingKinematicsSimulationConfig {
  type: 'wheel-slipping-kinematics';
  vCenterMs: number; // 1 m/s derecha
  omegaRadS: number; // 5 s^-1 horario
  radiusCm: number; // 30 cm
  pointPDistCm: number; // d = 20 cm
  alphaDeg: number; // 30°
}

export interface SlidingLadderKinematicsSimulationConfig {
  type: 'sliding-ladder-kinematics';
  lengthM: number; // L = 5 m
  heightAM: number; // y_A = 3 m
  vADownMs: number; // |v_A| = 3 m/s hacia abajo
}

export type CinematicaRigidoS2SimulationConfig =
  | CarWheelBrakingSimulationConfig
  | DiskVelocitiesCompatibilitySimulationConfig
  | GroovedCylinderRollingSimulationConfig
  | RectangularLaminaMotionSimulationConfig
  | WheelSlippingKinematicsSimulationConfig
  | SlidingLadderKinematicsSimulationConfig;
