export interface EarthRotationKineticEnergySimulationConfig {
  type: 'earth-rotation-kinetic-energy';
  massKg: number; // 5.98e24 kg
  radiusM: number; // 6.4e6 m
  periodS: number; // 86400 s
}

export interface HoopVsParticleHillSimulationConfig {
  type: 'hoop-vs-particle-hill';
  vBottomMs: number; // 8 m/s
  gMs2: number; // 10 m/s^2
}

export interface FlywheelForceVsHangingMassSimulationConfig {
  type: 'flywheel-force-vs-hanging-mass';
  flywheelMassKg: number; // 4 kg
  radiusM: number; // 0.1 m
  forceN: number; // 2 N
  turns: number; // 1 vuelta
}

export interface SphereUpInclineEnergySimulationConfig {
  type: 'sphere-up-incline-energy';
  angleDeg: number; // 30°
  v0Ms: number; // 10 m/s
  gMs2: number; // 10 m/s^2
}

export interface CylinderRoughThenSmoothRampSimulationConfig {
  type: 'cylinder-rough-then-smooth-ramp';
  radiusM: number; // R genérico (default visual 1 m)
  gMs2: number; // 10 m/s^2
}

export interface SphereRampHorizontalLaunchSimulationConfig {
  type: 'sphere-ramp-horizontal-launch';
  heightAM: number; // 54 m
  heightBM: number; // 14 m
  gMs2: number; // 10 m/s^2
}

export interface PulleySpringFrictionBlocksSimulationConfig {
  type: 'pulley-spring-friction-blocks';
  massAKg: number; // 3 kg
  massBKg: number; // 2 kg
  massCKg: number; // 2 kg
  muK: number; // 0.35
  kNm: number; // 50 N/m
  x0M: number; // 0.5 m
  v0Ms: number; // 5 m/s
  dropM: number; // 1 m
}

export interface HoopTopSpringInclineSimulationConfig {
  type: 'hoop-top-spring-incline';
  weightN: number; // 20 N
  radiusM: number; // 0.5 m
  angleDeg: number; // 37°
  v0Ms: number; // 1 m/s
  kNm: number; // 100 N/m
  x0M: number; // 0.2 m
}

export interface AtwoodPulleySpringFrictionSimulationConfig {
  type: 'atwood-pulley-spring-friction';
  pulleyMassKg: number; // 2 kg
  mass1Kg: number; // 8 kg
  mass2Kg: number; // 15 kg
  kNm: number; // 20 N/m
  x0M: number; // 1 m
  heightM: number; // 4 m
}

export interface CylinderSemicircularTrackRoughSmoothSimulationConfig {
  type: 'cylinder-semicircular-track-rough-smooth';
  trackRadiusCm: number; // 60 cm
  cylinderRadiusCm: number; // 5 cm
  initialHeightCm: number; // 30 cm
}

export interface SphereRollingOffCylinderSimulationConfig {
  type: 'sphere-rolling-off-cylinder';
  cylinderRadiusM: number; // R
  gMs2: number; // 10 m/s^2
}

export interface DiscRodMassSwingSimulationConfig {
  type: 'disc-rod-mass-swing';
  discInertiaKgM2: number; // I0
  massKg: number; // m
  rodLengthM: number; // L
  gMs2: number; // 10 m/s^2
}

export interface DiscTwoRadialMassesSimulationConfig {
  type: 'disc-two-radial-masses';
  discMassKg: number; // 19 kg
  discRadiusM: number; // 0.5 m
  mass1Kg: number; // 1 kg
  rod1LengthM: number; // 1 m
  mass2Kg: number; // 2 kg
  rod2LengthM: number; // 2 m
}

export interface TableBlockPulleyBrakingSimulationConfig {
  type: 'table-block-pulley-braking';
  pulleyInertiaKgM2: number; // 2 kg m^2
  pulleyRadiusM: number; // 0.5 m
  blockMassKg: number; // 5 kg
  v0Ms: number; // 3 m/s
  stopDistM: number; // 0.5 m
}

export interface RodPendulumDetachmentSimulationConfig {
  type: 'rod-pendulum-detachment';
  rodLengthM: number; // 3 m
  offsetLengthM: number; // 1.5 m
  postDetachTimeS: number; // 1 s
  gMs2: number; // 10 m/s^2
}

export type DinamicaRigidoS3SimulationConfig =
  | EarthRotationKineticEnergySimulationConfig
  | HoopVsParticleHillSimulationConfig
  | FlywheelForceVsHangingMassSimulationConfig
  | SphereUpInclineEnergySimulationConfig
  | CylinderRoughThenSmoothRampSimulationConfig
  | SphereRampHorizontalLaunchSimulationConfig
  | PulleySpringFrictionBlocksSimulationConfig
  | HoopTopSpringInclineSimulationConfig
  | AtwoodPulleySpringFrictionSimulationConfig
  | CylinderSemicircularTrackRoughSmoothSimulationConfig
  | SphereRollingOffCylinderSimulationConfig
  | DiscRodMassSwingSimulationConfig
  | DiscTwoRadialMassesSimulationConfig
  | TableBlockPulleyBrakingSimulationConfig
  | RodPendulumDetachmentSimulationConfig;
